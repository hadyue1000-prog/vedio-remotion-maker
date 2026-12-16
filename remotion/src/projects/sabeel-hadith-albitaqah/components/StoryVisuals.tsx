import React, { useId } from 'react';

function uidClean(raw: string): string {
  return raw.replace(/[^a-zA-Z0-9]/g, '');
}

/**
 * Bespoke organic visual-parable SVG motifs exclusive to `sabeel-hadith-albitaqah`.
 * Rules (v10.1):
 *  - Always use React `useId()` for any SVG `<defs>` id (NEVER static `id="foo"`).
 *  - ZERO `<text>` elements, ZERO facial features, ZERO sci-fi HUD crosshairs/reticles.
 */
export const SubtleBottomGroundingFade: React.FC<{ floorY?: number; color?: string }> = ({
  floorY = 1555,
  color = '#090705',
}) => {
  const id = `sbg-${uidClean(useId())}`;
  return (
    <g pointerEvents="none">
      <defs>
        <linearGradient id={id} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={color} stopOpacity={0} />
          <stop offset="60%" stopColor={color} stopOpacity={0.78} />
          <stop offset="100%" stopColor={color} stopOpacity={0.96} />
        </linearGradient>
      </defs>
      <rect x={-200} y={floorY - 12} width={1480} height={1920 - floorY + 240} fill={`url(#${id})`} />
    </g>
  );
};
