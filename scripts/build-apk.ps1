param(
  [switch]$Install
)

$ErrorActionPreference = 'Stop'

$rootDir = Split-Path -Parent $PSScriptRoot
Set-Location $rootDir

# Prefer JDK 21 if installed locally
if (-not $env:JAVA_HOME -or -not (Test-Path "$env:JAVA_HOME\bin\java.exe")) {
  $candidates = @(
    'C:\Program Files\Java\jdk-21',
    'C:\Program Files\Android\Android Studio\jbr'
  )
  foreach ($c in $candidates) {
    if (Test-Path "$c\bin\java.exe") {
      $env:JAVA_HOME = $c
      break
    }
  }
}

if (-not $env:ANDROID_HOME) {
  $sdkDefault = Join-Path $env:LOCALAPPDATA 'Android\Sdk'
  if (Test-Path $sdkDefault) {
    $env:ANDROID_HOME = $sdkDefault
  }
}

Write-Host "==> Building web bundle & syncing Capacitor Android..." -ForegroundColor Cyan
npm run cap:sync
if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }

Write-Host "==> Compiling Android debug APK with Gradle..." -ForegroundColor Cyan
Push-Location (Join-Path $rootDir 'android')
try {
  .\gradlew.bat assembleDebug
  if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
} finally {
  Pop-Location
}

$apkPath = Join-Path $rootDir 'android\app\build\outputs\apk\debug\app-debug.apk'
if (-not (Test-Path $apkPath)) {
  throw "APK not found at $apkPath"
}

$sizeMb = [Math]::Round((Get-Item $apkPath).Length / 1MB, 2)
Write-Host ""
Write-Host "APK ready ($sizeMb MB): $apkPath" -ForegroundColor Green

if ($Install) {
  $adb = Join-Path $env:ANDROID_HOME 'platform-tools\adb.exe'
  if (-not (Test-Path $adb)) {
    throw "adb.exe not found at $adb"
  }
  Write-Host "==> Installing update onto connected Android phone (keeping saved workouts)..." -ForegroundColor Cyan
  & $adb install -r $apkPath
  if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
  Write-Host "Installed GymLog update successfully!" -ForegroundColor Green
}
