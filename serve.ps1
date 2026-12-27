# Server statis lokal untuk landing page JACX Team (Windows PowerShell 5+).
# Pakai: powershell -ExecutionPolicy Bypass -File .\serve.ps1 [-Port 4173] [-NoOpen]
param(
  [int]$Port = 4173,
  [switch]$NoOpen
)

$root = Split-Path -Parent $MyInvocation.MyCommand.Path
$mime = @{
  ".html"  = "text/html; charset=utf-8"
  ".css"   = "text/css; charset=utf-8"
  ".js"    = "text/javascript; charset=utf-8"
  ".json"  = "application/json; charset=utf-8"
  ".jpg"   = "image/jpeg"
  ".jpeg"  = "image/jpeg"
  ".png"   = "image/png"
  ".svg"   = "image/svg+xml"
  ".ico"   = "image/x-icon"
  ".woff2" = "font/woff2"
}

$url = "http://127.0.0.1:$Port/"
$listener = New-Object System.Net.HttpListener
$listener.Prefixes.Add($url)

try {
  $listener.Start()
} catch {
  Write-Host "Tidak bisa memulai server di $url"
  Write-Host "Kemungkinan port $Port sedang dipakai. Coba: powershell -ExecutionPolicy Bypass -File .\serve.ps1 -Port 4174"
  exit 1
}

Write-Host ""
Write-Host "  JACX Team landing page berjalan di $url"
Write-Host "  Tekan Ctrl+C atau tutup jendela ini untuk berhenti."
Write-Host ""

if (-not $NoOpen) { Start-Process $url }

try {
  while ($listener.IsListening) {
    $ctx = $listener.GetContext()
    $req = $ctx.Request
    $res = $ctx.Response
    try {
      $rel = [Uri]::UnescapeDataString($req.Url.AbsolutePath).TrimStart("/")
      if ([string]::IsNullOrEmpty($rel)) { $rel = "index.html" }
      $full = [IO.Path]::GetFullPath((Join-Path $root ($rel -replace "/", "\")))
      $inside = $full.StartsWith($root, [StringComparison]::OrdinalIgnoreCase)

      if (-not $inside -or -not (Test-Path -LiteralPath $full -PathType Leaf)) {
        $res.StatusCode = 404
        $res.ContentType = "text/plain; charset=utf-8"
        $bytes = [Text.Encoding]::UTF8.GetBytes("Not found")
      } else {
        $ext = [IO.Path]::GetExtension($full).ToLowerInvariant()
        $res.ContentType = if ($mime.ContainsKey($ext)) { $mime[$ext] } else { "application/octet-stream" }
        $res.Headers["Cache-Control"] = "no-cache"
        $bytes = [IO.File]::ReadAllBytes($full)
      }

      $res.ContentLength64 = $bytes.Length
      if ($req.HttpMethod -ne "HEAD") { $res.OutputStream.Write($bytes, 0, $bytes.Length) }
    } catch {
      try { $res.StatusCode = 500 } catch {}
    } finally {
      try { $res.OutputStream.Close() } catch {}
    }
  }
} finally {
  $listener.Stop()
  $listener.Close()
}
