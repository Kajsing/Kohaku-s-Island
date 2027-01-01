param(
    [Parameter(Mandatory=$true)][string]$Html,
    [switch]$Test,
    [switch]$WithSource,
    [string]$SdkPackage = ''
)
$ErrorActionPreference = 'Stop'
$version = '1.0.4402.50'
$hash = 'CE932A5FC2E49A050839434EEC3D31F8FF0B7CB8E2FFCC79CB541B256F4B1F2B'
$sdk = "microsoft.web.webview2.$version.nupkg"
$compiler = Join-Path $env:WINDIR 'Microsoft.NET\Framework64\v4.0.30319\csc.exe'
if (-not (Test-Path -LiteralPath $compiler)) { throw 'Missing .NET Framework x64 compiler.' }
$page = (Resolve-Path -LiteralPath $Html).ProviderPath
if ($SdkPackage) { $pkg = (Resolve-Path -LiteralPath $SdkPackage).ProviderPath }
$hostCode = Join-Path $PSScriptRoot 'Kohakus-Island.cs'
$settingsCode = Join-Path $PSScriptRoot 'Settings.cs'
$smokeCode = Join-Path $PSScriptRoot 'Smoke.cs'
$build = Join-Path $PSScriptRoot 'obj'
New-Item -ItemType Directory -Force -Path $build | Out-Null
Push-Location -LiteralPath $build
try {
    New-Item -ItemType Directory -Force -Path dist | Out-Null
    if (-not $SdkPackage) {
        New-Item -ItemType Directory -Force -Path cache | Out-Null
        $pkg = Join-Path $build "cache\$sdk"
        if (-not (Test-Path -LiteralPath $pkg)) {
            Invoke-WebRequest "https://api.nuget.org/v3-flatcontainer/microsoft.web.webview2/$version/$sdk" -UseBasicParsing -OutFile $pkg
        }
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
            $dest = Join-Path $build ('dist\' + $files[$entry])
            [IO.Compression.ZipFileExtensions]::ExtractToFile($zip.GetEntry($entry), $dest, $true)
        }
    } finally { $zip.Dispose() }
    # Use the existing 128-pixel PNG in the icon as the settings portrait.
    # .NET Framework's Icon.ToBitmap misreads compressed icon frames.
    $icon = [IO.File]::ReadAllBytes((Join-Path $PSScriptRoot 'Kohakus-Island.ico'))
    $frame = $null
    for ($i=0; $i -lt [BitConverter]::ToUInt16($icon,4); $i++) {
        $entry = 6+16*$i
        if ($icon[$entry] -eq 128 -and $icon[$entry+1] -eq 128) {
            $length = [BitConverter]::ToInt32($icon,$entry+8)
            $offset = [BitConverter]::ToInt32($icon,$entry+12)
            $frame = New-Object byte[] $length
            [Array]::Copy($icon,$offset,$frame,0,$length)
            break
        }
    }
    if ($null -eq $frame) { throw 'The settings portrait is missing from the icon.' }
    [IO.File]::WriteAllBytes((Join-Path $build 'avatar.png'),$frame)
    $common = @('/nologo','/platform:x64','/optimize+','/warnaserror+','/codepage:65001',
        '/win32manifest:..\app.manifest','/win32icon:..\Kohakus-Island.ico','/resource:avatar.png,avatar.png',
        '/r:System.Windows.Forms.dll','/r:System.Drawing.dll','/r:dist\Microsoft.Web.WebView2.Core.dll')
    & $compiler @common /target:winexe /out:dist\Kohakus-Island.scr $hostCode $settingsCode
    if ($LASTEXITCODE) { throw 'Host build failed.' }
    $destPage = Join-Path $build 'dist\Kohakus-Island.html'
    if ($page -ne $destPage) { Copy-Item -LiteralPath $page -Destination $destPage -Force }
    if ($WithSource) {
        New-Item -ItemType Directory -Force -Path dist\source | Out-Null
        foreach ($file in 'Kohakus-Island.cs','Settings.cs','Kohakus-Island.ico','app.manifest','build.ps1','Smoke.cs','BUILD.md') {
            Copy-Item -LiteralPath (Join-Path $PSScriptRoot $file) -Destination dist\source -Force
        }
        $guide = if (Test-Path -LiteralPath '..\Windows.txt') { '..\Windows.txt' } else { '..\..\Windows.txt' }
        Copy-Item -LiteralPath $guide -Destination dist -Force
    }
    if ($Test) {
        New-Item -ItemType Directory -Path test -Force | Out-Null
        Copy-Item -LiteralPath 'dist\WebView2Loader.dll','dist\Microsoft.Web.WebView2.Core.dll' -Destination test
        & $compiler @common /target:exe /main:Raeveoen.Smoke /out:test\Smoke.exe $hostCode $settingsCode $smokeCode
        if ($LASTEXITCODE) { throw 'Test build failed.' }
        $folder = Join-Path $build 'test'
        $output = Join-Path $folder 'smoke.log'
        $errors = Join-Path $folder 'smoke.err'
        $check = Start-Process -FilePath (Join-Path $folder 'Smoke.exe') -WindowStyle Hidden -WorkingDirectory $folder -Wait -PassThru -RedirectStandardOutput $output -RedirectStandardError $errors
        Get-Content -LiteralPath $output
        if ($check.ExitCode -ne 0) {
            Get-Content -LiteralPath $errors
            throw 'Off-screen tests failed.'
        }
    }
} finally { Pop-Location }
