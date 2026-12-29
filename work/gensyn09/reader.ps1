param([string]$Judge,[int]$Scene)
$ErrorActionPreference='Stop'
if($Judge -notin @('art','motion','audience','long','personality','world','story') -or $Scene -lt 1 -or $Scene -gt 121){throw 'bad request'}
$root=$PSScriptRoot
$groups=(Get-Content (Join-Path $root 'program.json') -Encoding utf8 -Raw|ConvertFrom-Json).groups
if($Scene -eq 1){ Set-Content -LiteralPath "$root/notes/$Judge/ready.txt" -Encoding UTF8 -Value ([DateTime]::UtcNow.ToString('o')) }
$story=$groups |Where-Object {$_.n -eq $Scene}
$restart=@{audience=74;world=74;long=85}[$Judge]
if($restart -and $Scene -eq $restart) {
 Set-Content -LiteralPath "$root/notes/$Judge/resume-$restart.txt" -Encoding UTF8 -Value ([DateTime]::UtcNow.ToString('o'))
}
foreach ($set in $story) {
 $folder=if ($Judge -in @('audience','long','world')) {'second'} elseif ($Judge -eq 'story') {'third'} else {'first'}
 if($restart -and $Scene -ge $restart){$folder="resume-$restart"}
 $path=Join-Path "$root/$folder" $set.filename
 $timeout=(Get-Date).AddSeconds(480)
 while (-not(Test-Path -LiteralPath $path)){
   Start-Sleep -Milliseconds 250
   if((Get-Date) -gt $timeout){throw 'timeout, try again'}
 }
 $frame=Get-Item -LiteralPath $path
 [System.Console]::WriteLine(('{0},{1},{2},{3}' -f $set.filename,$set.local,$set.count,$set.walk))
 Add-Content -LiteralPath "$root/notes/$Judge/stream.log" -Encoding UTF8 -Value ('{0},{1},{2},{3},{4},{5}' -f $Scene,$set.filename,$set.count,[DateTime]::UtcNow.ToString('o'),$frame.LastWriteTimeUtc.ToString('o'),$folder)
}
