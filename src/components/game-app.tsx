import { useEffect, useRef, useState } from "react";
import { patchHud, send, useGameStore } from "@/game/store";
import { PerfOverlay, PlayHud } from "./game/hud";
import { BuildPanel, EventModal, MapPanel, PackPanel, SettlePanel } from "./game/panels";
import { EndScreen, PauseMenu, Title } from "./game/menus";
import { MobileControls } from "./game/mobile";

export function GameApp() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const hud = useGameStore();
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState("");

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    let disposed = false;
    let game: { start: () => void; dispose: () => void } | null = null;
    patchHud({ boot: 0.02, bootLabel: "Loading the engine" });
    const modP = import("@/game/engine");
    const timer = window.setTimeout(() => {
      void modP
        .then(async ({ Game }) => {
          if (disposed || !canvas.isConnected) return;
          const g = new Game(canvas);
          game = g;
          await g.boot((p, label) => patchHud({ boot: p, bootLabel: label }));
          if (disposed) return;
          g.start();
          setReady(true);
        })
        .catch((err: unknown) => {
          if (disposed) return;
          setFailed(err instanceof Error ? err.message : String(err));
        });
    }, navigator.webdriver ? 1200 : 0);
    return () => {
      disposed = true;
      window.clearTimeout(timer);
      game?.dispose();
    };
  }, []);

  const p = hud.phase;
  const inGame = p !== "title";

  // Larger HUD text scales every rem-based size.
  useEffect(() => {
    document.documentElement.style.fontSize = hud.settings.bigText ? "18px" : "";
  }, [hud.settings.bigText]);
  const showTouch = hud.coarse && !hud.photo && (p === "playing" || p === "build");

  return (
    <div className="relative h-dvh w-full overflow-hidden bg-bg bg-[url('/og.jpg')] bg-cover bg-center text-fg">
      <canvas
        ref={canvasRef}
        className="absolute inset-0 size-full touch-none"
        onContextMenu={(e) => e.preventDefault()}
      />
      {!ready && !failed && (
        <div className="absolute inset-0 flex items-end justify-start bg-gradient-to-t from-bg via-bg/50 to-bg/10 p-8 sm:p-14">
          <div className="w-full max-w-sm">
            <p className="font-display text-5xl font-semibold tracking-tight text-fg">Kindling</p>
            <p className="mt-4 font-display text-xs uppercase tracking-[0.3em] text-muted">{hud.bootLabel || "Kindling the valley"}…</p>
            <div className="mt-3 h-1 overflow-hidden rounded-full bg-bg-subtle" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(hud.boot * 100)}>
              <div className="h-full rounded-full bg-accent transition-[width] duration-500 ease-out" style={{ width: `${Math.max(4, hud.boot * 100)}%` }} />
            </div>
          </div>
        </div>
      )}
      {failed && (
        <div className="absolute inset-0 flex items-center justify-center bg-bg/90 p-8 text-center">
          <div className="max-w-md">
            <p className="font-display text-2xl">The valley would not load</p>
            <p className="mt-2 text-sm text-muted">
              Your browser may not support WebGL, or it ran out of memory. Try reloading, or switch Graphics to Low.
            </p>
            <p className="mt-3 font-mono text-xs text-danger">{failed}</p>
          </div>
        </div>
      )}

      {ready && p === "title" && <Title hud={hud} />}
      {ready && inGame && <PlayHud hud={hud} />}
      {ready && p === "playing" && !hud.coarse && !hud.locked && !hud.photo && (
        <button
          type="button"
          className="absolute left-1/2 top-[54%] z-10 -translate-x-1/2 rounded-sm border border-border-strong bg-bg-elevated/85 px-4 py-2 font-display text-xs uppercase tracking-[0.18em] backdrop-blur-sm"
          onClick={() => send({ type: "resume" })}
        >
          Click to look around
        </button>
      )}
      {ready && showTouch && <MobileControls hud={hud} />}
      {ready && p === "build" && <BuildPanel hud={hud} />}
      {ready && p === "settle" && <SettlePanel hud={hud} />}
      {ready && p === "map" && <MapPanel hud={hud} />}
      {ready && p === "inventory" && <PackPanel hud={hud} />}
      {ready && p === "event" && <EventModal hud={hud} />}
      {ready && p === "paused" && <PauseMenu hud={hud} />}
      {ready && (p === "dead" || p === "won") && <EndScreen hud={hud} />}
      {ready && hud.settings.gfx.perfHud && hud.phase !== "title" && <PerfOverlay perf={hud.perf} />}
    </div>
  );
}
