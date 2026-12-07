import React, { useId } from 'react';
import { PropGroundShadow } from '../../../shared';

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

/**
 * Bespoke matte-painterly SVG visual-parable motifs exclusive to `sabeel-annahu-yarak-v10`.
 * Strict v10.0 compliance:
 *  - Every SVG `<defs>` ID is generated via React `useId()` (zero static ID collisions)
 *  - ZERO `<text>`, ZERO facial features, ZERO sci-fi HUD crosshairs/reticles
 */

/** Quiet recessed travertine water basin resting on the sanctuary courtyard floor */
export const CourtyardStoneBasin: React.FC<{
  cx?: number;
  cy?: number;
  rx?: number;
  ry?: number;
  lightIntensity?: number;
}> = ({ cx = 540, cy = 1384, rx = 112, ry = 20, lightIntensity = 0.72 }) => {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');
  const waterId = `csb-w-${uid}`;
  const rimId = `csb-r-${uid}`;
  const p = clamp(lightIntensity, 0, 1.2);

  return (
    <g pointerEvents="none">
      <defs>
        <radialGradient id={waterId} cx="50%" cy="46%" r="55%">
          <stop offset="0%" stopColor="#FFF5D4" stopOpacity={0.34 * p} />
          <stop offset="52%" stopColor="#8F7352" stopOpacity={0.28 + 0.16 * p} />
          <stop offset="100%" stopColor="#1B130D" stopOpacity="0.92" />
        </radialGradient>
        <linearGradient id={rimId} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#8A6D4E" />
          <stop offset="100%" stopColor="#3B2B1E" />
        </linearGradient>
      </defs>

      <PropGroundShadow cx={cx} cy={cy + 6} rx={rx + 18} ry={ry + 7} opacity={0.45} />
      {/* Flat carved sandstone outer curb */}
      <ellipse cx={cx} cy={cy + 2} rx={rx + 8} ry={ry + 4} fill={`url(#${rimId})`} stroke="#241911" strokeWidth="1.8" />
      {/* Still dark-amber water plane mirroring overhead skylight */}
      <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill={`url(#${waterId})`} stroke="#D8B98E" strokeOpacity={0.32 * p} strokeWidth="1.2" />
    </g>
  );
};

/** Minimalist low matte walnut bedside table grounding the tabletop phone & small cup */
export const LowNightSideTable: React.FC<{
  x: number;
  groundY: number;
  width?: number;
  height?: number;
  screenGlowColor?: string;
  screenGlow?: number;
}> = ({ x, groundY, width = 148, height = 104, screenGlowColor = '#64B5FF', screenGlow = 0 }) => {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');
  const woodId = `lnt-w-${uid}`;
  const spillId = `lnt-s-${uid}`;
  const halfW = width / 2;
  const topY = groundY - height;
  const g = clamp(screenGlow, 0, 1);

  return (
    <g pointerEvents="none">
      <defs>
        <linearGradient id={woodId} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#3E2E24" />
          <stop offset="100%" stopColor="#1E1510" />
        </linearGradient>
        <radialGradient id={spillId} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={screenGlowColor} stopOpacity={0.42 * g} />
          <stop offset="100%" stopColor={screenGlowColor} stopOpacity="0" />
        </radialGradient>
      </defs>

      <PropGroundShadow cx={x} cy={groundY + 2} rx={halfW + 18} ry={13} opacity={0.62} />
      {/* Tapered matte wooden legs */}
      <polygon
        points={`${x - halfW + 14},${topY + 12} ${x - halfW + 24},${topY + 12} ${x - halfW + 16},${groundY} ${x - halfW + 8},${groundY}`}
        fill="#19120E"
      />
      <polygon
        points={`${x + halfW - 24},${topY + 12} ${x + halfW - 14},${topY + 12} ${x + halfW - 8},${groundY} ${x + halfW - 16},${groundY}`}
        fill="#19120E"
      />
      {/* Recessed single drawer box */}
      <rect
        x={x - halfW + 8}
        y={topY + 10}
        width={width - 16}
        height={38}
        rx={3}
        fill="#241B15"
        stroke="#4D392C"
        strokeWidth="1.4"
      />
      <rect x={x - 14} y={topY + 27} width={28} height={3.5} rx={1.8} fill="#8E6E52" opacity="0.72" />
      {/* Perspective beveled tabletop */}
      <polygon
        points={`${x - halfW - 4},${topY + 10} ${x - halfW + 10},${topY - 6} ${x + halfW - 10},${topY - 6} ${x + halfW + 4},${topY + 10}`}
        fill={`url(#${woodId})`}
        stroke="#6B503D"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <rect x={x - halfW - 4} y={topY + 10} width={width + 8} height={7} rx={2} fill="#1B130F" />
      {/* Cold screen bounce pooled on tabletop surface */}
      {g > 0.04 && <ellipse cx={x} cy={topY + 1} rx={halfW * 0.72} ry={8} fill={`url(#${spillId})`} />}
    </g>
  );
};

/** Subtle carved ceiling molding slit emitting quiet warm heavenly glow into a locked night room */
export const CeilingSkylightCrevice: React.FC<{
  x?: number;
  y?: number;
  width?: number;
  intensity?: number;
  color?: string;
}> = ({ x = 540, y = 266, width = 540, intensity = 0.75, color = '#FFE4A6' }) => {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');
  const gradId = `csc-${uid}`;
  const p = clamp(intensity, 0, 1.2);
  if (p <= 0.02) return null;

  return (
    <g pointerEvents="none">
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor={color} stopOpacity="0" />
          <stop offset="22%" stopColor={color} stopOpacity={0.62 * p} />
          <stop offset="50%" stopColor="#FFFDF5" stopOpacity={0.95 * p} />
          <stop offset="78%" stopColor={color} stopOpacity={0.62 * p} />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect x={x - width / 2} y={y - 3} width={width} height={6} rx={3} fill={`url(#${gradId})`} />
    </g>
  );
};

/** Dark basalt stone weight (symbol of heedlessness / heavy reckoning) driven by ballistic gravity */
export const FallingBasaltStone: React.FC<{
  x: number;
  y: number;
  rotationDeg?: number;
  scale?: number;
  rimColor?: string;
  opacity?: number;
}> = ({ x, y, rotationDeg = 0, scale = 1, rimColor = '#FF7B6B', opacity = 1 }) => {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');
  const bodyId = `fbs-${uid}`;
  if (opacity <= 0.02) return null;

  return (
    <g transform={`translate(${x.toFixed(1)}, ${y.toFixed(1)}) rotate(${rotationDeg.toFixed(1)}) scale(${scale})`} opacity={opacity} pointerEvents="none">
      <defs>
        <linearGradient id={bodyId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#3B2B2C" />
          <stop offset="55%" stopColor="#1B1314" />
          <stop offset="100%" stopColor="#090607" />
        </linearGradient>
      </defs>
      <polygon
        points="-26,-6 -16,-24 8,-26 26,-12 24,14 4,24 -20,18"
        fill={`url(#${bodyId})`}
        stroke={rimColor}
        strokeOpacity={0.48}
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      {/* Internal faceted matte gouache plane */}
      <polygon points="-16,-24 8,-26 4,-2 -18,4" fill="#523C3C" opacity="0.34" />
    </g>
  );
};

/** Glowing razor-thin vertical slit peeking through a nearly-shut dark veil (light cannot be extinguished!) */
export const VeilVerticalLightSlit: React.FC<{
  x?: number;
  topY?: number;
  bottomY?: number;
  width?: number;
  intensity?: number;
  color?: string;
}> = ({ x = 540, topY = 180, bottomY = 1410, width = 8, intensity = 0.85, color = '#FFE3A0' }) => {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');
  const haloId = `vvls-h-${uid}`;
  const coreId = `vvls-c-${uid}`;
  const p = clamp(intensity, 0, 1.3);
  if (p <= 0.02) return null;

  return (
    <g pointerEvents="none">
      <defs>
        <linearGradient id={haloId} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor={color} stopOpacity="0" />
          <stop offset="38%" stopColor={color} stopOpacity={0.22 * p} />
          <stop offset="50%" stopColor="#FFFDF4" stopOpacity={0.78 * p} />
          <stop offset="62%" stopColor={color} stopOpacity={0.22 * p} />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
        <linearGradient id={coreId} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FFFDF4" stopOpacity="0" />
          <stop offset="16%" stopColor="#FFFDF4" stopOpacity={0.96 * p} />
          <stop offset="88%" stopColor={color} stopOpacity={0.85 * p} />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
        <radialGradient id={`vvls-p-${uid}`} cx="50%" cy="50%" r="48%">
          <stop offset="0%" stopColor="#FFF7DE" stopOpacity={0.45 * p} />
          <stop offset="50%" stopColor={color} stopOpacity={0.14 * p} />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`vvls-vm-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0" />
          <stop offset="10%" stopColor="#FFFFFF" stopOpacity="1" />
          <stop offset="86%" stopColor="#FFFFFF" stopOpacity="1" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>
        <mask id={`vvls-m-${uid}`}>
          <rect x={x - width * 12} y={topY} width={width * 24} height={bottomY - topY} fill={`url(#vvls-vm-${uid})`} />
        </mask>
      </defs>
      <g mask={`url(#vvls-m-${uid})`}>
        <rect x={x - width * 10} y={topY} width={width * 20} height={bottomY - topY} fill={`url(#${haloId})`} />
        <rect x={x - width * 0.5} y={topY + 24} width={width} height={bottomY - topY - 40} rx={width * 0.5} fill={`url(#${coreId})`} />
      </g>
      <ellipse cx={x} cy={bottomY - 6} rx={width * 11} ry={14} fill={`url(#vvls-p-${uid})`} />
    </g>
  );
};

/** Warm dawn threshold radiating out of the distant central sanctuary arch in Scene 4 */
export const DistantSanctuaryPortalGlow: React.FC<{
  cx?: number;
  cy?: number;
  width?: number;
  height?: number;
  intensity?: number;
}> = ({ cx = 540, cy = 1165, width = 124, height = 228, intensity = 0.85 }) => {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');
  const archId = `dsp-a-${uid}`;
  const spillId = `dsp-s-${uid}`;
  const p = clamp(intensity, 0, 1.3);
  if (p <= 0.02) return null;

  const hw = width / 2;
  const base = cy + height / 2;
  const shoulder = cy - height * 0.14;
  const apex = cy - height / 2;

  return (
    <g pointerEvents="none">
      <defs>
        <radialGradient id={archId} cx="50%" cy="50%" r="48%">
          <stop offset="0%" stopColor="#FFFDF6" stopOpacity={0.86 * p} />
          <stop offset="32%" stopColor="#FFE19E" stopOpacity={0.48 * p} />
          <stop offset="68%" stopColor="#BA855E" stopOpacity={0.14 * p} />
          <stop offset="100%" stopColor="#BA855E" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={spillId} x1="50%" y1="0%" x2="50%" y2="100%">
          <stop offset="0%" stopColor="#FFE6AE" stopOpacity={0.38 * p} />
          <stop offset="62%" stopColor="#D49A62" stopOpacity={0.12 * p} />
          <stop offset="100%" stopColor="#D49A62" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Ultra-smooth feathered atmospheric bloom (reaches 0% well inside ellipse bounds — ZERO circular ring!) */}
      <ellipse cx={cx} cy={cy - 10} rx={width * 2.6} ry={height * 1.45} fill={`url(#${archId})`} opacity={0.68} />
      {/* Pointed golden inner sanctuary portal */}
      <path
        d={`M ${cx - hw} ${base} L ${cx - hw} ${shoulder} Q ${cx - hw} ${apex + 28} ${cx} ${apex} Q ${cx + hw} ${apex + 28} ${cx + hw} ${shoulder} L ${cx + hw} ${base} Z`}
        fill={`url(#${archId})`}
        stroke="#FFF0C4"
        strokeOpacity={0.65 * p}
        strokeWidth="2"
      />
      {/* Perspective warm carpet of light spilling forward across the basalt floor */}
      <polygon
        points={`${cx - hw},${base} ${cx + hw},${base} ${cx + hw * 4.4},${base + 340} ${cx - hw * 4.4},${base + 340}`}
        fill={`url(#${spillId})`}
      />
    </g>
  );
};

/** Subtle bottom gradient vignette feathering floor area below y=1420 so bottom UI reads effortlessly */
export const SubtleBottomGroundingFade: React.FC<{ startY?: number; color?: string; opacity?: number }> = ({
  startY = 1400,
  color = '#090706',
  opacity = 0.56,
}) => {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');
  const gradId = `sbgf-${uid}`;
  return (
    <g pointerEvents="none">
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={color} stopOpacity="0" />
          <stop offset="45%" stopColor={color} stopOpacity={opacity * 0.52} />
          <stop offset="100%" stopColor={color} stopOpacity={opacity} />
        </linearGradient>
      </defs>
      <rect x={-160} y={startY} width={1400} height={1980 - startY} fill={`url(#${gradId})`} />
    </g>
  );
};
