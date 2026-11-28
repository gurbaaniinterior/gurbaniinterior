# Portable installation from an upstream-listed Windows distributor.
# Inspect this script, then run from the repository root. No PATH changes.
$ErrorActionPreference = 'Stop'
$destination = Join-Path (Get-Location) '.tools/ffmpeg'
$archive = Join-Path (Get-Location) '.tools/ffmpeg-release-essentials.zip'
New-Item -ItemType Directory -Force '.tools' | Out-Null
$base = 'https://www.gyan.dev/ffmpeg/builds/ffmpeg-release-essentials.zip'
if (!(Test-Path -LiteralPath $archive)) { Invoke-WebRequest -UseBasicParsing -Uri $base -OutFile $archive }
$checksum = (Invoke-WebRequest -UseBasicParsing -Uri "$base.sha256").Content
$expected = [regex]::Match([string]$checksum, '[a-fA-F0-9]{64}').Value
if (!$expected -or (Get-FileHash -LiteralPath $archive -Algorithm SHA256).Hash -ne $expected) { throw 'Checksum mismatch; do not execute archive contents.' }
if (Test-Path -LiteralPath $destination) { throw 'Destination exists; inspect it instead of overwriting.' }
Expand-Archive -LiteralPath $archive -DestinationPath $destination
Get-ChildItem -LiteralPath $destination -Recurse -Filter ffmpeg.exe | ForEach-Object { & $_.FullName -version | Select-Object -First 1 }
Get-ChildItem -LiteralPath $destination -Recurse -Filter ffprobe.exe | ForEach-Object { & $_.FullName -version | Select-Object -First 1 }
