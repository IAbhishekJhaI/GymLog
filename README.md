# MuscleLog

Personal offline-first Android workout tracker built with **React + TypeScript + Vite + Tailwind CSS + Capacitor**.

## Features
- **Interactive Front & Back Muscle Map:** 16 major muscles with common names, color-coded by how recently each muscle was trained (`0–1d`, `2–3d`, `4–6d`, `7d+ / untrained`).
- **Custom Exercise Mapping:** Tap any muscle to view, add, edit, or delete your own exercises, with **1 primary muscle** and **optional secondary muscles**.
- **Workout Logging (kg):** Log sets, reps, and weights in **kg** by date, with optional notes.
- **History View:** Review past sessions **By Date** or **By Exercise** and edit any logged session.
- **100% Local Storage:** Stored locally on-device (IndexedDB + localStorage mirror) with no login or cloud required.

## Development Commands

```powershell
# Run in browser (local dev server)
npm run dev

# Production web build
npm run build

# Sync web build into Android Capacitor project
npm run cap:sync

# Open Android project in Android Studio
npm run cap:open
```

## Building the Android APK
From `android/`:
```powershell
.\gradlew.bat assembleDebug
```
The compiled APK is output to:
`android\app\build\outputs\apk\debug\app-debug.apk`
