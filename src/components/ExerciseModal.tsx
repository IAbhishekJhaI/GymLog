import React, { useMemo, useState } from 'react';
import { Sparkles, Trash2, X } from 'lucide-react';
import { detectExerciseMuscles, searchExerciseSuggestions } from '../data/exerciseMatcher';
import { MUSCLE_GROUPS, MUSCLE_MAP, MUSCLES } from '../data/muscles';
import type { Exercise, MuscleId } from '../types';

interface ExerciseModalProps {
  initialPrimaryMuscle?: MuscleId;
  editingExercise?: Exercise | null;
  onSave: (data: {
    id?: string;
    name: string;
    primaryMuscle: MuscleId;
    secondaryMuscles: MuscleId[];
    notes?: string;
  }) => void;
  onDelete?: (exerciseId: string) => void;
  onClose: () => void;
}

export const ExerciseModal: React.FC<ExerciseModalProps> = ({
  initialPrimaryMuscle = 'mid_lower_chest',
  editingExercise,
  onSave,
  onDelete,
  onClose,
}) => {
  const [name, setName] = useState(editingExercise?.name ?? '');
  const [primaryMuscle, setPrimaryMuscle] = useState<MuscleId>(
    editingExercise?.primaryMuscle ?? initialPrimaryMuscle
  );
  const [secondaryMuscles, setSecondaryMuscles] = useState<MuscleId[]>(
    editingExercise?.secondaryMuscles ?? []
  );
  const [notes, setNotes] = useState(editingExercise?.notes ?? '');
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [userTouchedMuscles, setUserTouchedMuscles] = useState(Boolean(editingExercise));
  const [autoDetectedLabel, setAutoDetectedLabel] = useState<string | null>(null);

  const suggestions = useMemo(() => {
    if (editingExercise) return [];
    const q = name.trim().toLowerCase();
    if (q.length < 2) return [];
    return searchExerciseSuggestions(name, 4).filter((s) => s.name.toLowerCase() !== q);
  }, [name, editingExercise]);

  const handleNameChange = (val: string) => {
    setName(val);
    if (!editingExercise && !userTouchedMuscles) {
      const detected = detectExerciseMuscles(val);
      if (detected) {
        setPrimaryMuscle(detected.primaryMuscle);
        setSecondaryMuscles(detected.secondaryMuscles);
        setAutoDetectedLabel(
          `${MUSCLE_MAP[detected.primaryMuscle].name}${
            detected.secondaryMuscles.length > 0
              ? ` + ${detected.secondaryMuscles.map((m) => MUSCLE_MAP[m].shortName).join(', ')}`
              : ''
          }`
        );
      } else {
        setAutoDetectedLabel(null);
      }
    }
  };

  const handlePickSuggestion = (s: {
    name: string;
    primaryMuscle: MuscleId;
    secondaryMuscles: MuscleId[];
  }) => {
    setName(s.name);
    setPrimaryMuscle(s.primaryMuscle);
    setSecondaryMuscles(s.secondaryMuscles);
    setUserTouchedMuscles(false);
    setAutoDetectedLabel(
      `${MUSCLE_MAP[s.primaryMuscle].name}${
        s.secondaryMuscles.length > 0
          ? ` + ${s.secondaryMuscles.map((m) => MUSCLE_MAP[m].shortName).join(', ')}`
          : ''
      }`
    );
  };

  const handleSelectPrimary = (id: MuscleId) => {
    setUserTouchedMuscles(true);
    setAutoDetectedLabel(null);
    setPrimaryMuscle(id);
    setSecondaryMuscles((prev) => prev.filter((m) => m !== id));
  };

  const toggleSecondary = (id: MuscleId) => {
    if (id === primaryMuscle) return;
    setUserTouchedMuscles(true);
    setAutoDetectedLabel(null);
    setSecondaryMuscles((prev) =>
      prev.includes(id) ? prev.filter((m) => m !== id) : [...prev, id]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) return;
    onSave({
      id: editingExercise?.id,
      name: trimmed,
      primaryMuscle,
      secondaryMuscles: secondaryMuscles.filter((m) => m !== primaryMuscle),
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
        <div className="px-5 py-4 border-b border-slate-800 flex items-center justify-between">
          <h2 className="text-lg font-bold text-white">
            {editingExercise ? 'Edit Exercise' : 'Add Custom Exercise'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="p-2 rounded-xl bg-slate-800 text-slate-300"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form content */}
        <div className="flex-1 overflow-y-auto px-5 py-4 space-y-5">
          {/* Exercise Name */}
          <div>
            <label htmlFor="exercise-name" className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
              Exercise Name
            </label>
            <input
              id="exercise-name"
              type="text"
              value={name}
              onChange={(e) => handleNameChange(e.target.value)}
              placeholder="e.g., Face Pulls, Hammer Curl, Incline DB Press"
              autoFocus
              required
              className="w-full rounded-2xl bg-[#1A2234] border border-slate-700 px-4 py-3 text-base text-white placeholder-slate-500 focus:border-emerald-400 focus:outline-none"
            />

            {autoDetectedLabel && (
              <div className="mt-2 rounded-xl bg-emerald-500/10 border border-emerald-500/30 px-3 py-2 flex items-center gap-2">
                <Sparkles className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span className="text-[11px] font-semibold text-emerald-300">
                  Auto-selected: {autoDetectedLabel}
                </span>
              </div>
            )}

            {suggestions.length > 0 && (
              <div className="mt-1.5 rounded-2xl bg-[#0F1624] border border-slate-700/80 divide-y divide-slate-800/80 overflow-hidden">
                {suggestions.map((s) => (
                  <button
                    key={s.name}
                    type="button"
                    onClick={() => handlePickSuggestion(s)}
                    className="w-full px-3.5 py-2 text-left flex items-center justify-between gap-2 active:bg-slate-800"
                  >
                    <span className="text-xs font-semibold text-white truncate">{s.name}</span>
                    <span className="text-[10px] text-emerald-400 shrink-0">
                      {MUSCLE_MAP[s.primaryMuscle].shortName}
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Primary Muscle grouped */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
              Primary Muscle (1 required)
            </label>
            <div className="space-y-3">
              {MUSCLE_GROUPS.map((group) => (
                <div key={group}>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                    {group}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {MUSCLES.filter((m) => m.group === group).map((m) => {
                      const active = primaryMuscle === m.id;
                      return (
                        <button
                          key={m.id}
                          type="button"
                          onClick={() => handleSelectPrimary(m.id)}
                          className={`px-2.5 py-1.5 rounded-xl text-xs font-semibold border transition-colors ${
                            active
                              ? 'bg-emerald-500 text-slate-950 border-emerald-400'
                              : 'bg-[#1A2234] text-slate-300 border-slate-700/70'
                          }`}
                        >
                          {m.name}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Secondary Muscles */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">
              Secondary Muscles (optional)
            </label>
            <p className="text-[11px] text-slate-500 mb-2">
              Only add muscles that get strong working stimulus (skip mild stabilizers).
            </p>
            <div className="flex flex-wrap gap-1.5">
              {MUSCLES.filter((m) => m.id !== primaryMuscle).map((m) => {
                const active = secondaryMuscles.includes(m.id);
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => toggleSecondary(m.id)}
                    className={`px-2.5 py-1.5 rounded-xl text-xs font-medium border transition-colors ${
                      active
                        ? 'bg-sky-500/25 text-sky-200 border-sky-400/70'
                        : 'bg-slate-900/70 text-slate-400 border-slate-800'
                    }`}
                  >
                    {m.name}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Notes */}
          <div>
            <label htmlFor="exercise-notes" className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
              Notes (optional)
            </label>
            <input
              id="exercise-notes"
              type="text"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="e.g., 30° bench, pause at bottom"
              className="w-full rounded-2xl bg-[#1A2234] border border-slate-700 px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:border-emerald-400 focus:outline-none"
            />
          </div>

          {/* Delete option if editing */}
          {editingExercise && onDelete && (
            <div className="pt-2 border-t border-slate-800">
              {!confirmDelete ? (
                <button
                  type="button"
                  onClick={() => setConfirmDelete(true)}
                  className="flex items-center gap-2 text-xs font-semibold text-rose-400 py-2"
                >
                  <Trash2 className="w-4 h-4" />
                  Delete this exercise
                </button>
              ) : (
                <div className="rounded-2xl bg-rose-500/10 border border-rose-500/30 p-3 flex items-center justify-between gap-3">
                  <span className="text-xs text-rose-200">
                    Delete exercise and its logged history?
                  </span>
                  <div className="flex gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => setConfirmDelete(false)}
                      className="px-3 py-1.5 rounded-lg bg-slate-800 text-xs text-slate-300"
                    >
                      Cancel
                    </button>
                    <button
                      type="button"
                      onClick={() => onDelete(editingExercise.id)}
                      className="px-3 py-1.5 rounded-lg bg-rose-500 text-xs font-bold text-white"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-5 py-3.5 border-t border-slate-800 bg-[#101624] safe-bottom">
          <button
            type="submit"
            disabled={!name.trim()}
            className="w-full py-3.5 rounded-2xl bg-emerald-500 disabled:bg-slate-700 disabled:text-slate-500 text-slate-950 font-bold text-sm active:scale-[0.98] transition-transform"
          >
            {editingExercise ? 'Save Changes' : 'Save Exercise'}
          </button>
        </div>
      </form>
    </div>
  );
};
