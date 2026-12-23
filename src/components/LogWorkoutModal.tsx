import React, { useState } from 'react';
import { Calendar, Plus, Trash2, X } from 'lucide-react';
import { MUSCLE_MAP } from '../data/muscles';
import { createId, getTodayDateString } from '../data/storage';
import type { Exercise, WorkoutLog, WorkoutSet } from '../types';

interface DraftSet {
  id: string;
  weightKg: string;
  reps: string;
}

interface LogWorkoutModalProps {
  exercise: Exercise;
  editingLog?: WorkoutLog | null;
  onSave: (data: {
    id?: string;
    exerciseId: string;
    date: string;
    sets: WorkoutSet[];
    notes?: string;
  }) => void;
  onDelete?: (logId: string) => void;
  onClose: () => void;
}

export const LogWorkoutModal: React.FC<LogWorkoutModalProps> = ({
  exercise,
  editingLog,
  onSave,
  onDelete,
  onClose,
}) => {
  const [date, setDate] = useState(editingLog?.date ?? getTodayDateString());
  const [sets, setSets] = useState<DraftSet[]>(() => {
    if (editingLog && editingLog.sets.length > 0) {
      return editingLog.sets.map((s) => ({
        id: s.id,
        weightKg: String(s.weightKg),
        reps: String(s.reps),
      }));
    }
    return [{ id: createId('set'), weightKg: '', reps: '' }];
  });
  const [notes, setNotes] = useState(editingLog?.notes ?? '');

  const addSetRow = () => {
    const prev = sets[sets.length - 1];
    setSets((curr) => [
      ...curr,
      {
        id: createId('set'),
        weightKg: prev ? prev.weightKg : '',
        reps: prev ? prev.reps : '',
      },
    ]);
  };

  const updateSet = (id: string, field: 'weightKg' | 'reps', value: string) => {
    setSets((curr) =>
      curr.map((s) => (s.id === id ? { ...s, [field]: value } : s))
    );
  };

  const removeSet = (id: string) => {
    setSets((curr) => (curr.length > 1 ? curr.filter((s) => s.id !== id) : curr));
  };

  const validSets: WorkoutSet[] = sets
    .map((s) => {
      const repsNum = parseInt(s.reps, 10);
      const weightNum = s.weightKg.trim() === '' ? 0 : parseFloat(s.weightKg);
      if (Number.isNaN(repsNum) || repsNum <= 0) return null;
      if (Number.isNaN(weightNum) || weightNum < 0) return null;
      return {
        id: s.id,
        reps: repsNum,
        weightKg: Math.round(weightNum * 100) / 100,
      };
    })
    .filter((s): s is WorkoutSet => s !== null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validSets.length === 0) return;
    onSave({
      id: editingLog?.id,
      exerciseId: exercise.id,
      date,
      sets: validSets,
      notes: notes.trim() || undefined,
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/75 backdrop-blur-sm"
      onClick={onClose}
    >
      <form
        onSubmit={handleSubmit}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-lg max-h-[90vh] flex flex-col rounded-t-3xl sm:rounded-3xl bg-[#121826] border border-slate-700/70 shadow-2xl overflow-hidden"
      >
        {/* Header */}
        <div className="px-5 py-4 border-b border-slate-800 flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h2 className="text-lg font-bold text-white truncate">{exercise.name}</h2>
            <div className="flex flex-wrap items-center gap-1.5 mt-1">
              <span className="text-[11px] font-semibold px-2 py-0.5 rounded-md bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                {MUSCLE_MAP[exercise.primaryMuscle].name}
              </span>
              {exercise.secondaryMuscles.map((m) => (
                <span
                  key={m}
                  className="text-[11px] font-medium px-2 py-0.5 rounded-md bg-slate-800 text-slate-300 border border-slate-700/70"
                >
                  {MUSCLE_MAP[m].name}
                </span>
              ))}
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close logger"
            className="p-2 rounded-xl bg-slate-800 text-slate-300 shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4">
          {/* Date selector */}
          <div className="flex items-center justify-between gap-3 rounded-2xl bg-[#1A2234] border border-slate-700/70 px-3.5 py-2.5">
            <div className="flex items-center gap-2 text-slate-300 text-xs font-semibold">
              <Calendar className="w-4 h-4 text-emerald-400" />
              Workout Date
            </div>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              required
              className="bg-transparent text-sm font-semibold text-white focus:outline-none [color-scheme:dark]"
            />
          </div>

          {/* Sets Table */}
          <div className="min-w-0">
            <div className="grid grid-cols-[36px_minmax(0,1fr)_minmax(0,1fr)_36px] gap-2 px-0.5 mb-2 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              <span>Set</span>
              <span>Weight (kg)</span>
              <span>Reps</span>
              <span />
            </div>

            <div className="space-y-2">
              {sets.map((s, idx) => (
                <div
                  key={s.id}
                  className="grid grid-cols-[36px_minmax(0,1fr)_minmax(0,1fr)_36px] gap-2 items-center"
                >
                  <div className="h-11 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center text-xs font-bold text-slate-400">
                    #{idx + 1}
                  </div>
                  <input
                    type="number"
                    inputMode="decimal"
                    step="any"
                    min="0"
                    value={s.weightKg}
                    onChange={(e) => updateSet(s.id, 'weightKg', e.target.value)}
                    placeholder="0 (BW)"
                    aria-label={`Set ${idx + 1} weight in kg`}
                    className="h-11 min-w-0 w-full rounded-xl bg-[#1A2234] border border-slate-700 px-3 text-base font-semibold text-white placeholder-slate-500 focus:border-emerald-400 focus:outline-none"
                  />
                  <input
                    type="number"
                    inputMode="numeric"
                    min="1"
                    value={s.reps}
                    onChange={(e) => updateSet(s.id, 'reps', e.target.value)}
                    placeholder="Reps"
                    aria-label={`Set ${idx + 1} reps`}
                    className="h-11 min-w-0 w-full rounded-xl bg-[#1A2234] border border-slate-700 px-3 text-base font-semibold text-white placeholder-slate-500 focus:border-emerald-400 focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => removeSet(s.id)}
                    disabled={sets.length === 1}
                    aria-label={`Remove set ${idx + 1}`}
                    className="h-11 w-9 rounded-xl flex items-center justify-center text-slate-400 disabled:opacity-30 active:bg-slate-800"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={addSetRow}
              className="mt-3 w-full py-2.5 rounded-xl border border-dashed border-slate-600 text-slate-200 text-xs font-semibold flex items-center justify-center gap-1.5 active:bg-slate-800"
            >
              <Plus className="w-4 h-4" />
              Add Set
            </button>
          </div>

          {/* Session Notes */}
          <div>
            <label htmlFor="log-notes" className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
              Session Note (optional)
            </label>
            <input
              id="log-notes"
              type="text"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="e.g., felt strong, increase weight next time"
              className="w-full rounded-2xl bg-[#1A2234] border border-slate-700 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-emerald-400 focus:outline-none"
            />
          </div>

          {editingLog && onDelete && (
            <button
              type="button"
              onClick={() => onDelete(editingLog.id)}
              className="flex items-center gap-2 text-xs font-semibold text-rose-400 pt-1"
            >
              <Trash2 className="w-4 h-4" />
              Delete this workout log
            </button>
          )}
        </div>

        {/* Footer */}
        <div className="px-5 py-3.5 border-t border-slate-800 bg-[#101624] safe-bottom">
          <button
            type="submit"
            disabled={validSets.length === 0}
            className="w-full py-3.5 rounded-2xl bg-emerald-500 disabled:bg-slate-700 disabled:text-slate-500 text-slate-950 font-bold text-sm active:scale-[0.98] transition-transform"
          >
            {editingLog
              ? `Update Log (${validSets.length} ${validSets.length === 1 ? 'set' : 'sets'})`
              : `Save Workout (${validSets.length} ${validSets.length === 1 ? 'set' : 'sets'})`}
          </button>
        </div>
      </form>
    </div>
  );
};
