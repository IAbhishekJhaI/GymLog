import React from 'react';
import { Dumbbell, Pencil, Plus, X } from 'lucide-react';
import { MUSCLE_MAP, RECENCY_STYLES } from '../data/muscles';
import type { Exercise, MuscleId, MuscleRecency, WorkoutLog } from '../types';
import { formatDaysAgo } from '../utils/recency';

interface MuscleDetailSheetProps {
  muscleId: MuscleId;
  recency: MuscleRecency;
  exercises: Exercise[];
  logs: WorkoutLog[];
  onClose: () => void;
  onAddExercise: (primaryMuscle: MuscleId) => void;
  onEditExercise: (exercise: Exercise) => void;
  onLogExercise: (exercise: Exercise) => void;
}

function getLatestLogSummary(exerciseId: string, logs: WorkoutLog[]): string | null {
  const matching = logs
    .filter((l) => l.exerciseId === exerciseId && l.sets.length > 0)
    .sort((a, b) => (b.date !== a.date ? b.date.localeCompare(a.date) : b.createdAt.localeCompare(a.createdAt)));

  if (matching.length === 0) return null;
  const latest = matching[0];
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
  logs,
  onClose,
  onAddExercise,
  onEditExercise,
  onLogExercise,
}) => {
  const muscle = MUSCLE_MAP[muscleId];
  const style = RECENCY_STYLES[recency.level];

  const primaryExercises = exercises.filter((e) => e.primaryMuscle === muscleId);
  const secondaryExercises = exercises.filter(
    (e) => e.primaryMuscle !== muscleId && e.secondaryMuscles.includes(muscleId)
  );

  return (
    <div
      className="fixed inset-0 z-40 flex items-end justify-center bg-black/65 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg max-h-[82vh] flex flex-col rounded-t-3xl bg-[#121826] border-t border-x border-slate-700/70 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drag handle */}
        <div className="flex justify-center pt-3 pb-1">
          <div className="w-10 h-1 rounded-full bg-slate-600/80" />
        </div>

        {/* Header */}
        <div className="px-5 pt-2 pb-4 border-b border-slate-800/90 flex items-start justify-between gap-3">
          <div>
            <div className="flex items-center gap-2.5">
              <span className={`w-3 h-3 rounded-full ${style.dot}`} />
              <h2 className="text-xl font-bold text-white tracking-tight">{muscle.name}</h2>
              <span className="text-xs font-medium text-slate-400 bg-slate-800 px-2 py-0.5 rounded-full">
                {muscle.group}
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-0.5">{muscle.subtitle}</p>
            <div className="flex flex-wrap items-center gap-2 mt-2.5">
              <span
                className={`inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-lg border ${style.badgeBg} ${style.badgeText}`}
              >
                {formatDaysAgo(recency.daysAgo)}
                {recency.lastRole === 'secondary' && recency.daysAgo !== null ? ' (secondary)' : ''}
              </span>
              {recency.setsLast7Days > 0 && (
                <span className="text-xs text-slate-300 bg-slate-800/90 border border-slate-700/70 px-2.5 py-1 rounded-lg">
                  {recency.setsLast7Days} {recency.setsLast7Days === 1 ? 'set' : 'sets'} in 7d
                </span>
              )}
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close muscle details"
            className="p-2 rounded-xl bg-slate-800/80 text-slate-300 active:scale-95"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Exercise list */}
        <div className="flex-1 overflow-y-auto px-5 py-4 space-y-5">
          {/* Primary exercises */}
          <div>
            <div className="flex items-center justify-between mb-2.5">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Your Exercises ({primaryExercises.length})
              </h3>
            </div>

            {primaryExercises.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-slate-700/80 bg-slate-900/50 p-5 text-center">
                <Dumbbell className="w-6 h-6 text-slate-500 mx-auto mb-2" />
                <p className="text-sm text-slate-300 font-medium">
                  No exercises added for {muscle.name} yet
                </p>
                <p className="text-xs text-slate-500 mt-1">
                  Write the exercises you use to target this muscle, then log your sets, reps, and kg.
                </p>
              </div>
            ) : (
              <div className="space-y-2.5">
                {primaryExercises.map((ex) => {
                  const summary = getLatestLogSummary(ex.id, logs);
                  return (
                    <div
                      key={ex.id}
                      className="rounded-2xl bg-[#1A2234] border border-slate-700/60 p-3.5 flex items-center justify-between gap-3"
                    >
                      <div className="min-w-0 flex-1">
                        <p className="font-semibold text-white text-sm truncate">{ex.name}</p>
                        {ex.secondaryMuscles.length > 0 && (
                          <p className="text-[11px] text-slate-400 mt-0.5 truncate">
                            Secondary: {ex.secondaryMuscles.map((id) => MUSCLE_MAP[id].name).join(', ')}
                          </p>
                        )}
                        <p className="text-xs text-emerald-400/90 mt-1 font-medium">
                          {summary ?? 'No sets logged yet'}
                        </p>
                      </div>
                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          onClick={() => onEditExercise(ex)}
                          aria-label={`Edit ${ex.name}`}
                          className="p-2.5 rounded-xl bg-slate-800 text-slate-300 border border-slate-700/60 active:scale-95"
                        >
                          <Pencil className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => onLogExercise(ex)}
                          className="px-3.5 py-2.5 rounded-xl bg-emerald-500 text-slate-950 font-semibold text-xs active:scale-95 shadow-md shadow-emerald-500/20"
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

          {/* Secondary exercises */}
          {secondaryExercises.length > 0 && (
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2.5">
                Also Hit As Secondary ({secondaryExercises.length})
              </h3>
              <div className="space-y-2">
                {secondaryExercises.map((ex) => {
                  const summary = getLatestLogSummary(ex.id, logs);
                  return (
                    <div
                      key={ex.id}
                      className="rounded-2xl bg-slate-900/80 border border-slate-800 p-3 flex items-center justify-between gap-3"
                    >
                      <div className="min-w-0 flex-1">
                        <p className="font-medium text-slate-200 text-sm truncate">{ex.name}</p>
                        <p className="text-[11px] text-slate-400 mt-0.5">
                          Primary: {MUSCLE_MAP[ex.primaryMuscle].name}
                          {summary ? ` · ${summary}` : ''}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onLogExercise(ex)}
                        className="px-3 py-2 rounded-xl bg-slate-800 text-emerald-400 border border-slate-700 font-semibold text-xs active:scale-95 shrink-0"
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
        <div className="px-5 py-3.5 border-t border-slate-800/90 bg-[#101624] safe-bottom">
          <button
            type="button"
            onClick={() => onAddExercise(muscleId)}
            className="w-full py-3.5 rounded-2xl bg-white text-slate-950 font-bold text-sm flex items-center justify-center gap-2 active:scale-[0.98] transition-transform"
          >
            <Plus className="w-4 h-4 stroke-[2.5]" />
            Add Exercise for {muscle.name}
          </button>
        </div>
      </div>
    </div>
  );
};
