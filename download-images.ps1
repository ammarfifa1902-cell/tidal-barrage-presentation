$ErrorActionPreference = 'Stop'

$projectRoot = Split-Path -Parent $MyInvocation.MyCommand.Path
$assetDirectory = Join-Path $projectRoot 'assets'
$stagingDirectory = Join-Path $assetDirectory '.download-staging'
if (Test-Path -LiteralPath $stagingDirectory) {
    throw "A previous staging folder exists at $stagingDirectory. Inspect it before retrying."
}
New-Item -ItemType Directory -Force -Path $assetDirectory | Out-Null
New-Item -ItemType Directory -Path $stagingDirectory | Out-Null

$images = @(
    @{
        Name = 'rance-barrage.jpg'
        Url = 'https://upload.wikimedia.org/wikipedia/commons/e/eb/Barrage_de_la_Rance.jpg'
    },
    @{
        Name = 'turbine-runner.jpg'
        Url = 'https://upload.wikimedia.org/wikipedia/commons/4/46/Worker_inside_a_hydraulic_turbine_runner.jpg'
    },
    @{
        Name = 'generator-hall.jpg'
        Url = 'https://upload.wikimedia.org/wikipedia/commons/d/d8/Turbo-generators_in_a_hydro-electric_power_station_%28AM_75745-1%29.jpg'
    }
)

try {
    foreach ($image in $images) {
        $stagedFile = Join-Path $stagingDirectory $image.Name
        Invoke-WebRequest -Uri $image.Url -OutFile $stagedFile -TimeoutSec 60
        $bytes = [IO.File]::ReadAllBytes($stagedFile)
        if ($bytes.Length -lt 4 -or $bytes[0] -ne 0xFF -or $bytes[1] -ne 0xD8) {
            throw "Downloaded file did not have a JPEG signature: $($image.Name)"
        }
    }

    foreach ($image in $images) {
        $destination = Join-Path $assetDirectory $image.Name
        if (Test-Path -LiteralPath $destination) {
            throw "Refusing to overwrite an existing image: $destination"
        }
    }

    foreach ($image in $images) {
        Move-Item -LiteralPath (Join-Path $stagingDirectory $image.Name) -Destination (Join-Path $assetDirectory $image.Name)
    }

    $htmlPath = Join-Path $projectRoot 'index.html'
    $cssPath = Join-Path $projectRoot 'styles.css'
    $creditsPath = Join-Path $projectRoot 'IMAGE-CREDITS.md'
    $html = [IO.File]::ReadAllText($htmlPath)
    $css = [IO.File]::ReadAllText($cssPath)
    $credits = [IO.File]::ReadAllText($creditsPath)
    $html = $html.Replace($images[0].Url, 'assets/rance-barrage.jpg')
    $html = $html.Replace($images[1].Url, 'assets/turbine-runner.jpg')
    $html = $html.Replace($images[2].Url, 'assets/generator-hall.jpg')
    $css = $css.Replace($images[0].Url, 'assets/rance-barrage.jpg')
    $status = 'Initially, the presentation references image files hosted by Wikimedia Commons; they have not been verified as locally cached assets. Run `download-images.ps1` with internet access to download JPEG copies into `assets/` and switch the presentation to those local files. The file pages linked below remain the authoritative attribution and licence records.'
    $credits = $credits.Replace($status, 'The three credited JPEG photographs have been downloaded and signature-checked into `assets/` by `download-images.ps1`. The presentation now points to local copies. The linked file pages remain the authoritative attribution and licence records.')
    $encoding = New-Object System.Text.UTF8Encoding($false)
    [IO.File]::WriteAllText($htmlPath, $html, $encoding)
    [IO.File]::WriteAllText($cssPath, $css, $encoding)
    [IO.File]::WriteAllText($creditsPath, $credits, $encoding)
    Remove-Item -LiteralPath $stagingDirectory -Force
    Write-Host 'Downloaded all three JPEGs, verified their file signatures, and updated the presentation to use local assets.'
}
catch {
    if (Test-Path -LiteralPath $stagingDirectory) {
        foreach ($image in $images) {
            $stagedFile = Join-Path $stagingDirectory $image.Name
            if (Test-Path -LiteralPath $stagedFile) {
                Remove-Item -LiteralPath $stagedFile -Force
            }
        }
        Remove-Item -LiteralPath $stagingDirectory -Force
    }
    Write-Error "Image download did not complete. The presentation was not switched to local paths. Details: $($_.Exception.Message)"
    throw
}
