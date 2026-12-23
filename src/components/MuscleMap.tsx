import React from 'react';
import { MUSCLE_MAP, RECENCY_STYLES } from '../data/muscles';
import type { BodyRegion, BodyView, MuscleId, MuscleRecency } from '../types';

interface MuscleMapProps {
  view: BodyView;
  region: BodyRegion;
  selectedMuscle: MuscleId | null;
  recencyByMuscle: Record<MuscleId, MuscleRecency>;
  exerciseCounts: Record<MuscleId, number>;
  showLabels: boolean;
  onSelectMuscle: (muscleId: MuscleId) => void;
}

interface LabelCallout {
  muscleId: MuscleId;
  side: 'left' | 'right';
  labelY: number;
  anchorX: number;
  anchorY: number;
  /** Optional custom X override for pill inner alignment */
}

const VIEWBOX_BY_REGION: Record<BodyRegion, string> = {
  full: '0 0 380 502',
  upper: '0 58 380 198',
  arms: '0 76 380 184',
  legs: '0 228 380 256',
};

function getCallouts(view: BodyView, region: BodyRegion): LabelCallout[] {
  if (view === 'front') {
    if (region === 'arms') {
      return [
        { muscleId: 'lateral_delts', side: 'left', labelY: 96, anchorX: 126, anchorY: 106 },
        { muscleId: 'brachialis', side: 'left', labelY: 132, anchorX: 116, anchorY: 156 },
        { muscleId: 'biceps_long_head', side: 'left', labelY: 168, anchorX: 124, anchorY: 152 },
        { muscleId: 'forearms', side: 'left', labelY: 214, anchorX: 109, anchorY: 212 },

        { muscleId: 'front_delts', side: 'right', labelY: 104, anchorX: 242, anchorY: 108 },
        { muscleId: 'biceps_short_head', side: 'right', labelY: 154, anchorX: 246, anchorY: 152 },
        { muscleId: 'upper_chest', side: 'right', labelY: 196, anchorX: 214, anchorY: 104 },
      ];
    }
    if (region === 'upper') {
      return [
        { muscleId: 'upper_traps', side: 'left', labelY: 74, anchorX: 168, anchorY: 82 },
        { muscleId: 'lateral_delts', side: 'left', labelY: 104, anchorX: 126, anchorY: 106 },
        { muscleId: 'front_delts', side: 'left', labelY: 134, anchorX: 141, anchorY: 112 },
        { muscleId: 'biceps_long_head', side: 'left', labelY: 164, anchorX: 124, anchorY: 154 },
        { muscleId: 'brachialis', side: 'left', labelY: 194, anchorX: 116, anchorY: 168 },
        { muscleId: 'obliques', side: 'left', labelY: 226, anchorX: 158, anchorY: 196 },

        { muscleId: 'upper_chest', side: 'right', labelY: 94, anchorX: 214, anchorY: 102 },
        { muscleId: 'mid_lower_chest', side: 'right', labelY: 128, anchorX: 214, anchorY: 128 },
        { muscleId: 'biceps_short_head', side: 'right', labelY: 160, anchorX: 246, anchorY: 152 },
        { muscleId: 'upper_abs', side: 'right', labelY: 192, anchorX: 198, anchorY: 170 },
        { muscleId: 'lower_abs', side: 'right', labelY: 224, anchorX: 196, anchorY: 212 },
      ];
    }
    if (region === 'legs') {
      return [
        { muscleId: 'quads_outer', side: 'left', labelY: 288, anchorX: 151, anchorY: 304 },
        { muscleId: 'quads_center', side: 'left', labelY: 326, anchorX: 164, anchorY: 312 },
        { muscleId: 'calves_gastroc', side: 'left', labelY: 412, anchorX: 160, anchorY: 412 },
        { muscleId: 'calves_soleus', side: 'left', labelY: 452, anchorX: 162, anchorY: 448 },

        { muscleId: 'adductors', side: 'right', labelY: 288, anchorX: 201, anchorY: 292 },
        { muscleId: 'quads_inner', side: 'right', labelY: 344, anchorX: 207, anchorY: 346 },
        { muscleId: 'calves_gastroc', side: 'right', labelY: 414, anchorX: 220, anchorY: 412 },
      ];
    }
    // Full front view
    return [
      { muscleId: 'upper_traps', side: 'left', labelY: 70, anchorX: 168, anchorY: 82 },
      { muscleId: 'lateral_delts', side: 'left', labelY: 100, anchorX: 125, anchorY: 105 },
      { muscleId: 'biceps_long_head', side: 'left', labelY: 132, anchorX: 125, anchorY: 146 },
      { muscleId: 'brachialis', side: 'left', labelY: 164, anchorX: 116, anchorY: 162 },
      { muscleId: 'forearms', side: 'left', labelY: 210, anchorX: 108, anchorY: 212 },
      { muscleId: 'quads_outer', side: 'left', labelY: 302, anchorX: 151, anchorY: 306 },
      { muscleId: 'quads_center', side: 'left', labelY: 338, anchorX: 164, anchorY: 322 },
      { muscleId: 'calves_gastroc', side: 'left', labelY: 414, anchorX: 160, anchorY: 414 },
      { muscleId: 'calves_soleus', side: 'left', labelY: 452, anchorX: 162, anchorY: 448 },

      { muscleId: 'front_delts', side: 'right', labelY: 84, anchorX: 240, anchorY: 106 },
      { muscleId: 'upper_chest', side: 'right', labelY: 114, anchorX: 212, anchorY: 102 },
      { muscleId: 'mid_lower_chest', side: 'right', labelY: 144, anchorX: 214, anchorY: 128 },
      { muscleId: 'biceps_short_head', side: 'right', labelY: 174, anchorX: 246, anchorY: 154 },
      { muscleId: 'upper_abs', side: 'right', labelY: 204, anchorX: 198, anchorY: 172 },
      { muscleId: 'obliques', side: 'right', labelY: 234, anchorX: 222, anchorY: 198 },
      { muscleId: 'lower_abs', side: 'right', labelY: 264, anchorX: 196, anchorY: 214 },
      { muscleId: 'adductors', side: 'right', labelY: 300, anchorX: 201, anchorY: 294 },
      { muscleId: 'quads_inner', side: 'right', labelY: 344, anchorX: 207, anchorY: 346 },
    ];
  }

  // BACK VIEW
  if (region === 'arms') {
    return [
      { muscleId: 'lateral_delts', side: 'left', labelY: 96, anchorX: 125, anchorY: 106 },
      { muscleId: 'triceps_lateral_head', side: 'left', labelY: 136, anchorX: 121, anchorY: 148 },
      { muscleId: 'triceps_medial_head', side: 'left', labelY: 174, anchorX: 126, anchorY: 177 },
      { muscleId: 'forearms', side: 'left', labelY: 214, anchorX: 108, anchorY: 212 },

      { muscleId: 'rear_delts', side: 'right', labelY: 104, anchorX: 237, anchorY: 108 },
      { muscleId: 'triceps_long_head', side: 'right', labelY: 154, anchorX: 244, anchorY: 150 },
      { muscleId: 'lats', side: 'right', labelY: 200, anchorX: 216, anchorY: 168 },
    ];
  }
  if (region === 'upper') {
    return [
      { muscleId: 'upper_traps', side: 'left', labelY: 76, anchorX: 174, anchorY: 86 },
      { muscleId: 'lateral_delts', side: 'left', labelY: 106, anchorX: 125, anchorY: 106 },
      { muscleId: 'rear_delts', side: 'left', labelY: 136, anchorX: 143, anchorY: 112 },
      { muscleId: 'triceps_lateral_head', side: 'left', labelY: 166, anchorX: 122, anchorY: 148 },
      { muscleId: 'triceps_medial_head', side: 'left', labelY: 196, anchorX: 126, anchorY: 177 },
      { muscleId: 'lower_back', side: 'left', labelY: 228, anchorX: 180, anchorY: 212 },

      { muscleId: 'mid_traps_rhomboids', side: 'right', labelY: 104, anchorX: 204, anchorY: 116 },
      { muscleId: 'lower_traps', side: 'right', labelY: 138, anchorX: 196, anchorY: 152 },
      { muscleId: 'triceps_long_head', side: 'right', labelY: 170, anchorX: 244, anchorY: 152 },
      { muscleId: 'lats', side: 'right', labelY: 204, anchorX: 218, anchorY: 174 },
    ];
  }
  if (region === 'legs') {
    return [
      { muscleId: 'glutes_med', side: 'left', labelY: 252, anchorX: 155, anchorY: 246 },
      { muscleId: 'glutes_max', side: 'left', labelY: 290, anchorX: 165, anchorY: 274 },
      { muscleId: 'hamstrings', side: 'left', labelY: 336, anchorX: 164, anchorY: 334 },
      { muscleId: 'calves_gastroc', side: 'left', labelY: 412, anchorX: 160, anchorY: 412 },
      { muscleId: 'calves_soleus', side: 'left', labelY: 452, anchorX: 162, anchorY: 448 },

      { muscleId: 'lower_back', side: 'right', labelY: 248, anchorX: 196, anchorY: 226 },
      { muscleId: 'hamstrings', side: 'right', labelY: 336, anchorX: 216, anchorY: 334 },
      { muscleId: 'calves_gastroc', side: 'right', labelY: 412, anchorX: 220, anchorY: 412 },
    ];
  }

  // Full back view
  return [
    { muscleId: 'upper_traps', side: 'left', labelY: 72, anchorX: 174, anchorY: 86 },
    { muscleId: 'rear_delts', side: 'left', labelY: 104, anchorX: 143, anchorY: 108 },
    { muscleId: 'triceps_lateral_head', side: 'left', labelY: 136, anchorX: 121, anchorY: 146 },
    { muscleId: 'triceps_medial_head', side: 'left', labelY: 168, anchorX: 126, anchorY: 177 },
    { muscleId: 'forearms', side: 'left', labelY: 212, anchorX: 108, anchorY: 212 },
    { muscleId: 'glutes_med', side: 'left', labelY: 294, anchorX: 155, anchorY: 246 },
    { muscleId: 'glutes_max', side: 'left', labelY: 326, anchorX: 166, anchorY: 274 },
    { muscleId: 'hamstrings', side: 'left', labelY: 360, anchorX: 164, anchorY: 336 },
    { muscleId: 'calves_gastroc', side: 'left', labelY: 414, anchorX: 160, anchorY: 414 },
    { muscleId: 'calves_soleus', side: 'left', labelY: 452, anchorX: 162, anchorY: 448 },

    { muscleId: 'lateral_delts', side: 'right', labelY: 86, anchorX: 254, anchorY: 106 },
    { muscleId: 'mid_traps_rhomboids', side: 'right', labelY: 118, anchorX: 204, anchorY: 116 },
    { muscleId: 'triceps_long_head', side: 'right', labelY: 150, anchorX: 244, anchorY: 150 },
    { muscleId: 'lower_traps', side: 'right', labelY: 182, anchorX: 196, anchorY: 154 },
    { muscleId: 'lats', side: 'right', labelY: 214, anchorX: 218, anchorY: 174 },
    { muscleId: 'lower_back', side: 'right', labelY: 246, anchorX: 196, anchorY: 216 },
  ];
}

export const MuscleMap: React.FC<MuscleMapProps> = ({
  view,
  region,
  selectedMuscle,
  recencyByMuscle,
  exerciseCounts,
  showLabels,
  onSelectMuscle,
}) => {
  const getMuscleVisual = (id: MuscleId) => {
    const level = recencyByMuscle[id]?.level ?? 'untrained';
    const style = RECENCY_STYLES[level];
    const isSelected = selectedMuscle === id;
    return {
      fill: isSelected ? style.fillSelected : style.fill,
      stroke: isSelected ? '#FFFFFF' : '#0B0F17',
      strokeWidth: isSelected ? 1.85 : 1.0,
      opacity: isSelected ? 1 : level === 'untrained' ? 0.86 : 0.95,
    };
  };

  const renderBilateral = (id: MuscleId, leftPathD: string) => {
    const vis = getMuscleVisual(id);
    const name = MUSCLE_MAP[id].name;
    return (
      <g
        key={id}
        role="button"
        tabIndex={0}
        aria-label={name}
        onClick={() => onSelectMuscle(id)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onSelectMuscle(id);
          }
        }}
        className="cursor-pointer transition-opacity duration-150 focus:outline-none"
      >
        <path
          d={leftPathD}
          fill={vis.fill}
          fillOpacity={vis.opacity}
          stroke={vis.stroke}
          strokeWidth={vis.strokeWidth}
          strokeLinejoin="round"
        />
        <g transform="translate(380, 0) scale(-1, 1)">
          <path
            d={leftPathD}
            fill={vis.fill}
            fillOpacity={vis.opacity}
            stroke={vis.stroke}
            strokeWidth={vis.strokeWidth}
            strokeLinejoin="round"
          />
        </g>
      </g>
    );
  };

  const renderSingle = (id: MuscleId, paths: string[]) => {
    const vis = getMuscleVisual(id);
    const name = MUSCLE_MAP[id].name;
    return (
      <g
        key={id}
        role="button"
        tabIndex={0}
        aria-label={name}
        onClick={() => onSelectMuscle(id)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onSelectMuscle(id);
          }
        }}
        className="cursor-pointer transition-opacity duration-150 focus:outline-none"
      >
        {paths.map((d, idx) => (
          <path
            key={idx}
            d={d}
            fill={vis.fill}
            fillOpacity={vis.opacity}
            stroke={vis.stroke}
            strokeWidth={vis.strokeWidth}
            strokeLinejoin="round"
          />
        ))}
      </g>
    );
  };

  const callouts = getCallouts(view, region);
  const isZoomed = region !== 'full';

  return (
    <div className="relative w-full max-w-[420px] mx-auto select-none">
      <svg
        viewBox={VIEWBOX_BY_REGION[region]}
        className="w-full h-auto drop-shadow-[0_12px_32px_rgba(0,0,0,0.45)] transition-all duration-300"
        role="img"
        aria-label={`${view === 'front' ? 'Front' : 'Back'} detailed muscle anatomy map`}
      >
        <defs>
          <radialGradient id="bodyHalo" cx="50%" cy="42%" r="48%">
            <stop offset="0%" stopColor="#1E293B" stopOpacity="0.48" />
            <stop offset="100%" stopColor="#0B0F17" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Subtle ambient backdrop behind body */}
        <ellipse cx="190" cy="244" rx="115" ry="222" fill="url(#bodyHalo)" />

        {/* Base human silhouette (symmetrical around x=190) */}
        <g fill="#162033" stroke="#293852" strokeWidth="1.2" strokeLinejoin="round">
          <ellipse cx="190" cy="39" rx="19" ry="24" />
          <path d="M179 60 L177 79 L203 79 L201 60 Z" />
          <path d="M177 77 L148 85 C131 91 121 103 119 122 L111 169 L99 215 L90 248 L84 266 C83 273 88 277 93 274 L101 259 L107 252 L119 218 L134 176 L143 152 L150 226 L146 262 L146 365 L153 388 L149 448 L155 472 L147 482 C146 487 155 489 165 487 L175 482 L175 462 L180 428 L179 388 L186 340 L187 276 L190 272 L193 276 L194 340 L201 388 L200 428 L205 462 L205 482 L215 487 C225 489 234 487 233 482 L225 472 L231 448 L227 388 L234 365 L234 262 L230 226 L237 152 L246 176 L261 218 L273 252 L279 259 L287 274 C292 277 297 273 296 266 L290 248 L281 215 L269 169 L261 122 C259 103 249 91 232 85 L203 77 Z" />
        </g>

        {/* FRONT VIEW DETAILED MUSCLES */}
        {view === 'front' && (
          <g>
            {/* Upper Traps */}
            {renderBilateral(
              'upper_traps',
              'M178 74 L152 85 C160 90 170 92 180 90 L183 78 Z'
            )}

            {/* Lateral Delts (outer cap) */}
            {renderBilateral(
              'lateral_delts',
              'M145 86 C130 89 120 100 119 116 C121 124 126 128 131 127 C131 112 136 97 145 86 Z'
            )}

            {/* Front Delts (anterior head) */}
            {renderBilateral(
              'front_delts',
              'M146 86 C138 97 133 111 132 127 C138 128 144 124 147 117 C150 106 151 94 150 87 Z'
            )}

            {/* Upper Chest (clavicular pec) */}
            {renderBilateral(
              'upper_chest',
              'M188 92 C175 91 160 92 151 96 C149 102 149 108 150 112 C161 111 176 111 188 109 Z'
            )}

            {/* Mid & Lower Chest (sternal pec) */}
            {renderBilateral(
              'mid_lower_chest',
              'M188 111 C176 113 161 113 150 114 C149 124 151 134 155 140 C165 144 179 144 188 138 Z'
            )}

            {/* Brachialis (outer side wedge under bicep) */}
            {renderBilateral(
              'brachialis',
              'M118 131 C113 147 111 165 113 180 C116 182 119 181 121 177 C119 162 119 147 122 132 Z'
            )}

            {/* Biceps Long Head (outer bicep) */}
            {renderBilateral(
              'biceps_long_head',
              'M123 128 C119 142 118 158 120 175 C123 178 126 178 128 176 C128 160 130 144 134 130 C130 130 126 129 123 128 Z'
            )}

            {/* Biceps Short Head (inner bicep) */}
            {renderBilateral(
              'biceps_short_head',
              'M134 130 C130 144 128 160 128 176 C132 179 136 178 139 172 C142 158 143 144 141 131 Z'
            )}

            {/* Forearms */}
            {renderBilateral(
              'forearms',
              'M111 184 C104 202 98 222 94 244 C98 248 104 248 109 244 C116 224 123 205 129 185 C123 183 116 183 111 184 Z'
            )}

            {/* Obliques */}
            {renderBilateral(
              'obliques',
              'M149 146 C147 168 149 194 153 220 C158 225 165 225 169 220 C168 196 167 170 168 146 Z'
            )}

            {/* Upper Abs */}
            {renderSingle('upper_abs', [
              'M173 146 L188 146 L188 164 L173 164 Z',
              'M192 146 L207 146 L207 164 L192 164 Z',
              'M173 168 L188 168 L188 187 L173 187 Z',
              'M192 168 L207 168 L207 187 L192 187 Z',
            ])}

            {/* Lower Abs */}
            {renderSingle('lower_abs', [
              'M174 191 L188 191 L188 210 L175 210 Z',
              'M192 191 L206 191 L205 210 L192 210 Z',
              'M176 214 L204 214 L198 236 L182 236 Z',
            ])}

            {/* Adductors (Inner Thighs) */}
            {renderBilateral(
              'adductors',
              'M176 258 C173 278 174 304 177 326 C182 325 186 314 187 296 C187 278 186 264 183 255 Z'
            )}

            {/* Outer Quads (Vastus Lateralis) */}
            {renderBilateral(
              'quads_outer',
              'M150 254 C145 284 146 324 151 358 C155 362 159 360 161 355 C159 322 158 286 160 254 C156 252 152 252 150 254 Z'
            )}

            {/* Front Quads (Rectus Femoris) */}
            {renderBilateral(
              'quads_center',
              'M161 254 C159 286 160 322 162 356 C166 359 170 356 172 346 C174 316 175 284 174 258 C170 254 165 253 161 254 Z'
            )}

            {/* Inner Quads (VMO Teardrop) */}
            {renderBilateral(
              'quads_inner',
              'M175 322 C171 334 169 350 171 365 C175 368 180 367 183 360 C185 346 184 330 180 321 Z'
            )}

            {/* Upper Calves (Gastrocnemius) */}
            {renderBilateral(
              'calves_gastroc',
              'M155 392 C150 407 150 422 153 434 C160 437 169 436 174 432 C178 420 178 406 175 392 C169 396 161 396 155 392 Z'
            )}

            {/* Lower Calves (Soleus) */}
            {renderBilateral(
              'calves_soleus',
              'M153 436 C154 446 155 456 158 463 C163 466 170 465 173 460 C175 452 175 443 174 434 C168 438 159 438 153 436 Z'
            )}
          </g>
        )}

        {/* BACK VIEW DETAILED MUSCLES */}
        {view === 'back' && (
          <g>
            {/* Upper Traps */}
            {renderSingle('upper_traps', [
              'M179 73 L201 73 L222 86 L213 99 L190 98 L167 99 L158 86 Z',
            ])}

            {/* Mid Traps & Rhomboids */}
            {renderSingle('mid_traps_rhomboids', [
              'M164 100 L216 100 L212 132 L190 138 L168 132 Z',
            ])}

            {/* Lower Traps */}
            {renderSingle('lower_traps', [
              'M172 135 L190 140 L208 135 L198 176 L190 184 L182 176 Z',
            ])}

            {/* Lateral Delts (outer cap from back) */}
            {renderBilateral(
              'lateral_delts',
              'M145 88 C131 91 121 101 120 116 C122 122 126 125 130 124 C131 111 136 98 145 88 Z'
            )}

            {/* Rear Delts */}
            {renderBilateral(
              'rear_delts',
              'M147 89 C138 99 133 111 131 125 C138 128 148 126 154 119 C157 109 157 97 154 89 Z'
            )}

            {/* Lats */}
            {renderBilateral(
              'lats',
              'M152 126 C146 144 146 172 154 202 C164 201 174 192 179 178 C177 160 173 144 167 132 C161 131 156 129 152 126 Z'
            )}

            {/* Triceps Lateral Head (outer horseshoe) */}
            {renderBilateral(
              'triceps_lateral_head',
              'M123 128 C117 141 114 155 115 168 C120 169 124 166 127 161 C129 149 131 138 130 128 Z'
            )}

            {/* Triceps Long Head (inner back arm) */}
            {renderBilateral(
              'triceps_long_head',
              'M132 129 C130 143 128 158 129 172 C134 173 139 170 141 163 C144 150 144 138 141 128 Z'
            )}

            {/* Triceps Medial Head (lower tricep above elbow) */}
            {renderBilateral(
              'triceps_medial_head',
              'M116 170 C116 177 119 183 125 184 C131 184 136 180 138 174 C132 174 123 173 116 170 Z'
            )}

            {/* Forearms */}
            {renderBilateral(
              'forearms',
              'M111 185 C104 203 98 223 94 244 C98 248 104 248 109 244 C116 224 123 206 129 187 C123 184 116 184 111 185 Z'
            )}

            {/* Lower Back */}
            {renderSingle('lower_back', [
              'M174 184 L190 186 L206 184 L210 228 L190 236 L170 228 Z',
            ])}

            {/* Side Glutes (Gluteus Medius) */}
            {renderBilateral(
              'glutes_med',
              'M152 234 C144 238 141 247 143 256 C152 254 163 250 172 243 C166 237 159 234 152 234 Z'
            )}

            {/* Glutes (Gluteus Maximus) */}
            {renderBilateral(
              'glutes_max',
              'M188 238 C176 237 162 243 145 258 C144 273 148 286 158 293 C170 296 182 291 188 281 Z'
            )}

            {/* Hamstrings */}
            {renderBilateral(
              'hamstrings',
              'M152 294 C148 318 150 346 155 368 C162 373 173 373 180 367 C184 344 185 318 183 292 C173 297 161 297 152 294 Z'
            )}

            {/* Upper Calves (Gastrocnemius) */}
            {renderBilateral(
              'calves_gastroc',
              'M154 392 C149 407 149 422 152 435 C159 439 169 438 175 433 C179 421 179 406 175 392 C169 398 160 398 154 392 Z'
            )}

            {/* Lower Calves (Soleus) */}
            {renderBilateral(
              'calves_soleus',
              'M153 437 C154 447 155 456 158 463 C163 466 170 465 174 460 C176 452 176 443 175 435 C169 440 159 440 153 437 Z'
            )}
          </g>
        )}

        {/* Common-name interactive callout labels */}
        {showLabels &&
          callouts.map((c, idx) => {
            const info = MUSCLE_MAP[c.muscleId];
            const rec = recencyByMuscle[c.muscleId];
            const style = RECENCY_STYLES[rec?.level ?? 'untrained'];
            const isSelected = selectedMuscle === c.muscleId;
            const count = exerciseCounts[c.muscleId] ?? 0;

            const isLeft = c.side === 'left';
            const pillW = isZoomed ? 98 : 90;
            const pillH = isZoomed ? 22 : 21;
            const pillX = isLeft ? 2 : 380 - 2 - pillW;
            const pillY = c.labelY - pillH / 2;
            const lineStartX = isLeft ? pillX + pillW : pillX;

            return (
              <g
                key={`${view}_${region}_${c.muscleId}_${idx}`}
                onClick={() => onSelectMuscle(c.muscleId)}
                className="cursor-pointer"
              >
                <line
                  x1={lineStartX}
                  y1={c.labelY}
                  x2={c.anchorX}
                  y2={c.anchorY}
                  stroke={isSelected ? '#FFFFFF' : style.fill}
                  strokeOpacity={isSelected ? 0.95 : 0.65}
                  strokeWidth={isSelected ? 1.4 : 0.95}
                  strokeDasharray={isSelected ? undefined : '2 2'}
                />
                <circle
                  cx={c.anchorX}
                  cy={c.anchorY}
                  r={isSelected ? 3.0 : 2.1}
                  fill={isSelected ? '#FFFFFF' : style.fill}
                />

                <rect
                  x={pillX}
                  y={pillY}
                  width={pillW}
                  height={pillH}
                  rx={6}
                  fill={isSelected ? '#1E293B' : '#0F1624'}
                  fillOpacity={0.95}
                  stroke={isSelected ? '#FFFFFF' : style.fill}
                  strokeOpacity={isSelected ? 0.95 : 0.55}
                  strokeWidth={isSelected ? 1.35 : 0.95}
                />

                <circle
                  cx={pillX + 8}
                  cy={c.labelY}
                  r={2.9}
                  fill={style.fill}
                />

                <text
                  x={pillX + 14}
                  y={c.labelY + 3.1}
                  fill={isSelected ? '#FFFFFF' : '#E2E8F0'}
                  fontSize={isZoomed ? '9.0' : '8.6'}
                  fontWeight={isSelected ? '700' : '600'}
                  fontFamily="Inter, system-ui, sans-serif"
                >
                  {info.shortName}
                </text>

                {count > 0 && (
                  <text
                    x={pillX + pillW - 5}
                    y={c.labelY + 2.9}
                    textAnchor="end"
                    fill="#94A3B8"
                    fontSize="8.0"
                    fontWeight="600"
                    fontFamily="Inter, system-ui, sans-serif"
                  >
                    {count}
                  </text>
                )}
              </g>
            );
          })}
      </svg>
    </div>
  );
};
