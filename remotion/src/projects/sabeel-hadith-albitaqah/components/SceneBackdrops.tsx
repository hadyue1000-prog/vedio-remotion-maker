import React, { useId } from 'react';

function uidClean(raw: string): string {
  return raw.replace(/[^a-zA-Z0-9]/g, '');
}

/**
 * 100% Procedural Code-Built True 2.5D Stage-Lock Backdrops exclusive to `sabeel-hadith-albitaqah`.
 * Rules (v10.1 Official Adopted Standard):
 *  - ZERO raster background images (`bgImage={undefined}`).
 *  - `*FarSky` renders in `background` (0.32x parallax) behind true `evenodd` arch/window cutouts.
 *  - `*Stage` renders in `midground` (1.00x hero plane) BEFORE characters/props so feet, shelves & floors NEVER drift!
 *  - Always use React `useId()` for every SVG `<defs>` id (NEVER static `id="foo"`).
 */
export const OpeningFarSky: React.FC = () => {
  const uid = uidClean(useId());
  return (
    <g pointerEvents="none">
      <defs>
        <linearGradient id={`far-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#140F0B" />
          <stop offset="55%" stopColor="#2C1F16" />
          <stop offset="100%" stopColor="#120D0A" />
        </linearGradient>
      </defs>
      <rect x={-220} y={-200} width={1520} height={2320} fill={`url(#far-${uid})`} />
    </g>
  );
};

export const OpeningHallStage: React.FC<{ floorY?: number }> = ({ floorY = 1545 }) => {
  const uid = uidClean(useId());
  return (
    <g pointerEvents="none">
      <defs>
        <linearGradient id={`wall-${uid}`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#181310" />
          <stop offset="50%" stopColor="#2B1F16" />
          <stop offset="100%" stopColor="#422E1F" />
        </linearGradient>
        <linearGradient id={`flr-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#261C15" />
          <stop offset="55%" stopColor="#16100C" />
          <stop offset="100%" stopColor="#090705" />
        </linearGradient>
      </defs>
      {/* Plaster wall with true `evenodd` pointed Islamic arch opening exposing 0.32x sky behind */}
      <path
        fillRule="evenodd"
        d={`M -240 -200 H 1320 V ${floorY} H -240 Z M 290 ${floorY} L 290 660 Q 290 420 540 315 Q 790 420 790 660 L 790 ${floorY} Z`}
        fill={`url(#wall-${uid})`}
      />
      <path
        d={`M 290 ${floorY} L 290 660 Q 290 420 540 315 Q 790 420 790 660 L 790 ${floorY}`}
        fill="none"
        stroke="#C49A74"
        strokeWidth={3.5}
        opacity={0.52}
      />
      {/* 1.0x Honed travertine stone floor locked strictly at `floorY` */}
      <rect x={-240} y={floorY} width={1560} height={660} fill={`url(#flr-${uid})`} />
      <line x1={-240} y1={floorY} x2={1320} y2={floorY} stroke="#C49A74" strokeWidth={2.2} opacity={0.44} />
    </g>
  );
};
