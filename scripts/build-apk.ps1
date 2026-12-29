param(
  [switch]$Release,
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

if ($Release) {
  $keystorePropsPath = Join-Path $rootDir 'android\keystore.properties'
  $hasEnvSigning = $env:GYMLOG_STORE_FILE -and $env:GYMLOG_STORE_PASSWORD -and $env:GYMLOG_KEY_ALIAS -and $env:GYMLOG_KEY_PASSWORD
  if (-not (Test-Path $keystorePropsPath) -and -not $hasEnvSigning) {
    Write-Host ""
    Write-Host "Release signing config not found." -ForegroundColor Yellow
    Write-Host "1. Generate a persistent keystore (keep it outside this repo and backed up):"
    Write-Host '   keytool -genkeypair -v -keystore "$HOME\gymlog-release.jks" -keyalg RSA -keysize 2048 -validity 10000 -alias gymlog'
    Write-Host "2. Copy android\keystore.properties.example to android\keystore.properties and fill in your keystore path/passwords."
    Write-Host ""
    exit 1
  }
}

Write-Host "==> Building web bundle & syncing Capacitor Android..." -ForegroundColor Cyan
npm run cap:sync
if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }

$gradleTask = if ($Release) { 'assembleRelease' } else { 'assembleDebug' }
$variantLabel = if ($Release) { 'release' } else { 'debug' }

Write-Host "==> Compiling Android $variantLabel APK with Gradle ($gradleTask)..." -ForegroundColor Cyan
Push-Location (Join-Path $rootDir 'android')
try {
  .\gradlew.bat $gradleTask
  if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
} finally {
  Pop-Location
}

if ($Release) {
  $rawApkPath = Join-Path $rootDir 'android\app\build\outputs\apk\release\app-release.apk'
  if (-not (Test-Path $rawApkPath)) {
    throw "Signed release APK not found at $rawApkPath. Check your keystore.properties configuration."
  }
  $pkgVersion = (Get-Content (Join-Path $rootDir 'package.json') -Raw | ConvertFrom-Json).version
  $apkPath = Join-Path $rootDir "android\app\build\outputs\apk\release\GymLog-v$pkgVersion.apk"
  Copy-Item -Path $rawApkPath -Destination $apkPath -Force
} else {
  $apkPath = Join-Path $rootDir 'android\app\build\outputs\apk\debug\app-debug.apk'
  if (-not (Test-Path $apkPath)) {
    throw "APK not found at $apkPath"
  }
}

$sizeMb = [Math]::Round((Get-Item $apkPath).Length / 1MB, 2)
$sha256 = (Get-FileHash -Path $apkPath -Algorithm SHA256).Hash.ToLowerInvariant()
Write-Host ""
Write-Host "APK ready ($sizeMb MB): $apkPath" -ForegroundColor Green
Write-Host "SHA-256: $sha256" -ForegroundColor DarkGray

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
