import type { MuscleGroup, MuscleId, MuscleInfo, RecencyLevel } from '../types';

export const MUSCLE_GROUPS: MuscleGroup[] = [
  'Chest',
  'Shoulders',
  'Biceps & Forearms',
  'Triceps',
  'Back',
  'Core',
  'Legs',
];

export const MUSCLES: MuscleInfo[] = [
  // Chest
  {
    id: 'upper_chest',
    name: 'Upper Chest',
    shortName: 'Upper Chest',
    subtitle: 'Clavicular Pectoralis',
    focusCamera: 'front',
    group: 'Chest',
  },
  {
    id: 'mid_lower_chest',
    name: 'Mid & Lower Chest',
    shortName: 'Mid/Low Chest',
    subtitle: 'Sternal & Costal Pecs',
    focusCamera: 'front',
    group: 'Chest',
  },

  // Shoulders
  {
    id: 'front_delts',
    name: 'Front Delts',
    shortName: 'Front Delt',
    subtitle: 'Anterior Deltoid',
    focusCamera: 'front',
    group: 'Shoulders',
  },
  {
    id: 'lateral_delts',
    name: 'Lateral Delts',
    shortName: 'Lateral Delt',
    subtitle: 'Side / Medial Deltoid',
    focusCamera: 'side',
    group: 'Shoulders',
  },
  {
    id: 'rear_delts',
    name: 'Rear Delts',
    shortName: 'Rear Delt',
    subtitle: 'Posterior Deltoid',
    focusCamera: 'back',
    group: 'Shoulders',
  },

  // Biceps & Forearms
  {
    id: 'biceps_long_head',
    name: 'Biceps Long Head',
    shortName: 'Bicep Long',
    subtitle: 'Outer Peak of Bicep',
    focusCamera: 'arms',
    group: 'Biceps & Forearms',
  },
  {
    id: 'biceps_short_head',
    name: 'Biceps Short Head',
    shortName: 'Bicep Short',
    subtitle: 'Inner Thickness of Bicep',
    focusCamera: 'arms',
    group: 'Biceps & Forearms',
  },
  {
    id: 'brachialis',
    name: 'Brachialis',
    shortName: 'Brachialis',
    subtitle: 'Outer Side Upper Arm (Under Bicep)',
    focusCamera: 'arms',
    group: 'Biceps & Forearms',
  },
  {
    id: 'forearms',
    name: 'Forearms',
    shortName: 'Forearms',
    subtitle: 'Brachioradialis & Wrist Flexors',
    focusCamera: 'arms',
    group: 'Biceps & Forearms',
  },

  // Triceps
  {
    id: 'triceps_long_head',
    name: 'Triceps Long Head',
    shortName: 'Tricep Long',
    subtitle: 'Inner Back Arm (Largest Head)',
    focusCamera: 'back',
    group: 'Triceps',
  },
  {
    id: 'triceps_lateral_head',
    name: 'Triceps Lateral Head',
    shortName: 'Tricep Lat.',
    subtitle: 'Outer Horseshoe of Tricep',
    focusCamera: 'back',
    group: 'Triceps',
  },
  {
    id: 'triceps_medial_head',
    name: 'Triceps Medial Head',
    shortName: 'Tricep Med.',
    subtitle: 'Lower Tricep Above Elbow',
    focusCamera: 'back',
    group: 'Triceps',
  },

  // Back
  {
    id: 'upper_traps',
    name: 'Upper Traps',
    shortName: 'Upper Traps',
    subtitle: 'Neck & Upper Shoulder Slope',
    focusCamera: 'back',
    group: 'Back',
  },
  {
    id: 'mid_traps_rhomboids',
    name: 'Mid Traps & Rhomboids',
    shortName: 'Mid Traps',
    subtitle: 'Between Shoulder Blades',
    focusCamera: 'back',
    group: 'Back',
  },
  {
    id: 'lower_traps',
    name: 'Lower Traps',
    shortName: 'Lower Traps',
    subtitle: 'Mid-Spine Scapular Stabilizers',
    focusCamera: 'back',
    group: 'Back',
  },
  {
    id: 'lats',
    name: 'Lats',
    shortName: 'Lats',
    subtitle: 'Latissimus Dorsi (Wings)',
    focusCamera: 'back',
    group: 'Back',
  },
  {
    id: 'lower_back',
    name: 'Lower Back',
    shortName: 'Lower Back',
    subtitle: 'Spinal Erectors',
    focusCamera: 'back',
    group: 'Back',
  },

  // Core
  {
    id: 'upper_abs',
    name: 'Upper Abs',
    shortName: 'Upper Abs',
    subtitle: 'Upper Rectus Abdominis',
    focusCamera: 'upper',
    group: 'Core',
  },
  {
    id: 'lower_abs',
    name: 'Lower Abs',
    shortName: 'Lower Abs',
    subtitle: 'Lower Rectus Abdominis',
    focusCamera: 'upper',
    group: 'Core',
  },
  {
    id: 'obliques',
    name: 'Obliques',
    shortName: 'Obliques',
    subtitle: 'Side Core & Serratus',
    focusCamera: 'side',
    group: 'Core',
  },

  // Legs
  {
    id: 'glutes_max',
    name: 'Glutes',
    shortName: 'Glutes',
    subtitle: 'Gluteus Maximus',
    focusCamera: 'back',
    group: 'Legs',
  },
  {
    id: 'glutes_med',
    name: 'Side Glutes',
    shortName: 'Side Glutes',
    subtitle: 'Gluteus Medius (Upper/Outer Hip)',
    focusCamera: 'side',
    group: 'Legs',
  },
  {
    id: 'quads_outer',
    name: 'Outer Quads',
    shortName: 'Outer Quad',
    subtitle: 'Vastus Lateralis (Quad Sweep)',
    focusCamera: 'legs',
    group: 'Legs',
  },
  {
    id: 'quads_center',
    name: 'Front Quads',
    shortName: 'Front Quad',
    subtitle: 'Rectus Femoris (Center Thigh)',
    focusCamera: 'legs',
    group: 'Legs',
  },
  {
    id: 'quads_inner',
    name: 'Inner Quads (VMO)',
    shortName: 'Inner Quad',
    subtitle: 'Vastus Medialis (Teardrop)',
    focusCamera: 'legs',
    group: 'Legs',
  },
  {
    id: 'adductors',
    name: 'Inner Thighs',
    shortName: 'Adductors',
    subtitle: 'Hip Adductors',
    focusCamera: 'legs',
    group: 'Legs',
  },
  {
    id: 'hamstrings',
    name: 'Hamstrings',
    shortName: 'Hamstrings',
    subtitle: 'Back Thighs (Biceps Femoris & Semi)',
    focusCamera: 'back',
    group: 'Legs',
  },
  {
    id: 'calves_gastroc',
    name: 'Upper Calves',
    shortName: 'Upper Calf',
    subtitle: 'Gastrocnemius',
    focusCamera: 'back',
    group: 'Legs',
  },
  {
    id: 'calves_soleus',
    name: 'Lower Calves',
    shortName: 'Soleus',
    subtitle: 'Soleus (Deep Lower Calf)',
    focusCamera: 'back',
    group: 'Legs',
  },
];

export const MUSCLE_MAP: Record<MuscleId, MuscleInfo> = MUSCLES.reduce(
  (acc, m) => {
    acc[m.id] = m;
    return acc;
  },
  {} as Record<MuscleId, MuscleInfo>
);

export const RECENCY_STYLES: Record<
  RecencyLevel,
  {
    hex: number;
    badgeBg: string;
    badgeText: string;
    dot: string;
    label: string;
    shortLabel: string;
  }
> = {
  recent: {
    hex: 0xf97316,
    badgeBg: 'bg-orange-500/20 border-orange-500/40',
    badgeText: 'text-orange-300',
    dot: 'bg-orange-500',
    label: 'Trained 0–1d ago',
    shortLabel: '0–1d',
  },
  recovering: {
    hex: 0xeab308,
    badgeBg: 'bg-yellow-500/20 border-yellow-500/40',
    badgeText: 'text-yellow-300',
    dot: 'bg-yellow-400',
    label: 'Trained 2–3d ago',
    shortLabel: '2–3d',
  },
  ready: {
    hex: 0x10b981,
    badgeBg: 'bg-emerald-500/20 border-emerald-500/40',
    badgeText: 'text-emerald-300',
    dot: 'bg-emerald-500',
    label: 'Trained 4–6d ago',
    shortLabel: '4–6d',
  },
  untrained: {
    hex: 0x475569,
    badgeBg: 'bg-slate-700/60 border-slate-600/60',
    badgeText: 'text-slate-300',
    dot: 'bg-slate-500',
    label: '7+ days / Not logged',
    shortLabel: '7d+',
  },
};
