import { MUSCLES } from '../data/muscles';
import { getTodayDateString } from '../data/storage';
import type { Exercise, MuscleId, MuscleRecency, RecencyLevel, WorkoutLog } from '../types';

function parseLocalDate(dateStr: string): Date {
  const [y, m, d] = dateStr.split('-').map(Number);
  return new Date(y, (m || 1) - 1, d || 1);
}

export function diffDaysFromToday(dateStr: string, todayStr = getTodayDateString()): number {
  const d1 = parseLocalDate(todayStr);
  const d2 = parseLocalDate(dateStr);
  const diffMs = d1.getTime() - d2.getTime();
  return Math.max(0, Math.round(diffMs / (1000 * 60 * 60 * 24)));
}

export function getRecencyLevel(daysAgo: number | null): RecencyLevel {
  if (daysAgo === null) return 'untrained';
  if (daysAgo <= 1) return 'recent';
  if (daysAgo <= 3) return 'recovering';
  if (daysAgo <= 6) return 'ready';
  return 'untrained';
}

export function formatDaysAgo(daysAgo: number | null): string {
  if (daysAgo === null) return 'Not trained yet';
  if (daysAgo === 0) return 'Trained today';
  if (daysAgo === 1) return 'Yesterday';
  return `${daysAgo} days ago`;
}

export function formatDisplayDate(dateStr: string): string {
  const today = getTodayDateString();
  const days = diffDaysFromToday(dateStr, today);
  const d = parseLocalDate(dateStr);
  const formatted = d.toLocaleDateString(undefined, {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  });
  if (days === 0) return `Today · ${formatted}`;
  if (days === 1) return `Yesterday · ${formatted}`;
  return formatted;
}

export function computeMuscleRecency(
  exercises: Exercise[],
  logs: WorkoutLog[]
): Record<MuscleId, MuscleRecency> {
  const exerciseById = new Map<string, Exercise>();
  for (const ex of exercises) {
    exerciseById.set(ex.id, ex);
  }

  const today = getTodayDateString();
  const result = {} as Record<MuscleId, MuscleRecency>;

  for (const m of MUSCLES) {
    result[m.id] = {
      muscleId: m.id,
      lastDate: null,
      daysAgo: null,
      level: 'untrained',
      lastRole: null,
      setsLast7Days: 0,
    };
  }

  for (const log of logs) {
    const ex = exerciseById.get(log.exerciseId);
    if (!ex || log.sets.length === 0) continue;

    const daysAgo = diffDaysFromToday(log.date, today);
    const hitTargets: Array<{ muscleId: MuscleId; role: 'primary' | 'secondary' }> = [
      { muscleId: ex.primaryMuscle, role: 'primary' },
      ...ex.secondaryMuscles
        .filter((m) => m !== ex.primaryMuscle)
        .map((m) => ({ muscleId: m, role: 'secondary' as const })),
    ];

    for (const target of hitTargets) {
      const entry = result[target.muscleId];
      if (!entry) continue;

      if (daysAgo <= 6) {
        entry.setsLast7Days += log.sets.length;
      }

      if (
        entry.lastDate === null ||
        log.date > entry.lastDate ||
        (log.date === entry.lastDate && target.role === 'primary')
      ) {
        entry.lastDate = log.date;
        entry.daysAgo = daysAgo;
        entry.level = getRecencyLevel(daysAgo);
        entry.lastRole = target.role;
      }
    }
  }

  return result;
}
