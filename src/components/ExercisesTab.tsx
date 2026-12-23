import React, { useMemo, useState } from 'react';
import { Dumbbell, Pencil, Plus, Search } from 'lucide-react';
import { MUSCLE_MAP, MUSCLES } from '../data/muscles';
import type { Exercise, MuscleId, WorkoutLog } from '../types';
import { formatDisplayDate } from '../utils/recency';

interface ExercisesTabProps {
  exercises: Exercise[];
  logs: WorkoutLog[];
  onAddExercise: (primaryMuscle?: MuscleId) => void;
  onEditExercise: (exercise: Exercise) => void;
  onLogExercise: (exercise: Exercise) => void;
}

export const ExercisesTab: React.FC<ExercisesTabProps> = ({
  exercises,
  logs,
  onAddExercise,
  onEditExercise,
  onLogExercise,
}) => {
  const [query, setQuery] = useState('');
  const [filterMuscle, setFilterMuscle] = useState<MuscleId | 'all'>('all');

  const latestByExercise = useMemo(() => {
    const map = new Map<string, WorkoutLog>();
    for (const log of logs) {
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
  }, [logs]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return exercises
      .filter((ex) => {
        if (filterMuscle !== 'all') {
          const matchesMuscle =
            ex.primaryMuscle === filterMuscle || ex.secondaryMuscles.includes(filterMuscle);
          if (!matchesMuscle) return false;
        }
        if (q) {
          const primaryName = MUSCLE_MAP[ex.primaryMuscle].name.toLowerCase();
          const secNames = ex.secondaryMuscles.map((m) => MUSCLE_MAP[m].name.toLowerCase()).join(' ');
          return (
            ex.name.toLowerCase().includes(q) ||
            primaryName.includes(q) ||
            secNames.includes(q)
          );
        }
        return true;
      })
      .sort((a, b) => a.name.localeCompare(b.name));
  }, [exercises, filterMuscle, query]);

  return (
    <div className="px-4 pt-3 pb-24 space-y-4">
      {/* Top action & search */}
      <div className="flex items-center gap-2">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search your exercises or muscles..."
            className="w-full rounded-2xl bg-[#121826] border border-slate-800 pl-10 pr-4 py-2.5 text-sm text-white placeholder-slate-500 focus:border-emerald-500/70 focus:outline-none"
          />
        </div>
        <button
          type="button"
          onClick={() => onAddExercise(filterMuscle === 'all' ? 'mid_lower_chest' : filterMuscle)}
          className="h-10 px-3.5 rounded-2xl bg-emerald-500 text-slate-950 font-bold text-xs flex items-center gap-1.5 shrink-0 active:scale-95"
        >
          <Plus className="w-4 h-4 stroke-[2.5]" />
          New
        </button>
      </div>

      {/* Muscle filter chips */}
      <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
        <button
          type="button"
          onClick={() => setFilterMuscle('all')}
          className={`px-3 py-1.5 rounded-xl text-xs font-semibold shrink-0 border transition-colors ${
            filterMuscle === 'all'
              ? 'bg-white text-slate-950 border-white'
              : 'bg-[#121826] text-slate-300 border-slate-800'
          }`}
        >
          All ({exercises.length})
        </button>
        {MUSCLES.map((m) => {
          const count = exercises.filter(
            (e) => e.primaryMuscle === m.id || e.secondaryMuscles.includes(m.id)
          ).length;
          const active = filterMuscle === m.id;
          return (
            <button
              key={m.id}
              type="button"
              onClick={() => setFilterMuscle(m.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold shrink-0 border transition-colors ${
                active
                  ? 'bg-emerald-500 text-slate-950 border-emerald-400'
                  : 'bg-[#121826] text-slate-300 border-slate-800'
              }`}
            >
              {m.name}
              {count > 0 ? ` (${count})` : ''}
            </button>
          );
        })}
      </div>

      {/* List */}
      {filtered.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-slate-800 bg-[#121826]/60 px-6 py-12 text-center">
          <Dumbbell className="w-8 h-8 text-slate-500 mx-auto mb-3" />
          <p className="text-base font-semibold text-white">
            {exercises.length === 0 ? 'Write your exercises' : 'No matching exercises'}
          </p>
          <p className="text-xs text-slate-400 mt-1.5 max-w-xs mx-auto leading-relaxed">
            {exercises.length === 0
              ? 'Add movements manually or use Quick Log (e.g., "Face Pulls") to auto-detect target muscles.'
              : 'Try a different search term or add a new exercise for this muscle.'}
          </p>
          <button
            type="button"
            onClick={() => onAddExercise(filterMuscle === 'all' ? 'mid_lower_chest' : filterMuscle)}
            className="mt-5 px-4 py-2.5 rounded-2xl bg-emerald-500 text-slate-950 font-bold text-xs inline-flex items-center gap-1.5 active:scale-95"
          >
            <Plus className="w-4 h-4 stroke-[2.5]" />
            Add Custom Exercise
          </button>
        </div>
      ) : (
        <div className="space-y-2.5">
          {filtered.map((ex) => {
            const latest = latestByExercise.get(ex.id);
            const topSet = latest?.sets.reduce(
              (best, cur) =>
                cur.weightKg > best.weightKg ||
                (cur.weightKg === best.weightKg && cur.reps > best.reps)
                  ? cur
                  : best,
              latest.sets[0]
            );
            return (
              <div
                key={ex.id}
                className="rounded-2xl bg-[#121826] border border-slate-800/90 p-3.5 flex items-center justify-between gap-3"
              >
                <div className="min-w-0 flex-1">
                  <p className="font-semibold text-white text-sm truncate">{ex.name}</p>
                  <div className="flex flex-wrap items-center gap-1.5 mt-1.5">
                    <span className="text-[11px] font-semibold px-2 py-0.5 rounded-md bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                      {MUSCLE_MAP[ex.primaryMuscle].name}
                    </span>
                    {ex.secondaryMuscles.map((m) => (
                      <span
                        key={m}
                        className="text-[11px] font-medium px-2 py-0.5 rounded-md bg-slate-800/90 text-slate-300 border border-slate-700/60"
                      >
                        {MUSCLE_MAP[m].name}
                      </span>
                    ))}
                  </div>
                  {ex.notes && (
                    <p className="text-[11px] text-slate-400 mt-1.5 truncate">{ex.notes}</p>
                  )}
                  {latest && topSet && (
                    <p className="text-[11px] text-slate-400 mt-1.5">
                      Last ({formatDisplayDate(latest.date)}):{' '}
                      <span className="text-slate-200 font-semibold">
                        {latest.sets.length}× · top {topSet.weightKg > 0 ? `${topSet.weightKg} kg` : 'BW'} × {topSet.reps}
                      </span>
                    </p>
                  )}
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => onEditExercise(ex)}
                    aria-label={`Edit ${ex.name}`}
                    className="p-2.5 rounded-xl bg-slate-800/90 text-slate-300 border border-slate-700/60 active:scale-95"
                  >
                    <Pencil className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onLogExercise(ex)}
                    className="px-3.5 py-2.5 rounded-xl bg-emerald-500 text-slate-950 font-bold text-xs active:scale-95"
                  >
                    Log
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
