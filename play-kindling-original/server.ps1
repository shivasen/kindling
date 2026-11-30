# Kindling - local game server, fallback for machines without Node.
# Uses only what ships with Windows. Run via "Play Kindling.cmd".
$ErrorActionPreference = "Stop"

$root = $PSScriptRoot
if (-not $root) { $root = Split-Path -Parent $MyInvocation.MyCommand.Definition }
$root = [System.IO.Path]::GetFullPath($root)

$mime = @{
  ".html"        = "text/html; charset=utf-8"
  ".js"          = "text/javascript; charset=utf-8"
  ".mjs"         = "text/javascript; charset=utf-8"
  ".css"         = "text/css; charset=utf-8"
  ".json"        = "application/json; charset=utf-8"
  ".webmanifest" = "application/manifest+json; charset=utf-8"
  ".svg"         = "image/svg+xml"
  ".png"         = "image/png"
  ".jpg"         = "image/jpeg"
  ".jpeg"        = "image/jpeg"
  ".ico"         = "image/x-icon"
  ".woff2"       = "font/woff2"
}

$listener = $null
$port = 0
foreach ($candidate in 8080, 8081, 8090, 3000, 5173) {
  try {
    $attempt = [System.Net.Sockets.TcpListener]::new([System.Net.IPAddress]::Loopback, $candidate)
    $attempt.Start()
    $listener = $attempt
    $port = $candidate
    break
  } catch {
    # port busy, try the next one
  }
}

if (-not $listener) {
  Write-Host "Could not open a local port. Close whatever is using 8080 and try again."
  exit 1
}

$url = "http://localhost:$port/"
Write-Host ""
Write-Host "  Kindling is running at $url"
Write-Host "  Leave this window open while you play. Close it to stop the server."
Write-Host ""
Start-Process $url

while ($true) {
  $client = $null
  try {
    $client = $listener.AcceptTcpClient()
    $client.ReceiveTimeout = 5000
    $client.SendTimeout = 15000
    $stream = $client.GetStream()

    $buffer = New-Object byte[] 16384
    $read = $stream.Read($buffer, 0, $buffer.Length)
    if ($read -le 0) { continue }

    $head = [System.Text.Encoding]::ASCII.GetString($buffer, 0, $read)
    $requestLine = ($head -split "`r`n")[0]
    $fields = $requestLine -split " "
    $target = if ($fields.Count -ge 2) { $fields[1] } else { "/" }

    $path = ($target -split "\?")[0]
    try { $path = [System.Uri]::UnescapeDataString($path) } catch { }
    if ($path.EndsWith("/")) { $path = $path + "index.html" }

    $relative = $path.TrimStart("/").Replace("/", "\")
    $full = ""
    try { $full = [System.IO.Path]::GetFullPath((Join-Path $root $relative)) } catch { $full = "" }

    $inside = $full -and ($full.StartsWith($root, [System.StringComparison]::OrdinalIgnoreCase))
    if ($inside -and (Test-Path -LiteralPath $full -PathType Leaf)) {
      $bytes = [System.IO.File]::ReadAllBytes($full)
      $ext = [System.IO.Path]::GetExtension($full).ToLowerInvariant()
      $type = if ($mime.ContainsKey($ext)) { $mime[$ext] } else { "application/octet-stream" }
      $header = "HTTP/1.1 200 OK`r`nContent-Type: $type`r`nContent-Length: $($bytes.Length)`r`nCache-Control: no-store`r`nConnection: close`r`n`r`n"
    } else {
      $bytes = [System.Text.Encoding]::UTF8.GetBytes("Not found: $path")
      $header = "HTTP/1.1 404 Not Found`r`nContent-Type: text/plain; charset=utf-8`r`nContent-Length: $($bytes.Length)`r`nConnection: close`r`n`r`n"
    }

    $headerBytes = [System.Text.Encoding]::ASCII.GetBytes($header)
    $stream.Write($headerBytes, 0, $headerBytes.Length)
    if ($bytes.Length -gt 0) { $stream.Write($bytes, 0, $bytes.Length) }
    $stream.Flush()
  } catch {
    # a dropped connection is normal; keep serving
  } finally {
    if ($client) { try { $client.Close() } catch { } }
  }
}
