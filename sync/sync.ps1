# Homebase Dashboard - Windows Sync Script
#
# This script:
# 1. Watches bookmarks.json for changes
# 2. Auto-syncs to detected cloud folders (Dropbox, Google Drive, OneDrive)
#
# Usage:
#   powershell -ExecutionPolicy Bypass -File sync\sync.ps1
#
# Note: For the local server on Windows, use the Node.js version:
#   node sync\server.js

param(
    [int]$PollInterval = 5,
    [int]$Port = 12345
)

$ProjectRoot = Split-Path -Parent (Split-Path -Parent $MyInvocation.MyCommand.Path)
$WatchFile = Join-Path $ProjectRoot "bookmarks.json"

# Banner
Write-Host ""
Write-Host "================================================" -ForegroundColor Cyan
Write-Host "        Homebase Dashboard Sync (Windows)        " -ForegroundColor Cyan
Write-Host "================================================" -ForegroundColor Cyan
Write-Host ""

function Get-CloudFolders {
    $home = $env:USERPROFILE
    $cloudPaths = @{
        'Dropbox' = @(
            "$home\Dropbox",
            "$home\Dropbox (Personal)"
        )
        'Google Drive' = @(
            "$home\Google Drive",
            "$home\My Drive",
            "$home\GoogleDrive"
        )
        'OneDrive' = @(
            "$home\OneDrive",
            "$home\OneDrive - Personal"
        )
    }

    $found = @()
    foreach ($service in $cloudPaths.Keys) {
        foreach ($path in $cloudPaths[$service]) {
            if (Test-Path $path) {
                $found += @{ Service = $service; Path = $path }
                break
            }
        }
    }

    return $found
}

function Sync-ToCloud {
    param($Destinations)

    if (-not (Test-Path $WatchFile)) {
        Write-Host "Watch file not found: $WatchFile" -ForegroundColor Yellow
        return
    }

    $content = Get-Content $WatchFile -Raw
    $timestamp = Get-Date -Format "HH:mm:ss"

    foreach ($dest in $Destinations) {
        try {
            $destDir = Join-Path $dest.Path "homebase"
            $destFile = Join-Path $destDir "bookmarks.json"

            if (-not (Test-Path $destDir)) {
                New-Item -ItemType Directory -Path $destDir -Force | Out-Null
            }

            Set-Content -Path $destFile -Value $content -NoNewline
            Write-Host "[$timestamp] Synced to $($dest.Service)" -ForegroundColor Green
        }
        catch {
            Write-Host "[$timestamp] Error syncing to $($dest.Service): $_" -ForegroundColor Red
        }
    }
}

function Pull-FromCloud {
    param($Destinations)

    $localMtime = if (Test-Path $WatchFile) {
        (Get-Item $WatchFile).LastWriteTime
    } else {
        [DateTime]::MinValue
    }

    foreach ($dest in $Destinations) {
        $cloudFile = Join-Path $dest.Path "homebase\bookmarks.json"

        if (Test-Path $cloudFile) {
            $cloudMtime = (Get-Item $cloudFile).LastWriteTime

            if ($cloudMtime -gt $localMtime) {
                $content = Get-Content $cloudFile -Raw
                Set-Content -Path $WatchFile -Value $content -NoNewline
                Write-Host "Pulled latest bookmarks from $($dest.Service)" -ForegroundColor Cyan
                return $true
            }
        }
    }

    return $false
}

function Start-FileWatcher {
    param($Destinations)

    Write-Host "Watching $WatchFile for changes..." -ForegroundColor Gray
    Write-Host "Press Ctrl+C to stop" -ForegroundColor Gray
    Write-Host ""

    $lastMtime = if (Test-Path $WatchFile) {
        (Get-Item $WatchFile).LastWriteTime
    } else {
        [DateTime]::MinValue
    }

    try {
        while ($true) {
            Start-Sleep -Seconds $PollInterval

            if (Test-Path $WatchFile) {
                $currentMtime = (Get-Item $WatchFile).LastWriteTime

                if ($currentMtime -gt $lastMtime) {
                    $lastMtime = $currentMtime
                    Start-Sleep -Seconds 1  # Debounce
                    Sync-ToCloud -Destinations $Destinations
                }
            }
        }
    }
    catch {
        Write-Host "`nStopping..." -ForegroundColor Yellow
    }
}

# Main
$destinations = Get-CloudFolders

if ($destinations.Count -eq 0) {
    Write-Host "Cloud sync: No cloud folders detected" -ForegroundColor Yellow
    Write-Host "           Supported: Dropbox, Google Drive, OneDrive" -ForegroundColor Gray
} else {
    $services = ($destinations | ForEach-Object { $_.Service }) -join ", "
    Write-Host "Cloud sync: $services" -ForegroundColor Green

    # Pull latest from cloud
    Pull-FromCloud -Destinations $destinations | Out-Null
}

Write-Host ""
Write-Host "TIP: For a local web server, use Node.js:" -ForegroundColor Gray
Write-Host "     node sync\server.js" -ForegroundColor Gray
Write-Host ""

# Start watching
Start-FileWatcher -Destinations $destinations

Write-Host "Sync stopped. Goodbye!" -ForegroundColor Cyan
