import React, { useMemo, useState } from 'react';
import { CalendarDays, History, Pencil } from 'lucide-react';
import { MUSCLE_MAP } from '../data/muscles';
import type { Exercise, WorkoutLog } from '../types';
import { formatDisplayDate } from '../utils/recency';

interface HistoryTabProps {
  exercises: Exercise[];
  logs: WorkoutLog[];
  onEditLog: (log: WorkoutLog, exercise: Exercise) => void;
}

type HistoryMode = 'date' | 'exercise';

export const HistoryTab: React.FC<HistoryTabProps> = ({
  exercises,
  logs,
  onEditLog,
}) => {
  const [mode, setMode] = useState<HistoryMode>('date');
  const [selectedExerciseId, setSelectedExerciseId] = useState<string>('');

  const exerciseById = useMemo(() => {
    const map = new Map<string, Exercise>();
    for (const ex of exercises) map.set(ex.id, ex);
    return map;
  }, [exercises]);

  const sortedLogs = useMemo(() => {
    return [...logs]
      .filter((l) => exerciseById.has(l.exerciseId))
      .sort((a, b) =>
        b.date !== a.date ? b.date.localeCompare(a.date) : b.createdAt.localeCompare(a.createdAt)
      );
  }, [logs, exerciseById]);

  const groupedByDate = useMemo(() => {
    const groups: Array<{ date: string; entries: WorkoutLog[] }> = [];
    for (const log of sortedLogs) {
      const last = groups[groups.length - 1];
      if (last && last.date === log.date) {
        last.entries.push(log);
      } else {
        groups.push({ date: log.date, entries: [log] });
      }
    }
    return groups;
  }, [sortedLogs]);

  const exercisesWithLogs = useMemo(() => {
    const counts = new Map<string, number>();
    for (const l of sortedLogs) {
      counts.set(l.exerciseId, (counts.get(l.exerciseId) ?? 0) + 1);
    }
    return exercises
      .filter((e) => (counts.get(e.id) ?? 0) > 0)
      .sort((a, b) => a.name.localeCompare(b.name));
  }, [exercises, sortedLogs]);

  const activeExerciseId =
    selectedExerciseId && exercisesWithLogs.some((e) => e.id === selectedExerciseId)
      ? selectedExerciseId
      : exercisesWithLogs[0]?.id ?? '';

  const activeExerciseLogs = useMemo(() => {
    if (!activeExerciseId) return [];
    return sortedLogs.filter((l) => l.exerciseId === activeExerciseId);
  }, [sortedLogs, activeExerciseId]);

  if (sortedLogs.length === 0) {
    return (
      <div className="px-4 pt-6 pb-24">
        <div className="rounded-3xl border border-dashed border-zinc-800 bg-[#141417]/70 px-6 py-14 text-center">
          <History className="w-8 h-8 text-zinc-500 mx-auto mb-3" />
          <p className="text-base font-semibold text-white">No workouts logged yet</p>
          <p className="text-xs text-zinc-400 mt-1.5 max-w-xs mx-auto leading-relaxed">
            Tap any muscle on the Body Map, add your exercise, and log your sets, reps, and weights in kg.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="px-4 pt-3 pb-24 space-y-4">
      {/* Mode switcher */}
      <div className="grid grid-cols-2 p-1 rounded-2xl bg-[#141417] border border-zinc-800">
        <button
          type="button"
          onClick={() => setMode('date')}
          className={`py-2 rounded-xl text-xs font-bold transition-colors ${
            mode === 'date' ? 'bg-lime-400 text-zinc-950 shadow' : 'text-zinc-400'
          }`}
        >
          By Date
        </button>
        <button
          type="button"
          onClick={() => setMode('exercise')}
          className={`py-2 rounded-xl text-xs font-bold transition-colors ${
            mode === 'exercise' ? 'bg-lime-400 text-zinc-950 shadow' : 'text-zinc-400'
          }`}
        >
          By Exercise
        </button>
      </div>

      {mode === 'date' ? (
        <div className="space-y-5">
          {groupedByDate.map((group) => (
            <div key={group.date} className="space-y-2.5">
              <div className="flex items-center gap-2 px-1">
                <CalendarDays className="w-3.5 h-3.5 text-lime-400" />
                <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-300">
                  {formatDisplayDate(group.date)}
                </h3>
              </div>

              {group.entries.map((log) => {
                const ex = exerciseById.get(log.exerciseId);
                if (!ex) return null;
                return (
                  <div
                    key={log.id}
                    className="rounded-2xl bg-[#141417] border border-zinc-800/90 p-4"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <p className="font-semibold text-white text-sm truncate">{ex.name}</p>
                        <div className="flex flex-wrap items-center gap-1.5 mt-1">
                          <span className="text-[11px] font-semibold px-2 py-0.5 rounded-md bg-lime-400/15 text-lime-300">
                            {MUSCLE_MAP[ex.primaryMuscle].name}
                          </span>
                          {ex.secondaryMuscles.map((m) => (
                            <span
                              key={m}
                              className="text-[11px] font-medium px-2 py-0.5 rounded-md bg-zinc-800 text-zinc-400"
                            >
                              {MUSCLE_MAP[m].name}
                            </span>
                          ))}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => onEditLog(log, ex)}
                        aria-label={`Edit log for ${ex.name}`}
                        className="p-2 rounded-xl bg-zinc-800/90 text-zinc-300 shrink-0 active:scale-95"
                      >
                        <Pencil className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {log.sets.map((s, idx) => (
                        <div
                          key={s.id}
                          className="px-2.5 py-1.5 rounded-xl bg-[#1C1C21] border border-zinc-800 text-xs font-semibold text-zinc-100"
                        >
                          <span className="text-zinc-500 mr-1">#{idx + 1}</span>
                          {s.weightKg > 0 ? `${s.weightKg} kg` : 'BW'} × {s.reps}
                        </div>
                      ))}
                    </div>

                    {log.notes && (
                      <p className="text-xs text-zinc-400 mt-2.5 italic">“{log.notes}”</p>
                    )}
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      ) : (
        <div className="space-y-4">
          {/* Exercise selector */}
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
            {exercisesWithLogs.map((ex) => {
              const active = ex.id === activeExerciseId;
              return (
                <button
                  key={ex.id}
                  type="button"
                  onClick={() => setSelectedExerciseId(ex.id)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold shrink-0 border transition-colors ${
                    active
                      ? 'bg-lime-400 text-zinc-950 border-lime-400'
                      : 'bg-[#141417] text-zinc-300 border-zinc-800'
                  }`}
                >
                  {ex.name}
                </button>
              );
            })}
          </div>

          {activeExerciseId && (
            <div className="space-y-2.5">
              {activeExerciseLogs.map((log) => {
                const ex = exerciseById.get(log.exerciseId)!;
                const totalVolume = log.sets.reduce((sum, s) => sum + s.weightKg * s.reps, 0);
                return (
                  <div
                    key={log.id}
                    className="rounded-2xl bg-[#141417] border border-zinc-800/90 p-4"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div>
                        <p className="text-xs font-bold text-lime-400">
                          {formatDisplayDate(log.date)}
                        </p>
                        <p className="text-[11px] text-zinc-400 mt-0.5">
                          {log.sets.length} {log.sets.length === 1 ? 'set' : 'sets'}
                          {totalVolume > 0 ? ` · ${Math.round(totalVolume)} kg total volume` : ''}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onEditLog(log, ex)}
                        aria-label="Edit workout log"
                        className="p-2 rounded-xl bg-zinc-800/90 text-zinc-300 active:scale-95"
                      >
                        <Pencil className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {log.sets.map((s, idx) => (
                        <div
                          key={s.id}
                          className="px-2.5 py-1.5 rounded-xl bg-[#1C1C21] border border-zinc-800 text-xs font-semibold text-zinc-100"
                        >
                          <span className="text-zinc-500 mr-1">#{idx + 1}</span>
                          {s.weightKg > 0 ? `${s.weightKg} kg` : 'BW'} × {s.reps}
                        </div>
                      ))}
                    </div>

                    {log.notes && (
                      <p className="text-xs text-zinc-400 mt-2.5 italic">“{log.notes}”</p>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
