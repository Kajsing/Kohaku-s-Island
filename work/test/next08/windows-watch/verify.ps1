param([switch]$Final)
$ErrorActionPreference='Stop'
Set-Location -LiteralPath $PSScriptRoot
function Test-WatchRequirement([bool]$condition,[string]$reason) {
    if(-not $condition){ throw "$run $reason" }
}
$hash=(Get-FileHash -LiteralPath '.\Raeveoen.html' -Algorithm SHA256).Hash
Test-WatchRequirement ($hash -ceq (Get-Content 'preview.sha256').Split(' ')[0]) 'File hash mismatch'
$source=Get-Content '.\Raeveoen.cs' -Raw -Encoding utf8
$viewer=Get-Content '.\ViewerTestHost.cs' -Raw -Encoding utf8
Test-WatchRequirement ($source -ceq $viewer.Replace('internal const string Url = Document;','internal const string Url = Document + "#saver";')) 'Viewer source differs unexpectedly'
$checks=@()
$results=@()
$links=@()
$entries=@(Get-Content 'processes.txt' -Encoding utf8)
Test-WatchRequirement ($entries.Count -eq 4) 'Expected two isolated viewer and two isolated saver processes'
foreach($entry in $entries){
    $processNumber,$run=$entry.Split(' ')
    $ordered=$run.StartsWith('run-ordered-')
    $aspect=[int]$run.Split('-')[2]
    $log=Join-Path $run 'run.log'
    $lines=Get-Content -LiteralPath $log -Encoding utf8
    $firstReady=$lines | Where-Object { $_ -match ' READY ' } | Select-Object -First 1
    Test-WatchRequirement ($firstReady -match 'web_pid=(\d+) elapsed_ms=(\d+) private=true muted=true hiddenParent=true (\[.+\])$') 'Missing readiness'
    $webPid=[long]$Matches[1]
    $readyMs=[int]$Matches[2]
    $info=ConvertFrom-Json -InputObject $Matches[3]
    $links+=@([long]$processNumber,$webPid)
    $width=if($ordered){1280}else{960}
    Test-WatchRequirement (($width -eq $info[1]) -and ($width*9 -eq ($info[2]*$aspect)) -and ($info[1] -eq $info[3]) -and ($info[2] -eq $info[4]) -and (($aspect -eq 32) -eq $info[5]) -and ($info[6] -eq 75)) 'Viewport, panorama or reel mismatch'
    Test-WatchRequirement (($info[0].EndsWith('#saver')) -ne $ordered) 'Unexpected URL'
    Test-WatchRequirement (-not ($lines -match ' FAIL ')) 'Test reported failure'
    $priorFriends=0
    $priorMeet=-1
    $priorCount=0
    $priorMask=0
    $priorMet=-1
    $priorMs=-1
    $candidate=0
    $titles=@()
    $completed=@()
    $new=@()
    $targetMs=$null
    $end=$null
    foreach($line in $lines){
        if($line -notmatch ' wall_ms=(\d+) n=(\d+) scene=(\[.+\]) state=(\[.+\])$'){continue}
        $wallMs=[int]$Matches[1]
        $probe=[int]$Matches[2]
        $scene=ConvertFrom-Json -InputObject $Matches[3]
        $end=ConvertFrom-Json -InputObject $Matches[4]
        $index=[int]$scene[0]
        if($index -gt 0 -and $index -ne $candidate){
            $candidate=$index
            $titles+=$candidate
        }
        $count=[int]$end[3]
        $mask=[int]$end[14]
        $met=[long]$end[15]
        $ms=[int]$end[2]
        Test-WatchRequirement ($end.Count -eq 16 -and $ms -ge $priorMs -and $ms -le ($wallMs+1500)) "Clock/record mismatch at $probe"
        Test-WatchRequirement ($count -ge $priorCount -and $count -le ($priorCount+1)) "Count mismatch at $probe"
        if($count -gt $priorCount){
            # A script state read and scene label read may straddle a cut, so use observed story labels in order.
            Test-WatchRequirement ($titles.Count -ge $count) "Unseen title at $probe"
            $id=$titles[$count-1]
            $completed+=$id
            if($ordered -and $count -le 15){
                Test-WatchRequirement ($id -eq (60+$count)) "Unexpected sequence at $probe"
            }
            $expect=$priorMask
            if($id -ge 61 -and $id -le 75){
                $new+=$id
                $expect=$expect -bor (1 -shl ($id-61))
            }
            Test-WatchRequirement ($mask -eq $expect) "Wrong new memory for story $id at $probe"
            if($mask -eq 32767 -and $null -eq $targetMs){ $targetMs=$wallMs }
            $checks+=[pscustomobject]@{Run=$run;Wall_ms=$wallMs;Active_ms=$ms;Stories=$count;Completed=$id;Reef=$mask;ShoreAt=$met}
        }else{
            Test-WatchRequirement ($mask -eq $priorMask) "Mask changed without completion at $probe"
        }
        if($mask -gt 0){
            Test-WatchRequirement ($met -ge $end[0] -and ($priorMet -eq -1 -or $met -eq $priorMet)) "First meeting mismatch at $probe"
        }else{
            Test-WatchRequirement ($met -eq -1) "False meeting at $probe"
        }
        if($count -gt $priorCount -and $id -ge 46 -and $id -le 60){$priorFriends=$priorFriends -bor (1 -shl ($id-46))}
        Test-WatchRequirement ($priorFriends -eq $end[12]) "Wrong friendship mask at $probe"
        if($priorFriends -gt 0 -and $priorMeet -eq -1){$priorMeet=$end[13];Test-WatchRequirement ($priorMeet -ge $end[0]) "Wrong meeting date"}
        Test-WatchRequirement ($priorMeet -eq $end[13]) "Wrong first meeting at $probe"
        $priorMask=$mask
        $priorMet=$met
        $priorCount=$count
        $priorMs=$ms
    }
    $closed=$lines | Where-Object { $_ -match ' CLOSED ' }
    $passed=$lines[-1].EndsWith(' PASS')
    $canvas=$null
    if($closed -match 'CLOSED wall_ms=(\d+) polls=(\d+) clock_advances=(\d+) canvas_samples=(\d+) active_ms=(\d+) stories=(\d+) reef=(\d+)'){
        $wallMs=[int]$Matches[1]
        $canvas=[int]$Matches[4]
        Test-WatchRequirement ($probe -eq [int]$Matches[2] -and $ms -eq [int]$Matches[5] -and $count -eq [int]$Matches[6] -and $mask -eq [int]$Matches[7]) 'Final record mismatch'
    }
    if($Final){
        Test-WatchRequirement ($passed -and $wallMs -ge 480000 -and $wallMs -le 660000 -and $canvas -ge 75) 'Incomplete playback'
        if($ordered){
            Test-WatchRequirement ($null -ne $targetMs -and $new.Count -eq 15) 'New story coverage incomplete'
        }else{
            $saved=Get-Content -LiteralPath (Join-Path $run 'oens-minder-08.txt') -Raw
            Test-WatchRequirement ($saved -ceq ('['+($end -join ',')+']')) 'Post-exit disk mismatch'
            Test-WatchRequirement ([bool]($lines -match 'REOPEN state=.* all 16 fields preserved')) 'Missing reopen record'
        }
    }
    $results+=[pscustomobject]@{
        Run=$run;Viewport="$($info[1])x$($info[2])";Ready_ms=$readyMs;Status=$(if($passed){"PASS"}else{"RUNNING"});Wall_ms=$wallMs;
        Active_ms=$ms;Polls=$probe;CanvasSamples=$canvas;Count=$count;Mask=$mask;ShoreAt=$met;
        All15_ms=$targetMs;CompletedIds=($completed -join ',');NewIds=($new -join ',')
    }
}
Test-WatchRequirement (($links | Sort-Object -Unique).Count -eq 8) 'Unexpected process sharing'
if($Final){
    $exits=Get-Content 'exitcodes.txt' -Encoding utf8
    Test-WatchRequirement ($exits.Count -eq 8) 'Missing exitcodes'
    foreach($code in $links){
        Test-WatchRequirement ([bool]($exits -match " pid=$code exit=0 ")) "Abnormal exit of process $code"
    }
    $checks | Export-Csv 'completions.csv' -Encoding utf8
    $results | ConvertTo-Json -Depth 4 | Set-Content -LiteralPath 'metrics.json' -Encoding utf8
}
$results | Format-Table Viewport,Status,Wall_ms,Active_ms,Polls,CanvasSamples,Count,Mask,All15_ms,NewIds -AutoSize
