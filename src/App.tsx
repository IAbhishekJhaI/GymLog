import { useEffect, useMemo, useState } from 'react';
import { Dumbbell, Eye, EyeOff, History, RotateCcw, RotateCw, Sparkles, User } from 'lucide-react';
import { ExerciseModal } from './components/ExerciseModal';
import { ExercisesTab } from './components/ExercisesTab';
import { HistoryTab } from './components/HistoryTab';
import { LogWorkoutModal } from './components/LogWorkoutModal';
import { MuscleDetailSheet } from './components/MuscleDetailSheet';
import { MuscleMap } from './components/MuscleMap';
import { QuickLogModal } from './components/QuickLogModal';
import { MUSCLE_GROUPS, MUSCLE_MAP, MUSCLES, RECENCY_STYLES } from './data/muscles';
import { createId, loadAppData, saveAppData } from './data/storage';
import type {
  AppData,
  BodyRegion,
  BodyView,
  Exercise,
  MuscleGroup,
  MuscleId,
  WorkoutLog,
  WorkoutSet,
} from './types';
import { computeMuscleRecency } from './utils/recency';

type Tab = 'map' | 'exercises' | 'history';

const ANGLE_ORDER: BodyView[] = ['front', 'right', 'back', 'left'];

const ANGLE_META: Record<BodyView, { label: string; deg: string }> = {
  front: { label: 'Front', deg: '0°' },
  right: { label: 'Right', deg: '90°' },
  back: { label: 'Back', deg: '180°' },
  left: { label: 'Left', deg: '270°' },
};

const REGION_OPTIONS: Array<{ id: BodyRegion; label: string }> = [
  { id: 'full', label: 'Full' },
  { id: 'upper', label: 'Upper' },
  { id: 'arms', label: 'Arms' },
  { id: 'legs', label: 'Legs' },
];

export default function App() {
  const [data, setData] = useState<AppData>({ exercises: [], logs: [] });
  const [loaded, setLoaded] = useState(false);

  const [activeTab, setActiveTab] = useState<Tab>('map');
  const [bodyView, setBodyView] = useState<BodyView>('front');
  const [bodyRegion, setBodyRegion] = useState<BodyRegion>('full');
  const [showLabels, setShowLabels] = useState(true);
  const [selectedMuscle, setSelectedMuscle] = useState<MuscleId | null>(null);
  const [selectedGroupFilter, setSelectedGroupFilter] = useState<MuscleGroup | 'All'>('All');

  // Modals
  const [quickLogOpen, setQuickLogOpen] = useState(false);

  const [exerciseModal, setExerciseModal] = useState<{
    open: boolean;
    initialPrimary?: MuscleId;
    editing?: Exercise | null;
  }>({ open: false });

  const [logModal, setLogModal] = useState<{
    open: boolean;
    exercise: Exercise | null;
    editingLog?: WorkoutLog | null;
  }>({ open: false, exercise: null });

  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    loadAppData().then((loadedData) => {
      if (active) {
        setData(loadedData);
        setLoaded(true);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!loaded) return;
    void saveAppData(data);
  }, [data, loaded]);

  const showToast = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => {
      setToast((curr) => (curr === msg ? null : curr));
    }, 2800);
  };

  const recencyByMuscle = useMemo(
    () => computeMuscleRecency(data.exercises, data.logs),
    [data.exercises, data.logs]
  );

  const exerciseCounts = useMemo(() => {
    const counts = {} as Record<MuscleId, number>;
    for (const m of MUSCLES) counts[m.id] = 0;
    for (const ex of data.exercises) {
      counts[ex.primaryMuscle] = (counts[ex.primaryMuscle] ?? 0) + 1;
    }
    return counts;
  }, [data.exercises]);

  const handleSaveExercise = (payload: {
    id?: string;
    name: string;
    primaryMuscle: MuscleId;
    secondaryMuscles: MuscleId[];
    notes?: string;
  }) => {
    setData((prev) => {
      if (payload.id) {
        return {
          ...prev,
          exercises: prev.exercises.map((e) =>
            e.id === payload.id
              ? {
                  ...e,
                  name: payload.name,
                  primaryMuscle: payload.primaryMuscle,
                  secondaryMuscles: payload.secondaryMuscles,
                  notes: payload.notes,
                }
              : e
          ),
        };
      }
      const created: Exercise = {
        id: createId('ex'),
        name: payload.name,
        primaryMuscle: payload.primaryMuscle,
        secondaryMuscles: payload.secondaryMuscles,
        notes: payload.notes,
        createdAt: new Date().toISOString(),
      };
      return {
        ...prev,
        exercises: [...prev.exercises, created],
      };
    });
    setExerciseModal({ open: false });
    showToast(payload.id ? 'Exercise updated' : `Added "${payload.name}"`);
  };

  const handleDeleteExercise = (exerciseId: string) => {
    setData((prev) => ({
      exercises: prev.exercises.filter((e) => e.id !== exerciseId),
      logs: prev.logs.filter((l) => l.exerciseId !== exerciseId),
    }));
    setExerciseModal({ open: false });
    showToast('Exercise deleted');
  };

  const handleSaveLog = (payload: {
    id?: string;
    exerciseId: string;
    date: string;
    sets: WorkoutSet[];
    notes?: string;
  }) => {
    setData((prev) => {
      if (payload.id) {
        return {
          ...prev,
          logs: prev.logs.map((l) =>
            l.id === payload.id
              ? {
                  ...l,
                  date: payload.date,
                  sets: payload.sets,
                  notes: payload.notes,
                }
              : l
          ),
        };
      }
      const created: WorkoutLog = {
        id: createId('log'),
        exerciseId: payload.exerciseId,
        date: payload.date,
        sets: payload.sets,
        notes: payload.notes,
        createdAt: new Date().toISOString(),
      };
      return {
        ...prev,
        logs: [created, ...prev.logs],
      };
    });
    const ex = data.exercises.find((e) => e.id === payload.exerciseId);
    setLogModal({ open: false, exercise: null });
    showToast(
      payload.id
        ? 'Workout updated'
        : `Logged ${payload.sets.length} ${payload.sets.length === 1 ? 'set' : 'sets'}${ex ? ` · ${ex.name}` : ''}`
    );
  };

  const handleSaveQuickLog = (payload: {
    exerciseName: string;
    existingExerciseId?: string;
    primaryMuscle: MuscleId;
    secondaryMuscles: MuscleId[];
    date: string;
    sets: WorkoutSet[];
    notes?: string;
  }) => {
    const nowIso = new Date().toISOString();
    let targetExerciseId = payload.existingExerciseId;

    setData((prev) => {
      let nextExercises = prev.exercises;
      if (!targetExerciseId) {
        // Double check by case-insensitive name in latest state
        const found = prev.exercises.find(
          (e) => e.name.trim().toLowerCase() === payload.exerciseName.toLowerCase()
        );
        if (found) {
          targetExerciseId = found.id;
        } else {
          const newEx: Exercise = {
            id: createId('ex'),
            name: payload.exerciseName,
            primaryMuscle: payload.primaryMuscle,
            secondaryMuscles: payload.secondaryMuscles,
            createdAt: nowIso,
          };
          targetExerciseId = newEx.id;
          nextExercises = [...prev.exercises, newEx];
        }
      }

      const newLog: WorkoutLog = {
        id: createId('log'),
        exerciseId: targetExerciseId,
        date: payload.date,
        sets: payload.sets,
        notes: payload.notes,
        createdAt: nowIso,
      };

      return {
        exercises: nextExercises,
        logs: [newLog, ...prev.logs],
      };
    });

    // Switch body map view automatically so user immediately sees their trained primary muscle light up!
    const primaryInfo = MUSCLE_MAP[payload.primaryMuscle];
    if (primaryInfo && !primaryInfo.views.includes(bodyView)) {
      setBodyView(primaryInfo.views[0]);
    }

    setQuickLogOpen(false);
    showToast(
      `Logged ${payload.exerciseName} → ${MUSCLE_MAP[payload.primaryMuscle].shortName}`
    );
  };

  const handleRotate = (direction: 'left' | 'right') => {
    setBodyView((curr) => {
      const idx = ANGLE_ORDER.indexOf(curr);
      const nextIdx =
        direction === 'right'
          ? (idx + 1) % ANGLE_ORDER.length
          : (idx - 1 + ANGLE_ORDER.length) % ANGLE_ORDER.length;
      return ANGLE_ORDER[nextIdx];
    });
  };

  const handleDeleteLog = (logId: string) => {
    setData((prev) => ({
      ...prev,
      logs: prev.logs.filter((l) => l.id !== logId),
    }));
    setLogModal({ open: false, exercise: null });
    showToast('Workout log deleted');
  };

  const trainedThisWeekCount = useMemo(() => {
    return MUSCLES.filter((m) => {
      const days = recencyByMuscle[m.id]?.daysAgo;
      return days !== null && days <= 6;
    }).length;
  }, [recencyByMuscle]);

  const visibleMuscleCards = useMemo(() => {
    if (selectedGroupFilter === 'All') return MUSCLES;
    return MUSCLES.filter((m) => m.group === selectedGroupFilter);
  }, [selectedGroupFilter]);

  return (
    <div className="min-h-full flex flex-col bg-[#0B0F17] text-[#F3F6FC] max-w-lg mx-auto relative">
      {/* Top App Bar */}
      <header className="sticky top-0 z-20 bg-[#0B0F17]/90 backdrop-blur-md border-b border-slate-800/80 px-4 pb-3 safe-top flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <span className="inline-flex items-center justify-center w-7 h-7 rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 shrink-0">
            <Dumbbell className="w-4 h-4" />
          </span>
          <div className="min-w-0">
            <h1 className="text-base font-extrabold tracking-tight text-white leading-none">
              MuscleLog
            </h1>
            <p className="text-[10px] font-medium text-slate-400 mt-0.5">
              {trainedThisWeekCount}/{MUSCLES.length} muscles hit (7d)
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setQuickLogOpen(true)}
          className="px-3 py-2 rounded-2xl bg-emerald-500 text-slate-950 font-bold text-xs flex items-center gap-1.5 shadow-md shadow-emerald-500/20 active:scale-95 shrink-0"
        >
          <Sparkles className="w-3.5 h-3.5" />
          Quick Log
        </button>
      </header>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto">
        {activeTab === 'map' && (
          <div className="px-4 pt-3 pb-24 space-y-3">
            {/* Controls: 4-Angle Switcher + Names toggle */}
            <div className="flex items-center justify-between gap-2">
              <div className="grid grid-cols-4 p-1 rounded-2xl bg-[#121826] border border-slate-800 flex-1">
                {ANGLE_ORDER.map((angle) => (
                  <button
                    key={angle}
                    type="button"
                    onClick={() => setBodyView(angle)}
                    className={`py-1.5 rounded-xl text-[11px] font-bold transition-colors ${
                      bodyView === angle ? 'bg-emerald-500 text-slate-950' : 'text-slate-400'
                    }`}
                  >
                    {ANGLE_META[angle].label}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => setShowLabels((v) => !v)}
                aria-label="Toggle muscle names"
                className="px-3 py-2 rounded-2xl bg-[#121826] border border-slate-800 text-xs font-semibold text-slate-300 flex items-center gap-1.5 active:scale-95 shrink-0"
              >
                {showLabels ? (
                  <Eye className="w-3.5 h-3.5 text-emerald-400" />
                ) : (
                  <EyeOff className="w-3.5 h-3.5 text-slate-500" />
                )}
                Names
              </button>
            </div>

            {/* Region Zoom Bar */}
            <div className="grid grid-cols-4 gap-1.5 p-1 rounded-2xl bg-[#121826] border border-slate-800/90">
              {REGION_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setBodyRegion(opt.id)}
                  className={`py-1.5 rounded-xl text-[11px] font-bold transition-colors ${
                    bodyRegion === opt.id
                      ? 'bg-slate-800 text-white border border-slate-700'
                      : 'text-slate-400'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            {/* Interactive Muscle Map Card */}
            <div className="rounded-3xl bg-[#111827]/75 border border-slate-800/80 px-1.5 pt-2 pb-3 relative">
              {/* Subtle top-bar rotation buttons + current angle indicator */}
              <div className="flex items-center justify-between px-2.5 pb-1">
                <button
                  type="button"
                  onClick={() => handleRotate('left')}
                  aria-label="Rotate body left"
                  className="px-2.5 py-1 rounded-xl bg-slate-900/90 border border-slate-800 text-[11px] font-semibold text-slate-300 flex items-center gap-1 active:scale-95"
                >
                  <RotateCcw className="w-3 h-3 text-emerald-400" />
                  Turn
                </button>
                <span className="text-[11px] font-semibold text-slate-400">
                  {ANGLE_META[bodyView].label} View · {ANGLE_META[bodyView].deg}
                </span>
                <button
                  type="button"
                  onClick={() => handleRotate('right')}
                  aria-label="Rotate body right"
                  className="px-2.5 py-1 rounded-xl bg-slate-900/90 border border-slate-800 text-[11px] font-semibold text-slate-300 flex items-center gap-1 active:scale-95"
                >
                  Turn
                  <RotateCw className="w-3 h-3 text-emerald-400" />
                </button>
              </div>

              <MuscleMap
                view={bodyView}
                region={bodyRegion}
                selectedMuscle={selectedMuscle}
                recencyByMuscle={recencyByMuscle}
                exerciseCounts={exerciseCounts}
                showLabels={showLabels}
                onSelectMuscle={(id) => setSelectedMuscle(id)}
                onRotate={handleRotate}
              />

              {/* Compact recency legend */}
              <div className="mt-2 px-2 flex flex-wrap items-center justify-center gap-x-3.5 gap-y-1.5 text-[11px] text-slate-400">
                {(['recent', 'recovering', 'ready', 'untrained'] as const).map((level) => (
                  <div key={level} className="flex items-center gap-1.5">
                    <span className={`w-2.5 h-2.5 rounded-full ${RECENCY_STYLES[level].dot}`} />
                    <span>{RECENCY_STYLES[level].shortLabel}</span>
                  </div>
                ))}
              </div>
              <p className="text-center text-[11px] text-slate-500 mt-1">
                Swipe body to rotate 360° · Tap any muscle or label
              </p>
            </div>

            {/* Grouped detailed muscle directory */}
            <div className="space-y-2.5">
              <div className="flex items-center justify-between px-1">
                <h2 className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                  Detailed Muscles ({MUSCLES.length})
                </h2>
              </div>

              <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
                {(['All', ...MUSCLE_GROUPS] as const).map((grp) => (
                  <button
                    key={grp}
                    type="button"
                    onClick={() => setSelectedGroupFilter(grp)}
                    className={`px-2.5 py-1.5 rounded-xl text-[11px] font-semibold shrink-0 border transition-colors ${
                      selectedGroupFilter === grp
                        ? 'bg-white text-slate-950 border-white'
                        : 'bg-[#121826] text-slate-300 border-slate-800'
                    }`}
                  >
                    {grp}
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-2 gap-2">
                {visibleMuscleCards.map((m) => {
                  const rec = recencyByMuscle[m.id];
                  const style = RECENCY_STYLES[rec.level];
                  const exCount = exerciseCounts[m.id];
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setSelectedMuscle(m.id)}
                      className="rounded-2xl bg-[#121826] border border-slate-800/90 px-3 py-2.5 text-left flex items-center justify-between gap-2 active:scale-[0.98] transition-transform"
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className={`w-2 h-2 rounded-full shrink-0 ${style.dot}`} />
                          <span className="text-xs font-semibold text-white truncate">{m.name}</span>
                        </div>
                        <p className="text-[10px] text-slate-500 mt-0.5 truncate pl-4">
                          {exCount > 0 ? `${exCount} ${exCount === 1 ? 'exercise' : 'exercises'}` : m.subtitle}
                        </p>
                      </div>
                      <span className="text-[10px] font-semibold text-slate-400 shrink-0">
                        {rec.daysAgo === null ? '—' : rec.daysAgo === 0 ? 'Today' : `${rec.daysAgo}d`}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'exercises' && (
          <ExercisesTab
            exercises={data.exercises}
            logs={data.logs}
            onAddExercise={(primaryMuscle) =>
              setExerciseModal({ open: true, initialPrimary: primaryMuscle, editing: null })
            }
            onEditExercise={(exercise) =>
              setExerciseModal({ open: true, editing: exercise })
            }
            onLogExercise={(exercise) =>
              setLogModal({ open: true, exercise, editingLog: null })
            }
          />
        )}

        {activeTab === 'history' && (
          <HistoryTab
            exercises={data.exercises}
            logs={data.logs}
            onEditLog={(log, exercise) =>
              setLogModal({ open: true, exercise, editingLog: log })
            }
          />
        )}
      </main>

      {/* Bottom Navigation Bar */}
      <nav className="fixed bottom-0 left-0 right-0 z-30 flex justify-center pointer-events-none">
        <div className="w-full max-w-lg bg-[#0E1421]/95 backdrop-blur-lg border-t border-slate-800/90 px-4 pt-2 safe-bottom grid grid-cols-3 gap-2 pointer-events-auto">
          <button
            type="button"
            onClick={() => setActiveTab('map')}
            className={`flex flex-col items-center justify-center py-1.5 rounded-2xl transition-colors ${
              activeTab === 'map' ? 'text-emerald-400 bg-emerald-500/10' : 'text-slate-400'
            }`}
          >
            <User className="w-5 h-5" />
            <span className="text-[11px] font-semibold mt-0.5">Body Map</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('exercises')}
            className={`flex flex-col items-center justify-center py-1.5 rounded-2xl transition-colors ${
              activeTab === 'exercises' ? 'text-emerald-400 bg-emerald-500/10' : 'text-slate-400'
            }`}
          >
            <Dumbbell className="w-5 h-5" />
            <span className="text-[11px] font-semibold mt-0.5">
              Exercises{data.exercises.length > 0 ? ` (${data.exercises.length})` : ''}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('history')}
            className={`flex flex-col items-center justify-center py-1.5 rounded-2xl transition-colors ${
              activeTab === 'history' ? 'text-emerald-400 bg-emerald-500/10' : 'text-slate-400'
            }`}
          >
            <History className="w-5 h-5" />
            <span className="text-[11px] font-semibold mt-0.5">History</span>
          </button>
        </div>
      </nav>

      {/* Quick Log Modal (Auto-Detects Target Muscles) */}
      {quickLogOpen && (
        <QuickLogModal
          existingExercises={data.exercises}
          onSaveQuickLog={handleSaveQuickLog}
          onClose={() => setQuickLogOpen(false)}
        />
      )}

      {/* Muscle Detail Bottom Sheet */}
      {selectedMuscle && (
        <MuscleDetailSheet
          muscleId={selectedMuscle}
          recency={recencyByMuscle[selectedMuscle]}
          exercises={data.exercises}
          logs={data.logs}
          onClose={() => setSelectedMuscle(null)}
          onAddExercise={(primaryMuscle) =>
            setExerciseModal({ open: true, initialPrimary: primaryMuscle, editing: null })
          }
          onEditExercise={(exercise) =>
            setExerciseModal({ open: true, editing: exercise })
          }
          onLogExercise={(exercise) =>
            setLogModal({ open: true, exercise, editingLog: null })
          }
        />
      )}

      {/* Add / Edit Exercise Modal */}
      {exerciseModal.open && (
        <ExerciseModal
          initialPrimaryMuscle={exerciseModal.initialPrimary ?? selectedMuscle ?? 'mid_lower_chest'}
          editingExercise={exerciseModal.editing}
          onSave={handleSaveExercise}
          onDelete={handleDeleteExercise}
          onClose={() => setExerciseModal({ open: false })}
        />
      )}

      {/* Log / Edit Workout Modal */}
      {logModal.open && logModal.exercise && (
        <LogWorkoutModal
          exercise={logModal.exercise}
          editingLog={logModal.editingLog}
          onSave={handleSaveLog}
          onDelete={handleDeleteLog}
          onClose={() => setLogModal({ open: false, exercise: null })}
        />
      )}

      {/* Toast Notification */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-24 left-1/2 -translate-x-1/2 z-50 px-4 py-2.5 rounded-2xl bg-emerald-500 text-slate-950 font-bold text-xs shadow-lg shadow-emerald-500/25 whitespace-nowrap"
        >
          {toast}
        </div>
      )}

      <span className="sr-only">
        {selectedMuscle ? `Selected muscle: ${MUSCLE_MAP[selectedMuscle].name}` : ''}
      </span>
    </div>
  );
}
