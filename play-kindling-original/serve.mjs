// Kindling — local game server. No dependencies, no install, just Node.
// Run:  node serve.mjs        (or double-click "Play Kindling.cmd")
import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { join, extname, normalize, dirname, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { spawn } from "node:child_process";

const ROOT = dirname(fileURLToPath(import.meta.url));
const PORTS = [8080, 8081, 8090, 3000, 5173, 0];

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".webmanifest": "application/manifest+json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".ico": "image/x-icon",
  ".woff2": "font/woff2",
};

const server = createServer(async (req, res) => {
  let pathname = "/";
  try {
    pathname = decodeURIComponent(new URL(req.url, "http://localhost").pathname);
  } catch {
    /* keep default */
  }
  if (pathname.endsWith("/")) pathname += "index.html";

  const file = join(ROOT, normalize(pathname));
  if (file !== ROOT && !file.startsWith(ROOT + sep)) {
    res.writeHead(403, { "content-type": "text/plain" });
    return res.end("Forbidden");
  }

  try {
    if (!(await stat(file)).isFile()) throw new Error("not a file");
    const body = await readFile(file);
    res.writeHead(200, {
      "content-type": MIME[extname(file).toLowerCase()] || "application/octet-stream",
      "content-length": body.length,
      "cache-control": "no-store",
    });
    res.end(body);
  } catch {
    res.writeHead(404, { "content-type": "text/plain; charset=utf-8" });
    res.end("Not found: " + pathname);
  }
});

function listen(i = 0) {
  const port = PORTS[i];
  if (port === undefined) {
    console.error("Could not open a local port. Close whatever is using 8080 and retry.");
    process.exit(1);
  }
  server.once("error", (err) => {
    if (err.code === "EADDRINUSE" || err.code === "EACCES") {
      server.removeAllListeners("listening");
      listen(i + 1);
    } else {
      console.error(err);
      process.exit(1);
    }
  });
  server.once("listening", () => {
    const url = `http://localhost:${server.address().port}/`;
    console.log("");
    console.log("  Kindling is running at " + url);
    console.log("  Leave this window open while you play. Ctrl+C stops the server.");
    console.log("");
    if (process.platform === "win32" && !process.env.KINDLING_NO_OPEN) {
      spawn("cmd", ["/c", "start", "", url], { detached: true, stdio: "ignore" }).unref();
    }
  });
  server.listen(port, "127.0.0.1");
}

listen();
