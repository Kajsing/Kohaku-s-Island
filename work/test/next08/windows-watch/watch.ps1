param([string]$Build='../../../live08/pilot/Raeveoen.html')
$ErrorActionPreference='Stop'
Set-Location -LiteralPath $PSScriptRoot
if(Test-Path 'processes.txt'){throw "Already tested"}
Copy-Item -LiteralPath $Build -Destination Raeveoen.html
Copy-Item -LiteralPath ../../../windows08/Raeveoen.cs,../../../windows08/app.manifest -Destination .
(Get-FileHash Raeveoen.html).Hash|Set-Content preview.sha256 -Encoding utf8
Get-FileHash -LiteralPath Raeveoen.cs,app.manifest,WebView2Loader.dll,Microsoft.Web.WebView2.Core.dll|ForEach-Object {$_.Hash+" "+(Split-Path $_.Path -Leaf)}|Set-Content dependencies.sha256 -Encoding utf8
& ./run.ps1 -Ordered
& ./run.ps1
$parsers=@()
foreach($entry in (Get-Content processes.txt -Encoding utf8)){
 $processNumber,$run=$entry.Split(' ')
 $hostProcess=Get-Process -Id $processNumber
 $ready=$null
 for($i=0;$i -lt 100;$i++){
  if($hostProcess.HasExited){break}
  if(Test-Path "$run/run.log"){
    $ready=Get-Content "$run/run.log"|Where-Object {$_ -match ' READY '}|Select-Object -First 1
    if($ready){break}
  }
  Start-Sleep -Milliseconds 260
 }
 if($ready -notmatch 'web_pid=(\d+)'){throw "Watcher $run not ready"}
 $web=Get-Process -Id ([int]$Matches[1])
 foreach($proc in @($hostProcess,$web)){
   $null=$proc.Handle
   $parsers+=@([pscustomobject]@{task=$run;name=$proc.ProcessName;proc=$proc})
 }
}
foreach($entry in $parsers){
 $proc=$entry.proc
 if(-not $proc.WaitForExit(700000)){throw 'Watch timed out'}
 "$($entry.task) $($entry.name) pid=$($proc.Id) exit=$($proc.ExitCode) UTC=$([datetime]::UtcNow.ToString('o'))"|Add-Content exitcodes.txt -Encoding utf8
}
& ./verify.ps1 -Final
