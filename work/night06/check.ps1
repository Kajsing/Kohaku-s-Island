param([string]$Label='test')
$ErrorActionPreference='Stop'
$root='test/next06'
$html='../outputs/Raeveoen-06/Raeveoen.html'
$log="$root/$Label"
New-Item -ItemType Directory -Force -Path $log | Out-Null
$failures=0
foreach ($stage in @('clock','calendar','fish','clicks','journal','angles','viewer','scale','loop-normal','loop-wide')){
  $name=$stage.Split('-')[0]
  $arg=if($name -eq 'viewer'){"next06/$Label/view"}elseif($stage -eq 'loop-normal'){'normal'}else{'wide'}
  Write-Output "Running $stage $(Get-Date -Format o)"
  node "$root/$name.cjs" $html $arg *> "$log/$stage.log"
  if($LASTEXITCODE -ne 0){
     Write-Output "FAIL $stage";$failures++
     Get-Content "$log/$stage.log" -Tail 12
  }else{Write-Output "OK $stage"}
}
if($failures -ne 0){throw "$failures failures"}
Write-Output 'All checks complete.'
