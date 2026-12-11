# Canyon Springs High School Esports — Zero-Dependency Local Web Server
# Uses user-mode TcpListener (no admin rights or HTTP.sys registration required).
param(
  [int]$Port = 8080
)

$Root = $PSScriptRoot
$Endpoint = [System.Net.IPEndPoint]::new([System.Net.IPAddress]::Any, $Port)
$Listener = [System.Net.Sockets.TcpListener]::new($Endpoint)
$Listener.Start()

$LanIp = (Get-NetIPAddress -AddressFamily IPv4 -ErrorAction SilentlyContinue |
  Where-Object { $_.IPAddress -notlike "127.*" -and $_.IPAddress -notlike "169.254.*" -and $_.PrefixOrigin -ne "WellKnown" } |
  Select-Object -First 1 -ExpandProperty IPAddress)

Write-Host ""
Write-Host "======================================================" -ForegroundColor Yellow
Write-Host "  Canyon Springs Esports - Smash Matchup Coach" -ForegroundColor Cyan
Write-Host "======================================================" -ForegroundColor Yellow
Write-Host "  Local Computer : http://localhost:$Port/" -ForegroundColor Green
if ($LanIp) {
  Write-Host "  Phones on Wi-Fi: http://${LanIp}:$Port/" -ForegroundColor Green
}
Write-Host "  Press Ctrl+C to stop the server." -ForegroundColor Gray
Write-Host ""

Start-Process "http://localhost:$Port/"

$MimeTypes = @{
  ".html" = "text/html; charset=utf-8"
  ".css"  = "text/css; charset=utf-8"
  ".js"   = "application/javascript; charset=utf-8"
  ".json" = "application/json; charset=utf-8"
  ".svg"  = "image/svg+xml"
  ".png"  = "image/png"
  ".ico"  = "image/x-icon"
}

try {
  while ($true) {
    $Client = $Listener.AcceptTcpClient()
    try {
      $Stream = $Client.GetStream()
      $Reader = [System.IO.StreamReader]::new($Stream, [System.Text.Encoding]::ASCII, $false, 1024, $true)
      $RequestLine = $Reader.ReadLine()
      if ([string]::IsNullOrWhiteSpace($RequestLine)) { continue }

      # Drain headers
      while ($true) {
        $Line = $Reader.ReadLine()
        if ([string]::IsNullOrEmpty($Line)) { break }
      }

      $Parts = $RequestLine.Split(' ')
      $RawUrl = if ($Parts.Length -ge 2) { $Parts[1] } else { "/" }
      $UrlPath = ($RawUrl.Split('?')[0]).TrimStart('/')
      if ([string]::IsNullOrWhiteSpace($UrlPath)) { $UrlPath = "index.html" }

      $SafePath = [System.Uri]::UnescapeDataString($UrlPath) -replace '/', '\'
      $FullPath = [System.IO.Path]::GetFullPath((Join-Path $Root $SafePath))

      if (-not $FullPath.StartsWith($Root, [System.StringComparison]::OrdinalIgnoreCase) -or -not (Test-Path $FullPath -PathType Leaf)) {
        $Body = [System.Text.Encoding]::UTF8.GetBytes("404 Not Found")
        $Header = "HTTP/1.1 404 Not Found`r`nContent-Type: text/plain`r`nContent-Length: $($Body.Length)`r`nConnection: close`r`n`r`n"
        $HeaderBytes = [System.Text.Encoding]::ASCII.GetBytes($Header)
        $Stream.Write($HeaderBytes, 0, $HeaderBytes.Length)
        $Stream.Write($Body, 0, $Body.Length)
      } else {
        $Ext = [System.IO.Path]::GetExtension($FullPath).ToLowerInvariant()
        $Mime = if ($MimeTypes.ContainsKey($Ext)) { $MimeTypes[$Ext] } else { "application/octet-stream" }
        $Body = [System.IO.File]::ReadAllBytes($FullPath)
        $Header = "HTTP/1.1 200 OK`r`nContent-Type: $Mime`r`nContent-Length: $($Body.Length)`r`nCache-Control: no-cache`r`nConnection: close`r`n`r`n"
        $HeaderBytes = [System.Text.Encoding]::ASCII.GetBytes($Header)
        $Stream.Write($HeaderBytes, 0, $HeaderBytes.Length)
        $Stream.Write($Body, 0, $Body.Length)
      }
    } finally {
      $Client.Close()
    }
  }
} finally {
  $Listener.Stop()
}
