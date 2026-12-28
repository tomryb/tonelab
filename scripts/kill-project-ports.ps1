[CmdletBinding()]
param(
  [int[]]$Ports = @(3000, 4000)
)

$ErrorActionPreference = "Stop"
$projectRoot = (Resolve-Path (Join-Path $PSScriptRoot "..")).Path
$listeners = Get-NetTCPConnection -State Listen -ErrorAction SilentlyContinue |
  Where-Object { $Ports -contains $_.LocalPort }

$owners = $listeners | Select-Object -ExpandProperty OwningProcess -Unique
$stoppedProcesses = 0

foreach ($ownerId in $owners) {
  $process = Get-CimInstance Win32_Process -Filter "ProcessId = $ownerId" -ErrorAction SilentlyContinue

  if (-not $process) {
    continue
  }

  $commandLine = [string]$process.CommandLine
  $executablePath = [string]$process.ExecutablePath
  $ownerPorts = @(
    $listeners |
      Where-Object { $_.OwningProcess -eq $ownerId } |
      Select-Object -ExpandProperty LocalPort
  )
  $belongsToProject =
    $commandLine.IndexOf($projectRoot, [System.StringComparison]::OrdinalIgnoreCase) -ge 0 -or
    $executablePath.StartsWith($projectRoot, [System.StringComparison]::OrdinalIgnoreCase)
  $isKnownToneLabServer =
    (($ownerPorts -contains 3000) -and $commandLine -match "next(?:-server)?\b") -or
    (($ownerPorts -contains 4000) -and $commandLine -match "[\\/]?(?:src|dist)[\\/]server\.(?:js|ts)\b")

  if (-not ($belongsToProject -or $isKnownToneLabServer)) {
    Write-Warning "Skipped PID $ownerId because the listener is not a recognized ToneLab process."
    continue
  }

  Stop-Process -Id $ownerId -ErrorAction Stop
  $stoppedProcesses++
  Write-Host "Stopped ToneLab process PID $ownerId."
}

$docker = Get-Command docker -ErrorAction SilentlyContinue
$composeFile = Join-Path $projectRoot "infrastructure\docker\docker-compose.yml"

if ($docker) {
  $previousErrorActionPreference = $ErrorActionPreference
  $ErrorActionPreference = "Continue"
  & $docker.Source compose -f $composeFile stop db 2>$null | Out-Null
  $databaseStopped = $LASTEXITCODE -eq 0
  $ErrorActionPreference = $previousErrorActionPreference

  if ($databaseStopped) {
    Write-Host "Stopped the ToneLab database container."
  } else {
    Write-Warning "Could not stop the ToneLab database container. Docker Desktop may be unavailable."
  }
}

if ($stoppedProcesses -eq 0) {
  Write-Host "No ToneLab listeners were found on ports $($Ports -join ', ')."
}
