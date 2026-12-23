import type { MuscleId } from '../types';

export interface ExerciseTemplate {
  name: string;
  aliases: string[];
  primaryMuscle: MuscleId;
  secondaryMuscles: MuscleId[];
}

export interface ExerciseMatchResult {
  matchedName: string;
  primaryMuscle: MuscleId;
  secondaryMuscles: MuscleId[];
  confidence: 'exact' | 'keyword';
}

export const EXERCISE_LIBRARY: ExerciseTemplate[] = [
  // ======================== CHEST ========================
  {
    name: 'Incline Dumbbell Press',
    aliases: ['incline db press', 'incline dumbbell bench', 'incline db bench', 'incline press'],
    primaryMuscle: 'upper_chest',
    secondaryMuscles: ['front_delts', 'mid_lower_chest', 'triceps_lateral_head'],
  },
  {
    name: 'Incline Barbell Bench Press',
    aliases: ['incline bench press', 'incline bench', 'incline bb press', 'incline barbell press'],
    primaryMuscle: 'upper_chest',
    secondaryMuscles: ['front_delts', 'mid_lower_chest', 'triceps_lateral_head'],
  },
  {
    name: 'Incline Smith Machine Press',
    aliases: ['incline smith press', 'smith incline bench', 'smith incline press'],
    primaryMuscle: 'upper_chest',
    secondaryMuscles: ['front_delts', 'triceps_lateral_head'],
  },
  {
    name: 'Low-to-High Cable Fly',
    aliases: ['low to high cable fly', 'incline cable fly', 'upper chest cable fly', 'incline fly', 'incline dumbbell fly'],
    primaryMuscle: 'upper_chest',
    secondaryMuscles: ['front_delts'],
  },
  {
    name: 'Flat Barbell Bench Press',
    aliases: ['bench press', 'barbell bench', 'flat bench', 'bb bench', 'bench'],
    primaryMuscle: 'mid_lower_chest',
    secondaryMuscles: ['upper_chest', 'front_delts', 'triceps_lateral_head', 'triceps_medial_head'],
  },
  {
    name: 'Flat Dumbbell Bench Press',
    aliases: ['dumbbell bench press', 'db bench press', 'db bench', 'flat db press', 'dumbbell chest press'],
    primaryMuscle: 'mid_lower_chest',
    secondaryMuscles: ['upper_chest', 'front_delts', 'triceps_lateral_head'],
  },
  {
    name: 'Machine Chest Press',
    aliases: ['chest press', 'seated chest press', 'converging chest press', 'plate loaded chest press'],
    primaryMuscle: 'mid_lower_chest',
    secondaryMuscles: ['upper_chest', 'front_delts', 'triceps_lateral_head'],
  },
  {
    name: 'Pec Deck Fly',
    aliases: ['pec deck', 'machine fly', 'chest fly', 'butterfly', 'seated fly', 'dumbbell fly', 'db fly'],
    primaryMuscle: 'mid_lower_chest',
    secondaryMuscles: ['upper_chest', 'front_delts'],
  },
  {
    name: 'Cable Crossover',
    aliases: ['cable fly', 'cable chest fly', 'high to low cable fly', 'standing cable fly'],
    primaryMuscle: 'mid_lower_chest',
    secondaryMuscles: ['front_delts'],
  },
  {
    name: 'Decline Bench Press',
    aliases: ['decline press', 'decline db press', 'decline barbell press', 'lower chest press'],
    primaryMuscle: 'mid_lower_chest',
    secondaryMuscles: ['triceps_lateral_head', 'front_delts'],
  },
  {
    name: 'Chest Dips',
    aliases: ['dips', 'weighted dips', 'parallel bar dips', 'dip'],
    primaryMuscle: 'mid_lower_chest',
    secondaryMuscles: ['triceps_lateral_head', 'triceps_long_head', 'front_delts'],
  },
  {
    name: 'Push-Ups',
    aliases: ['push ups', 'pushups', 'push up', 'pushup', 'weighted pushup'],
    primaryMuscle: 'mid_lower_chest',
    secondaryMuscles: ['front_delts', 'triceps_lateral_head', 'upper_abs'],
  },

  // ======================== SHOULDERS ========================
  {
    name: 'Face Pulls',
    aliases: ['face pull', 'facepull', 'facepulls', 'rope face pull', 'cable face pull'],
    primaryMuscle: 'rear_delts',
    secondaryMuscles: ['mid_traps_rhomboids', 'upper_traps', 'lateral_delts'],
  },
  {
    name: 'Reverse Pec Deck',
    aliases: ['rear delt fly', 'rear delt machine', 'reverse fly', 'rear delt deck', 'rear deltoid fly'],
    primaryMuscle: 'rear_delts',
    secondaryMuscles: ['mid_traps_rhomboids', 'lower_traps'],
  },
  {
    name: 'Bent-Over Rear Delt Fly',
    aliases: ['bent over rear delt', 'dumbbell rear delt fly', 'rear lateral raise', 'cable rear delt fly'],
    primaryMuscle: 'rear_delts',
    secondaryMuscles: ['mid_traps_rhomboids', 'lower_traps'],
  },
  {
    name: 'Dumbbell Lateral Raises',
    aliases: ['lateral raise', 'lateral raises', 'side raise', 'side raises', 'db lateral raise', 'side lateral raise'],
    primaryMuscle: 'lateral_delts',
    secondaryMuscles: ['upper_traps', 'front_delts'],
  },
  {
    name: 'Cable Lateral Raises',
    aliases: ['cable lateral raise', 'single arm cable lateral raise', 'behind the back cable lateral raise', 'egyptian lateral raise'],
    primaryMuscle: 'lateral_delts',
    secondaryMuscles: ['upper_traps'],
  },
  {
    name: 'Machine Lateral Raises',
    aliases: ['machine lateral raise', 'lateral raise machine'],
    primaryMuscle: 'lateral_delts',
    secondaryMuscles: ['upper_traps'],
  },
  {
    name: 'Upright Row',
    aliases: ['upright rows', 'cable upright row', 'barbell upright row', 'ez bar upright row'],
    primaryMuscle: 'lateral_delts',
    secondaryMuscles: ['upper_traps', 'front_delts', 'brachialis'],
  },
  {
    name: 'Overhead Press',
    aliases: ['ohp', 'shoulder press', 'military press', 'barbell overhead press', 'standing overhead press'],
    primaryMuscle: 'front_delts',
    secondaryMuscles: ['lateral_delts', 'upper_chest', 'triceps_lateral_head', 'triceps_long_head'],
  },
  {
    name: 'Seated Dumbbell Shoulder Press',
    aliases: ['db shoulder press', 'dumbbell shoulder press', 'seated shoulder press', 'arnold press', 'machine shoulder press'],
    primaryMuscle: 'front_delts',
    secondaryMuscles: ['lateral_delts', 'triceps_lateral_head', 'upper_chest'],
  },
  {
    name: 'Front Raises',
    aliases: ['front raise', 'dumbbell front raise', 'plate front raise', 'cable front raise'],
    primaryMuscle: 'front_delts',
    secondaryMuscles: ['upper_chest', 'lateral_delts'],
  },

  // ======================== BICEPS & FOREARMS ========================
  {
    name: 'Incline Dumbbell Curl',
    aliases: ['incline curl', 'incline curls', 'incline db curl', 'incline bicep curl'],
    primaryMuscle: 'biceps_long_head',
    secondaryMuscles: ['biceps_short_head', 'brachialis', 'forearms'],
  },
  {
    name: 'Bayesian Cable Curl',
    aliases: ['bayesian curl', 'behind the back cable curl', 'single arm cable curl'],
    primaryMuscle: 'biceps_long_head',
    secondaryMuscles: ['biceps_short_head', 'brachialis'],
  },
  {
    name: 'Drag Curl',
    aliases: ['barbell drag curl', 'smith drag curl', 'db drag curl'],
    primaryMuscle: 'biceps_long_head',
    secondaryMuscles: ['brachialis', 'forearms'],
  },
  {
    name: 'Preacher Curl',
    aliases: ['preacher curls', 'ez bar preacher curl', 'machine preacher curl', 'scott curl', 'dumbbell preacher curl'],
    primaryMuscle: 'biceps_short_head',
    secondaryMuscles: ['biceps_long_head', 'brachialis'],
  },
  {
    name: 'Spider Curl',
    aliases: ['spider curls', 'incline bench spider curl'],
    primaryMuscle: 'biceps_short_head',
    secondaryMuscles: ['biceps_long_head', 'brachialis'],
  },
  {
    name: 'Concentration Curl',
    aliases: ['concentration curls', 'seated concentration curl'],
    primaryMuscle: 'biceps_short_head',
    secondaryMuscles: ['brachialis', 'biceps_long_head'],
  },
  {
    name: 'Barbell Bicep Curl',
    aliases: ['barbell curl', 'bicep curl', 'bicep curls', 'ez bar curl', 'standing barbell curl', 'cable bicep curl', 'dumbbell curl', 'db curl'],
    primaryMuscle: 'biceps_short_head',
    secondaryMuscles: ['biceps_long_head', 'brachialis', 'forearms'],
  },
  {
    name: 'Hammer Curl',
    aliases: ['hammer curls', 'db hammer curl', 'dumbbell hammer curl', 'rope hammer curl', 'cross body hammer curl', 'pinwheel curl'],
    primaryMuscle: 'brachialis',
    secondaryMuscles: ['forearms', 'biceps_long_head'],
  },
  {
    name: 'Reverse Barbell Curl',
    aliases: ['reverse curl', 'reverse curls', 'reverse ez bar curl', 'reverse grip curl'],
    primaryMuscle: 'forearms',
    secondaryMuscles: ['brachialis', 'biceps_long_head'],
  },
  {
    name: 'Wrist Curls',
    aliases: ['wrist curl', 'forearm curl', 'behind the back wrist curl', 'reverse wrist curl', 'farmers walk', 'farmer carry'],
    primaryMuscle: 'forearms',
    secondaryMuscles: ['upper_traps'],
  },

  // ======================== TRICEPS ========================
  {
    name: 'Overhead Tricep Extension',
    aliases: ['overhead cable extension', 'cable overhead tricep extension', 'katana extension', 'french press', 'dumbbell overhead extension', 'overhead extension'],
    primaryMuscle: 'triceps_long_head',
    secondaryMuscles: ['triceps_lateral_head', 'triceps_medial_head'],
  },
  {
    name: 'Skull Crushers',
    aliases: ['skullcrusher', 'skullcrushers', 'skull crusher', 'lying tricep extension', 'ez bar skullcrusher'],
    primaryMuscle: 'triceps_long_head',
    secondaryMuscles: ['triceps_lateral_head', 'triceps_medial_head'],
  },
  {
    name: 'Tricep Rope Pushdown',
    aliases: ['tricep pushdown', 'triceps pushdown', 'rope pushdown', 'cable pushdown', 'v bar pushdown', 'straight bar pushdown', 'pushdown'],
    primaryMuscle: 'triceps_lateral_head',
    secondaryMuscles: ['triceps_medial_head', 'triceps_long_head'],
  },
  {
    name: 'Single-Arm Tricep Pushdown',
    aliases: ['single arm pushdown', 'one arm tricep pushdown', 'crossbody tricep extension', 'cable tricep kickback', 'tricep kickback'],
    primaryMuscle: 'triceps_lateral_head',
    secondaryMuscles: ['triceps_long_head', 'triceps_medial_head'],
  },
  {
    name: 'Reverse-Grip Tricep Pushdown',
    aliases: ['reverse grip pushdown', 'underhand tricep pushdown', 'close grip bench press', 'jm press', 'diamond pushups', 'tricep dip machine'],
    primaryMuscle: 'triceps_medial_head',
    secondaryMuscles: ['triceps_lateral_head', 'triceps_long_head'],
  },

  // ======================== BACK ========================
  {
    name: 'Lat Pulldown',
    aliases: ['lat pulldowns', 'wide grip lat pulldown', 'pulldown', 'cable pulldown', 'neutral grip lat pulldown', 'close grip pulldown'],
    primaryMuscle: 'lats',
    secondaryMuscles: ['mid_traps_rhomboids', 'biceps_long_head', 'brachialis', 'rear_delts'],
  },
  {
    name: 'Pull-Ups',
    aliases: ['pull up', 'pull ups', 'pullup', 'pullups', 'weighted pullups', 'assisted pullup'],
    primaryMuscle: 'lats',
    secondaryMuscles: ['mid_traps_rhomboids', 'lower_traps', 'brachialis', 'biceps_long_head', 'forearms'],
  },
  {
    name: 'Chin-Ups',
    aliases: ['chin up', 'chin ups', 'chinup', 'chinups', 'weighted chinups'],
    primaryMuscle: 'lats',
    secondaryMuscles: ['biceps_short_head', 'biceps_long_head', 'brachialis', 'mid_traps_rhomboids'],
  },
  {
    name: 'Straight-Arm Lat Pulldown',
    aliases: ['straight arm pulldown', 'cable pullover', 'dumbbell pullover', 'lat prayer', 'pullover'],
    primaryMuscle: 'lats',
    secondaryMuscles: ['triceps_long_head', 'lower_traps'],
  },
  {
    name: 'Single-Arm Dumbbell Row',
    aliases: ['dumbbell row', 'db row', 'one arm db row', 'single arm row', 'meadows row'],
    primaryMuscle: 'lats',
    secondaryMuscles: ['mid_traps_rhomboids', 'rear_delts', 'biceps_long_head', 'forearms'],
  },
  {
    name: 'Seated Cable Row',
    aliases: ['cable row', 'seated row', 'low row', 'close grip cable row', 'v grip row'],
    primaryMuscle: 'mid_traps_rhomboids',
    secondaryMuscles: ['lats', 'rear_delts', 'lower_traps', 'biceps_long_head'],
  },
  {
    name: 'Barbell Bent-Over Row',
    aliases: ['barbell row', 'bent over row', 'bb row', 'pendlay row', 't bar row', 't-bar row'],
    primaryMuscle: 'mid_traps_rhomboids',
    secondaryMuscles: ['lats', 'rear_delts', 'lower_back', 'lower_traps', 'brachialis'],
  },
  {
    name: 'Chest-Supported Row',
    aliases: ['chest supported row', 'machine row', 'seal row', 'wide grip row', 'kelso shrug'],
    primaryMuscle: 'mid_traps_rhomboids',
    secondaryMuscles: ['rear_delts', 'lower_traps', 'lats'],
  },
  {
    name: 'Barbell Shrugs',
    aliases: ['shrugs', 'shrug', 'dumbbell shrugs', 'db shrugs', 'trap bar shrug', 'cable shrug'],
    primaryMuscle: 'upper_traps',
    secondaryMuscles: ['forearms', 'mid_traps_rhomboids'],
  },
  {
    name: 'Y-Raises',
    aliases: ['y raise', 'incline y raise', 'cable y raise', 'prone y raise', 'trap 3 raise'],
    primaryMuscle: 'lower_traps',
    secondaryMuscles: ['mid_traps_rhomboids', 'rear_delts'],
  },
  {
    name: 'Back Extensions',
    aliases: ['back extension', 'hyperextension', 'hyperextensions', '45 degree back extension', 'good morning', 'good mornings'],
    primaryMuscle: 'lower_back',
    secondaryMuscles: ['glutes_max', 'hamstrings'],
  },
  {
    name: 'Conventional Deadlift',
    aliases: ['deadlift', 'barbell deadlift', 'sumo deadlift', 'trap bar deadlift', 'rack pull'],
    primaryMuscle: 'lower_back',
    secondaryMuscles: ['glutes_max', 'hamstrings', 'upper_traps', 'lats', 'forearms'],
  },

  // ======================== CORE ========================
  {
    name: 'Cable Crunch',
    aliases: ['cable crunches', 'kneeling cable crunch', 'crunch', 'crunches', 'ab crunch', 'machine crunch', 'sit ups', 'situps'],
    primaryMuscle: 'upper_abs',
    secondaryMuscles: ['lower_abs'],
  },
  {
    name: 'Hanging Leg Raises',
    aliases: ['hanging leg raise', 'leg raise', 'leg raises', 'captain chair leg raise', 'reverse crunch', 'knee raise', 'toes to bar'],
    primaryMuscle: 'lower_abs',
    secondaryMuscles: ['upper_abs', 'obliques', 'forearms'],
  },
  {
    name: 'Plank',
    aliases: ['planks', 'ab wheel', 'ab roller', 'dead bug'],
    primaryMuscle: 'upper_abs',
    secondaryMuscles: ['lower_abs', 'obliques'],
  },
  {
    name: 'Cable Woodchoppers',
    aliases: ['woodchopper', 'woodchoppers', 'russian twist', 'russian twists', 'side plank', 'bicycle crunch', 'pallof press', 'side bend'],
    primaryMuscle: 'obliques',
    secondaryMuscles: ['upper_abs', 'lower_abs'],
  },

  // ======================== LEGS ========================
  {
    name: 'Barbell Back Squat',
    aliases: ['squat', 'squats', 'back squat', 'high bar squat', 'smith squat', 'goblet squat'],
    primaryMuscle: 'quads_outer',
    secondaryMuscles: ['quads_center', 'quads_inner', 'glutes_max', 'adductors', 'lower_back'],
  },
  {
    name: 'Hack Squat',
    aliases: ['pendulum squat', 'front squat', 'heel elevated squat', 'sissy squat'],
    primaryMuscle: 'quads_outer',
    secondaryMuscles: ['quads_inner', 'quads_center', 'glutes_max'],
  },
  {
    name: 'Leg Press',
    aliases: ['45 degree leg press', 'horizontal leg press', 'single leg press'],
    primaryMuscle: 'quads_outer',
    secondaryMuscles: ['quads_center', 'quads_inner', 'glutes_max'],
  },
  {
    name: 'Leg Extension',
    aliases: ['leg extensions', 'quad extension', 'seated leg extension', 'single leg extension'],
    primaryMuscle: 'quads_center',
    secondaryMuscles: ['quads_inner', 'quads_outer'],
  },
  {
    name: 'Bulgarian Split Squat',
    aliases: ['split squat', 'split squats', 'lunges', 'walking lunges', 'reverse lunge', 'step ups', 'poliquin step up'],
    primaryMuscle: 'quads_inner',
    secondaryMuscles: ['glutes_max', 'glutes_med', 'quads_outer', 'adductors'],
  },
  {
    name: 'Hip Adduction Machine',
    aliases: ['hip adduction', 'adductor machine', 'inner thigh machine', 'copenhagen plank', 'adductors'],
    primaryMuscle: 'adductors',
    secondaryMuscles: ['quads_inner'],
  },
  {
    name: 'Romanian Deadlift (RDL)',
    aliases: ['rdl', 'romanian deadlift', 'db rdl', 'dumbbell rdl', 'stiff leg deadlift', 'sldl'],
    primaryMuscle: 'hamstrings',
    secondaryMuscles: ['glutes_max', 'lower_back', 'forearms'],
  },
  {
    name: 'Seated Leg Curl',
    aliases: ['leg curl', 'leg curls', 'hamstring curl', 'lying leg curl', 'nordic curl', 'standing leg curl'],
    primaryMuscle: 'hamstrings',
    secondaryMuscles: ['calves_gastroc'],
  },
  {
    name: 'Barbell Hip Thrust',
    aliases: ['hip thrust', 'hip thrusts', 'glute bridge', 'smith hip thrust', 'machine hip thrust', 'cable kickback', 'glute kickback'],
    primaryMuscle: 'glutes_max',
    secondaryMuscles: ['hamstrings', 'glutes_med'],
  },
  {
    name: 'Hip Abduction Machine',
    aliases: ['hip abduction', 'abductor machine', 'cable hip abduction', 'clamshell', 'lateral band walk', 'side glute'],
    primaryMuscle: 'glutes_med',
    secondaryMuscles: ['glutes_max'],
  },
  {
    name: 'Standing Calf Raises',
    aliases: ['calf raise', 'calf raises', 'standing calf raise', 'leg press calf raise', 'smith calf raise', 'donkey calf raise'],
    primaryMuscle: 'calves_gastroc',
    secondaryMuscles: ['calves_soleus'],
  },
  {
    name: 'Seated Calf Raises',
    aliases: ['seated calf raise', 'soleus raise', 'bent knee calf raise'],
    primaryMuscle: 'calves_soleus',
    secondaryMuscles: ['calves_gastroc'],
  },
];

function normalize(text: string): string {
  return text
    .toLowerCase()
    .replace(/['’\-_/().,]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function tokenize(text: string): string[] {
  return normalize(text)
    .split(' ')
    .filter((w) => w.length > 1);
}

/**
 * Matches an exercise name against the library and keyword rules to automatically
 * identify its primary and secondary muscles.
 */
export function detectExerciseMuscles(input: string): ExerciseMatchResult | null {
  const norm = normalize(input);
  if (norm.length < 2) return null;

  // 1. Exact name or alias match
  for (const item of EXERCISE_LIBRARY) {
    if (normalize(item.name) === norm) {
      return {
        matchedName: item.name,
        primaryMuscle: item.primaryMuscle,
        secondaryMuscles: item.secondaryMuscles,
        confidence: 'exact',
      };
    }
    for (const alias of item.aliases) {
      if (normalize(alias) === norm) {
        return {
          matchedName: item.name,
          primaryMuscle: item.primaryMuscle,
          secondaryMuscles: item.secondaryMuscles,
          confidence: 'exact',
        };
      }
    }
  }

  // 2. Strong substring or token overlap match across library
  const inputTokens = tokenize(norm);
  let bestItem: ExerciseTemplate | null = null;
  let bestScore = 0;

  for (const item of EXERCISE_LIBRARY) {
    const candidates = [item.name, ...item.aliases];
    for (const cand of candidates) {
      const candNorm = normalize(cand);
      let score = 0;

      if (norm.includes(candNorm) && candNorm.length >= 4) {
        score = 80 + candNorm.length;
      } else if (candNorm.includes(norm) && norm.length >= 4) {
        score = 65 + norm.length;
      } else {
        const candTokens = tokenize(candNorm);
        if (candTokens.length > 0 && inputTokens.length > 0) {
          let hits = 0;
          for (const t of inputTokens) {
            if (candTokens.some((ct) => ct === t || (t.length >= 4 && ct.startsWith(t)))) {
              hits++;
            }
          }
          const coverage = hits / Math.max(candTokens.length, inputTokens.length);
          if (hits >= 2 && coverage >= 0.5) {
            score = Math.round(coverage * 75) + hits * 5;
          }
        }
      }

      if (score > bestScore) {
        bestScore = score;
        bestItem = item;
      }
    }
  }

  if (bestItem && bestScore >= 60) {
    return {
      matchedName: bestItem.name,
      primaryMuscle: bestItem.primaryMuscle,
      secondaryMuscles: bestItem.secondaryMuscles,
      confidence: bestScore >= 80 ? 'exact' : 'keyword',
    };
  }

  // 3. Fallback biomechanical keyword rules for custom phrasing
  const has = (...words: string[]) => words.some((w) => norm.includes(w));

  if (has('face pull', 'facepull', 'rear delt', 'reverse fly', 'reverse pec')) {
    return {
      matchedName: input.trim(),
      primaryMuscle: 'rear_delts',
      secondaryMuscles: ['mid_traps_rhomboids', 'upper_traps'],
      confidence: 'keyword',
    };
  }
  if (has('lateral raise', 'side raise', 'side delt')) {
    return {
      matchedName: input.trim(),
      primaryMuscle: 'lateral_delts',
      secondaryMuscles: ['upper_traps'],
      confidence: 'keyword',
    };
  }
  if (has('hammer', 'brachialis', 'neutral curl')) {
    return {
      matchedName: input.trim(),
      primaryMuscle: 'brachialis',
      secondaryMuscles: ['forearms', 'biceps_long_head'],
      confidence: 'keyword',
    };
  }
  if (has('incline') && has('curl')) {
    return {
      matchedName: input.trim(),
      primaryMuscle: 'biceps_long_head',
      secondaryMuscles: ['biceps_short_head', 'brachialis'],
      confidence: 'keyword',
    };
  }
  if (has('preacher', 'spider', 'concentration') && has('curl')) {
    return {
      matchedName: input.trim(),
      primaryMuscle: 'biceps_short_head',
      secondaryMuscles: ['biceps_long_head', 'brachialis'],
      confidence: 'keyword',
    };
  }
  if (has('bicep', 'curl') && !has('leg curl', 'hamstring', 'wrist')) {
    return {
      matchedName: input.trim(),
      primaryMuscle: 'biceps_short_head',
      secondaryMuscles: ['biceps_long_head', 'brachialis', 'forearms'],
      confidence: 'keyword',
    };
  }
  if (has('overhead') && has('tricep', 'extension')) {
    return {
      matchedName: input.trim(),
      primaryMuscle: 'triceps_long_head',
      secondaryMuscles: ['triceps_lateral_head', 'triceps_medial_head'],
      confidence: 'keyword',
    };
  }
  if (has('pushdown', 'tricep', 'skull')) {
    return {
      matchedName: input.trim(),
      primaryMuscle: 'triceps_lateral_head',
      secondaryMuscles: ['triceps_long_head', 'triceps_medial_head'],
      confidence: 'keyword',
    };
  }
  if (has('incline') && has('press', 'bench', 'fly', 'chest')) {
    return {
      matchedName: input.trim(),
      primaryMuscle: 'upper_chest',
      secondaryMuscles: ['front_delts', 'triceps_lateral_head'],
      confidence: 'keyword',
    };
  }
  if (has('bench', 'chest', 'pec', 'fly', 'pushup', 'push up')) {
    return {
      matchedName: input.trim(),
      primaryMuscle: 'mid_lower_chest',
      secondaryMuscles: ['upper_chest', 'front_delts', 'triceps_lateral_head'],
      confidence: 'keyword',
    };
  }
  if (has('shoulder press', 'overhead press', 'front raise', 'ohp')) {
    return {
      matchedName: input.trim(),
      primaryMuscle: 'front_delts',
      secondaryMuscles: ['lateral_delts', 'triceps_lateral_head'],
      confidence: 'keyword',
    };
  }
  if (has('pulldown', 'pullup', 'pull up', 'chinup', 'chin up', 'lat', 'pullover')) {
    return {
      matchedName: input.trim(),
      primaryMuscle: 'lats',
      secondaryMuscles: ['mid_traps_rhomboids', 'biceps_long_head', 'brachialis'],
      confidence: 'keyword',
    };
  }
  if (has('row')) {
    return {
      matchedName: input.trim(),
      primaryMuscle: 'mid_traps_rhomboids',
      secondaryMuscles: ['lats', 'rear_delts', 'biceps_long_head'],
      confidence: 'keyword',
    };
  }
  if (has('shrug')) {
    return {
      matchedName: input.trim(),
      primaryMuscle: 'upper_traps',
      secondaryMuscles: ['forearms'],
      confidence: 'keyword',
    };
  }
  if (has('seated') && has('calf')) {
    return {
      matchedName: input.trim(),
      primaryMuscle: 'calves_soleus',
      secondaryMuscles: ['calves_gastroc'],
      confidence: 'keyword',
    };
  }
  if (has('calf', 'calves')) {
    return {
      matchedName: input.trim(),
      primaryMuscle: 'calves_gastroc',
      secondaryMuscles: ['calves_soleus'],
      confidence: 'keyword',
    };
  }
  if (has('hamstring', 'leg curl', 'rdl', 'romanian')) {
    return {
      matchedName: input.trim(),
      primaryMuscle: 'hamstrings',
      secondaryMuscles: ['glutes_max', 'lower_back'],
      confidence: 'keyword',
    };
  }
  if (has('squat', 'leg press', 'lunge', 'quad')) {
    return {
      matchedName: input.trim(),
      primaryMuscle: 'quads_outer',
      secondaryMuscles: ['quads_center', 'quads_inner', 'glutes_max'],
      confidence: 'keyword',
    };
  }
  if (has('glute', 'hip thrust')) {
    return {
      matchedName: input.trim(),
      primaryMuscle: 'glutes_max',
      secondaryMuscles: ['hamstrings', 'glutes_med'],
      confidence: 'keyword',
    };
  }
  if (has('oblique', 'woodchop', 'twist')) {
    return {
      matchedName: input.trim(),
      primaryMuscle: 'obliques',
      secondaryMuscles: ['upper_abs'],
      confidence: 'keyword',
    };
  }
  if (has('leg raise', 'reverse crunch', 'lower ab')) {
    return {
      matchedName: input.trim(),
      primaryMuscle: 'lower_abs',
      secondaryMuscles: ['upper_abs'],
      confidence: 'keyword',
    };
  }
  if (has('crunch', 'ab ', 'abs', 'plank', 'situp', 'sit up')) {
    return {
      matchedName: input.trim(),
      primaryMuscle: 'upper_abs',
      secondaryMuscles: ['lower_abs'],
      confidence: 'keyword',
    };
  }
  if (has('wrist', 'forearm', 'grip')) {
    return {
      matchedName: input.trim(),
      primaryMuscle: 'forearms',
      secondaryMuscles: ['brachialis'],
      confidence: 'keyword',
    };
  }

  return null;
}

/**
 * Returns live autocomplete suggestions for a user typing an exercise name.
 */
export function searchExerciseSuggestions(query: string, limit = 6): ExerciseTemplate[] {
  const norm = normalize(query);
  if (norm.length < 2) return [];

  const scored: Array<{ item: ExerciseTemplate; score: number }> = [];

  for (const item of EXERCISE_LIBRARY) {
    const nameNorm = normalize(item.name);
    let best = 0;

    if (nameNorm === norm) best = 100;
    else if (nameNorm.startsWith(norm)) best = 90;
    else if (nameNorm.includes(norm)) best = 75;
    else {
      for (const alias of item.aliases) {
        const a = normalize(alias);
        if (a === norm) best = Math.max(best, 95);
        else if (a.startsWith(norm)) best = Math.max(best, 85);
        else if (a.includes(norm)) best = Math.max(best, 70);
      }
    }

    if (best === 0) {
      const tokens = tokenize(norm);
      if (tokens.length > 0) {
        const combined = `${nameNorm} ${item.aliases.map(normalize).join(' ')}`;
        const hits = tokens.filter((t) => combined.includes(t)).length;
        if (hits === tokens.length) best = 60;
      }
    }

    if (best > 0) {
      scored.push({ item, score: best });
    }
  }

  return scored
    .sort((a, b) => b.score - a.score || a.item.name.localeCompare(b.item.name))
    .slice(0, limit)
    .map((s) => s.item);
}
