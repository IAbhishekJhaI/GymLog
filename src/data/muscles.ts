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
    views: ['front'],
    group: 'Chest',
  },
  {
    id: 'mid_lower_chest',
    name: 'Mid & Lower Chest',
    shortName: 'Mid/Low Chest',
    subtitle: 'Sternal & Costal Pecs',
    views: ['front'],
    group: 'Chest',
  },

  // Shoulders
  {
    id: 'front_delts',
    name: 'Front Delts',
    shortName: 'Front Delt',
    subtitle: 'Anterior Deltoid',
    views: ['front', 'right', 'left'],
    group: 'Shoulders',
  },
  {
    id: 'lateral_delts',
    name: 'Lateral Delts',
    shortName: 'Lateral Delt',
    subtitle: 'Side / Medial Deltoid',
    views: ['right', 'left', 'front', 'back'],
    group: 'Shoulders',
  },
  {
    id: 'rear_delts',
    name: 'Rear Delts',
    shortName: 'Rear Delt',
    subtitle: 'Posterior Deltoid',
    views: ['back', 'right', 'left'],
    group: 'Shoulders',
  },

  // Biceps & Forearms
  {
    id: 'biceps_long_head',
    name: 'Biceps Long Head',
    shortName: 'Bicep Long',
    subtitle: 'Outer Peak of Bicep',
    views: ['front', 'right', 'left'],
    group: 'Biceps & Forearms',
  },
  {
    id: 'biceps_short_head',
    name: 'Biceps Short Head',
    shortName: 'Bicep Short',
    subtitle: 'Inner Thickness of Bicep',
    views: ['front'],
    group: 'Biceps & Forearms',
  },
  {
    id: 'brachialis',
    name: 'Brachialis',
    shortName: 'Brachialis',
    subtitle: 'Outer Side Upper Arm (Under Bicep)',
    views: ['right', 'left', 'front'],
    group: 'Biceps & Forearms',
  },
  {
    id: 'forearms',
    name: 'Forearms',
    shortName: 'Forearms',
    subtitle: 'Brachioradialis & Wrist Flexors',
    views: ['front', 'right', 'back', 'left'],
    group: 'Biceps & Forearms',
  },

  // Triceps
  {
    id: 'triceps_long_head',
    name: 'Triceps Long Head',
    shortName: 'Tricep Long',
    subtitle: 'Inner Back Arm (Largest Head)',
    views: ['back', 'right', 'left'],
    group: 'Triceps',
  },
  {
    id: 'triceps_lateral_head',
    name: 'Triceps Lateral Head',
    shortName: 'Tricep Lat.',
    subtitle: 'Outer Horseshoe of Tricep',
    views: ['back', 'right', 'left'],
    group: 'Triceps',
  },
  {
    id: 'triceps_medial_head',
    name: 'Triceps Medial Head',
    shortName: 'Tricep Med.',
    subtitle: 'Lower Tricep Above Elbow',
    views: ['back', 'right', 'left'],
    group: 'Triceps',
  },

  // Back
  {
    id: 'upper_traps',
    name: 'Upper Traps',
    shortName: 'Upper Traps',
    subtitle: 'Neck & Upper Shoulder Slope',
    views: ['front', 'back'],
    group: 'Back',
  },
  {
    id: 'mid_traps_rhomboids',
    name: 'Mid Traps & Rhomboids',
    shortName: 'Mid Traps',
    subtitle: 'Between Shoulder Blades',
    views: ['back'],
    group: 'Back',
  },
  {
    id: 'lower_traps',
    name: 'Lower Traps',
    shortName: 'Lower Traps',
    subtitle: 'Mid-Spine Scapular Stabilizers',
    views: ['back'],
    group: 'Back',
  },
  {
    id: 'lats',
    name: 'Lats',
    shortName: 'Lats',
    subtitle: 'Latissimus Dorsi (Wings)',
    views: ['back'],
    group: 'Back',
  },
  {
    id: 'lower_back',
    name: 'Lower Back',
    shortName: 'Lower Back',
    subtitle: 'Spinal Erectors',
    views: ['back'],
    group: 'Back',
  },

  // Core
  {
    id: 'upper_abs',
    name: 'Upper Abs',
    shortName: 'Upper Abs',
    subtitle: 'Upper Rectus Abdominis',
    views: ['front'],
    group: 'Core',
  },
  {
    id: 'lower_abs',
    name: 'Lower Abs',
    shortName: 'Lower Abs',
    subtitle: 'Lower Rectus Abdominis',
    views: ['front'],
    group: 'Core',
  },
  {
    id: 'obliques',
    name: 'Obliques',
    shortName: 'Obliques',
    subtitle: 'Side Core & Serratus',
    views: ['front', 'right', 'left'],
    group: 'Core',
  },

  // Legs
  {
    id: 'glutes_max',
    name: 'Glutes',
    shortName: 'Glutes',
    subtitle: 'Gluteus Maximus',
    views: ['back', 'right', 'left'],
    group: 'Legs',
  },
  {
    id: 'glutes_med',
    name: 'Side Glutes',
    shortName: 'Side Glutes',
    subtitle: 'Gluteus Medius (Upper/Outer Hip)',
    views: ['right', 'left', 'back'],
    group: 'Legs',
  },
  {
    id: 'quads_outer',
    name: 'Outer Quads',
    shortName: 'Outer Quad',
    subtitle: 'Vastus Lateralis (Quad Sweep)',
    views: ['front', 'right', 'left'],
    group: 'Legs',
  },
  {
    id: 'quads_center',
    name: 'Front Quads',
    shortName: 'Front Quad',
    subtitle: 'Rectus Femoris (Center Thigh)',
    views: ['front'],
    group: 'Legs',
  },
  {
    id: 'quads_inner',
    name: 'Inner Quads (VMO)',
    shortName: 'Inner Quad',
    subtitle: 'Vastus Medialis (Teardrop)',
    views: ['front'],
    group: 'Legs',
  },
  {
    id: 'adductors',
    name: 'Inner Thighs',
    shortName: 'Adductors',
    subtitle: 'Hip Adductors',
    views: ['front'],
    group: 'Legs',
  },
  {
    id: 'hamstrings',
    name: 'Hamstrings',
    shortName: 'Hamstrings',
    subtitle: 'Back Thighs (Biceps Femoris & Semi)',
    views: ['back'],
    group: 'Legs',
  },
  {
    id: 'calves_gastroc',
    name: 'Upper Calves',
    shortName: 'Upper Calf',
    subtitle: 'Gastrocnemius',
    views: ['front', 'back'],
    group: 'Legs',
  },
  {
    id: 'calves_soleus',
    name: 'Lower Calves',
    shortName: 'Soleus',
    subtitle: 'Soleus (Deep Lower Calf)',
    views: ['front', 'back'],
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
    fill: string;
    fillSelected: string;
    stroke: string;
    badgeBg: string;
    badgeText: string;
    dot: string;
    label: string;
    shortLabel: string;
  }
> = {
  recent: {
    fill: '#F97316',
    fillSelected: '#FB923C',
    stroke: '#FED7AA',
    badgeBg: 'bg-orange-500/20 border-orange-500/40',
    badgeText: 'text-orange-300',
    dot: 'bg-orange-500',
    label: 'Trained 0–1d ago',
    shortLabel: '0–1d',
  },
  recovering: {
    fill: '#EAB308',
    fillSelected: '#FACC15',
    stroke: '#FEF08A',
    badgeBg: 'bg-yellow-500/20 border-yellow-500/40',
    badgeText: 'text-yellow-300',
    dot: 'bg-yellow-400',
    label: 'Trained 2–3d ago',
    shortLabel: '2–3d',
  },
  ready: {
    fill: '#10B981',
    fillSelected: '#34D399',
    stroke: '#A7F3D0',
    badgeBg: 'bg-emerald-500/20 border-emerald-500/40',
    badgeText: 'text-emerald-300',
    dot: 'bg-emerald-500',
    label: 'Trained 4–6d ago',
    shortLabel: '4–6d',
  },
  untrained: {
    fill: '#334155',
    fillSelected: '#475569',
    stroke: '#94A3B8',
    badgeBg: 'bg-slate-700/60 border-slate-600/60',
    badgeText: 'text-slate-300',
    dot: 'bg-slate-500',
    label: '7+ days / Not logged',
    shortLabel: '7d+',
  },
};
