import React, { useMemo } from 'react';
import { Dumbbell, Pencil, Plus, Sparkles, X } from 'lucide-react';
import { EXERCISE_LIBRARY, type ExerciseTemplate } from '../data/exerciseMatcher';
import { MUSCLE_MAP, RECENCY_STYLES } from '../data/muscles';
import type { Exercise, MuscleId, MuscleRecency, WorkoutLog } from '../types';
import { formatDaysAgo } from '../utils/recency';

interface MuscleDetailSheetProps {
  muscleId: MuscleId;
  recency: MuscleRecency;
  exercises: Exercise[];
  latestLogByExerciseId: Map<string, WorkoutLog>;
  onClose: () => void;
  onAddExercise: (primaryMuscle: MuscleId) => void;
  onEditExercise: (exercise: Exercise) => void;
  onLogExercise: (exercise: Exercise) => void;
  onAddRecommended: (template: ExerciseTemplate) => void;
  onLogRecommended: (template: ExerciseTemplate) => void;
}

function formatLatestLogSummary(latest: WorkoutLog | undefined): string | null {
  if (!latest || latest.sets.length === 0) return null;
  const topSet = latest.sets.reduce(
    (best, cur) => (cur.weightKg > best.weightKg || (cur.weightKg === best.weightKg && cur.reps > best.reps) ? cur : best),
    latest.sets[0]
  );
  const weightLabel = topSet.weightKg > 0 ? `${topSet.weightKg} kg` : 'BW';
  return `${latest.sets.length} ${latest.sets.length === 1 ? 'set' : 'sets'} · top ${weightLabel} × ${topSet.reps}`;
}

export const MuscleDetailSheet: React.FC<MuscleDetailSheetProps> = ({
  muscleId,
  recency,
  exercises,
  latestLogByExerciseId,
  onClose,
  onAddExercise,
  onEditExercise,
  onLogExercise,
  onAddRecommended,
  onLogRecommended,
}) => {
  const muscle = MUSCLE_MAP[muscleId];
  const style = RECENCY_STYLES[recency.level];

  const primaryExercises = exercises.filter((e) => e.primaryMuscle === muscleId);
  const secondaryExercises = exercises.filter(
    (e) => e.primaryMuscle !== muscleId && e.secondaryMuscles.includes(muscleId)
  );

  const recommendedExercises = useMemo(() => {
    const savedNames = new Set(exercises.map((e) => e.name.trim().toLowerCase()));
    return EXERCISE_LIBRARY.filter(
      (t) => t.primaryMuscle === muscleId && !savedNames.has(t.name.trim().toLowerCase())
    );
  }, [muscleId, exercises]);

  return (
    <div
      className="fixed inset-0 z-40 flex items-end justify-center bg-black/65 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg max-h-[82vh] flex flex-col rounded-t-3xl bg-[#141417] border-t border-x border-zinc-800 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drag handle */}
        <div className="flex justify-center pt-3 pb-1">
          <div className="w-10 h-1 rounded-full bg-zinc-700" />
        </div>

        {/* Header */}
        <div className="px-5 pt-2 pb-4 border-b border-zinc-800 flex items-start justify-between gap-3">
          <div>
            <div className="flex items-center gap-2.5">
              <span className={`w-3 h-3 rounded-full ${style.dot}`} />
              <h2 className="text-xl font-bold text-white tracking-tight">{muscle.name}</h2>
              <span className="text-xs font-medium text-zinc-400 bg-zinc-800 px-2 py-0.5 rounded-full">
                {muscle.group}
              </span>
            </div>
            <p className="text-xs text-zinc-400 mt-0.5">{muscle.subtitle}</p>
            <div className="flex flex-wrap items-center gap-2 mt-2.5">
              <span
                className={`inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-lg border ${style.badgeBg} ${style.badgeText}`}
              >
                {formatDaysAgo(recency.daysAgo)}
                {recency.lastRole === 'secondary' && recency.daysAgo !== null ? ' (secondary)' : ''}
              </span>
              {recency.setsLast7Days > 0 && (
                <span className="text-xs text-zinc-300 bg-zinc-800/90 border border-zinc-700/70 px-2.5 py-1 rounded-lg">
                  {recency.setsLast7Days} {recency.setsLast7Days === 1 ? 'set' : 'sets'} in 7d
                </span>
              )}
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close muscle details"
            className="p-2 rounded-xl bg-zinc-800 text-zinc-300 active:scale-95"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Exercise list */}
        <div className="flex-1 overflow-y-auto px-5 py-4 space-y-5">
          {/* Primary exercises */}
          <div>
            <div className="flex items-center justify-between mb-2.5">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                Your Exercises ({primaryExercises.length})
              </h3>
            </div>

            {primaryExercises.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-zinc-700/80 bg-zinc-900/60 px-4 py-3.5 flex items-center gap-3">
                <Dumbbell className="w-5 h-5 text-zinc-500 shrink-0" />
                <div className="min-w-0">
                  <p className="text-xs text-zinc-300 font-medium">
                    No saved exercises for {muscle.name} yet
                  </p>
                  <p className="text-[11px] text-zinc-500 mt-0.5">
                    Pick from recommended below or add your own.
                  </p>
                </div>
              </div>
            ) : (
              <div className="space-y-2.5">
                {primaryExercises.map((ex) => {
                  const summary = formatLatestLogSummary(latestLogByExerciseId.get(ex.id));
                  return (
                    <div
                      key={ex.id}
                      className="rounded-2xl bg-[#1C1C21] border border-zinc-800 p-3.5 flex items-center justify-between gap-3"
                    >
                      <div className="min-w-0 flex-1">
                        <p className="font-semibold text-white text-sm truncate">{ex.name}</p>
                        {ex.secondaryMuscles.length > 0 && (
                          <p className="text-[11px] text-zinc-400 mt-0.5 truncate">
                            Secondary: {ex.secondaryMuscles.map((id) => MUSCLE_MAP[id].name).join(', ')}
                          </p>
                        )}
                        <p className="text-xs text-lime-400 mt-1 font-medium">
                          {summary ?? 'No sets logged yet'}
                        </p>
                      </div>
                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          onClick={() => onEditExercise(ex)}
                          aria-label={`Edit ${ex.name}`}
                          className="p-2.5 rounded-xl bg-zinc-800 text-zinc-300 border border-zinc-700/60 active:scale-95"
                        >
                          <Pencil className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => onLogExercise(ex)}
                          className="px-3.5 py-2.5 rounded-xl bg-lime-400 text-zinc-950 font-bold text-xs active:scale-95 shadow-md shadow-lime-400/20"
                        >
                          Log Sets
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Recommended exercises from built-in library */}
          {recommendedExercises.length > 0 && (
            <div>
              <div className="flex items-center justify-between mb-2.5">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-400 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-lime-400" />
                  Recommended Exercises ({recommendedExercises.length})
                </h3>
              </div>
              <div className="space-y-2">
                {recommendedExercises.map((tpl) => (
                  <div
                    key={tpl.name}
                    className="rounded-2xl bg-[#1C1C21]/75 border border-zinc-800/90 p-3 flex items-center justify-between gap-2.5"
                  >
                    <div className="min-w-0 flex-1">
                      <p className="font-semibold text-zinc-100 text-sm truncate">{tpl.name}</p>
                      <p className="text-[11px] text-zinc-400 mt-0.5 truncate">
                        {tpl.secondaryMuscles.length > 0
                          ? `Also hits: ${tpl.secondaryMuscles.map((id) => MUSCLE_MAP[id].shortName).join(', ')}`
                          : `Isolation · ${muscle.shortName}`}
                      </p>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => onAddRecommended(tpl)}
                        aria-label={`Add ${tpl.name}`}
                        className="p-2 rounded-xl bg-zinc-800 text-zinc-200 border border-zinc-700/60 active:scale-95"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onLogRecommended(tpl)}
                        className="px-3 py-2 rounded-xl bg-lime-400/15 text-lime-300 border border-lime-400/35 font-bold text-xs active:scale-95"
                      >
                        Log
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Secondary exercises */}
          {secondaryExercises.length > 0 && (
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-2.5">
                Also Hit As Secondary ({secondaryExercises.length})
              </h3>
              <div className="space-y-2">
                {secondaryExercises.map((ex) => {
                  const summary = formatLatestLogSummary(latestLogByExerciseId.get(ex.id));
                  return (
                    <div
                      key={ex.id}
                      className="rounded-2xl bg-zinc-900/80 border border-zinc-800 p-3 flex items-center justify-between gap-3"
                    >
                      <div className="min-w-0 flex-1">
                        <p className="font-medium text-zinc-200 text-sm truncate">{ex.name}</p>
                        <p className="text-[11px] text-zinc-400 mt-0.5">
                          Primary: {MUSCLE_MAP[ex.primaryMuscle].name}
                          {summary ? ` · ${summary}` : ''}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onLogExercise(ex)}
                        className="px-3 py-2 rounded-xl bg-zinc-800 text-lime-400 border border-zinc-700 font-semibold text-xs active:scale-95 shrink-0"
                      >
                        Log
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Bottom CTA */}
        <div className="px-5 py-3.5 border-t border-zinc-800 bg-[#101013] safe-bottom">
          <button
            type="button"
            onClick={() => onAddExercise(muscleId)}
            className="w-full py-3.5 rounded-2xl bg-lime-400 text-zinc-950 font-bold text-sm flex items-center justify-center gap-2 active:scale-[0.98] transition-transform"
          >
            <Plus className="w-4 h-4 stroke-[2.5]" />
            Add Exercise for {muscle.name}
          </button>
        </div>
      </div>
    </div>
  );
};
