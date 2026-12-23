# GymLog

**Train with anatomical precision. See every muscle you actually stimulated — and every weak link you missed.**

GymLog is a personal, local-first Android workout tracker built around a real-time 360° anatomical muscle model. Instead of burying your training inside generic spreadsheets or vague *"Arms / Back / Legs"* buckets, GymLog turns every working set into a live visual map of recovery, stimulus, and progressive overload.

---

## Why GymLog Exists

Most workout apps treat your body like a checklist of broad body parts — and worse, inflate your volume by crediting every passive stabilizer involved in a movement.

- Log **Face Pulls** in a typical tracker and it tells you your traps, rhomboids, and biceps were trained — when only your **Rear Delts** took real hypertrophic stimulus.
- Log **"Biceps"** for a month and your app has no idea whether you hammered the **Long Head**, **Short Head**, or **Brachialis**.
- Finish a session in a basement gym with dead signal and half of today's fitness apps hang on a cloud sync spinner.

GymLog eliminates all three.

---

## Key Capabilities

### 360° Interactive Anatomical Heatmap — 29 Distinct Muscles
Orbit, zoom, and tap directly on a sculpted 3D physique with regional muscle resolution rather than blunt muscle groups. Every muscle dynamically shifts color by training recency so your next session's priorities are obvious in a single glance:

| Recency Window | Status | What It Tells You |
| :--- | :--- | :--- |
| **0–1 days** | Peak Fatigue | Freshly stimulated — let it recover |
| **2–3 days** | Recovering | Still repairing from recent working sets |
| **4–6 days** | Primed | Recovered and ready for your next overload session |
| **7+ days** | Undertrained | Cold — lagging or overdue for direct volume |

Jump cleanly between **3/4**, **Front**, **Side**, **Back**, **Upper**, **Arms**, and **Legs** viewpoints, or tap any individual muscle to inspect its mapped exercises and training history.

### Stimulus-Accurate Auto-Mapping
GymLog's built-in exercise intelligence maps movements strictly to muscles receiving **meaningful mechanical tension** — deliberately filtering out mild stabilizers so your heatmap stays honest.

- **Face Pulls** → `Rear Delts` (no phantom trap or bicep credit)
- **Hammer Curls** → `Brachialis` + `Forearms` (both take heavy working load)
- **Incline Dumbbell Press** → `Upper Chest` + `Front Delts` + `Mid & Lower Chest`

Need your own variation? Every exercise supports full custom primary and secondary muscle overrides that GymLog remembers on every future session.

### Zero-Friction Quick Log
Logging between sets should take seconds, not break your rest timer:
1. Open **Quick Log** and type any movement.
2. Target muscles are inferred automatically in real time — offline.
3. Log sets, reps, and working weight (**kg**), pre-populated from your previous session so you immediately know the numbers to beat.
4. Save — and watch the 3D model smoothly rotate to highlight the exact muscles you just trained.

### Progressive Overload, Two Ways
Switch seamlessly between:
- **By Date** — audit your weekly split, total volume, and session density at a glance.
- **By Exercise** — track load and rep progression movement by movement, with quick one-tap re-logging and inline edits.

### Carbon Volt Interface
Designed for harsh overhead gym lighting and dim corners alike: deep neutral carbon surfaces paired with high-visibility **Volt Lime** focal accents, uncluttered thumb-first ergonomics, and crisp visual hierarchy that never competes with the 3D muscle heatmap.

### 100% Local-First & Private
No sign-ups. No paywalls. No telemetry. No internet dependency. Your entire training log lives exclusively on your phone with instant zero-latency startup — whether you're in a commercial gym, a home garage, or airplane mode.

---

## Full 29-Muscle Resolution

| Region | Tracked Muscles |
| :--- | :--- |
| **Chest** | Upper Chest (Clavicular) · Mid & Lower Chest (Sternal & Costal) |
| **Shoulders** | Front Delts · Lateral Delts · Rear Delts |
| **Biceps & Forearms** | Biceps Long Head · Biceps Short Head · Brachialis · Forearms |
| **Triceps** | Triceps Long Head · Triceps Lateral Head · Triceps Medial Head |
| **Back** | Upper Traps · Mid Traps & Rhomboids · Lower Traps · Lats · Lower Back |
| **Core** | Upper Abs · Lower Abs · Obliques |
| **Legs** | Outer Quads · Front Quads · Inner Quads (VMO) · Inner Thighs · Glutes · Side Glutes · Hamstrings · Upper Calves · Lower Calves |

---

## Technical Details

### Stack
- **UI & Build:** React 19, TypeScript 5.8, Vite 6, Tailwind CSS 3, Lucide icons
- **3D Rendering:** Three.js (`GLTFLoader` + `MeshoptDecoder`), real-time WebGL PBR materials, raycast muscle picking, and damped spherical camera orbit/focus presets
- **Mobile Runtime:** Capacitor 7 Android wrapper (`applicationId: com.personal.musclelog`, dark `#09090B` WebView background)
- **Persistence:** Offline-first IndexedDB (`musclelog_db`) with synchronous `localStorage` (`musclelog_state_v1`) mirror — zero network requests at runtime

### 3D Asset & Exercise Engine
- **Model (`public/muscle-body.glb`, ~512 KB):** Meshopt-compressed GLB with 29 individually addressable anatomical sub-meshes dynamically tinted by training recency (`0–1d`, `2–3d`, `4–6d`, `7d+`).
- **Auto-Matcher (`src/data/exerciseMatcher.ts`):** Client-side alias and keyword matcher mapping exercises strictly to primary and meaningful secondary muscles (mild stabilizers excluded).

### Project Layout
- `src/components/` — 3D stage (`MuscleMap3D.tsx`), Quick Log, exercise/set modals, muscle detail sheet, and History/Exercises tabs
- `src/data/` — 29-muscle taxonomy, recency palette, and offline exercise matcher
- `src/utils/` — IndexedDB + `localStorage` persistence and date/recency helpers
- `public/` — `muscle-body.glb`, PWA manifest, and Carbon Volt app icon
- `scripts/build-apk.ps1` — One-command build, Capacitor sync, Gradle compile, and optional ADB install

### Local Development & Android Build

```powershell
# Start local dev server
npm run dev

# Type-check and build production web bundle
npm run build

# Build web bundle, sync Capacitor Android, and compile debug APK
npm run apk

# Build and install update over USB via ADB (preserves saved workout data)
npm run apk:install
```

Compiled APK output: `android\app\build\outputs\apk\debug\app-debug.apk`

---

## Attribution
The 3D anatomical physique (`public/muscle-body.glb`) is adapted from **Charleeh/ecorche** (Z-Anatomy & BodyParts3D) under **CC BY-SA 4.0**. See [ATTRIBUTION.md](./ATTRIBUTION.md) for full details.
