import React, { useMemo, useState } from 'react';
import { Calendar, Check, ChevronDown, ChevronUp, Plus, Sparkles, Trash2, X } from 'lucide-react';
import { detectExerciseMuscles, searchExerciseSuggestions } from '../data/exerciseMatcher';
import { MUSCLE_GROUPS, MUSCLE_MAP, MUSCLES } from '../data/muscles';
import { createId, getTodayDateString } from '../data/storage';
import type { Exercise, MuscleId, WorkoutLog, WorkoutSet } from '../types';
import { formatDisplayDate } from '../utils/recency';

interface DraftSet {
  id: string;
  weightKg: string;
  reps: string;
}

interface QuickLogModalProps {
  existingExercises: Exercise[];
  latestLogByExerciseId: Map<string, WorkoutLog>;
  onSaveQuickLog: (payload: {
    exerciseName: string;
    existingExerciseId?: string;
    primaryMuscle: MuscleId;
    secondaryMuscles: MuscleId[];
    date: string;
    sets: WorkoutSet[];
    notes?: string;
  }) => void;
  onClose: () => void;
}

export const QuickLogModal: React.FC<QuickLogModalProps> = ({
  existingExercises,
  latestLogByExerciseId,
  onSaveQuickLog,
  onClose,
}) => {
  const [name, setName] = useState('');
  const [date, setDate] = useState(getTodayDateString());
  const [sets, setSets] = useState<DraftSet[]>([
    { id: createId('set'), weightKg: '', reps: '' },
  ]);
  const [notes, setNotes] = useState('');

  // Manual muscle override state
  const [manualOverride, setManualOverride] = useState(false);
  const [showMuscleEditor, setShowMuscleEditor] = useState(false);
  const [manualPrimary, setManualPrimary] = useState<MuscleId>('mid_lower_chest');
  const [manualSecondary, setManualSecondary] = useState<MuscleId[]>([]);

  // Check if user already has this exercise saved
  const matchedExisting = useMemo(() => {
    const clean = name.trim().toLowerCase();
    if (!clean) return null;
    return existingExercises.find((e) => e.name.trim().toLowerCase() === clean) ?? null;
  }, [name, existingExercises]);

  const previousLog = matchedExisting ? latestLogByExerciseId.get(matchedExisting.id) ?? null : null;

  // Run automatic muscle detection
  const autoDetected = useMemo(() => {
    if (matchedExisting) {
      return {
        matchedName: matchedExisting.name,
        primaryMuscle: matchedExisting.primaryMuscle,
        secondaryMuscles: matchedExisting.secondaryMuscles,
        source: 'saved' as const,
      };
    }
    const detected = detectExerciseMuscles(name);
    if (!detected) return null;
    return {
      ...detected,
      source: 'auto' as const,
    };
  }, [name, matchedExisting]);

  const effectivePrimary: MuscleId = manualOverride
    ? manualPrimary
    : autoDetected?.primaryMuscle ?? manualPrimary;

  const effectiveSecondary: MuscleId[] = manualOverride
    ? manualSecondary
    : autoDetected?.secondaryMuscles ?? manualSecondary;

  // Live suggestions combining saved exercises + built-in library
  const suggestions = useMemo(() => {
    const q = name.trim().toLowerCase();
    if (q.length < 2) return [];
    const savedMatches = existingExercises
      .filter((e) => e.name.toLowerCase().includes(q) && e.name.toLowerCase() !== q)
      .slice(0, 3)
      .map((e) => ({
        name: e.name,
        primaryMuscle: e.primaryMuscle,
        secondaryMuscles: e.secondaryMuscles,
        isSaved: true,
      }));
    const savedNames = new Set(savedMatches.map((s) => s.name.toLowerCase()));
    const libMatches = searchExerciseSuggestions(name, 5)
      .filter((t) => !savedNames.has(t.name.toLowerCase()) && t.name.toLowerCase() !== q)
      .map((t) => ({
        name: t.name,
        primaryMuscle: t.primaryMuscle,
        secondaryMuscles: t.secondaryMuscles,
        isSaved: false,
      }));
    return [...savedMatches, ...libMatches].slice(0, 5);
  }, [name, existingExercises]);

  const handlePickSuggestion = (s: {
    name: string;
    primaryMuscle: MuscleId;
    secondaryMuscles: MuscleId[];
  }) => {
    setName(s.name);
    setManualOverride(false);
    setManualPrimary(s.primaryMuscle);
    setManualSecondary(s.secondaryMuscles);
  };

  const handleToggleMuscleEditor = () => {
    if (!showMuscleEditor && !manualOverride && autoDetected) {
      setManualPrimary(autoDetected.primaryMuscle);
      setManualSecondary(autoDetected.secondaryMuscles);
    }
    setShowMuscleEditor((v) => !v);
  };

  const handleSelectPrimary = (id: MuscleId) => {
    setManualOverride(true);
    setManualPrimary(id);
    setManualSecondary((prev) => prev.filter((m) => m !== id));
  };

  const handleToggleSecondary = (id: MuscleId) => {
    if (id === effectivePrimary) return;
    setManualOverride(true);
    setManualPrimary(effectivePrimary);
    setManualSecondary((prev) => {
      const base = manualOverride ? prev : effectiveSecondary;
      return base.includes(id) ? base.filter((m) => m !== id) : [...base, id];
    });
  };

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
    setSets((curr) => curr.map((s) => (s.id === id ? { ...s, [field]: value } : s)));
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

  const canSave = name.trim().length > 0 && validSets.length > 0 && (Boolean(autoDetected) || manualOverride);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!canSave) return;
    onSaveQuickLog({
      exerciseName: name.trim(),
      existingExerciseId: matchedExisting?.id,
      primaryMuscle: effectivePrimary,
      secondaryMuscles: effectiveSecondary.filter((m) => m !== effectivePrimary),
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
        className="w-full max-w-lg max-h-[92vh] flex flex-col rounded-t-3xl sm:rounded-3xl bg-[#141417] border border-zinc-800 shadow-2xl overflow-hidden"
      >
        {/* Header */}
        <div className="px-5 py-4 border-b border-zinc-800 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-lime-400" />
              Quick Log Workout
            </h2>
            <p className="text-[11px] text-zinc-400 mt-0.5">
              Type any exercise — muscles are detected &amp; logged automatically
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close quick log"
            className="p-2 rounded-xl bg-zinc-800 text-zinc-300"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4">
          {/* Exercise Name + Autocomplete */}
          <div className="relative">
            <label htmlFor="quick-exercise-name" className="block text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-1.5">
              Exercise
            </label>
            <input
              id="quick-exercise-name"
              type="text"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                setManualOverride(false);
              }}
              placeholder="e.g., Face Pulls, Hammer Curls, Incline DB Press"
              autoFocus
              required
              className="w-full rounded-2xl bg-[#1C1C21] border border-zinc-700 px-4 py-3 text-base text-white placeholder-zinc-500 focus:border-lime-400 focus:outline-none"
            />

            {/* Live suggestions */}
            {suggestions.length > 0 && (
              <div className="mt-1.5 rounded-2xl bg-[#0F0F12] border border-zinc-800 divide-y divide-zinc-800 overflow-hidden">
                {suggestions.map((s) => (
                  <button
                    key={s.name}
                    type="button"
                    onClick={() => handlePickSuggestion(s)}
                    className="w-full px-3.5 py-2.5 text-left flex items-center justify-between gap-2 active:bg-zinc-800"
                  >
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-white truncate">{s.name}</p>
                      <p className="text-[10px] text-zinc-400 truncate">
                        {MUSCLE_MAP[s.primaryMuscle].name}
                        {s.secondaryMuscles.length > 0
                          ? ` · ${s.secondaryMuscles.map((m) => MUSCLE_MAP[m].shortName).join(', ')}`
                          : ''}
                      </p>
                    </div>
                    <span className="text-[10px] font-semibold text-lime-400 shrink-0">
                      {s.isSaved ? 'Saved' : 'Auto'}
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Detected Target Muscles Banner */}
          <div className="rounded-2xl bg-[#1C1C21]/90 border border-zinc-800 p-3.5">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5">
                {autoDetected && !manualOverride ? (
                  <span className="inline-flex items-center gap-1 text-[11px] font-bold text-lime-400">
                    <Check className="w-3.5 h-3.5" />
                    {autoDetected.source === 'saved' ? 'Your Saved Muscles' : 'Auto-Detected Muscles'}
                  </span>
                ) : manualOverride ? (
                  <span className="text-[11px] font-bold text-lime-300">Custom Muscles Selected</span>
                ) : (
                  <span className="text-[11px] font-semibold text-amber-300">
                    {name.trim().length > 1
                      ? 'Unrecognized exercise — pick muscles below'
                      : 'Target muscles will appear as you type'}
                  </span>
                )}
              </div>
              <button
                type="button"
                onClick={handleToggleMuscleEditor}
                className="text-[11px] font-semibold text-zinc-300 flex items-center gap-1 px-2 py-1 rounded-lg bg-zinc-800"
              >
                {showMuscleEditor ? 'Hide' : 'Edit'}
                {showMuscleEditor ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
              </button>
            </div>

            {(autoDetected || manualOverride) && (
              <div className="flex flex-wrap items-center gap-1.5 mt-2">
                <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-md bg-lime-400/15 text-lime-300 border border-lime-400/35">
                  Primary: {MUSCLE_MAP[effectivePrimary].name}
                </span>
                {effectiveSecondary.map((m) => (
                  <span
                    key={m}
                    className="text-[11px] font-medium px-2 py-0.5 rounded-md bg-zinc-800 text-zinc-300 border border-zinc-700/70"
                  >
                    {MUSCLE_MAP[m].name}
                  </span>
                ))}
              </div>
            )}

            {/* Expandable Muscle Picker if user wants to tweak or unrecognized */}
            {(showMuscleEditor || (name.trim().length > 2 && !autoDetected && !manualOverride)) && (
              <div className="mt-3 pt-3 border-t border-zinc-800 space-y-3">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-zinc-400 mb-1.5">
                    Primary Muscle
                  </p>
                  <div className="space-y-2 max-h-36 overflow-y-auto pr-1">
                    {MUSCLE_GROUPS.map((group) => (
                      <div key={group}>
                        <p className="text-[10px] text-zinc-500 font-semibold mb-1">{group}</p>
                        <div className="flex flex-wrap gap-1.5">
                          {MUSCLES.filter((m) => m.group === group).map((m) => {
                            const active = (manualOverride || autoDetected) && effectivePrimary === m.id;
                            return (
                              <button
                                key={m.id}
                                type="button"
                                onClick={() => handleSelectPrimary(m.id)}
                                className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold border ${
                                  active
                                    ? 'bg-lime-400 text-zinc-950 border-lime-400'
                                    : 'bg-zinc-900 text-zinc-300 border-zinc-800'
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

                <div>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-zinc-400 mb-1">
                    Secondary Muscles (strong stimulus only)
                  </p>
                  <div className="flex flex-wrap gap-1.5 max-h-28 overflow-y-auto pr-1">
                    {MUSCLES.filter((m) => m.id !== effectivePrimary).map((m) => {
                      const active = effectiveSecondary.includes(m.id);
                      return (
                        <button
                          key={m.id}
                          type="button"
                          onClick={() => handleToggleSecondary(m.id)}
                          className={`px-2.5 py-1 rounded-lg text-[11px] font-medium border ${
                            active
                              ? 'bg-lime-400/15 text-lime-200 border-lime-400/50'
                              : 'bg-zinc-900 text-zinc-400 border-zinc-800'
                          }`}
                        >
                          {m.shortName}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Date selector */}
          <div className="flex items-center justify-between gap-3 rounded-2xl bg-[#1C1C21] border border-zinc-800 px-3.5 py-2.5">
            <div className="flex items-center gap-2 text-zinc-300 text-xs font-semibold">
              <Calendar className="w-4 h-4 text-lime-400" />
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

          {/* Previous session reference (when logging a saved exercise) */}
          {previousLog && previousLog.sets.length > 0 && (
            <div className="rounded-2xl bg-[#1C1C21]/75 border border-zinc-800 px-3.5 py-2.5">
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-400">
                  Last Session
                </span>
                <span className="text-[11px] font-medium text-zinc-400">
                  {formatDisplayDate(previousLog.date)}
                </span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {previousLog.sets.map((ps, i) => (
                  <span
                    key={ps.id}
                    className="text-[11px] font-semibold px-2 py-0.5 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-200"
                  >
                    <span className="text-zinc-500 mr-1">#{i + 1}</span>
                    {ps.weightKg > 0 ? `${ps.weightKg} kg` : 'BW'} × {ps.reps}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Sets Table */}
          <div className="min-w-0">
            <div className="grid grid-cols-[36px_minmax(0,1fr)_minmax(0,1fr)_36px] gap-2 px-0.5 mb-2 text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
              <span>Set</span>
              <span>Weight (kg)</span>
              <span>Reps</span>
              <span />
            </div>

            <div className="space-y-2">
              {sets.map((s, idx) => {
                const prevSet = previousLog?.sets[idx];
                return (
                  <div
                    key={s.id}
                    className="grid grid-cols-[36px_minmax(0,1fr)_minmax(0,1fr)_36px] gap-2 items-center"
                  >
                    <div className="h-11 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center text-xs font-bold text-zinc-400">
                      #{idx + 1}
                    </div>
                    <input
                      type="number"
                      inputMode="decimal"
                      step="any"
                      min="0"
                      value={s.weightKg}
                      onChange={(e) => updateSet(s.id, 'weightKg', e.target.value)}
                      placeholder={
                        prevSet
                          ? prevSet.weightKg > 0
                            ? `${prevSet.weightKg}`
                            : '0 (BW)'
                          : '0 (BW)'
                      }
                      aria-label={`Quick log set ${idx + 1} weight in kg`}
                      className="h-11 min-w-0 w-full rounded-xl bg-[#1C1C21] border border-zinc-700 px-3 text-base font-semibold text-white placeholder-zinc-500 focus:border-lime-400 focus:outline-none"
                    />
                    <input
                      type="number"
                      inputMode="numeric"
                      min="1"
                      value={s.reps}
                      onChange={(e) => updateSet(s.id, 'reps', e.target.value)}
                      placeholder={prevSet ? `${prevSet.reps}` : 'Reps'}
                      aria-label={`Quick log set ${idx + 1} reps`}
                      className="h-11 min-w-0 w-full rounded-xl bg-[#1C1C21] border border-zinc-700 px-3 text-base font-semibold text-white placeholder-zinc-500 focus:border-lime-400 focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => removeSet(s.id)}
                      disabled={sets.length === 1}
                      aria-label={`Remove set ${idx + 1}`}
                      className="h-11 w-9 rounded-xl flex items-center justify-center text-zinc-400 disabled:opacity-30 active:bg-zinc-800"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                );
              })}
            </div>

            <button
              type="button"
              onClick={addSetRow}
              className="mt-3 w-full py-2.5 rounded-xl border border-dashed border-zinc-700 text-zinc-200 text-xs font-semibold flex items-center justify-center gap-1.5 active:bg-zinc-800"
            >
              <Plus className="w-4 h-4" />
              Add Set
            </button>
          </div>

          {/* Optional Session Notes */}
          <div>
            <label htmlFor="quick-log-notes" className="block text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-1.5">
              Note (optional)
            </label>
            <input
              id="quick-log-notes"
              type="text"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="e.g., controlled pause at contraction"
              className="w-full rounded-2xl bg-[#1C1C21] border border-zinc-700 px-3.5 py-2.5 text-sm text-white placeholder-zinc-500 focus:border-lime-400 focus:outline-none"
            />
          </div>
        </div>

        {/* Footer */}
        <div className="px-5 py-3.5 border-t border-zinc-800 bg-[#101013] safe-bottom">
          <button
            type="submit"
            disabled={!canSave}
            className="w-full py-3.5 rounded-2xl bg-lime-400 disabled:bg-zinc-800 disabled:text-zinc-500 text-zinc-950 font-bold text-sm active:scale-[0.98] transition-transform"
          >
            Log &amp; Update Muscles ({validSets.length} {validSets.length === 1 ? 'set' : 'sets'})
          </button>
        </div>
      </form>
    </div>
  );
};
