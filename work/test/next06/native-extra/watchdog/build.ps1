param([switch]$Test, [string]$Html = '', [switch]$WithSource)

$ErrorActionPreference = 'Stop'
$version = '1.0.4402.50'
$hash = 'CE932A5FC2E49A050839434EEC3D31F8FF0B7CB8E2FFCC79CB541B256F4B1F2B'
$sdk = "microsoft.web.webview2.$version.nupkg"
$compiler = Join-Path $env:WINDIR 'Microsoft.NET\Framework64\v4.0.30319\csc.exe'
if (-not (Test-Path -LiteralPath $compiler)) { throw 'Missing .NET Framework x64 compiler.' }

Push-Location -LiteralPath $PSScriptRoot
try {
    foreach ($folder in 'dist', 'cache') {
        New-Item -ItemType Directory -Force -Path $folder | Out-Null
    }
    $pkg = Join-Path $PSScriptRoot "cache\$sdk"
    if (-not (Test-Path -LiteralPath $pkg)) {
        Invoke-WebRequest "https://api.nuget.org/v3-flatcontainer/microsoft.web.webview2/$version/$sdk" -UseBasicParsing -OutFile $pkg
    }
    if ((Get-FileHash -LiteralPath $pkg -Algorithm SHA256).Hash -ne $hash) {
        throw 'Package hash did not match. Nothing was extracted.'
    }
    Add-Type -AssemblyName System.IO.Compression.FileSystem
    $zip = [IO.Compression.ZipFile]::OpenRead($pkg)
    $files = @{
        'lib/net462/Microsoft.Web.WebView2.Core.dll' = 'Microsoft.Web.WebView2.Core.dll'
        'runtimes/win-x64/native/WebView2Loader.dll' = 'WebView2Loader.dll'
        'LICENSE.txt' = 'WebView2-LICENSE.txt'
        'NOTICE.txt' = 'WebView2-NOTICE.txt'
    }
    try {
        foreach ($entry in $files.Keys) {
            $dest = Join-Path $PSScriptRoot ('dist\' + $files[$entry])
            [IO.Compression.ZipFileExtensions]::ExtractToFile($zip.GetEntry($entry), $dest, $true)
        }
    } finally { $zip.Dispose() }
    $common = @('/nologo','/platform:x64','/optimize+','/warnaserror+','/codepage:65001',
        '/win32manifest:app.manifest','/win32icon:Raeveoen.ico',
        '/r:System.Windows.Forms.dll','/r:System.Drawing.dll','/r:dist\Microsoft.Web.WebView2.Core.dll')
    & $compiler @common /target:winexe /out:dist\Raeveoen.scr Raeveoen.cs
    if ($LASTEXITCODE) { throw 'Host build failed.' }
    if ($Html) { Copy-Item -LiteralPath $Html -Destination dist\Raeveoen.html -Force }
    if ($WithSource) {
        New-Item -ItemType Directory -Force -Path dist\kilde | Out-Null
        foreach ($file in 'Raeveoen.cs','Raeveoen.ico','app.manifest','build.ps1','Smoke.cs','BUILD.md') {
            Copy-Item -LiteralPath $file -Destination dist\kilde -Force
        }
        $guide = if (Test-Path -LiteralPath 'Windows.txt') { 'Windows.txt' } else { '..\Windows.txt' }
        Copy-Item -LiteralPath $guide -Destination dist -Force
    }
    if ($Test) {
        New-Item -ItemType Directory -Path test -Force | Out-Null
        Copy-Item -LiteralPath 'dist\WebView2Loader.dll','dist\Microsoft.Web.WebView2.Core.dll' -Destination test
        & $compiler @common /target:exe /main:Raeveoen.Smoke /out:test\Smoke.exe Raeveoen.cs Smoke.cs
        if ($LASTEXITCODE) { throw 'Test build failed.' }
        & '.\test\Smoke.exe'
        if ($LASTEXITCODE) { throw 'Off-screen tests failed.' }
    }
} finally { Pop-Location }
