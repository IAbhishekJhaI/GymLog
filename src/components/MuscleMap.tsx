import React, { useRef, useState } from 'react';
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
  onRotate: (direction: 'left' | 'right') => void;
}

interface LabelCallout {
  muscleId: MuscleId;
  side: 'left' | 'right';
  labelY: number;
  anchorX: number;
  anchorY: number;
}

const VIEWBOX_BY_REGION: Record<BodyRegion, string> = {
  full: '0 0 400 508',
  upper: '0 56 400 202',
  arms: '0 74 400 188',
  legs: '0 226 400 262',
};

function getSideCallouts(region: BodyRegion, mirrorForLeft: boolean): LabelCallout[] {
  let base: LabelCallout[];

  if (region === 'arms') {
    base = [
      { muscleId: 'rear_delts', side: 'left', labelY: 96, anchorX: 184, anchorY: 106 },
      { muscleId: 'triceps_long_head', side: 'left', labelY: 128, anchorX: 178, anchorY: 146 },
      { muscleId: 'triceps_lateral_head', side: 'left', labelY: 160, anchorX: 189, anchorY: 146 },
      { muscleId: 'triceps_medial_head', side: 'left', labelY: 192, anchorX: 188, anchorY: 176 },
      { muscleId: 'forearms', side: 'left', labelY: 226, anchorX: 195, anchorY: 216 },

      { muscleId: 'lateral_delts', side: 'right', labelY: 94, anchorX: 201, anchorY: 106 },
      { muscleId: 'front_delts', side: 'right', labelY: 126, anchorX: 217, anchorY: 108 },
      { muscleId: 'biceps_long_head', side: 'right', labelY: 158, anchorX: 215, anchorY: 150 },
      { muscleId: 'brachialis', side: 'right', labelY: 190, anchorX: 202, anchorY: 158 },
    ];
  } else if (region === 'upper') {
    base = [
      { muscleId: 'upper_traps', side: 'left', labelY: 74, anchorX: 184, anchorY: 82 },
      { muscleId: 'rear_delts', side: 'left', labelY: 104, anchorX: 183, anchorY: 106 },
      { muscleId: 'triceps_lateral_head', side: 'left', labelY: 134, anchorX: 189, anchorY: 146 },
      { muscleId: 'lats', side: 'left', labelY: 166, anchorX: 174, anchorY: 164 },
      { muscleId: 'triceps_medial_head', side: 'left', labelY: 196, anchorX: 188, anchorY: 176 },
      { muscleId: 'lower_back', side: 'left', labelY: 226, anchorX: 177, anchorY: 216 },

      { muscleId: 'lateral_delts', side: 'right', labelY: 84, anchorX: 201, anchorY: 104 },
      { muscleId: 'upper_chest', side: 'right', labelY: 112, anchorX: 228, anchorY: 102 },
      { muscleId: 'mid_lower_chest', side: 'right', labelY: 140, anchorX: 230, anchorY: 126 },
      { muscleId: 'biceps_long_head', side: 'right', labelY: 168, anchorX: 215, anchorY: 152 },
      { muscleId: 'obliques', side: 'right', labelY: 196, anchorX: 217, anchorY: 184 },
      { muscleId: 'upper_abs', side: 'right', labelY: 224, anchorX: 229, anchorY: 172 },
    ];
  } else if (region === 'legs') {
    base = [
      { muscleId: 'glutes_med', side: 'left', labelY: 250, anchorX: 185, anchorY: 248 },
      { muscleId: 'glutes_max', side: 'left', labelY: 286, anchorX: 173, anchorY: 274 },
      { muscleId: 'hamstrings', side: 'left', labelY: 334, anchorX: 179, anchorY: 332 },
      { muscleId: 'calves_gastroc', side: 'left', labelY: 412, anchorX: 184, anchorY: 414 },
      { muscleId: 'calves_soleus', side: 'left', labelY: 452, anchorX: 186, anchorY: 450 },

      { muscleId: 'lower_abs', side: 'right', labelY: 248, anchorX: 228, anchorY: 216 },
      { muscleId: 'quads_outer', side: 'right', labelY: 316, anchorX: 212, anchorY: 316 },
      { muscleId: 'calves_gastroc', side: 'right', labelY: 414, anchorX: 194, anchorY: 414 },
    ];
  } else {
    // Full side profile (facing right)
    base = [
      { muscleId: 'upper_traps', side: 'left', labelY: 72, anchorX: 184, anchorY: 82 },
      { muscleId: 'rear_delts', side: 'left', labelY: 102, anchorX: 183, anchorY: 106 },
      { muscleId: 'triceps_long_head', side: 'left', labelY: 132, anchorX: 178, anchorY: 146 },
      { muscleId: 'triceps_lateral_head', side: 'left', labelY: 162, anchorX: 189, anchorY: 148 },
      { muscleId: 'lats', side: 'left', labelY: 192, anchorX: 174, anchorY: 174 },
      { muscleId: 'lower_back', side: 'left', labelY: 222, anchorX: 177, anchorY: 216 },
      { muscleId: 'glutes_med', side: 'left', labelY: 254, anchorX: 185, anchorY: 248 },
      { muscleId: 'glutes_max', side: 'left', labelY: 288, anchorX: 173, anchorY: 274 },
      { muscleId: 'hamstrings', side: 'left', labelY: 334, anchorX: 179, anchorY: 334 },
      { muscleId: 'calves_gastroc', side: 'left', labelY: 412, anchorX: 184, anchorY: 414 },
      { muscleId: 'calves_soleus', side: 'left', labelY: 452, anchorX: 186, anchorY: 450 },

      { muscleId: 'lateral_delts', side: 'right', labelY: 82, anchorX: 201, anchorY: 104 },
      { muscleId: 'front_delts', side: 'right', labelY: 112, anchorX: 217, anchorY: 108 },
      { muscleId: 'upper_chest', side: 'right', labelY: 142, anchorX: 229, anchorY: 104 },
      { muscleId: 'biceps_long_head', side: 'right', labelY: 172, anchorX: 215, anchorY: 152 },
      { muscleId: 'brachialis', side: 'right', labelY: 202, anchorX: 202, anchorY: 164 },
      { muscleId: 'forearms', side: 'right', labelY: 234, anchorX: 206, anchorY: 216 },
      { muscleId: 'obliques', side: 'right', labelY: 266, anchorX: 217, anchorY: 194 },
      { muscleId: 'quads_outer', side: 'right', labelY: 322, anchorX: 212, anchorY: 318 },
    ];
  }

  if (!mirrorForLeft) return base;

  return base.map((c) => ({
    ...c,
    side: c.side === 'left' ? 'right' : 'left',
    anchorX: 400 - c.anchorX,
  }));
}

function getCallouts(view: BodyView, region: BodyRegion): LabelCallout[] {
  if (view === 'right') return getSideCallouts(region, false);
  if (view === 'left') return getSideCallouts(region, true);

  if (view === 'front') {
    if (region === 'arms') {
      return [
        { muscleId: 'lateral_delts', side: 'left', labelY: 96, anchorX: 136, anchorY: 106 },
        { muscleId: 'brachialis', side: 'left', labelY: 132, anchorX: 127, anchorY: 156 },
        { muscleId: 'biceps_long_head', side: 'left', labelY: 168, anchorX: 135, anchorY: 152 },
        { muscleId: 'forearms', side: 'left', labelY: 216, anchorX: 120, anchorY: 212 },

        { muscleId: 'front_delts', side: 'right', labelY: 102, anchorX: 251, anchorY: 108 },
        { muscleId: 'biceps_short_head', side: 'right', labelY: 154, anchorX: 255, anchorY: 152 },
        { muscleId: 'forearms', side: 'right', labelY: 212, anchorX: 280, anchorY: 212 },
      ];
    }
    if (region === 'upper') {
      return [
        { muscleId: 'upper_traps', side: 'left', labelY: 74, anchorX: 178, anchorY: 82 },
        { muscleId: 'lateral_delts', side: 'left', labelY: 104, anchorX: 136, anchorY: 106 },
        { muscleId: 'front_delts', side: 'left', labelY: 134, anchorX: 151, anchorY: 112 },
        { muscleId: 'biceps_long_head', side: 'left', labelY: 164, anchorX: 135, anchorY: 154 },
        { muscleId: 'brachialis', side: 'left', labelY: 194, anchorX: 127, anchorY: 168 },
        { muscleId: 'obliques', side: 'left', labelY: 228, anchorX: 168, anchorY: 196 },

        { muscleId: 'upper_chest', side: 'right', labelY: 94, anchorX: 224, anchorY: 102 },
        { muscleId: 'mid_lower_chest', side: 'right', labelY: 128, anchorX: 224, anchorY: 128 },
        { muscleId: 'biceps_short_head', side: 'right', labelY: 160, anchorX: 255, anchorY: 152 },
        { muscleId: 'upper_abs', side: 'right', labelY: 192, anchorX: 208, anchorY: 170 },
        { muscleId: 'lower_abs', side: 'right', labelY: 226, anchorX: 206, anchorY: 212 },
      ];
    }
    if (region === 'legs') {
      return [
        { muscleId: 'quads_outer', side: 'left', labelY: 290, anchorX: 161, anchorY: 304 },
        { muscleId: 'quads_center', side: 'left', labelY: 328, anchorX: 174, anchorY: 312 },
        { muscleId: 'calves_gastroc', side: 'left', labelY: 414, anchorX: 170, anchorY: 414 },
        { muscleId: 'calves_soleus', side: 'left', labelY: 454, anchorX: 172, anchorY: 450 },

        { muscleId: 'adductors', side: 'right', labelY: 290, anchorX: 211, anchorY: 292 },
        { muscleId: 'quads_inner', side: 'right', labelY: 346, anchorX: 217, anchorY: 346 },
        { muscleId: 'calves_gastroc', side: 'right', labelY: 414, anchorX: 230, anchorY: 414 },
      ];
    }
    // Full front view — cleanly clear of hands (hands stay inside x=104..296)
    return [
      { muscleId: 'upper_traps', side: 'left', labelY: 68, anchorX: 178, anchorY: 82 },
      { muscleId: 'lateral_delts', side: 'left', labelY: 98, anchorX: 135, anchorY: 105 },
      { muscleId: 'biceps_long_head', side: 'left', labelY: 130, anchorX: 135, anchorY: 146 },
      { muscleId: 'brachialis', side: 'left', labelY: 162, anchorX: 127, anchorY: 162 },
      { muscleId: 'forearms', side: 'left', labelY: 206, anchorX: 120, anchorY: 212 },
      { muscleId: 'quads_outer', side: 'left', labelY: 304, anchorX: 161, anchorY: 306 },
      { muscleId: 'quads_center', side: 'left', labelY: 340, anchorX: 174, anchorY: 322 },
      { muscleId: 'calves_gastroc', side: 'left', labelY: 414, anchorX: 170, anchorY: 414 },
      { muscleId: 'calves_soleus', side: 'left', labelY: 452, anchorX: 172, anchorY: 450 },

      { muscleId: 'front_delts', side: 'right', labelY: 82, anchorX: 250, anchorY: 106 },
      { muscleId: 'upper_chest', side: 'right', labelY: 112, anchorX: 222, anchorY: 102 },
      { muscleId: 'mid_lower_chest', side: 'right', labelY: 142, anchorX: 224, anchorY: 128 },
      { muscleId: 'biceps_short_head', side: 'right', labelY: 172, anchorX: 255, anchorY: 154 },
      { muscleId: 'upper_abs', side: 'right', labelY: 202, anchorX: 208, anchorY: 172 },
      { muscleId: 'obliques', side: 'right', labelY: 232, anchorX: 232, anchorY: 198 },
      { muscleId: 'lower_abs', side: 'right', labelY: 266, anchorX: 206, anchorY: 214 },
      { muscleId: 'adductors', side: 'right', labelY: 304, anchorX: 211, anchorY: 294 },
      { muscleId: 'quads_inner', side: 'right', labelY: 346, anchorX: 217, anchorY: 346 },
    ];
  }

  // BACK VIEW
  if (region === 'arms') {
    return [
      { muscleId: 'lateral_delts', side: 'left', labelY: 96, anchorX: 136, anchorY: 106 },
      { muscleId: 'triceps_lateral_head', side: 'left', labelY: 136, anchorX: 132, anchorY: 148 },
      { muscleId: 'triceps_medial_head', side: 'left', labelY: 174, anchorX: 136, anchorY: 177 },
      { muscleId: 'forearms', side: 'left', labelY: 216, anchorX: 120, anchorY: 212 },

      { muscleId: 'rear_delts', side: 'right', labelY: 102, anchorX: 247, anchorY: 108 },
      { muscleId: 'triceps_long_head', side: 'right', labelY: 154, anchorX: 254, anchorY: 150 },
      { muscleId: 'lats', side: 'right', labelY: 204, anchorX: 226, anchorY: 168 },
    ];
  }
  if (region === 'upper') {
    return [
      { muscleId: 'upper_traps', side: 'left', labelY: 74, anchorX: 184, anchorY: 86 },
      { muscleId: 'lateral_delts', side: 'left', labelY: 104, anchorX: 136, anchorY: 106 },
      { muscleId: 'rear_delts', side: 'left', labelY: 134, anchorX: 153, anchorY: 112 },
      { muscleId: 'triceps_lateral_head', side: 'left', labelY: 164, anchorX: 132, anchorY: 148 },
      { muscleId: 'triceps_medial_head', side: 'left', labelY: 196, anchorX: 136, anchorY: 177 },
      { muscleId: 'lower_back', side: 'left', labelY: 228, anchorX: 190, anchorY: 212 },

      { muscleId: 'mid_traps_rhomboids', side: 'right', labelY: 104, anchorX: 214, anchorY: 116 },
      { muscleId: 'lower_traps', side: 'right', labelY: 138, anchorX: 206, anchorY: 152 },
      { muscleId: 'triceps_long_head', side: 'right', labelY: 170, anchorX: 254, anchorY: 152 },
      { muscleId: 'lats', side: 'right', labelY: 204, anchorX: 228, anchorY: 174 },
    ];
  }
  if (region === 'legs') {
    return [
      { muscleId: 'glutes_med', side: 'left', labelY: 252, anchorX: 165, anchorY: 246 },
      { muscleId: 'glutes_max', side: 'left', labelY: 290, anchorX: 175, anchorY: 274 },
      { muscleId: 'hamstrings', side: 'left', labelY: 336, anchorX: 174, anchorY: 334 },
      { muscleId: 'calves_gastroc', side: 'left', labelY: 414, anchorX: 170, anchorY: 414 },
      { muscleId: 'calves_soleus', side: 'left', labelY: 454, anchorX: 172, anchorY: 450 },

      { muscleId: 'lower_back', side: 'right', labelY: 248, anchorX: 206, anchorY: 226 },
      { muscleId: 'hamstrings', side: 'right', labelY: 336, anchorX: 226, anchorY: 334 },
      { muscleId: 'calves_gastroc', side: 'right', labelY: 414, anchorX: 230, anchorY: 414 },
    ];
  }

  // Full back view
  return [
    { muscleId: 'upper_traps', side: 'left', labelY: 70, anchorX: 184, anchorY: 86 },
    { muscleId: 'rear_delts', side: 'left', labelY: 102, anchorX: 153, anchorY: 108 },
    { muscleId: 'triceps_lateral_head', side: 'left', labelY: 134, anchorX: 132, anchorY: 146 },
    { muscleId: 'triceps_medial_head', side: 'left', labelY: 166, anchorX: 136, anchorY: 177 },
    { muscleId: 'forearms', side: 'left', labelY: 208, anchorX: 120, anchorY: 212 },
    { muscleId: 'glutes_med', side: 'left', labelY: 294, anchorX: 165, anchorY: 246 },
    { muscleId: 'glutes_max', side: 'left', labelY: 326, anchorX: 176, anchorY: 274 },
    { muscleId: 'hamstrings', side: 'left', labelY: 360, anchorX: 174, anchorY: 336 },
    { muscleId: 'calves_gastroc', side: 'left', labelY: 414, anchorX: 170, anchorY: 414 },
    { muscleId: 'calves_soleus', side: 'left', labelY: 452, anchorX: 172, anchorY: 450 },

    { muscleId: 'lateral_delts', side: 'right', labelY: 84, anchorX: 264, anchorY: 106 },
    { muscleId: 'mid_traps_rhomboids', side: 'right', labelY: 116, anchorX: 214, anchorY: 116 },
    { muscleId: 'triceps_long_head', side: 'right', labelY: 148, anchorX: 254, anchorY: 150 },
    { muscleId: 'lower_traps', side: 'right', labelY: 180, anchorX: 206, anchorY: 154 },
    { muscleId: 'lats', side: 'right', labelY: 212, anchorX: 228, anchorY: 174 },
    { muscleId: 'lower_back', side: 'right', labelY: 246, anchorX: 206, anchorY: 216 },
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
  onRotate,
}) => {
  const dragStartX = useRef<number | null>(null);
  const didSwipe = useRef(false);
  const [dragOffset, setDragOffset] = useState(0);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    dragStartX.current = e.clientX;
    didSwipe.current = false;
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragStartX.current === null) return;
    const dx = e.clientX - dragStartX.current;
    if (Math.abs(dx) > 12) {
      setDragOffset(Math.max(-28, Math.min(28, dx * 0.35)));
    }
  };

  const handlePointerEnd = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragStartX.current === null) return;
    const dx = e.clientX - dragStartX.current;
    dragStartX.current = null;
    setDragOffset(0);

    if (Math.abs(dx) >= 42) {
      didSwipe.current = true;
      onRotate(dx < 0 ? 'right' : 'left');
      window.setTimeout(() => {
        didSwipe.current = false;
      }, 100);
    }
  };

  const safeSelect = (id: MuscleId) => {
    if (didSwipe.current) return;
    onSelectMuscle(id);
  };

  const getMuscleStyle = (id: MuscleId) => {
    const level = recencyByMuscle[id]?.level ?? 'untrained';
    const isSelected = selectedMuscle === id;
    const fillUrl = isSelected ? `url(#grad-${level}-sel)` : `url(#grad-${level})`;
    return {
      fill: fillUrl,
      stroke: isSelected ? '#FFFFFF' : '#090D16',
      strokeWidth: isSelected ? 1.7 : 0.95,
      filter: isSelected ? 'url(#selectedGlow)' : undefined,
      isSelected,
    };
  };

  const renderMusclePaths = (id: MuscleId, paths: string[], bilateral = false) => {
    const st = getMuscleStyle(id);
    const name = MUSCLE_MAP[id].name;

    const drawSet = (keyPrefix: string) =>
      paths.map((d, idx) => (
        <g key={`${keyPrefix}_${idx}`}>
          {/* Base 3D shaded muscle belly */}
          <path
            d={d}
            fill={st.fill}
            stroke={st.stroke}
            strokeWidth={st.strokeWidth}
            strokeLinejoin="round"
          />
          {/* Subtle anatomical fiber striation sheen */}
          <path
            d={d}
            fill="url(#fiberLines)"
            pointerEvents="none"
          />
        </g>
      ));

    return (
      <g
        key={`${view}_${id}`}
        role="button"
        tabIndex={0}
        aria-label={name}
        filter={st.filter}
        onClick={() => safeSelect(id)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onSelectMuscle(id);
          }
        }}
        className="cursor-pointer transition-opacity duration-150 focus:outline-none"
      >
        {drawSet('l')}
        {bilateral && (
          <g transform="translate(400, 0) scale(-1, 1)">
            {drawSet('r')}
          </g>
        )}
      </g>
    );
  };

  const renderSideBody = () => (
    <g>
      {/* Side-profile athletic silhouette facing right (centered around x=200) */}
      <g fill="url(#bodyGrad)" stroke="#2F4261" strokeWidth="1.2" strokeLinejoin="round">
        {/* Head & facial profile facing right */}
        <path d="M188 18 C178 21 174 33 177 45 C180 53 185 59 186 64 L185 78 L208 79 L208 66 C214 64 218 60 218 55 L221 50 L219 46 L222 41 L219 37 C219 25 207 15 188 18 Z" />
        {/* Torso & legs side profile */}
        <path d="M184 76 C173 84 166 98 164 118 C162 142 164 168 170 194 C172 208 170 222 164 236 C155 254 156 278 164 298 L166 364 C168 378 171 388 172 394 C168 416 172 442 178 466 L175 480 C175 485 186 487 204 487 L224 486 C230 485 230 479 222 476 L204 468 L200 442 L203 398 L209 378 L224 342 C231 312 232 280 226 254 L232 232 C236 206 237 176 235 148 C240 132 241 112 234 94 C226 84 214 78 206 76 Z" />
        {/* Side arm overlay base */}
        <path d="M180 94 C172 108 170 132 174 160 L181 186 L186 226 L188 254 L187 273 C188 279 196 280 200 274 L205 262 L211 250 L215 218 L218 186 L223 158 C227 132 227 108 218 92 C206 84 190 85 180 94 Z" />
      </g>

      {/* Subtle anatomical contour lines (ear, knee, achilles) */}
      <g fill="none" stroke="#3B5175" strokeWidth="0.9" strokeLinecap="round" opacity="0.65">
        <path d="M192 38 C189 41 189 46 193 48" />
        <path d="M210 374 C215 380 215 388 209 393" />
        <path d="M183 458 L184 474" />
      </g>

      {/* Torso muscles behind/around arm */}
      {renderMusclePaths('upper_traps', ['M184 73 L172 86 C178 90 186 91 194 87 L193 74 Z'])}
      {renderMusclePaths('upper_chest', ['M216 90 C225 91 234 96 236 108 C229 111 221 112 215 110 Z'])}
      {renderMusclePaths('mid_lower_chest', ['M215 112 C223 113 231 112 237 110 C239 124 236 136 229 142 C222 143 216 140 214 134 Z'])}
      {renderMusclePaths('lats', ['M167 126 C164 148 166 176 174 200 C181 198 185 191 186 180 C183 162 181 144 180 128 Z'])}
      {renderMusclePaths('lower_back', ['M173 200 C171 214 170 225 168 235 C177 236 184 233 188 226 C188 214 186 203 182 197 Z'])}
      {renderMusclePaths('obliques', ['M211 144 C209 168 209 196 212 224 C218 226 223 224 225 218 C224 192 224 168 223 144 Z'])}
      {renderMusclePaths('upper_abs', [
        'M224 146 L234 148 L235 166 L225 166 Z',
        'M225 169 L235 170 L234 188 L225 188 Z',
      ])}
      {renderMusclePaths('lower_abs', [
        'M225 191 L234 192 L233 211 L224 211 Z',
        'M224 214 L233 215 L228 234 L220 232 Z',
      ])}

      {/* Side-profile Leg Muscles */}
      {renderMusclePaths('glutes_med', ['M171 234 C166 240 165 250 169 258 C182 259 197 256 207 248 C201 238 186 232 171 234 Z'])}
      {renderMusclePaths('glutes_max', ['M168 254 C157 264 157 284 168 296 C181 299 192 292 196 280 C197 269 195 259 190 254 C182 257 174 257 168 254 Z'])}
      {renderMusclePaths('quads_outer', ['M197 262 C194 294 196 332 204 366 C214 368 222 360 226 344 C231 316 230 284 223 260 C215 257 205 257 197 262 Z'])}
      {renderMusclePaths('hamstrings', ['M169 296 C166 322 169 348 176 368 C185 370 193 367 196 359 C195 334 194 310 193 292 C185 297 176 298 169 296 Z'])}
      {renderMusclePaths('calves_gastroc', ['M175 392 C169 408 170 426 176 439 C185 441 194 438 198 430 C200 416 199 402 194 392 C188 395 181 395 175 392 Z'])}
      {renderMusclePaths('calves_soleus', ['M177 440 C178 450 180 459 183 466 C189 468 195 466 197 460 C198 451 198 442 197 433 C191 439 183 441 177 440 Z'])}

      {/* Side-profile Arm & Shoulder Muscles (foreground hero!) */}
      {renderMusclePaths('rear_delts', ['M182 89 C174 96 172 110 175 124 C181 126 187 124 191 119 C191 107 189 96 182 89 Z'])}
      {renderMusclePaths('front_delts', ['M216 89 C225 97 227 111 223 125 C217 127 211 125 208 119 C208 107 210 96 216 89 Z'])}
      {renderMusclePaths('lateral_delts', ['M199 84 C189 85 184 95 186 112 C188 124 194 132 200 133 C206 132 212 124 214 112 C216 95 210 85 199 84 Z'])}

      {renderMusclePaths('triceps_long_head', ['M175 126 C172 140 172 156 176 168 C181 168 184 163 185 154 C185 143 184 133 182 125 Z'])}
      {renderMusclePaths('triceps_lateral_head', ['M183 125 C182 140 183 155 186 167 C192 167 196 162 197 152 C197 141 196 132 193 126 Z'])}
      {renderMusclePaths('triceps_medial_head', ['M178 169 C179 177 183 184 189 185 C194 184 197 179 197 171 C192 170 184 169 178 169 Z'])}

      {renderMusclePaths('biceps_long_head', ['M211 126 C210 142 209 158 208 175 C214 176 220 171 223 160 C225 147 224 134 221 125 Z'])}
      {renderMusclePaths('brachialis', ['M197 132 C196 148 197 165 198 181 C203 183 207 181 209 176 C210 161 210 145 209 131 C205 133 201 133 197 132 Z'])}
      {renderMusclePaths('forearms', ['M186 186 C185 207 187 229 191 250 C197 253 204 252 208 247 C214 227 217 206 215 185 C206 183 195 183 186 186 Z'])}
    </g>
  );

  const callouts = getCallouts(view, region);
  const isZoomed = region !== 'full';

  return (
    <div
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerEnd}
      onPointerCancel={handlePointerEnd}
      className="relative w-full max-w-[430px] mx-auto select-none touch-pan-y cursor-grab active:cursor-grabbing"
    >
      <div
        key={`${view}_${region}`}
        style={{
          transform: dragOffset !== 0 ? `translateX(${dragOffset}px)` : undefined,
        }}
        className="transition-transform duration-150 ease-out animate-fadeAngle"
      >
        <svg
          viewBox={VIEWBOX_BY_REGION[region]}
          className="w-full h-auto drop-shadow-[0_14px_34px_rgba(0,0,0,0.52)] transition-all duration-300"
          role="img"
          aria-label={`${view} detailed shaded muscle anatomy map`}
        >
          <defs>
            {/* Ambient studio spotlight */}
            <radialGradient id="bodyHalo" cx="50%" cy="40%" r="48%">
              <stop offset="0%" stopColor="#1E293B" stopOpacity="0.62" />
              <stop offset="70%" stopColor="#0F172A" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#0B0F17" stopOpacity="0" />
            </radialGradient>

            {/* Dimensional body silhouette shading */}
            <linearGradient id="bodyGrad" x1="20%" y1="0%" x2="85%" y2="100%">
              <stop offset="0%" stopColor="#23324D" />
              <stop offset="50%" stopColor="#162135" />
              <stop offset="100%" stopColor="#0F1726" />
            </linearGradient>

            {/* 3D muscle belly shading gradients per recency level */}
            <linearGradient id="grad-recent" x1="15%" y1="10%" x2="85%" y2="95%">
              <stop offset="0%" stopColor="#FDBA74" />
              <stop offset="42%" stopColor="#F97316" />
              <stop offset="100%" stopColor="#C2410C" />
            </linearGradient>
            <linearGradient id="grad-recent-sel" x1="15%" y1="10%" x2="85%" y2="95%">
              <stop offset="0%" stopColor="#FFEDD5" />
              <stop offset="45%" stopColor="#FB923C" />
              <stop offset="100%" stopColor="#EA580C" />
            </linearGradient>

            <linearGradient id="grad-recovering" x1="15%" y1="10%" x2="85%" y2="95%">
              <stop offset="0%" stopColor="#FEF08A" />
              <stop offset="45%" stopColor="#EAB308" />
              <stop offset="100%" stopColor="#A16207" />
            </linearGradient>
            <linearGradient id="grad-recovering-sel" x1="15%" y1="10%" x2="85%" y2="95%">
              <stop offset="0%" stopColor="#FEF9C3" />
              <stop offset="45%" stopColor="#FACC15" />
              <stop offset="100%" stopColor="#CA8A04" />
            </linearGradient>

            <linearGradient id="grad-ready" x1="15%" y1="10%" x2="85%" y2="95%">
              <stop offset="0%" stopColor="#6EE7B7" />
              <stop offset="45%" stopColor="#10B981" />
              <stop offset="100%" stopColor="#047857" />
            </linearGradient>
            <linearGradient id="grad-ready-sel" x1="15%" y1="10%" x2="85%" y2="95%">
              <stop offset="0%" stopColor="#D1FAE5" />
              <stop offset="45%" stopColor="#34D399" />
              <stop offset="100%" stopColor="#059669" />
            </linearGradient>

            <linearGradient id="grad-untrained" x1="15%" y1="10%" x2="85%" y2="95%">
              <stop offset="0%" stopColor="#526785" />
              <stop offset="48%" stopColor="#334155" />
              <stop offset="100%" stopColor="#1E293B" />
            </linearGradient>
            <linearGradient id="grad-untrained-sel" x1="15%" y1="10%" x2="85%" y2="95%">
              <stop offset="0%" stopColor="#94A3B8" />
              <stop offset="48%" stopColor="#64748B" />
              <stop offset="100%" stopColor="#334155" />
            </linearGradient>

            {/* Subtle anatomical muscle-fiber striation texture */}
            <pattern
              id="fiberLines"
              width="4"
              height="4"
              patternUnits="userSpaceOnUse"
              patternTransform="rotate(28)"
            >
              <line x1="0" y1="0" x2="0" y2="4" stroke="#FFFFFF" strokeOpacity="0.11" strokeWidth="0.9" />
            </pattern>

            {/* Selection glow filter */}
            <filter id="selectedGlow" x="-20%" y="-20%" width="140%" height="140%">
              <feDropShadow dx="0" dy="0" stdDeviation="2.6" floodColor="#FFFFFF" floodOpacity="0.55" />
            </filter>
          </defs>

          {/* Subtle ambient studio backdrop */}
          <ellipse cx="200" cy="244" rx="112" ry="222" fill="url(#bodyHalo)" />

          {/* FRONT & BACK VIEWS (centered at x=200) */}
          {(view === 'front' || view === 'back') && (
            <g>
              {/* Refined athletic silhouette (hands stay inside x=104..296) */}
              <g fill="url(#bodyGrad)" stroke="#2F4261" strokeWidth="1.2" strokeLinejoin="round">
                <ellipse cx="200" cy="39" rx="18.5" ry="23.5" />
                <path d="M189 60 L187 79 L213 79 L211 60 Z" />
                <path d="M187 77 L158 85 C141 91 131 103 129 122 L122 169 L112 215 L106 248 L103 266 C103 273 108 276 113 273 L119 258 L124 251 L133 218 L146 176 L154 152 L160 226 L156 262 L156 365 L163 388 L159 448 L165 472 L157 482 C156 487 165 489 175 487 L185 482 L185 462 L190 428 L189 388 L196 340 L197 276 L200 272 L203 276 L204 340 L211 388 L210 428 L215 462 L215 482 L225 487 C235 489 244 487 243 482 L235 472 L241 448 L237 388 L244 365 L244 262 L240 226 L246 152 L254 176 L267 218 L276 251 L281 258 L287 273 C292 276 297 273 297 266 L294 248 L288 215 L278 169 L271 122 C269 103 259 91 242 85 L213 77 Z" />
              </g>

              {/* Subtle skeletal & tendon reference lines */}
              <g fill="none" stroke="#3B5175" strokeWidth="0.9" strokeLinecap="round" opacity="0.55">
                {view === 'front' ? (
                  <>
                    <path d="M168 89 Q200 94 232 89" />
                    <path d="M200 94 L200 142" />
                    <path d="M168 378 Q175 384 182 378" />
                    <path d="M218 378 Q225 384 232 378" />
                  </>
                ) : (
                  <>
                    <path d="M200 84 L200 232" />
                    <path d="M174 456 L174 474" />
                    <path d="M226 456 L226 474" />
                  </>
                )}
              </g>

              {/* FRONT VIEW DETAILED MUSCLES */}
              {view === 'front' && (
                <g>
                  {renderMusclePaths('upper_traps', ['M188 74 L162 85 C170 90 180 92 190 90 L193 78 Z'], true)}
                  {renderMusclePaths('lateral_delts', ['M155 86 C140 89 130 100 129 116 C131 124 136 128 141 127 C141 112 146 97 155 86 Z'], true)}
                  {renderMusclePaths('front_delts', ['M156 86 C148 97 143 111 142 127 C148 128 154 124 157 117 C160 106 161 94 160 87 Z'], true)}
                  {renderMusclePaths('upper_chest', ['M198 92 C185 91 170 92 161 96 C159 102 159 108 160 112 C171 111 186 111 198 109 Z'], true)}
                  {renderMusclePaths('mid_lower_chest', ['M198 111 C186 113 171 113 160 114 C159 124 161 134 165 140 C175 144 189 144 198 138 Z'], true)}
                  {renderMusclePaths('brachialis', ['M129 131 C124 147 122 165 124 180 C127 182 130 181 132 177 C130 162 130 147 133 132 Z'], true)}
                  {renderMusclePaths('biceps_long_head', ['M134 128 C130 142 129 158 131 175 C134 178 137 178 139 176 C139 160 141 144 145 130 C141 130 137 129 134 128 Z'], true)}
                  {renderMusclePaths('biceps_short_head', ['M145 130 C141 144 139 160 139 176 C143 179 147 178 150 172 C153 158 154 144 152 131 Z'], true)}
                  {renderMusclePaths('forearms', ['M122 184 C117 202 112 222 109 244 C113 248 119 248 123 244 C129 224 135 205 140 185 C134 183 128 183 122 184 Z'], true)}
                  {renderMusclePaths('obliques', ['M159 146 C157 168 159 194 163 220 C168 225 175 225 179 220 C178 196 177 170 178 146 Z'], true)}
                  {renderMusclePaths('upper_abs', [
                    'M183 146 L198 146 L198 164 L183 164 Z',
                    'M202 146 L217 146 L217 164 L202 164 Z',
                    'M183 168 L198 168 L198 187 L183 187 Z',
                    'M202 168 L217 168 L217 187 L202 187 Z',
                  ])}
                  {renderMusclePaths('lower_abs', [
                    'M184 191 L198 191 L198 210 L185 210 Z',
                    'M202 191 L216 191 L215 210 L202 210 Z',
                    'M186 214 L214 214 L208 236 L192 236 Z',
                  ])}
                  {renderMusclePaths('adductors', ['M186 258 C183 278 184 304 187 326 C192 325 196 314 197 296 C197 278 196 264 193 255 Z'], true)}
                  {renderMusclePaths('quads_outer', ['M160 254 C155 284 156 324 161 358 C165 362 169 360 171 355 C169 322 168 286 170 254 C166 252 162 252 160 254 Z'], true)}
                  {renderMusclePaths('quads_center', ['M171 254 C169 286 170 322 172 356 C176 359 180 356 182 346 C184 316 185 284 184 258 C180 254 175 253 171 254 Z'], true)}
                  {renderMusclePaths('quads_inner', ['M185 322 C181 334 179 350 181 365 C185 368 190 367 193 360 C195 346 194 330 190 321 Z'], true)}
                  {renderMusclePaths('calves_gastroc', ['M165 392 C160 407 160 422 163 434 C170 437 179 436 184 432 C188 420 188 406 185 392 C179 396 171 396 165 392 Z'], true)}
                  {renderMusclePaths('calves_soleus', ['M163 436 C164 446 165 456 168 463 C173 466 180 465 183 460 C185 452 185 443 184 434 C178 438 169 438 163 436 Z'], true)}
                </g>
              )}

              {/* BACK VIEW DETAILED MUSCLES */}
              {view === 'back' && (
                <g>
                  {renderMusclePaths('upper_traps', ['M189 73 L211 73 L232 86 L223 99 L200 98 L177 99 L168 86 Z'])}
                  {renderMusclePaths('mid_traps_rhomboids', ['M174 100 L226 100 L222 132 L200 138 L178 132 Z'])}
                  {renderMusclePaths('lower_traps', ['M182 135 L200 140 L218 135 L208 176 L200 184 L192 176 Z'])}
                  {renderMusclePaths('lateral_delts', ['M155 88 C141 91 131 101 130 116 C132 122 136 125 140 124 C141 111 146 98 155 88 Z'], true)}
                  {renderMusclePaths('rear_delts', ['M157 89 C148 99 143 111 141 125 C148 128 158 126 164 119 C167 109 167 97 164 89 Z'], true)}
                  {renderMusclePaths('lats', ['M162 126 C156 144 156 172 164 202 C174 201 184 192 189 178 C187 160 183 144 177 132 C171 131 166 129 162 126 Z'], true)}
                  {renderMusclePaths('triceps_lateral_head', ['M133 128 C127 141 124 155 125 168 C130 169 134 166 137 161 C139 149 141 138 140 128 Z'], true)}
                  {renderMusclePaths('triceps_long_head', ['M142 129 C140 143 138 158 139 172 C144 173 149 170 151 163 C154 150 154 138 151 128 Z'], true)}
                  {renderMusclePaths('triceps_medial_head', ['M126 170 C126 177 129 183 135 184 C141 184 146 180 148 174 C142 174 133 173 126 170 Z'], true)}
                  {renderMusclePaths('forearms', ['M122 185 C117 203 112 223 109 244 C113 248 119 248 123 244 C129 224 135 206 140 187 C134 184 128 184 122 185 Z'], true)}
                  {renderMusclePaths('lower_back', ['M184 184 L200 186 L216 184 L220 228 L200 236 L180 228 Z'])}
                  {renderMusclePaths('glutes_med', ['M162 234 C154 238 151 247 153 256 C162 254 173 250 182 243 C176 237 169 234 162 234 Z'], true)}
                  {renderMusclePaths('glutes_max', ['M198 238 C186 237 172 243 155 258 C154 273 158 286 168 293 C180 296 192 291 198 281 Z'], true)}
                  {renderMusclePaths('hamstrings', ['M162 294 C158 318 160 346 165 368 C172 373 183 373 190 367 C194 344 195 318 193 292 C183 297 171 297 162 294 Z'], true)}
                  {renderMusclePaths('calves_gastroc', ['M164 392 C159 407 159 422 162 435 C169 439 179 438 185 433 C189 421 189 406 185 392 C179 398 170 398 164 392 Z'], true)}
                  {renderMusclePaths('calves_soleus', ['M163 437 C164 447 165 456 168 463 C173 466 180 465 184 460 C186 452 186 443 185 435 C179 440 169 440 163 437 Z'], true)}
                </g>
              )}
            </g>
          )}

          {/* RIGHT SIDE PROFILE */}
          {view === 'right' && renderSideBody()}

          {/* LEFT SIDE PROFILE (mirrored across x=200) */}
          {view === 'left' && (
            <g transform="translate(400, 0) scale(-1, 1)">
              {renderSideBody()}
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
              const pillW = isZoomed ? 100 : 92;
              const pillH = isZoomed ? 22 : 21;
              const pillX = isLeft ? 2 : 400 - 2 - pillW;
              const pillY = c.labelY - pillH / 2;
              const lineStartX = isLeft ? pillX + pillW : pillX;

              return (
                <g
                  key={`${view}_${region}_${c.muscleId}_${idx}`}
                  onClick={() => safeSelect(c.muscleId)}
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
                    rx={6.5}
                    fill={isSelected ? '#1E293B' : '#0F1624'}
                    fillOpacity={0.95}
                    stroke={isSelected ? '#FFFFFF' : style.fill}
                    strokeOpacity={isSelected ? 0.95 : 0.55}
                    strokeWidth={isSelected ? 1.35 : 0.95}
                  />

                  <circle cx={pillX + 8} cy={c.labelY} r={2.9} fill={style.fill} />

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
    </div>
  );
};
