# GymLog

Personal offline-first Android workout tracker built with **React + TypeScript + Vite + Three.js + Tailwind CSS + Capacitor**.

## Features
- **Interactive 360° 3D Muscle Model (`510 KB` Meshopt GLB):** 29 individually clickable detailed anatomical muscles (`Biceps Long Head`, `Biceps Short Head`, `Brachialis`, `Front / Lateral / Rear Delts`, `Triceps Long / Lateral / Medial Head`, `Upper / Mid-Lower Chest`, `Upper / Mid / Lower Traps`, `Lats`, `Lower Back`, `Upper / Lower Abs`, `Obliques`, `Outer / Front / Inner Quads (VMO)`, `Inner Thighs`, `Glutes`, `Side Glutes`, `Hamstrings`, `Upper / Lower Calves`, `Forearms`), color-coded by how recently each muscle was trained (`0–1d`, `2–3d`, `4–6d`, `7d+`).
- **Quick Log with Auto-Muscle Detection:** Type an exercise like `face pulls` or `hammer curls` to automatically detect its primary and secondary muscles, create the exercise if needed, log sets/reps/kg, and rotate the 3D body directly to the trained muscles.
- **Custom Exercise Mapping:** Tap any muscle on the 3D model to view, add, edit, or delete your own exercises, with **1 primary muscle** and **optional secondary muscles**.
- **Workout Logging (kg) & History:** Log sets, reps, and weights in **kg** by date and review past sessions **By Date** or **By Exercise**.
- **100% Local Offline Storage:** Stored locally on-device (IndexedDB + `localStorage` mirror) with no login or internet required.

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

## Building & Updating the Android APK
```powershell
# Build web bundle, sync Capacitor, and compile APK in one command
npm run apk

# Same as above + install update over USB (preserves saved workouts)
npm run apk:install
```
The compiled APK is output to:
`android\app\build\outputs\apk\debug\app-debug.apk`

## 3D Model Attribution
The 3D anatomical muscle mesh (`public/muscle-body.glb`) is derived and optimized from **Charleeh/ecorche** (Z-Anatomy & BodyParts3D) under **CC BY-SA 4.0**. See [ATTRIBUTION.md](./ATTRIBUTION.md) for full credit details.
