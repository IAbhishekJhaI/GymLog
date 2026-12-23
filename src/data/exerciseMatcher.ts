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

/**
 * Built-in exercise library mapped strictly to muscles receiving meaningful
 * training stimulus (mild stabilizers are intentionally excluded so the 3D
 * muscle map only lights up muscles you genuinely trained).
 */
export const EXERCISE_LIBRARY: ExerciseTemplate[] = [
  // ======================== CHEST ========================
  {
    name: 'Incline Dumbbell Press',
    aliases: ['incline db press', 'incline dumbbell bench', 'incline db bench', 'incline press'],
    primaryMuscle: 'upper_chest',
    secondaryMuscles: ['front_delts', 'mid_lower_chest'],
  },
  {
    name: 'Incline Barbell Bench Press',
    aliases: ['incline bench press', 'incline bench', 'incline bb press', 'incline barbell press'],
    primaryMuscle: 'upper_chest',
    secondaryMuscles: ['front_delts', 'triceps_lateral_head'],
  },
  {
    name: 'Incline Smith Machine Press',
    aliases: ['incline smith press', 'smith incline bench', 'smith incline press'],
    primaryMuscle: 'upper_chest',
    secondaryMuscles: ['front_delts'],
  },
  {
    name: 'Incline Machine Chest Press',
    aliases: ['incline chest press machine', 'incline hammer strength press', 'incline machine press'],
    primaryMuscle: 'upper_chest',
    secondaryMuscles: ['front_delts', 'triceps_lateral_head'],
  },
  {
    name: 'Low-to-High Cable Fly',
    aliases: ['low to high cable fly', 'incline cable fly', 'upper chest cable fly'],
    primaryMuscle: 'upper_chest',
    secondaryMuscles: [],
  },
  {
    name: 'Incline Dumbbell Fly',
    aliases: ['incline fly', 'incline db fly', 'incline chest fly'],
    primaryMuscle: 'upper_chest',
    secondaryMuscles: [],
  },
  {
    name: 'Landmine Chest Press',
    aliases: ['landmine press', 'kneeling landmine chest press', 'standing landmine chest press'],
    primaryMuscle: 'upper_chest',
    secondaryMuscles: ['front_delts'],
  },
  {
    name: 'Decline Push-Ups',
    aliases: ['decline push ups', 'decline pushups', 'feet elevated pushups'],
    primaryMuscle: 'upper_chest',
    secondaryMuscles: ['front_delts', 'triceps_lateral_head'],
  },
  {
    name: 'Flat Barbell Bench Press',
    aliases: ['bench press', 'barbell bench', 'flat bench', 'bb bench', 'bench'],
    primaryMuscle: 'mid_lower_chest',
    secondaryMuscles: ['front_delts', 'triceps_lateral_head'],
  },
  {
    name: 'Flat Dumbbell Bench Press',
    aliases: ['dumbbell bench press', 'db bench press', 'db bench', 'flat db press', 'dumbbell chest press'],
    primaryMuscle: 'mid_lower_chest',
    secondaryMuscles: ['front_delts', 'triceps_lateral_head'],
  },
  {
    name: 'Smith Machine Bench Press',
    aliases: ['smith bench press', 'smith flat bench', 'smith chest press'],
    primaryMuscle: 'mid_lower_chest',
    secondaryMuscles: ['front_delts', 'triceps_lateral_head'],
  },
  {
    name: 'Machine Chest Press',
    aliases: ['chest press', 'seated chest press', 'converging chest press', 'plate loaded chest press'],
    primaryMuscle: 'mid_lower_chest',
    secondaryMuscles: ['front_delts', 'triceps_lateral_head'],
  },
  {
    name: 'Pec Deck Fly',
    aliases: ['pec deck', 'machine fly', 'chest fly', 'butterfly', 'seated fly'],
    primaryMuscle: 'mid_lower_chest',
    secondaryMuscles: [],
  },
  {
    name: 'Flat Dumbbell Fly',
    aliases: ['dumbbell fly', 'db fly', 'flat db fly', 'dumbbell chest fly'],
    primaryMuscle: 'mid_lower_chest',
    secondaryMuscles: [],
  },
  {
    name: 'Cable Crossover',
    aliases: ['cable fly', 'cable chest fly', 'standing cable fly', 'seated cable fly'],
    primaryMuscle: 'mid_lower_chest',
    secondaryMuscles: [],
  },
  {
    name: 'High-to-Low Cable Fly',
    aliases: ['high to low cable fly', 'decline cable fly', 'lower chest cable fly'],
    primaryMuscle: 'mid_lower_chest',
    secondaryMuscles: [],
  },
  {
    name: 'Decline Barbell Bench Press',
    aliases: ['decline bench press', 'decline barbell press', 'decline bench', 'lower chest press'],
    primaryMuscle: 'mid_lower_chest',
    secondaryMuscles: ['triceps_lateral_head'],
  },
  {
    name: 'Decline Dumbbell Press',
    aliases: ['decline db press', 'decline dumbbell bench', 'decline press'],
    primaryMuscle: 'mid_lower_chest',
    secondaryMuscles: ['triceps_lateral_head'],
  },
  {
    name: 'Floor Press',
    aliases: ['barbell floor press', 'dumbbell floor press', 'db floor press'],
    primaryMuscle: 'mid_lower_chest',
    secondaryMuscles: ['triceps_lateral_head'],
  },
  {
    name: 'Chest Dips',
    aliases: ['dips', 'weighted dips', 'parallel bar dips', 'dip', 'chest dip'],
    primaryMuscle: 'mid_lower_chest',
    secondaryMuscles: ['triceps_lateral_head', 'front_delts'],
  },
  {
    name: 'Push-Ups',
    aliases: ['push ups', 'pushups', 'push up', 'pushup', 'weighted pushup', 'weighted pushups'],
    primaryMuscle: 'mid_lower_chest',
    secondaryMuscles: ['front_delts', 'triceps_lateral_head'],
  },

  // ======================== SHOULDERS ========================
  {
    name: 'Face Pulls',
    aliases: ['face pull', 'facepull', 'facepulls', 'rope face pull', 'cable face pull'],
    primaryMuscle: 'rear_delts',
    secondaryMuscles: [],
  },
  {
    name: 'Reverse Pec Deck',
    aliases: ['rear delt fly', 'rear delt machine', 'reverse fly', 'rear delt deck', 'rear deltoid fly'],
    primaryMuscle: 'rear_delts',
    secondaryMuscles: [],
  },
  {
    name: 'Bent-Over Rear Delt Fly',
    aliases: ['bent over rear delt', 'dumbbell rear delt fly', 'rear lateral raise', 'seated rear delt fly'],
    primaryMuscle: 'rear_delts',
    secondaryMuscles: [],
  },
  {
    name: 'Cable Rear Delt Fly',
    aliases: ['reverse cable fly', 'cable reverse fly', 'cross cable rear delt fly', 'single arm rear delt fly'],
    primaryMuscle: 'rear_delts',
    secondaryMuscles: [],
  },
  {
    name: 'Rear Delt Cable Row',
    aliases: ['high cable rear delt row', 'rope rear delt row', 'rear delt row'],
    primaryMuscle: 'rear_delts',
    secondaryMuscles: ['mid_traps_rhomboids'],
  },
  {
    name: 'Dumbbell Lateral Raises',
    aliases: ['lateral raise', 'lateral raises', 'side raise', 'side raises', 'db lateral raise', 'side lateral raise'],
    primaryMuscle: 'lateral_delts',
    secondaryMuscles: [],
  },
  {
    name: 'Cable Lateral Raises',
    aliases: ['cable lateral raise', 'single arm cable lateral raise', 'behind the back cable lateral raise'],
    primaryMuscle: 'lateral_delts',
    secondaryMuscles: [],
  },
  {
    name: 'Lean-Away Cable Lateral Raise',
    aliases: ['egyptian lateral raise', 'leaning lateral raise', 'leaning cable lateral raise'],
    primaryMuscle: 'lateral_delts',
    secondaryMuscles: [],
  },
  {
    name: 'Machine Lateral Raises',
    aliases: ['machine lateral raise', 'lateral raise machine'],
    primaryMuscle: 'lateral_delts',
    secondaryMuscles: [],
  },
  {
    name: 'Upright Row',
    aliases: ['upright rows', 'cable upright row', 'barbell upright row', 'ez bar upright row', 'dumbbell upright row'],
    primaryMuscle: 'lateral_delts',
    secondaryMuscles: ['upper_traps'],
  },
  {
    name: 'Lu Raises',
    aliases: ['lu raise', 'full range lateral raise', 'overhead lateral raise'],
    primaryMuscle: 'lateral_delts',
    secondaryMuscles: ['upper_traps'],
  },
  {
    name: 'Overhead Press',
    aliases: ['ohp', 'shoulder press', 'military press', 'barbell overhead press', 'standing overhead press', 'barbell shoulder press'],
    primaryMuscle: 'front_delts',
    secondaryMuscles: ['lateral_delts', 'triceps_lateral_head'],
  },
  {
    name: 'Seated Dumbbell Shoulder Press',
    aliases: ['db shoulder press', 'dumbbell shoulder press', 'seated shoulder press', 'seated db press'],
    primaryMuscle: 'front_delts',
    secondaryMuscles: ['lateral_delts', 'triceps_lateral_head'],
  },
  {
    name: 'Arnold Press',
    aliases: ['arnold presses', 'seated arnold press', 'dumbbell arnold press'],
    primaryMuscle: 'front_delts',
    secondaryMuscles: ['lateral_delts', 'triceps_lateral_head'],
  },
  {
    name: 'Machine Shoulder Press',
    aliases: ['shoulder press machine', 'hammer strength shoulder press', 'converging shoulder press'],
    primaryMuscle: 'front_delts',
    secondaryMuscles: ['lateral_delts', 'triceps_lateral_head'],
  },
  {
    name: 'Smith Machine Shoulder Press',
    aliases: ['smith shoulder press', 'smith overhead press', 'seated smith shoulder press'],
    primaryMuscle: 'front_delts',
    secondaryMuscles: ['lateral_delts', 'triceps_lateral_head'],
  },
  {
    name: 'Landmine Shoulder Press',
    aliases: ['single arm landmine press', 'half kneeling landmine press', 'viking press'],
    primaryMuscle: 'front_delts',
    secondaryMuscles: ['triceps_lateral_head'],
  },
  {
    name: 'Dumbbell Front Raises',
    aliases: ['front raise', 'front raises', 'dumbbell front raise', 'db front raise', 'alternating front raise'],
    primaryMuscle: 'front_delts',
    secondaryMuscles: [],
  },
  {
    name: 'Cable Front Raises',
    aliases: ['cable front raise', 'rope front raise', 'plate front raise'],
    primaryMuscle: 'front_delts',
    secondaryMuscles: [],
  },

  // ======================== BICEPS & FOREARMS ========================
  {
    name: 'Incline Dumbbell Curl',
    aliases: ['incline curl', 'incline curls', 'incline db curl', 'incline bicep curl'],
    primaryMuscle: 'biceps_long_head',
    secondaryMuscles: ['biceps_short_head'],
  },
  {
    name: 'Bayesian Cable Curl',
    aliases: ['bayesian curl', 'behind the back cable curl', 'single arm cable curl'],
    primaryMuscle: 'biceps_long_head',
    secondaryMuscles: ['biceps_short_head'],
  },
  {
    name: 'Drag Curl',
    aliases: ['barbell drag curl', 'smith drag curl', 'db drag curl'],
    primaryMuscle: 'biceps_long_head',
    secondaryMuscles: ['brachialis'],
  },
  {
    name: 'Close-Grip Barbell Curl',
    aliases: ['close grip curl', 'narrow grip barbell curl', 'narrow grip ez bar curl'],
    primaryMuscle: 'biceps_long_head',
    secondaryMuscles: ['biceps_short_head'],
  },
  {
    name: 'Preacher Curl',
    aliases: ['preacher curls', 'ez bar preacher curl', 'scott curl', 'dumbbell preacher curl'],
    primaryMuscle: 'biceps_short_head',
    secondaryMuscles: ['biceps_long_head'],
  },
  {
    name: 'Machine Preacher Curl',
    aliases: ['preacher curl machine', 'seated machine bicep curl', 'bicep curl machine'],
    primaryMuscle: 'biceps_short_head',
    secondaryMuscles: ['biceps_long_head'],
  },
  {
    name: 'Spider Curl',
    aliases: ['spider curls', 'incline bench spider curl', 'dumbbell spider curl', 'ez bar spider curl'],
    primaryMuscle: 'biceps_short_head',
    secondaryMuscles: ['biceps_long_head'],
  },
  {
    name: 'Concentration Curl',
    aliases: ['concentration curls', 'seated concentration curl'],
    primaryMuscle: 'biceps_short_head',
    secondaryMuscles: [],
  },
  {
    name: 'Barbell Bicep Curl',
    aliases: ['barbell curl', 'bicep curl', 'bicep curls', 'standing barbell curl', 'strict curl'],
    primaryMuscle: 'biceps_short_head',
    secondaryMuscles: ['biceps_long_head'],
  },
  {
    name: 'EZ-Bar Curl',
    aliases: ['ez bar curl', 'ez curl', 'ez bar bicep curl', 'cambered bar curl'],
    primaryMuscle: 'biceps_short_head',
    secondaryMuscles: ['biceps_long_head'],
  },
  {
    name: 'Dumbbell Bicep Curl',
    aliases: ['dumbbell curl', 'db curl', 'alternating dumbbell curl', 'standing db curl', 'supinated dumbbell curl'],
    primaryMuscle: 'biceps_short_head',
    secondaryMuscles: ['biceps_long_head'],
  },
  {
    name: 'Cable Bicep Curl',
    aliases: ['cable curl', 'straight bar cable curl', 'ez bar cable curl', 'high cable curl'],
    primaryMuscle: 'biceps_short_head',
    secondaryMuscles: ['biceps_long_head'],
  },
  {
    name: 'Hammer Curl',
    aliases: ['hammer curls', 'db hammer curl', 'dumbbell hammer curl'],
    primaryMuscle: 'brachialis',
    secondaryMuscles: ['forearms'],
  },
  {
    name: 'Rope Hammer Curl',
    aliases: ['cable hammer curl', 'rope curl', 'cable rope hammer curl'],
    primaryMuscle: 'brachialis',
    secondaryMuscles: ['forearms'],
  },
  {
    name: 'Cross-Body Hammer Curl',
    aliases: ['cross body hammer curl', 'pinwheel curl', 'pinwheel curls'],
    primaryMuscle: 'brachialis',
    secondaryMuscles: ['forearms'],
  },
  {
    name: 'Zottman Curl',
    aliases: ['zottman curls', 'dumbbell zottman curl'],
    primaryMuscle: 'brachialis',
    secondaryMuscles: ['forearms', 'biceps_short_head'],
  },
  {
    name: 'Reverse Barbell Curl',
    aliases: ['reverse curl', 'reverse curls', 'reverse ez bar curl', 'reverse grip curl', 'cable reverse curl'],
    primaryMuscle: 'forearms',
    secondaryMuscles: ['brachialis'],
  },
  {
    name: 'Wrist Curls',
    aliases: ['wrist curl', 'forearm curl', 'dumbbell wrist curl', 'barbell wrist curl', 'behind the back wrist curl'],
    primaryMuscle: 'forearms',
    secondaryMuscles: [],
  },
  {
    name: 'Reverse Wrist Curls',
    aliases: ['reverse wrist curl', 'wrist extension', 'forearm extension'],
    primaryMuscle: 'forearms',
    secondaryMuscles: [],
  },
  {
    name: 'Farmer\'s Walk',
    aliases: ['farmers walk', 'farmer walk', 'farmer carry', 'farmers carry', 'dumbbell farmers walk'],
    primaryMuscle: 'forearms',
    secondaryMuscles: ['upper_traps'],
  },
  {
    name: 'Dead Hang',
    aliases: ['bar hang', 'dead hangs', 'grip hang', 'wrist roller'],
    primaryMuscle: 'forearms',
    secondaryMuscles: [],
  },

  // ======================== TRICEPS ========================
  {
    name: 'Overhead Cable Tricep Extension',
    aliases: ['overhead cable extension', 'cable overhead tricep extension', 'rope overhead tricep extension', 'overhead tricep extension', 'overhead extension'],
    primaryMuscle: 'triceps_long_head',
    secondaryMuscles: ['triceps_medial_head'],
  },
  {
    name: 'Dumbbell Overhead Tricep Extension',
    aliases: ['dumbbell overhead extension', 'db overhead tricep extension', 'seated overhead tricep extension', 'single arm overhead tricep extension'],
    primaryMuscle: 'triceps_long_head',
    secondaryMuscles: ['triceps_medial_head'],
  },
  {
    name: 'Katana Cable Extension',
    aliases: ['katana extension', 'dual cable overhead extension', 'crossed cable overhead tricep extension'],
    primaryMuscle: 'triceps_long_head',
    secondaryMuscles: ['triceps_medial_head'],
  },
  {
    name: 'Skull Crushers',
    aliases: ['skullcrusher', 'skullcrushers', 'skull crusher', 'lying tricep extension', 'ez bar skullcrusher', 'french press'],
    primaryMuscle: 'triceps_long_head',
    secondaryMuscles: ['triceps_lateral_head'],
  },
  {
    name: 'Dumbbell Skull Crushers',
    aliases: ['db skullcrusher', 'db skullcrushers', 'dumbbell lying tricep extension', 'incline skullcrusher'],
    primaryMuscle: 'triceps_long_head',
    secondaryMuscles: ['triceps_lateral_head'],
  },
  {
    name: 'Tricep Rope Pushdown',
    aliases: ['tricep pushdown', 'triceps pushdown', 'rope pushdown', 'cable pushdown', 'pushdown'],
    primaryMuscle: 'triceps_lateral_head',
    secondaryMuscles: ['triceps_medial_head'],
  },
  {
    name: 'Straight-Bar Tricep Pushdown',
    aliases: ['straight bar pushdown', 'v bar pushdown', 'v-bar pushdown', 'bar pushdown', 'ez bar pushdown'],
    primaryMuscle: 'triceps_lateral_head',
    secondaryMuscles: ['triceps_medial_head'],
  },
  {
    name: 'Single-Arm Tricep Pushdown',
    aliases: ['single arm pushdown', 'one arm tricep pushdown', 'unilateral tricep pushdown'],
    primaryMuscle: 'triceps_lateral_head',
    secondaryMuscles: [],
  },
  {
    name: 'Crossbody Tricep Extension',
    aliases: ['crossbody tricep extension', 'cross body cable tricep extension', 'dual cable tricep pushdown'],
    primaryMuscle: 'triceps_lateral_head',
    secondaryMuscles: ['triceps_long_head'],
  },
  {
    name: 'Cable Tricep Kickback',
    aliases: ['tricep kickback', 'dumbbell tricep kickback', 'db kickback'],
    primaryMuscle: 'triceps_lateral_head',
    secondaryMuscles: [],
  },
  {
    name: 'Reverse-Grip Tricep Pushdown',
    aliases: ['reverse grip pushdown', 'underhand tricep pushdown', 'reverse pushdown'],
    primaryMuscle: 'triceps_medial_head',
    secondaryMuscles: ['triceps_lateral_head'],
  },
  {
    name: 'Close-Grip Bench Press',
    aliases: ['close grip bench press', 'close grip bench', 'cgbp', 'narrow grip bench press'],
    primaryMuscle: 'triceps_medial_head',
    secondaryMuscles: ['triceps_lateral_head', 'mid_lower_chest'],
  },
  {
    name: 'JM Press',
    aliases: ['jm press', 'smith jm press', 'barbell jm press'],
    primaryMuscle: 'triceps_medial_head',
    secondaryMuscles: ['triceps_lateral_head'],
  },
  {
    name: 'Tricep Dips',
    aliases: ['bench dips', 'tricep dip machine', 'machine tricep dip', 'seated dip machine', 'upright dips'],
    primaryMuscle: 'triceps_medial_head',
    secondaryMuscles: ['triceps_lateral_head'],
  },
  {
    name: 'Diamond Push-Ups',
    aliases: ['diamond pushups', 'diamond push up', 'close grip pushups', 'triangle pushups'],
    primaryMuscle: 'triceps_medial_head',
    secondaryMuscles: ['triceps_lateral_head', 'mid_lower_chest'],
  },

  // ======================== BACK ========================
  {
    name: 'Lat Pulldown',
    aliases: ['lat pulldowns', 'wide grip lat pulldown', 'pulldown', 'cable pulldown'],
    primaryMuscle: 'lats',
    secondaryMuscles: ['mid_traps_rhomboids'],
  },
  {
    name: 'Neutral-Grip Lat Pulldown',
    aliases: ['neutral grip lat pulldown', 'close grip pulldown', 'v bar lat pulldown', 'mag grip pulldown'],
    primaryMuscle: 'lats',
    secondaryMuscles: ['mid_traps_rhomboids'],
  },
  {
    name: 'Single-Arm Lat Pulldown',
    aliases: ['one arm lat pulldown', 'unilateral lat pulldown', 'kneeling single arm lat pulldown', 'iliac lat pulldown'],
    primaryMuscle: 'lats',
    secondaryMuscles: [],
  },
  {
    name: 'Pull-Ups',
    aliases: ['pull up', 'pull ups', 'pullup', 'pullups', 'weighted pullups', 'wide grip pullups'],
    primaryMuscle: 'lats',
    secondaryMuscles: ['mid_traps_rhomboids', 'brachialis'],
  },
  {
    name: 'Assisted Pull-Ups',
    aliases: ['assisted pullup', 'assisted pull ups', 'machine assisted pullup', 'band assisted pullup'],
    primaryMuscle: 'lats',
    secondaryMuscles: ['mid_traps_rhomboids'],
  },
  {
    name: 'Chin-Ups',
    aliases: ['chin up', 'chin ups', 'chinup', 'chinups', 'weighted chinups', 'underhand pullups'],
    primaryMuscle: 'lats',
    secondaryMuscles: ['biceps_short_head', 'biceps_long_head'],
  },
  {
    name: 'Straight-Arm Lat Pulldown',
    aliases: ['straight arm pulldown', 'cable pullover', 'lat prayer', 'rope pullover'],
    primaryMuscle: 'lats',
    secondaryMuscles: [],
  },
  {
    name: 'Dumbbell Pullover',
    aliases: ['db pullover', 'pullover', 'machine pullover', 'nautilus pullover'],
    primaryMuscle: 'lats',
    secondaryMuscles: ['mid_lower_chest'],
  },
  {
    name: 'Single-Arm Dumbbell Row',
    aliases: ['dumbbell row', 'db row', 'one arm db row', 'single arm row', 'kroc row'],
    primaryMuscle: 'lats',
    secondaryMuscles: ['mid_traps_rhomboids'],
  },
  {
    name: 'Meadows Row',
    aliases: ['meadows rows', 'landmine single arm row', 'landmine row'],
    primaryMuscle: 'lats',
    secondaryMuscles: ['mid_traps_rhomboids', 'rear_delts'],
  },
  {
    name: 'Seated Cable Row',
    aliases: ['cable row', 'seated row', 'low row', 'close grip cable row', 'v grip row'],
    primaryMuscle: 'mid_traps_rhomboids',
    secondaryMuscles: ['lats'],
  },
  {
    name: 'Wide-Grip Seated Cable Row',
    aliases: ['wide grip cable row', 'wide grip row', 'upper back cable row'],
    primaryMuscle: 'mid_traps_rhomboids',
    secondaryMuscles: ['rear_delts', 'lats'],
  },
  {
    name: 'Barbell Bent-Over Row',
    aliases: ['barbell row', 'bent over row', 'bb row', 'yates row'],
    primaryMuscle: 'mid_traps_rhomboids',
    secondaryMuscles: ['lats', 'lower_back'],
  },
  {
    name: 'Pendlay Row',
    aliases: ['pendlay rows', 'strict barbell row'],
    primaryMuscle: 'mid_traps_rhomboids',
    secondaryMuscles: ['lats', 'lower_back'],
  },
  {
    name: 'T-Bar Row',
    aliases: ['t bar row', 't-bar row', 'chest supported t bar row', 'landmine t bar row'],
    primaryMuscle: 'mid_traps_rhomboids',
    secondaryMuscles: ['lats'],
  },
  {
    name: 'Chest-Supported Row',
    aliases: ['chest supported row', 'incline dumbbell row', 'chest supported db row'],
    primaryMuscle: 'mid_traps_rhomboids',
    secondaryMuscles: ['lats', 'rear_delts'],
  },
  {
    name: 'Machine Seated Row',
    aliases: ['machine row', 'hammer strength row', 'plate loaded row', 'iso lateral row', 'machine high row'],
    primaryMuscle: 'mid_traps_rhomboids',
    secondaryMuscles: ['lats'],
  },
  {
    name: 'Seal Row',
    aliases: ['seal rows', 'barbell seal row', 'dumbbell seal row'],
    primaryMuscle: 'mid_traps_rhomboids',
    secondaryMuscles: ['lats'],
  },
  {
    name: 'Inverted Row',
    aliases: ['australian pullup', 'bodyweight row', 'trx row', 'ring row'],
    primaryMuscle: 'mid_traps_rhomboids',
    secondaryMuscles: ['lats', 'rear_delts'],
  },
  {
    name: 'Band Pull-Aparts',
    aliases: ['band pull apart', 'band pull aparts', 'pull aparts'],
    primaryMuscle: 'mid_traps_rhomboids',
    secondaryMuscles: ['rear_delts'],
  },
  {
    name: 'Barbell Shrugs',
    aliases: ['shrugs', 'shrug', 'barbell shrug', 'behind the back shrug'],
    primaryMuscle: 'upper_traps',
    secondaryMuscles: [],
  },
  {
    name: 'Dumbbell Shrugs',
    aliases: ['db shrugs', 'db shrug', 'dumbbell shrug', 'incline dumbbell shrug'],
    primaryMuscle: 'upper_traps',
    secondaryMuscles: [],
  },
  {
    name: 'Smith Machine Shrugs',
    aliases: ['smith shrug', 'trap bar shrug', 'cable shrug', 'machine shrug'],
    primaryMuscle: 'upper_traps',
    secondaryMuscles: [],
  },
  {
    name: 'Kelso Shrugs',
    aliases: ['kelso shrug', 'chest supported shrug', 'horizontal shrug'],
    primaryMuscle: 'mid_traps_rhomboids',
    secondaryMuscles: ['upper_traps'],
  },
  {
    name: 'Y-Raises',
    aliases: ['y raise', 'incline y raise', 'cable y raise', 'prone y raise'],
    primaryMuscle: 'lower_traps',
    secondaryMuscles: ['rear_delts'],
  },
  {
    name: 'Trap-3 Raise',
    aliases: ['trap 3 raise', 'prone trap 3 raise', 'incline trap 3 raise'],
    primaryMuscle: 'lower_traps',
    secondaryMuscles: ['rear_delts'],
  },
  {
    name: 'Scapular Pull-Ups',
    aliases: ['scap pullups', 'scapular pullup', 'scapula pull up'],
    primaryMuscle: 'lower_traps',
    secondaryMuscles: ['lats'],
  },
  {
    name: 'Back Extensions',
    aliases: ['back extension', 'hyperextension', 'hyperextensions', '45 degree back extension', 'roman chair back extension'],
    primaryMuscle: 'lower_back',
    secondaryMuscles: ['glutes_max', 'hamstrings'],
  },
  {
    name: 'Conventional Deadlift',
    aliases: ['deadlift', 'barbell deadlift', 'deficit deadlift', 'paused deadlift'],
    primaryMuscle: 'lower_back',
    secondaryMuscles: ['glutes_max', 'hamstrings'],
  },
  {
    name: 'Trap Bar Deadlift',
    aliases: ['hex bar deadlift', 'trap bar pull'],
    primaryMuscle: 'lower_back',
    secondaryMuscles: ['quads_outer', 'glutes_max', 'hamstrings'],
  },
  {
    name: 'Rack Pull',
    aliases: ['rack pulls', 'block pull', 'above knee rack pull'],
    primaryMuscle: 'lower_back',
    secondaryMuscles: ['upper_traps', 'glutes_max'],
  },
  {
    name: 'Good Mornings',
    aliases: ['good morning', 'barbell good morning', 'seated good morning', 'smith good morning'],
    primaryMuscle: 'lower_back',
    secondaryMuscles: ['hamstrings', 'glutes_max'],
  },

  // ======================== CORE ========================
  {
    name: 'Cable Crunch',
    aliases: ['cable crunches', 'kneeling cable crunch', 'rope crunch'],
    primaryMuscle: 'upper_abs',
    secondaryMuscles: ['lower_abs'],
  },
  {
    name: 'Machine Ab Crunch',
    aliases: ['ab crunch machine', 'machine crunch', 'seated ab crunch'],
    primaryMuscle: 'upper_abs',
    secondaryMuscles: ['lower_abs'],
  },
  {
    name: 'Weighted Crunches',
    aliases: ['crunch', 'crunches', 'ab crunch', 'decline crunch', 'sit ups', 'situps', 'decline sit ups'],
    primaryMuscle: 'upper_abs',
    secondaryMuscles: ['lower_abs'],
  },
  {
    name: 'Ab Wheel Rollout',
    aliases: ['ab wheel', 'ab roller', 'barbell rollout', 'ab rollout'],
    primaryMuscle: 'upper_abs',
    secondaryMuscles: ['lower_abs'],
  },
  {
    name: 'Plank',
    aliases: ['planks', 'weighted plank', 'rkc plank', 'hollow body hold', 'dead bug'],
    primaryMuscle: 'upper_abs',
    secondaryMuscles: ['lower_abs'],
  },
  {
    name: 'Hanging Leg Raises',
    aliases: ['hanging leg raise', 'leg raise', 'leg raises', 'hanging knee raise', 'knee raise'],
    primaryMuscle: 'lower_abs',
    secondaryMuscles: ['upper_abs'],
  },
  {
    name: 'Captain\'s Chair Leg Raise',
    aliases: ['captain chair leg raise', 'captains chair', 'roman chair leg raise'],
    primaryMuscle: 'lower_abs',
    secondaryMuscles: ['upper_abs'],
  },
  {
    name: 'Toes to Bar',
    aliases: ['toes to bar', 't2b', 'strict toes to bar'],
    primaryMuscle: 'lower_abs',
    secondaryMuscles: ['upper_abs'],
  },
  {
    name: 'Reverse Crunch',
    aliases: ['reverse crunches', 'decline reverse crunch', 'lying leg raise', 'lying leg raises'],
    primaryMuscle: 'lower_abs',
    secondaryMuscles: ['upper_abs'],
  },
  {
    name: 'Dragon Flag',
    aliases: ['dragon flags', 'v ups', 'v-ups', 'jackknife'],
    primaryMuscle: 'lower_abs',
    secondaryMuscles: ['upper_abs'],
  },
  {
    name: 'Cable Woodchoppers',
    aliases: ['woodchopper', 'woodchoppers', 'cable chop', 'high to low woodchopper', 'low to high woodchopper'],
    primaryMuscle: 'obliques',
    secondaryMuscles: [],
  },
  {
    name: 'Pallof Press',
    aliases: ['cable pallof press', 'band pallof press', 'anti rotation press'],
    primaryMuscle: 'obliques',
    secondaryMuscles: [],
  },
  {
    name: 'Russian Twists',
    aliases: ['russian twist', 'weighted russian twist', 'medicine ball twist', 'bicycle crunch', 'bicycle crunches'],
    primaryMuscle: 'obliques',
    secondaryMuscles: ['upper_abs'],
  },
  {
    name: 'Side Plank',
    aliases: ['side planks', 'weighted side plank', 'side plank hip dips'],
    primaryMuscle: 'obliques',
    secondaryMuscles: [],
  },
  {
    name: 'Dumbbell Side Bend',
    aliases: ['side bend', 'cable side bend', '45 degree side bend', 'hanging oblique knee raise', 'landmine rotation'],
    primaryMuscle: 'obliques',
    secondaryMuscles: [],
  },

  // ======================== LEGS ========================
  {
    name: 'Barbell Back Squat',
    aliases: ['squat', 'squats', 'back squat', 'high bar squat', 'low bar squat'],
    primaryMuscle: 'quads_outer',
    secondaryMuscles: ['quads_center', 'quads_inner', 'glutes_max'],
  },
  {
    name: 'Front Squat',
    aliases: ['barbell front squat', 'zombie squat', 'zercher squat'],
    primaryMuscle: 'quads_outer',
    secondaryMuscles: ['quads_center', 'quads_inner', 'glutes_max'],
  },
  {
    name: 'Goblet Squat',
    aliases: ['dumbbell goblet squat', 'kettlebell goblet squat', 'db goblet squat'],
    primaryMuscle: 'quads_outer',
    secondaryMuscles: ['quads_inner', 'glutes_max'],
  },
  {
    name: 'Smith Machine Squat',
    aliases: ['smith squat', 'smith machine back squat'],
    primaryMuscle: 'quads_outer',
    secondaryMuscles: ['quads_center', 'quads_inner', 'glutes_max'],
  },
  {
    name: 'Hack Squat',
    aliases: ['machine hack squat', 'hack squats', 'reverse hack squat'],
    primaryMuscle: 'quads_outer',
    secondaryMuscles: ['quads_inner', 'quads_center'],
  },
  {
    name: 'Pendulum Squat',
    aliases: ['pendulum squats', 'belt squat', 'v squat'],
    primaryMuscle: 'quads_outer',
    secondaryMuscles: ['quads_inner', 'quads_center'],
  },
  {
    name: 'Leg Press',
    aliases: ['45 degree leg press', 'horizontal leg press', 'sled leg press', 'single leg press'],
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
    name: 'Sissy Squat',
    aliases: ['sissy squats', 'machine sissy squat', 'reverse nordic curl', 'reverse nordic'],
    primaryMuscle: 'quads_center',
    secondaryMuscles: ['quads_inner'],
  },
  {
    name: 'Bulgarian Split Squat',
    aliases: ['split squat', 'split squats', 'rear foot elevated split squat', 'rfess'],
    primaryMuscle: 'quads_inner',
    secondaryMuscles: ['glutes_max', 'quads_outer'],
  },
  {
    name: 'Walking Lunges',
    aliases: ['lunges', 'lunge', 'dumbbell walking lunges', 'barbell lunges', 'forward lunge'],
    primaryMuscle: 'quads_inner',
    secondaryMuscles: ['glutes_max', 'quads_outer'],
  },
  {
    name: 'Reverse Lunges',
    aliases: ['reverse lunge', 'dumbbell reverse lunge', 'deficit reverse lunge'],
    primaryMuscle: 'quads_inner',
    secondaryMuscles: ['glutes_max', 'quads_outer'],
  },
  {
    name: 'Dumbbell Step-Ups',
    aliases: ['step ups', 'step up', 'box step ups', 'poliquin step up', 'peterson step up'],
    primaryMuscle: 'quads_inner',
    secondaryMuscles: ['glutes_max'],
  },
  {
    name: 'Heel-Elevated Squat',
    aliases: ['heel elevated squat', 'cyclist squat', 'heel elevated goblet squat'],
    primaryMuscle: 'quads_inner',
    secondaryMuscles: ['quads_center', 'quads_outer'],
  },
  {
    name: 'Hip Adduction Machine',
    aliases: ['hip adduction', 'adductor machine', 'inner thigh machine', 'adductors', 'cable hip adduction'],
    primaryMuscle: 'adductors',
    secondaryMuscles: [],
  },
  {
    name: 'Copenhagen Plank',
    aliases: ['copenhagen adduction', 'copenhagen side plank'],
    primaryMuscle: 'adductors',
    secondaryMuscles: ['obliques'],
  },
  {
    name: 'Cossack Squat',
    aliases: ['cossack squats', 'lateral lunge', 'side lunge'],
    primaryMuscle: 'adductors',
    secondaryMuscles: ['quads_inner', 'glutes_max'],
  },
  {
    name: 'Romanian Deadlift (RDL)',
    aliases: ['rdl', 'romanian deadlift', 'barbell rdl', 'bb rdl'],
    primaryMuscle: 'hamstrings',
    secondaryMuscles: ['glutes_max', 'lower_back'],
  },
  {
    name: 'Dumbbell RDL',
    aliases: ['db rdl', 'dumbbell romanian deadlift', 'single leg rdl', 'b stance rdl'],
    primaryMuscle: 'hamstrings',
    secondaryMuscles: ['glutes_max'],
  },
  {
    name: 'Stiff-Leg Deadlift',
    aliases: ['stiff leg deadlift', 'sldl', 'straight leg deadlift'],
    primaryMuscle: 'hamstrings',
    secondaryMuscles: ['glutes_max', 'lower_back'],
  },
  {
    name: 'Seated Leg Curl',
    aliases: ['leg curl', 'leg curls', 'hamstring curl', 'seated hamstring curl'],
    primaryMuscle: 'hamstrings',
    secondaryMuscles: [],
  },
  {
    name: 'Lying Leg Curl',
    aliases: ['prone leg curl', 'lying hamstring curl', 'standing leg curl'],
    primaryMuscle: 'hamstrings',
    secondaryMuscles: [],
  },
  {
    name: 'Nordic Hamstring Curl',
    aliases: ['nordic curl', 'nordic curls', 'glute ham raise', 'ghr'],
    primaryMuscle: 'hamstrings',
    secondaryMuscles: [],
  },
  {
    name: 'Barbell Hip Thrust',
    aliases: ['hip thrust', 'hip thrusts', 'smith hip thrust', 'machine hip thrust', 'b stance hip thrust'],
    primaryMuscle: 'glutes_max',
    secondaryMuscles: ['glutes_med'],
  },
  {
    name: 'Glute Bridge',
    aliases: ['barbell glute bridge', 'single leg glute bridge', 'kas glute bridge'],
    primaryMuscle: 'glutes_max',
    secondaryMuscles: ['glutes_med'],
  },
  {
    name: 'Cable Glute Kickback',
    aliases: ['cable kickback', 'glute kickback', 'donkey kick', 'kickback machine'],
    primaryMuscle: 'glutes_max',
    secondaryMuscles: ['glutes_med'],
  },
  {
    name: 'Sumo Deadlift',
    aliases: ['sumo pull', 'sumo squat', 'sumo dumbbell squat'],
    primaryMuscle: 'glutes_max',
    secondaryMuscles: ['adductors', 'hamstrings', 'lower_back'],
  },
  {
    name: 'Glute-Biased Back Extension',
    aliases: ['glute hyperextension', 'rounded back extension', '45 degree glute extension'],
    primaryMuscle: 'glutes_max',
    secondaryMuscles: ['hamstrings'],
  },
  {
    name: 'Hip Abduction Machine',
    aliases: ['hip abduction', 'abductor machine', 'seated hip abduction', 'side glute'],
    primaryMuscle: 'glutes_med',
    secondaryMuscles: [],
  },
  {
    name: 'Cable Hip Abduction',
    aliases: ['standing cable hip abduction', 'cable side leg raise'],
    primaryMuscle: 'glutes_med',
    secondaryMuscles: [],
  },
  {
    name: 'Lateral Band Walk',
    aliases: ['monster walk', 'banded side walk', 'clamshell', 'clamshells', 'curtsy lunge'],
    primaryMuscle: 'glutes_med',
    secondaryMuscles: [],
  },
  {
    name: 'Standing Calf Raises',
    aliases: ['calf raise', 'calf raises', 'standing calf raise', 'machine standing calf raise', 'single leg calf raise'],
    primaryMuscle: 'calves_gastroc',
    secondaryMuscles: ['calves_soleus'],
  },
  {
    name: 'Leg Press Calf Raises',
    aliases: ['leg press calf raise', 'calf press', 'hack squat calf raise'],
    primaryMuscle: 'calves_gastroc',
    secondaryMuscles: ['calves_soleus'],
  },
  {
    name: 'Smith Machine Calf Raises',
    aliases: ['smith calf raise', 'donkey calf raise', 'barbell calf raise'],
    primaryMuscle: 'calves_gastroc',
    secondaryMuscles: ['calves_soleus'],
  },
  {
    name: 'Seated Calf Raises',
    aliases: ['seated calf raise', 'soleus raise', 'machine seated calf raise'],
    primaryMuscle: 'calves_soleus',
    secondaryMuscles: [],
  },
  {
    name: 'Bent-Knee Calf Raises',
    aliases: ['bent knee calf raise', 'dumbbell seated calf raise', 'wall soleus raise'],
    primaryMuscle: 'calves_soleus',
    secondaryMuscles: [],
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
 * identify muscles receiving meaningful training stimulus.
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

  // 3. Fallback biomechanical keyword rules (strict meaningful stimulus only)
  const has = (...words: string[]) => words.some((w) => norm.includes(w));

  if (has('face pull', 'facepull', 'rear delt', 'reverse fly', 'reverse pec')) {
    return {
      matchedName: input.trim(),
      primaryMuscle: 'rear_delts',
      secondaryMuscles: [],
      confidence: 'keyword',
    };
  }
  if (has('lateral raise', 'side raise', 'side delt')) {
    return {
      matchedName: input.trim(),
      primaryMuscle: 'lateral_delts',
      secondaryMuscles: [],
      confidence: 'keyword',
    };
  }
  if (has('hammer', 'brachialis', 'neutral curl', 'zottman')) {
    return {
      matchedName: input.trim(),
      primaryMuscle: 'brachialis',
      secondaryMuscles: ['forearms'],
      confidence: 'keyword',
    };
  }
  if (has('incline') && has('curl')) {
    return {
      matchedName: input.trim(),
      primaryMuscle: 'biceps_long_head',
      secondaryMuscles: ['biceps_short_head'],
      confidence: 'keyword',
    };
  }
  if (has('preacher', 'spider', 'concentration') && has('curl')) {
    return {
      matchedName: input.trim(),
      primaryMuscle: 'biceps_short_head',
      secondaryMuscles: ['biceps_long_head'],
      confidence: 'keyword',
    };
  }
  if (has('bicep', 'curl') && !has('leg curl', 'hamstring', 'wrist', 'nordic')) {
    return {
      matchedName: input.trim(),
      primaryMuscle: 'biceps_short_head',
      secondaryMuscles: ['biceps_long_head'],
      confidence: 'keyword',
    };
  }
  if (has('overhead') && has('tricep', 'extension')) {
    return {
      matchedName: input.trim(),
      primaryMuscle: 'triceps_long_head',
      secondaryMuscles: ['triceps_medial_head'],
      confidence: 'keyword',
    };
  }
  if (has('pushdown', 'tricep', 'skull')) {
    return {
      matchedName: input.trim(),
      primaryMuscle: 'triceps_lateral_head',
      secondaryMuscles: ['triceps_medial_head'],
      confidence: 'keyword',
    };
  }
  if (has('incline') && has('press', 'bench', 'chest')) {
    return {
      matchedName: input.trim(),
      primaryMuscle: 'upper_chest',
      secondaryMuscles: ['front_delts'],
      confidence: 'keyword',
    };
  }
  if (has('incline') && has('fly')) {
    return {
      matchedName: input.trim(),
      primaryMuscle: 'upper_chest',
      secondaryMuscles: [],
      confidence: 'keyword',
    };
  }
  if (has('fly', 'pec deck')) {
    return {
      matchedName: input.trim(),
      primaryMuscle: 'mid_lower_chest',
      secondaryMuscles: [],
      confidence: 'keyword',
    };
  }
  if (has('bench', 'chest', 'pushup', 'push up', 'dip')) {
    return {
      matchedName: input.trim(),
      primaryMuscle: 'mid_lower_chest',
      secondaryMuscles: ['front_delts', 'triceps_lateral_head'],
      confidence: 'keyword',
    };
  }
  if (has('shoulder press', 'overhead press', 'ohp', 'arnold')) {
    return {
      matchedName: input.trim(),
      primaryMuscle: 'front_delts',
      secondaryMuscles: ['lateral_delts', 'triceps_lateral_head'],
      confidence: 'keyword',
    };
  }
  if (has('front raise')) {
    return {
      matchedName: input.trim(),
      primaryMuscle: 'front_delts',
      secondaryMuscles: [],
      confidence: 'keyword',
    };
  }
  if (has('pulldown', 'pullup', 'pull up', 'lat', 'pullover')) {
    return {
      matchedName: input.trim(),
      primaryMuscle: 'lats',
      secondaryMuscles: [],
      confidence: 'keyword',
    };
  }
  if (has('chinup', 'chin up')) {
    return {
      matchedName: input.trim(),
      primaryMuscle: 'lats',
      secondaryMuscles: ['biceps_short_head', 'biceps_long_head'],
      confidence: 'keyword',
    };
  }
  if (has('row')) {
    return {
      matchedName: input.trim(),
      primaryMuscle: 'mid_traps_rhomboids',
      secondaryMuscles: ['lats'],
      confidence: 'keyword',
    };
  }
  if (has('shrug')) {
    return {
      matchedName: input.trim(),
      primaryMuscle: 'upper_traps',
      secondaryMuscles: [],
      confidence: 'keyword',
    };
  }
  if (has('adduct', 'copenhagen')) {
    return {
      matchedName: input.trim(),
      primaryMuscle: 'adductors',
      secondaryMuscles: [],
      confidence: 'keyword',
    };
  }
  if (has('abduct', 'clamshell')) {
    return {
      matchedName: input.trim(),
      primaryMuscle: 'glutes_med',
      secondaryMuscles: [],
      confidence: 'keyword',
    };
  }
  if (has('seated', 'bent knee', 'soleus') && has('calf')) {
    return {
      matchedName: input.trim(),
      primaryMuscle: 'calves_soleus',
      secondaryMuscles: [],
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
  if (has('rdl', 'romanian', 'stiff leg', 'sldl')) {
    return {
      matchedName: input.trim(),
      primaryMuscle: 'hamstrings',
      secondaryMuscles: ['glutes_max', 'lower_back'],
      confidence: 'keyword',
    };
  }
  if (has('hamstring', 'leg curl', 'nordic')) {
    return {
      matchedName: input.trim(),
      primaryMuscle: 'hamstrings',
      secondaryMuscles: [],
      confidence: 'keyword',
    };
  }
  if (has('deadlift', 'back extension', 'hyperextension', 'good morning')) {
    return {
      matchedName: input.trim(),
      primaryMuscle: 'lower_back',
      secondaryMuscles: ['glutes_max', 'hamstrings'],
      confidence: 'keyword',
    };
  }
  if (has('squat', 'leg press', 'lunge', 'step up', 'quad')) {
    return {
      matchedName: input.trim(),
      primaryMuscle: 'quads_outer',
      secondaryMuscles: ['quads_center', 'quads_inner', 'glutes_max'],
      confidence: 'keyword',
    };
  }
  if (has('glute', 'hip thrust', 'kickback')) {
    return {
      matchedName: input.trim(),
      primaryMuscle: 'glutes_max',
      secondaryMuscles: ['glutes_med'],
      confidence: 'keyword',
    };
  }
  if (has('oblique', 'woodchop', 'twist', 'pallof', 'side bend')) {
    return {
      matchedName: input.trim(),
      primaryMuscle: 'obliques',
      secondaryMuscles: [],
      confidence: 'keyword',
    };
  }
  if (has('leg raise', 'reverse crunch', 'lower ab', 'toes to bar')) {
    return {
      matchedName: input.trim(),
      primaryMuscle: 'lower_abs',
      secondaryMuscles: ['upper_abs'],
      confidence: 'keyword',
    };
  }
  if (has('crunch', 'ab ', 'abs', 'plank', 'situp', 'sit up', 'rollout')) {
    return {
      matchedName: input.trim(),
      primaryMuscle: 'upper_abs',
      secondaryMuscles: ['lower_abs'],
      confidence: 'keyword',
    };
  }
  if (has('wrist', 'forearm', 'grip', 'farmer')) {
    return {
      matchedName: input.trim(),
      primaryMuscle: 'forearms',
      secondaryMuscles: [],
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
