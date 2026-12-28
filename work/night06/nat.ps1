param([switch]$Verify)
$ErrorActionPreference = 'Stop'
$start = [DateTimeOffset]::Parse('2026-12-27T06:20:22Z')
$end = $start.AddHours(5)
$log = Join-Path $PSScriptRoot 'nat.log'
$cancel = Join-Path $PSScriptRoot 'aflys.txt'
$early = Join-Path $PSScriptRoot 'kvote.txt'
if ($Verify) { [PSCustomObject]@{EndLocal=$end.LocalDateTime; SecLeft=($end-[DateTimeOffset]::UtcNow).TotalSeconds; Command=(Get-Command shutdown.exe).Path};return }
if ([DateTimeOffset]::UtcNow -gt $end -or [DateTimeOffset]::UtcNow -lt $start) {exit 1}
"$PID $([DateTimeOffset]::Now.ToString('o')) Engangsventetid til $($end.LocalDateTime.ToString('o'))." | Set-Content -LiteralPath $log
while ([DateTimeOffset]::UtcNow -lt $end) {
 if (Test-Path -LiteralPath $cancel) {Add-Content -LiteralPath $log -Value 'Aflyst'; exit}
 if (Test-Path -LiteralPath $early) {
   $stamp=(Get-Item -LiteralPath $early).LastWriteTimeUtc
   if($stamp -ge $start.UtcDateTime) { $end=([DateTimeOffset]$stamp).AddSeconds(30) }
 }
 $remain=($end-[DateTimeOffset]::UtcNow).TotalSeconds
 if ($remain -gt 0) { Start-Sleep -Milliseconds ([int][Math]::Min(4000,1000*$remain)) }
}
if ((Test-Path -LiteralPath $cancel) -or ([DateTimeOffset]::UtcNow-$end).TotalSeconds -gt 90) {Add-Content -LiteralPath $log -Value 'Stoppet';exit}
Add-Content -LiteralPath $log -Value "$([DateTimeOffset]::Now.ToString('o')) Beder Windows om normal nedlukning."
& "$env:SystemRoot\System32\shutdown.exe" /s /t 0 /d p:0:0 /c "Raeveoen - arbejdstiden er slut"
Add-Content -LiteralPath $log -Value "shutdown.exe $LASTEXITCODE"
