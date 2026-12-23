import { useEffect, useMemo, useRef, useState } from 'react';
import { Dumbbell, History, Sparkles, User } from 'lucide-react';
import { ExerciseModal } from './components/ExerciseModal';
import { ExercisesTab } from './components/ExercisesTab';
import { GymLogLogo } from './components/GymLogLogo';
import { HistoryTab } from './components/HistoryTab';
import { LogWorkoutModal } from './components/LogWorkoutModal';
import { MuscleDetailSheet } from './components/MuscleDetailSheet';
import { MuscleMap3D } from './components/MuscleMap3D';
import { QuickLogModal } from './components/QuickLogModal';
import type { ExerciseTemplate } from './data/exerciseMatcher';
import { MUSCLE_GROUPS, MUSCLE_MAP, MUSCLES, RECENCY_STYLES } from './data/muscles';
import { createId, loadAppData, saveAppData } from './data/storage';
import type {
  AppData,
  CameraPreset,
  Exercise,
  MuscleGroup,
  MuscleId,
  WorkoutLog,
  WorkoutSet,
} from './types';
import { computeMuscleRecency } from './utils/recency';

type Tab = 'map' | 'exercises' | 'history';

export default function App() {
  const [data, setData] = useState<AppData>({ exercises: [], logs: [] });
  const [loaded, setLoaded] = useState(false);

  const [activeTab, setActiveTab] = useState<Tab>('map');
  const [cameraPreset, setCameraPreset] = useState<CameraPreset>('full');
  const [cameraRequestNonce, setCameraRequestNonce] = useState(0);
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
    isNewExercise?: boolean;
  }>({ open: false, exercise: null });

  const [toast, setToast] = useState<string | null>(null);

  // Sync open overlays & secondary tabs with browser history so Android back gesture dismisses layers
  const historyDepthRef = useRef(0);
  const ignoringPopCountRef = useRef(0);
  const uiStateRef = useRef({
    logOpen: false,
    exerciseOpen: false,
    quickLogOpen: false,
    selectedMuscle: null as MuscleId | null,
    activeTab: 'map' as Tab,
  });
  uiStateRef.current = {
    logOpen: logModal.open,
    exerciseOpen: exerciseModal.open,
    quickLogOpen,
    selectedMuscle,
    activeTab,
  };

  const overlayDepth =
    (activeTab !== 'map' ? 1 : 0) +
    (selectedMuscle ? 1 : 0) +
    (quickLogOpen ? 1 : 0) +
    (exerciseModal.open ? 1 : 0) +
    (logModal.open ? 1 : 0);

  useEffect(() => {
    const curDepth = historyDepthRef.current;
    if (overlayDepth > curDepth) {
      for (let i = curDepth + 1; i <= overlayDepth; i++) {
        window.history.pushState({ gymlogDepth: i }, '');
      }
      historyDepthRef.current = overlayDepth;
    } else if (overlayDepth < curDepth) {
      const delta = curDepth - overlayDepth;
      historyDepthRef.current = overlayDepth;
      ignoringPopCountRef.current += 1;
      window.history.go(-delta);
    }
  }, [overlayDepth]);

  useEffect(() => {
    const onPopState = () => {
      if (ignoringPopCountRef.current > 0) {
        ignoringPopCountRef.current -= 1;
        return;
      }
      historyDepthRef.current = Math.max(0, historyDepthRef.current - 1);
      const st = uiStateRef.current;
      if (st.logOpen) {
        setLogModal({ open: false, exercise: null });
      } else if (st.exerciseOpen) {
        setExerciseModal({ open: false });
      } else if (st.quickLogOpen) {
        setQuickLogOpen(false);
      } else if (st.selectedMuscle) {
        setSelectedMuscle(null);
      } else if (st.activeTab !== 'map') {
        setActiveTab('map');
      }
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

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

  const focusCamera = (preset: CameraPreset) => {
    setCameraPreset(preset);
    setCameraRequestNonce((n) => n + 1);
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

  const latestLogByExerciseId = useMemo(() => {
    const map = new Map<string, WorkoutLog>();
    for (const log of data.logs) {
      if (log.sets.length === 0) continue;
      const existing = map.get(log.exerciseId);
      if (
        !existing ||
        log.date > existing.date ||
        (log.date === existing.date && log.createdAt > existing.createdAt)
      ) {
        map.set(log.exerciseId, log);
      }
    }
    return map;
  }, [data.logs]);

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

  const handleAddRecommended = (tpl: ExerciseTemplate) => {
    const clean = tpl.name.trim().toLowerCase();
    if (data.exercises.some((e) => e.name.trim().toLowerCase() === clean)) {
      showToast(`"${tpl.name}" is already in your exercises`);
      return;
    }
    const created: Exercise = {
      id: createId('ex'),
      name: tpl.name,
      primaryMuscle: tpl.primaryMuscle,
      secondaryMuscles: tpl.secondaryMuscles,
      createdAt: new Date().toISOString(),
    };
    setData((prev) => ({
      ...prev,
      exercises: [...prev.exercises, created],
    }));
    showToast(`Added "${tpl.name}"`);
  };

  const handleLogRecommended = (tpl: ExerciseTemplate) => {
    const clean = tpl.name.trim().toLowerCase();
    const existing = data.exercises.find((e) => e.name.trim().toLowerCase() === clean);
    if (existing) {
      setLogModal({ open: true, exercise: existing, editingLog: null, isNewExercise: false });
      return;
    }
    const draft: Exercise = {
      id: createId('ex'),
      name: tpl.name,
      primaryMuscle: tpl.primaryMuscle,
      secondaryMuscles: tpl.secondaryMuscles,
      createdAt: new Date().toISOString(),
    };
    setLogModal({ open: true, exercise: draft, editingLog: null, isNewExercise: true });
  };

  const handleSaveLog = (payload: {
    id?: string;
    exerciseId: string;
    date: string;
    sets: WorkoutSet[];
    notes?: string;
  }) => {
    const pendingNewExercise = logModal.isNewExercise ? logModal.exercise : null;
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
      let nextExercises = prev.exercises;
      let targetExerciseId = payload.exerciseId;
      if (pendingNewExercise && !prev.exercises.some((e) => e.id === pendingNewExercise.id)) {
        const byName = prev.exercises.find(
          (e) => e.name.trim().toLowerCase() === pendingNewExercise.name.trim().toLowerCase()
        );
        if (byName) {
          targetExerciseId = byName.id;
        } else {
          nextExercises = [...prev.exercises, pendingNewExercise];
        }
      }
      const created: WorkoutLog = {
        id: createId('log'),
        exerciseId: targetExerciseId,
        date: payload.date,
        sets: payload.sets,
        notes: payload.notes,
        createdAt: new Date().toISOString(),
      };
      return {
        exercises: nextExercises,
        logs: [created, ...prev.logs],
      };
    });
    const ex = pendingNewExercise ?? data.exercises.find((e) => e.id === payload.exerciseId);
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

    // Smoothly orbit the 3D body to face the newly logged primary muscle!
    const primaryInfo = MUSCLE_MAP[payload.primaryMuscle];
    if (primaryInfo) {
      focusCamera(primaryInfo.focusCamera);
    }

    setQuickLogOpen(false);
    showToast(`Logged ${payload.exerciseName} → ${MUSCLE_MAP[payload.primaryMuscle].shortName}`);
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

  const hasOpenModal = quickLogOpen || logModal.open || exerciseModal.open;

  return (
    <div className="min-h-full flex flex-col bg-[#09090B] text-zinc-50 max-w-lg mx-auto relative">
      {/* Top App Bar */}
      <header className="sticky top-0 z-20 bg-[#09090B]/90 backdrop-blur-md border-b border-zinc-800/90 px-4 pb-3 safe-top flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <GymLogLogo className="w-8 h-8 rounded-xl border border-zinc-800 shrink-0" />
          <div className="min-w-0">
            <h1 className="text-base font-extrabold tracking-tight text-white leading-none">
              GymLog
            </h1>
            <p className="text-[10px] font-medium text-zinc-400 mt-0.5">
              {trainedThisWeekCount}/{MUSCLES.length} muscles hit (7d)
            </p>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto">
        {/* Keep 3D map mounted (paused when hidden or covered by modal) so tab switching stays instant */}
        <div className={activeTab === 'map' ? 'px-4 pt-3 pb-32 space-y-3' : 'hidden'}>
          {/* Interactive 3D Anatomical Body Card */}
          <div className="rounded-3xl bg-[#141417]/90 border border-zinc-800/90 p-2">
            <MuscleMap3D
              cameraPreset={cameraPreset}
              cameraRequestNonce={cameraRequestNonce}
              selectedMuscle={selectedMuscle}
              recencyByMuscle={recencyByMuscle}
              active={activeTab === 'map' && !hasOpenModal}
              onSelectMuscle={(id) => setSelectedMuscle(id)}
            />

            {/* Compact recency legend */}
            <div className="mt-2.5 px-2 flex flex-wrap items-center justify-center gap-x-3.5 gap-y-1.5 text-[11px] text-zinc-400">
              {(['recent', 'recovering', 'ready', 'untrained'] as const).map((level) => (
                <div key={level} className="flex items-center gap-1.5">
                  <span className={`w-2.5 h-2.5 rounded-full ${RECENCY_STYLES[level].dot}`} />
                  <span>{RECENCY_STYLES[level].shortLabel}</span>
                </div>
              ))}
            </div>
            <p className="text-center text-[11px] text-zinc-500 mt-1 pb-0.5">
              Drag to rotate 360° · Pinch to zoom · Tap any muscle
            </p>
          </div>

          {/* Grouped detailed muscle directory */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between px-1">
              <h2 className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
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
                      ? 'bg-lime-400 text-zinc-950 border-lime-400'
                      : 'bg-[#141417] text-zinc-300 border-zinc-800'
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
                    onClick={() => {
                      setSelectedMuscle(m.id);
                      focusCamera(m.focusCamera);
                    }}
                    className="rounded-2xl bg-[#141417] border border-zinc-800/90 px-3 py-2.5 text-left flex items-center justify-between gap-2 active:scale-[0.98] transition-transform"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className={`w-2 h-2 rounded-full shrink-0 ${style.dot}`} />
                        <span className="text-xs font-semibold text-white truncate">{m.name}</span>
                      </div>
                      <p className="text-[10px] text-zinc-500 mt-0.5 truncate pl-4">
                        {exCount > 0 ? `${exCount} ${exCount === 1 ? 'exercise' : 'exercises'}` : m.subtitle}
                      </p>
                    </div>
                    <span className="text-[10px] font-semibold text-zinc-400 shrink-0">
                      {rec.daysAgo === null ? '—' : rec.daysAgo === 0 ? 'Today' : `${rec.daysAgo}d`}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {activeTab === 'exercises' && (
          <ExercisesTab
            exercises={data.exercises}
            latestLogByExerciseId={latestLogByExerciseId}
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

      {/* Thumb-Zone Quick Log Floating Action Button */}
      {!selectedMuscle && !hasOpenModal && (
        <div className="fixed bottom-[82px] left-0 right-0 z-30 flex justify-center pointer-events-none">
          <div className="w-full max-w-lg px-4 flex justify-end">
            <button
              type="button"
              onClick={() => setQuickLogOpen(true)}
              className="pointer-events-auto px-4 py-3 rounded-2xl bg-lime-400 text-zinc-950 font-bold text-xs flex items-center gap-1.5 shadow-lg shadow-lime-400/25 active:scale-95 transition-transform"
            >
              <Sparkles className="w-4 h-4" />
              Quick Log
            </button>
          </div>
        </div>
      )}

      {/* Bottom Navigation Bar */}
      <nav className="fixed bottom-0 left-0 right-0 z-30 flex justify-center pointer-events-none">
        <div className="w-full max-w-lg bg-[#0F0F12]/95 backdrop-blur-lg border-t border-zinc-800/90 px-4 pt-2 safe-bottom grid grid-cols-3 gap-2 pointer-events-auto">
          <button
            type="button"
            onClick={() => setActiveTab('map')}
            className={`flex flex-col items-center justify-center py-1.5 rounded-2xl transition-colors ${
              activeTab === 'map' ? 'text-lime-400 bg-lime-400/12' : 'text-zinc-400'
            }`}
          >
            <User className="w-5 h-5" />
            <span className="text-[11px] font-semibold mt-0.5">Body 3D</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('exercises')}
            className={`flex flex-col items-center justify-center py-1.5 rounded-2xl transition-colors ${
              activeTab === 'exercises' ? 'text-lime-400 bg-lime-400/12' : 'text-zinc-400'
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
              activeTab === 'history' ? 'text-lime-400 bg-lime-400/12' : 'text-zinc-400'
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
          latestLogByExerciseId={latestLogByExerciseId}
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
          latestLogByExerciseId={latestLogByExerciseId}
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
          onAddRecommended={handleAddRecommended}
          onLogRecommended={handleLogRecommended}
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
          previousLog={
            logModal.editingLog ? null : latestLogByExerciseId.get(logModal.exercise.id) ?? null
          }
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
          className="fixed bottom-36 left-1/2 -translate-x-1/2 z-50 px-4 py-2.5 rounded-2xl bg-lime-400 text-zinc-950 font-bold text-xs shadow-lg shadow-lime-400/25 whitespace-nowrap"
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
