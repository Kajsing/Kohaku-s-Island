param([switch]$Ordered)
$ErrorActionPreference = 'Stop'
Set-Location -LiteralPath $PSScriptRoot
$kind=if($Ordered){'ordered'}else{'native'}
if((Get-FileHash -LiteralPath '.\Raeveoen.html').Hash -ne (Get-Content -LiteralPath '.\preview.sha256').Split(' ')[0]){throw 'Wrong preview'}
$env:TEMP=$env:TMP=(New-Item -ItemType Directory -Force -Path ".\tmp-$kind").FullName
$compiler=Join-Path $env:WINDIR 'Microsoft.NET\Framework64\v4.0.30319\csc.exe'
$exe=Join-Path $PSScriptRoot "Watch-$kind.exe"
$code='Raeveoen.cs'
if($Ordered){
    # Test-only duplicate of the host, same document and restrictions but use viewer URL.
    $code='ViewerTestHost.cs'
    (Get-Content 'Raeveoen.cs' -Raw -Encoding UTF8).Replace('internal const string Url = Document + "#saver";','internal const string Url = Document;') | Set-Content -NoNewline -Encoding utf8 -LiteralPath $code
}
& $compiler /nologo /target:winexe /main:Raeveoen.Watch /platform:x64 /optimize+ /warnaserror+ /codepage:65001 /win32manifest:app.manifest /r:System.Windows.Forms.dll /r:System.Drawing.dll /r:Microsoft.Web.WebView2.Core.dll "/out:$exe" $code Watch.cs
if($LASTEXITCODE){throw 'Compilation failed'}
foreach($ratio in 16,32) {
    $dir=New-Item -ItemType Directory -Path ("run-{0}-{1}-{2}" -f $kind,$ratio,[datetime]::UtcNow.ToString("HHmmssfff"))
    $env:TEMP=$env:TMP=(New-Item -ItemType Directory -Path "$($dir.FullName)\tmp").FullName
    $p=Start-Process -FilePath $exe -ArgumentList "$kind $ratio" -WindowStyle Hidden -WorkingDirectory $dir.FullName -PassThru
    "$($p.Id) $($dir.Name)" | Add-Content -LiteralPath 'processes.txt' -Encoding utf8
    Write-Output "$($p.Id) $($dir.Name)"
}
