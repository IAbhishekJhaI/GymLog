<div align="center">

<img src="public/icon.svg" width="84" height="84" alt="GymLog icon" />

# GymLog

**Offline-first workout tracker with a real-time 360° 3D anatomical muscle heatmap.**

See every muscle you actually stimulated — and every weak link you missed — across 29 distinct anatomical regions.

[![Latest Release](https://img.shields.io/github/v/release/IAbhishekJhaI/GymLog?label=Download%20APK&color=A3E635&style=flat-square&labelColor=18181B)](https://github.com/IAbhishekJhaI/GymLog/releases/latest)
![Platform](https://img.shields.io/badge/Platform-Android%20%7C%20Web%20PWA-A3E635?style=flat-square&labelColor=18181B)
![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&labelColor=18181B)
![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178C6?style=flat-square&labelColor=18181B)
![Three.js](https://img.shields.io/badge/Three.js-WebGL%203D-FFFFFF?style=flat-square&labelColor=18181B)
![Capacitor](https://img.shields.io/badge/Capacitor-7%20%28Android%206%2B%29-119EFF?style=flat-square&labelColor=18181B)
![Storage](https://img.shields.io/badge/Data-100%25%20Local--First-10B981?style=flat-square&labelColor=18181B)

[Screenshots](#screenshots) · [Why GymLog](#why-gymlog) · [Features](#features) · [Recency Heatmap](#recency-heatmap) · [29-Muscle Map](#29-muscle-anatomical-coverage) · [Getting Started](#getting-started) · [Architecture](#architecture)

</div>

---

## Screenshots

<div align="center">

| 3D Muscle Heatmap | Muscle Detail & Suggestions | Quick Log & Auto-Detect | Workout History |
| :---: | :---: | :---: | :---: |
| <img src="docs/screenshots/body-map.png" width="200" alt="GymLog 3D anatomical muscle heatmap showing recency colors across 29 muscles" /> | <img src="docs/screenshots/muscle-detail.png" width="200" alt="Upper Chest detail sheet showing logged sets and recommended exercises" /> | <img src="docs/screenshots/quick-log.png" width="200" alt="Quick Log modal with live autocomplete, detected muscles, and last-session reference" /> | <img src="docs/screenshots/history.png" width="200" alt="Workout history view grouped by date with muscle tags and set breakdown" /> |

</div>

---

## Why GymLog

Most workout trackers either flatten your physique into coarse *"Arms / Back / Legs"* buckets or inflate training volume by crediting every passive stabilizer in a movement:

- **No stabilizer inflation:** Log *Face Pulls* in a typical tracker and it credits traps, rhomboids, and biceps — when only your **Rear Delts** took real hypertrophic tension.
- **No blind spots inside muscle groups:** Tracking *"Biceps"* or *"Quads"* for a month hides whether you trained **Brachialis**, **Biceps Long Head**, **VMO**, or **Soleus**.
- **No signal, no problem:** Zero accounts, zero subscriptions, zero cloud sync spinners — built to open instantly in a basement gym or airplane mode.

---

## Features

### 360° Interactive 3D Muscle Heatmap
- **Real-time WebGL physique:** Orbit, pinch-to-zoom, and tap directly on a ~512 KB Meshopt-compressed 3D anatomical model with **29 individually pickable muscles**.
- **7 smooth camera presets:** Snap between **3/4**, **Front**, **Side**, **Back**, **Upper**, **Arms**, and **Legs** with damped spherical camera transitions.
- **Battery-friendly rendering:** Renders on demand and automatically pauses when switching tabs or opening modals.

### Stimulus-Accurate Exercise Engine (159 Built-in Movements)
- **Offline auto-mapping:** Type any exercise name or common gym shorthand (`incline db press`, `rdl`, `ez bar curl`) to match against **159 built-in exercises** plus keyword fallback rules.
- **Honest targeting:** Mappings strictly credit muscles receiving meaningful mechanical tension — mild stabilizers are intentionally excluded:
  - **Face Pulls** → `Rear Delts`
  - **Hammer Curls** → `Brachialis` + `Forearms`
  - **Incline Dumbbell Press** → `Upper Chest` + `Front Delts` + `Mid & Lower Chest`
- **Custom overrides:** Edit primary and secondary muscles for any movement; GymLog remembers your mapping on every future session.

### Tap-a-Muscle Discovery & Zero-Friction Logging
- **Muscle Detail Sheet:** Tap any muscle on the 3D body (or from the filterable 29-muscle directory) to inspect recency, **7-day set volume**, your saved movements, secondary overlaps, and **curated recommended exercises** with one-tap add or direct log.
- **Thumb-zone Quick Log:** One-tap floating action button with live autocomplete, bodyweight (`BW`) or `kg` set entry, and optional session notes.
- **Last-session references:** Automatically displays your previous session's sets and pre-fills set-by-set placeholders so you always know the exact weight and reps to beat.
- **Visual confirmation:** Saving a Quick Log smoothly orbits the 3D body to face the primary muscle you just trained.

### Two-Way Training History
- **By Date:** Audit daily sessions, targeted muscles, sets, and notes chronologically.
- **By Exercise:** Track movement-by-movement progression with automatic **total session volume (`kg`)** and inline log editing.

### Mobile-First Ergonomics & Local-First Privacy
- **Carbon Volt theme:** Deep neutral carbon (`#09090B`) surfaces with high-contrast Volt Lime (`#A3E635`) focal controls that never compete with the 3D heatmap.
- **Native Android feel:** Hardware/gesture back button cleanly dismisses modals, detail sheets, and secondary tabs layer by layer.
- **100% on-device persistence:** Saved to IndexedDB (`musclelog_db`) with a synchronous `localStorage` mirror (`musclelog_state_v1`) and automatic schema migration. Zero network requests at runtime.

---

## Recency Heatmap

Every muscle dynamically shifts color on the 3D body based on days since its last logged working set:

| Window | Color | Status | Training Signal |
| :--- | :--- | :--- | :--- |
| **0–1 days** | `#F97316` Orange | **Peak Fatigue** | Freshly stimulated — prioritize recovery |
| **2–3 days** | `#EAB308` Yellow | **Recovering** | Repairing from recent working sets |
| **4–6 days** | `#10B981` Emerald | **Primed** | Recovered and ready for progressive overload |
| **7+ days / None** | `#475569` Slate | **Undertrained** | Cold — lagging or overdue for direct volume |

---

## 29-Muscle Anatomical Coverage

| Region | Tracked Muscles |
| :--- | :--- |
| **Chest (2)** | Upper Chest (Clavicular) · Mid & Lower Chest (Sternal & Costal) |
| **Shoulders (3)** | Front Delts · Lateral Delts · Rear Delts |
| **Biceps & Forearms (4)** | Biceps Long Head · Biceps Short Head · Brachialis · Forearms |
| **Triceps (3)** | Triceps Long Head · Triceps Lateral Head · Triceps Medial Head |
| **Back (5)** | Upper Traps · Mid Traps & Rhomboids · Lower Traps · Lats · Lower Back |
| **Core (3)** | Upper Abs · Lower Abs · Obliques |
| **Legs (9)** | Outer Quads (Vastus Lateralis) · Front Quads (Rectus Femoris) · Inner Quads (VMO) · Inner Thighs (Adductors) · Glutes (Maximus) · Side Glutes (Medius) · Hamstrings · Upper Calves (Gastrocnemius) · Lower Calves (Soleus) |

---

## Getting Started

### Download Android APK

Download the latest signed APK directly from **[GitHub Releases](https://github.com/IAbhishekJhaI/GymLog/releases/latest)** (requires Android 6.0+ / API 23+). Open the downloaded `.apk` on your phone and allow installation from your browser/file manager if prompted.

### Prerequisites (Build from Source)
- **Web / PWA:** Node.js 18+ and npm
- **Android APK (optional):** JDK 21 (or Android Studio bundled JBR) and Android SDK (API 35 / Android `minSdk 23+`)

### Run Locally (Web)

```bash
git clone https://github.com/IAbhishekJhaI/GymLog.git
cd GymLog
npm install
npm run dev
```

Open the local or network URL printed by Vite (bound with `--host` for easy mobile LAN testing).

### Build Production Web Bundle

```bash
npm run build
npm run preview
```

### Build & Install Android APK

On Windows PowerShell, `scripts/build-apk.ps1` auto-detects JDK 21 and the local Android SDK, builds the web bundle, syncs Capacitor, and compiles a debug APK:

```powershell
# Build web bundle, sync Capacitor Android, and compile debug APK
npm run apk

# Build and install debug update over USB via ADB (preserves saved workout data)
npm run apk:install

# Build signed release APK for GitHub Releases (outputs GymLog-v<version>.apk + SHA-256)
npm run apk:release
```

For signed release builds, generate a keystore once (keep it outside this repo and backed up) and copy [android/keystore.properties.example](android/keystore.properties.example) to `android/keystore.properties` (gitignored).

On macOS / Linux (or manual Capacitor workflow):

```bash
npm run cap:sync
cd android && ./gradlew assembleDebug    # or ./gradlew assembleRelease
```

Compiled APK outputs:
- Debug: `android/app/build/outputs/apk/debug/app-debug.apk`
- Release: `android/app/build/outputs/apk/release/GymLog-v<version>.apk`

---

## Architecture

### Tech Stack

| Layer | Technology |
| :--- | :--- |
| **Frontend** | React 19, TypeScript 5.8, Vite 6, Tailwind CSS 3, Lucide Icons |
| **3D Engine** | Three.js (`GLTFLoader`, `MeshoptDecoder`, `OrbitControls`, PBR materials, raycasting) |
| **Mobile Wrapper** | Capacitor 7 Android (`applicationId: com.personal.musclelog`, `minSdk 23`, `targetSdk 35`) |
| **Persistence** | IndexedDB (`musclelog_db`) + `localStorage` (`musclelog_state_v1`) mirror |

### Project Structure

```text
GymLog/
├── public/
│   ├── muscle-body.glb        # Meshopt-compressed 3D anatomy (~512 KB, 29 muscle meshes)
│   ├── icon.svg               # Carbon Volt grid-locked geometric dumbbell icon
│   └── manifest.webmanifest   # Standalone PWA manifest
├── src/
│   ├── App.tsx                # Root state, tab shell, Android back-gesture history sync
│   ├── types.ts               # Core muscle, exercise, log, and recency types
│   ├── components/
│   │   ├── MuscleMap3D.tsx        # Three.js scene, camera presets, raycast picking, on-demand RAF
│   │   ├── MuscleDetailSheet.tsx  # Per-muscle recency, saved/recommended/secondary exercises
│   │   ├── QuickLogModal.tsx      # Auto-detecting logger with autocomplete & last-session refs
│   │   ├── LogWorkoutModal.tsx    # Set/rep/kg logger and log editor
│   │   ├── ExerciseModal.tsx      # Custom exercise & primary/secondary muscle editor
│   │   ├── ExercisesTab.tsx       # Searchable, filterable personal exercise library
│   │   └── HistoryTab.tsx         # By-Date & By-Exercise workout history with volume stats
│   ├── data/
│   │   ├── muscles.ts             # 29-muscle taxonomy, camera focus targets, recency palette
│   │   ├── exerciseMatcher.ts     # 159-exercise library, aliases, and keyword fallback matcher
│   │   └── storage.ts             # IndexedDB + localStorage persistence & legacy ID migration
│   └── utils/
│       └── recency.ts             # Recency window calculations, 7-day set counts, date formatting
├── scripts/
│   └── build-apk.ps1          # One-command build, Capacitor sync, Gradle APK & ADB install
└── android/                   # Capacitor Android project
```

---

## Attribution

The 3D anatomical model (`public/muscle-body.glb`) is adapted from **[Charleeh/ecorche](https://github.com/Charleeh/ecorche)** (derived from **Z-Anatomy** and **BodyParts3D**) under **CC BY-SA 4.0**. See [ATTRIBUTION.md](./ATTRIBUTION.md) for full dataset sources, modifications, and license details.

> *Note: The anatomical model is intended for workout visualization only and is not a medical reference.*
