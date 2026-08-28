$ErrorActionPreference = "Stop"

$version = "0.1.0"
$tag = "v$version"
$repo = "mystic-solis/market-updater-test"

# Read signature
$sig = Get-Content "test.zip.sig" -Raw

# Create update.json
$updateJson = @{
    version = $version
    platforms = @{
        "windows-x86_64" = @{
            signature = $sig.Trim()
            url = "https://github.com/$repo/releases/download/$tag/market-updater-test_${version}_x64-setup.zip"
        }
    }
} | ConvertTo-Json -Depth 10

$updateJson | Out-File -Encoding utf8 "update.json"
Write-Host "Created update.json"
Get-Content "update.json"
