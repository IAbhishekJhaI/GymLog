export type MuscleId =
  // Chest
  | 'upper_chest'
  | 'mid_lower_chest'
  // Shoulders
  | 'front_delts'
  | 'lateral_delts'
  | 'rear_delts'
  // Biceps & Forearms
  | 'biceps_long_head'
  | 'biceps_short_head'
  | 'brachialis'
  | 'forearms'
  // Triceps
  | 'triceps_long_head'
  | 'triceps_lateral_head'
  | 'triceps_medial_head'
  // Back
  | 'upper_traps'
  | 'mid_traps_rhomboids'
  | 'lower_traps'
  | 'lats'
  | 'lower_back'
  // Core
  | 'upper_abs'
  | 'lower_abs'
  | 'obliques'
  // Legs
  | 'glutes_max'
  | 'glutes_med'
  | 'quads_outer'
  | 'quads_center'
  | 'quads_inner'
  | 'adductors'
  | 'hamstrings'
  | 'calves_gastroc'
  | 'calves_soleus';

export type BodyView = 'front' | 'right' | 'back' | 'left';

export type BodyRegion = 'full' | 'upper' | 'arms' | 'legs';

export type MuscleGroup =
  | 'Chest'
  | 'Shoulders'
  | 'Biceps & Forearms'
  | 'Triceps'
  | 'Back'
  | 'Core'
  | 'Legs';

export interface MuscleInfo {
  id: MuscleId;
  name: string;
  shortName: string;
  subtitle: string;
  views: BodyView[];
  group: MuscleGroup;
}

export interface Exercise {
  id: string;
  name: string;
  primaryMuscle: MuscleId;
  secondaryMuscles: MuscleId[];
  notes?: string;
  createdAt: string;
}

export interface WorkoutSet {
  id: string;
  reps: number;
  weightKg: number;
}

export interface WorkoutLog {
  id: string;
  exerciseId: string;
  date: string; // YYYY-MM-DD (local date)
  sets: WorkoutSet[];
  notes?: string;
  createdAt: string;
}

export type RecencyLevel = 'recent' | 'recovering' | 'ready' | 'untrained';

export interface MuscleRecency {
  muscleId: MuscleId;
  lastDate: string | null;
  daysAgo: number | null;
  level: RecencyLevel;
  lastRole: 'primary' | 'secondary' | null;
  setsLast7Days: number;
}

export interface AppData {
  exercises: Exercise[];
  logs: WorkoutLog[];
}
