param(
    [ValidateRange(1, 2147483)] [int]$Seconds = 30,
    [switch]$Background
)
$ErrorActionPreference = 'Stop'
$src = (Resolve-Path -LiteralPath (Join-Path $PSScriptRoot '..\..\..\..\windows06')).Path
$dist = Join-Path $src 'dist'
$compiler = Join-Path $env:WINDIR 'Microsoft.NET\Framework64\v4.0.30319\csc.exe'
$exe = Join-Path $PSScriptRoot 'LongRun.exe'
if (Test-Path -LiteralPath "$PSScriptRoot\stop.txt") { throw 'Existing stop.txt in the longrun directory.' }
foreach ($lib in 'Microsoft.Web.WebView2.Core.dll', 'WebView2Loader.dll') {
    Copy-Item -LiteralPath (Join-Path $dist $lib) -Destination $PSScriptRoot -Force
}
& $compiler /nologo /target:winexe /main:Raeveoen.LongRun /platform:x64 /optimize+ /warnaserror+ /codepage:65001 "/win32manifest:$src\app.manifest" /r:System.Windows.Forms.dll /r:System.Drawing.dll "/r:$PSScriptRoot\Microsoft.Web.WebView2.Core.dll" "/out:$exe" "$src\Raeveoen.cs" "$PSScriptRoot\LongRun.cs"
if ($LASTEXITCODE) { throw 'LongRun compilation failed.' }
$dir = Join-Path $PSScriptRoot ([DateTime]::UtcNow.ToString("'run-'yyyyMMdd-HHmmssfff"))
New-Item -ItemType Directory -Path $dir | Out-Null
$log = Join-Path $dir 'run.log'
Set-Content -LiteralPath "$PSScriptRoot\latest.txt" -Value $log -Encoding UTF8
Get-FileHash -LiteralPath "$src\Raeveoen.cs", "$dist\Raeveoen.html" | ForEach-Object {
    Add-Content -LiteralPath $log -Value ("{0} {1}" -f (Split-Path -Leaf $_.Path), $_.Hash) -Encoding UTF8
}
$p = Start-Process -FilePath $exe -ArgumentList "$Seconds" -WindowStyle Hidden -WorkingDirectory $dir -PassThru
Write-Output ("Hidden WebView2 test PID {0} ({1} seconds), log {2}" -f $p.Id,$Seconds,$log)
if (!$Background) {
    $p.WaitForExit()
    Get-Content -LiteralPath $log
    if ($p.ExitCode -ne 0) { throw ("LongRun exited with code {0}" -f $p.ExitCode) }
}
