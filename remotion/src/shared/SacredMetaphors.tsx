import React, { useId } from 'react';

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

/**
 * Sabeel v10.0 — Sacred & Organic Visual Metaphors
 * Replaces sci-fi HUD crosshairs, dashed wireframe roofs & game lock-on chevrons
 * with quiet, tactile, reverent architectural & natural light metaphors (100% zero text!).
 */

/* ============================================================================
 * 1. ARCHITECTURAL SKYLIGHT SHAFT — Pure Volumetric Light (ZERO HUD reticles!)
 * ============================================================================ */

export interface ArchitecturalSkylightShaftProps {
  /** Top aperture center X (default `540`) */
  x?: number;
  /** Top aperture Y (default `0`) */
  topY?: number;
  /** Floor landing Y (default `1580`) */
  floorY?: number;
  /** Width of aperture at ceiling (default `220`) */
  topWidth?: number;
  /** Spread width where beam pools on floor (default `540`) */
  bottomWidth?: number;
  /** Opening / reveal progress `0..1` */
  openProgress?: number;
  /** Warm champagne (`#FFE6AA`), moonlight (`#9EC5F8`), or dawn ivory (`#FFF7E4`) */
  lightColor?: string;
  /** Optional voice-reactive RMS lift `0..1` */
  rms?: number;
  timeSec?: number;
  /** Subtle horizontal sway shift at floor in px */
  angleOffsetX?: number;
}

export const ArchitecturalSkylightShaft: React.FC<ArchitecturalSkylightShaftProps> = ({
  x = 540,
  topY = 0,
  floorY = 1580,
  topWidth = 220,
  bottomWidth = 540,
  openProgress = 1,
  lightColor = '#FFE6AA',
  rms = 0,
  timeSec = 0,
  angleOffsetX = 0,
}) => {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');
  const p = clamp(openProgress, 0, 1);
  if (p <= 0.01) return null;

  const breath = 0.92 + 0.08 * Math.sin(timeSec * 1.8) + clamp(rms, 0, 1) * 0.16;
  const tw = (topWidth * (0.35 + 0.65 * p)) / 2;
  const bw = (bottomWidth * (0.45 + 0.55 * p)) / 2;
  const fx = x + angleOffsetX;

  const outerGrad = `sls-o-${uid}`;
  const coreGrad = `sls-c-${uid}`;
  const poolGrad = `sls-p-${uid}`;
  const horizMask = `sls-hm-${uid}`;
  const maskId = `sls-m-${uid}`;

  return (
    <g pointerEvents="none" opacity={p}>
      <defs>
        <linearGradient id={outerGrad} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FFFDF5" stopOpacity={0.34 * breath} />
          <stop offset="28%" stopColor={lightColor} stopOpacity={0.2 * breath} />
          <stop offset="72%" stopColor={lightColor} stopOpacity={0.09 * breath} />
          <stop offset="100%" stopColor={lightColor} stopOpacity="0" />
        </linearGradient>
        <linearGradient id={coreGrad} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity={0.44 * breath} />
          <stop offset="32%" stopColor={lightColor} stopOpacity={0.18 * breath} />
          <stop offset="78%" stopColor={lightColor} stopOpacity={0.05 * breath} />
          <stop offset="100%" stopColor={lightColor} stopOpacity="0" />
        </linearGradient>
        <radialGradient id={poolGrad} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFF9E6" stopOpacity={0.34 * breath} />
          <stop offset="38%" stopColor={lightColor} stopOpacity={0.18 * breath} />
          <stop offset="72%" stopColor={lightColor} stopOpacity={0.05 * breath} />
          <stop offset="100%" stopColor={lightColor} stopOpacity="0" />
        </radialGradient>
        <linearGradient id={horizMask} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0" />
          <stop offset="24%" stopColor="#FFFFFF" stopOpacity="0.85" />
          <stop offset="50%" stopColor="#FFFFFF" stopOpacity="1" />
          <stop offset="76%" stopColor="#FFFFFF" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>
        <mask id={maskId}>
          <rect
            x={Math.min(x - tw, fx - bw) - 20}
            y={topY}
            width={Math.max(tw, bw) * 2 + Math.abs(angleOffsetX) + 40}
            height={floorY - topY + 60}
            fill={`url(#${horizMask})`}
          />
        </mask>
      </defs>

      {/* Soft feathered outer volumetric cone */}
      <g mask={`url(#${maskId})`}>
        <polygon
          points={`${(x - tw).toFixed(1)},${topY} ${(x + tw).toFixed(1)},${topY} ${(fx + bw).toFixed(1)},${floorY} ${(fx - bw).toFixed(1)},${floorY}`}
          fill={`url(#${outerGrad})`}
        />
        {/* Inner warm core shaft */}
        <polygon
          points={`${(x - tw * 0.48).toFixed(1)},${topY} ${(x + tw * 0.48).toFixed(1)},${topY} ${(fx + bw * 0.46).toFixed(1)},${floorY} ${(fx - bw * 0.46).toFixed(1)},${floorY}`}
          fill={`url(#${coreGrad})`}
        />
        {/* Gentle secondary ray slant */}
        <polygon
          points={`${(x - tw * 0.12).toFixed(1)},${topY} ${(x + tw * 0.24).toFixed(1)},${topY} ${(fx + bw * 0.72).toFixed(1)},${floorY} ${(fx + bw * 0.14).toFixed(1)},${floorY}`}
          fill={`url(#${coreGrad})`}
          opacity={0.42}
        />
      </g>

      {/* Quiet feathered light pool across the floor */}
      <ellipse cx={fx} cy={floorY} rx={bw * 0.92} ry={bw * 0.14} fill={`url(#${poolGrad})`} />
    </g>
  );
};

/* ============================================================================
 * 2. WATER RIPPLE MIRROR — Tranquil Perspective Floor Ripples (Tears / Calm)
 * ============================================================================ */

export interface WaterRippleMirrorProps {
  cx: number;
  cy: number;
  maxRx?: number;
  /** Vertical foreshortening ratio (default `0.21` for 1-point perspective floors) */
  aspect?: number;
  ringColor?: string;
  rings?: number;
  timeSec: number;
  /** Optional trigger timestamp for a single impact drop ripple (loops gently when omitted) */
  dropAtSec?: number;
  intensity?: number;
}

export const WaterRippleMirror: React.FC<WaterRippleMirrorProps> = ({
  cx,
  cy,
  maxRx = 260,
  aspect = 0.21,
  ringColor = '#E6C9A8',
  rings = 4,
  timeSec,
  dropAtSec,
  intensity = 0.65,
}) => {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');
  const sheenId = `wrm-${uid}`;
  const isOneShot = dropAtSec !== undefined;
  const elapsed = isOneShot ? timeSec - dropAtSec : timeSec;
  if (isOneShot && elapsed < 0) return null;

  return (
    <g pointerEvents="none">
      <defs>
        <radialGradient id={sheenId} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={ringColor} stopOpacity={0.2 * intensity} />
          <stop offset="55%" stopColor={ringColor} stopOpacity={0.07 * intensity} />
          <stop offset="100%" stopColor={ringColor} stopOpacity="0" />
        </radialGradient>
      </defs>

      <ellipse cx={cx} cy={cy} rx={maxRx * 0.85} ry={maxRx * 0.85 * aspect} fill={`url(#${sheenId})`} />

      {Array.from({ length: rings }).map((_, i) => {
        const delay = i * 0.36;
        const cycleDur = 2.6;
        const u = isOneShot
          ? (elapsed - delay) / cycleDur
          : (((elapsed + i * (cycleDur / rings)) % cycleDur) + cycleDur) % cycleDur / cycleDur;
        if (u <= 0 || u >= 1) return null;

        const ease = 1 - Math.pow(1 - u, 2.2);
        const rx = 14 + ease * maxRx;
        const ry = rx * aspect;
        const alpha = Math.sin(Math.min(1, u * 5) * (Math.PI / 2)) * Math.pow(1 - u, 1.5) * intensity;

        return (
          <ellipse
            key={i}
            cx={cx}
            cy={cy}
            rx={rx}
            ry={ry}
            fill="none"
            stroke={ringColor}
            strokeWidth={Math.max(0.8, 2.4 * (1 - ease * 0.65))}
            opacity={alpha}
          />
        );
      })}
    </g>
  );
};

/* ============================================================================
 * 3. ORGANIC STONE CRACK — Mineral Fissure + Optional Light Breaking Through
 * ============================================================================ */

export interface OrganicStoneCrackProps {
  x: number;
  y: number;
  scale?: number;
  rotateDeg?: number;
  /** Crack growth `0..1` */
  progress: number;
  /** Dark mineral fissure color */
  crackColor?: string;
  /** Optional inner light pouring out of the fracture (`0..1`) */
  innerLight?: number;
  lightColor?: string;
}

const CRACK_BRANCHES = [
  { d: 'M 0 0 L -22 -14 L -56 -8 L -98 -28 L -142 -20', len: 165, w: 3.4, delay: 0 },
  { d: 'M 0 0 L 28 -10 L 64 -26 L 104 -18 L 148 -34', len: 170, w: 3.2, delay: 0.04 },
  { d: 'M 0 0 L 14 22 L -8 48 L 18 76', len: 105, w: 2.6, delay: 0.1 },
  { d: 'M -56 -8 L -74 18 L -108 26', len: 74, w: 1.9, delay: 0.25 },
  { d: 'M 64 -26 L 86 2 L 118 10', len: 72, w: 1.8, delay: 0.28 },
  { d: 'M -22 -14 L -12 -46 L -30 -72', len: 72, w: 1.7, delay: 0.2 },
];

export const OrganicStoneCrack: React.FC<OrganicStoneCrackProps> = ({
  x,
  y,
  scale = 1,
  rotateDeg = 0,
  progress,
  crackColor = '#0A0706',
  innerLight = 0,
  lightColor = '#FFE49C',
}) => {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');
  const p = clamp(progress, 0, 1);
  if (p <= 0.01) return null;

  const glow = clamp(innerLight, 0, 1) * p;
  const glowId = `osc-${uid}`;

  return (
    <g transform={`translate(${x}, ${y}) rotate(${rotateDeg}) scale(${scale})`} pointerEvents="none">
      {glow > 0.02 && (
        <defs>
          <radialGradient id={glowId} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFFDF5" stopOpacity={0.62 * glow} />
            <stop offset="45%" stopColor={lightColor} stopOpacity={0.28 * glow} />
            <stop offset="100%" stopColor={lightColor} stopOpacity="0" />
          </radialGradient>
        </defs>
      )}

      {glow > 0.02 && <ellipse cx="0" cy="-6" rx={155 * p} ry={62 * p} fill={`url(#${glowId})`} />}

      {CRACK_BRANCHES.map((br, idx) => {
        const bp = clamp((p - br.delay) / Math.max(0.15, 1 - br.delay), 0, 1);
        if (bp <= 0.005) return null;
        const dashOffset = br.len * (1 - bp);
        return (
          <g key={idx}>
            {glow > 0.04 && (
              <path
                d={br.d}
                fill="none"
                stroke={lightColor}
                strokeWidth={br.w * 2.4}
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeDasharray={br.len}
                strokeDashoffset={dashOffset}
                opacity={0.48 * glow}
              />
            )}
            <path
              d={br.d}
              fill="none"
              stroke={glow > 0.5 ? '#FFF7DF' : crackColor}
              strokeWidth={br.w}
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray={br.len}
              strokeDashoffset={dashOffset}
              opacity={0.9}
            />
          </g>
        );
      })}
    </g>
  );
};

/* ============================================================================
 * 4. SHADOW VEIL CURTAIN — Soft Parting Veil of Sitr / Concealment / Awakening
 * ============================================================================ */

export interface ShadowVeilCurtainProps {
  /** `0` = closed full veil across frame, `1` = gracefully parted revealing light behind */
  partProgress: number;
  width?: number;
  height?: number;
  veilColor?: string;
  edgeGlowColor?: string;
  timeSec?: number;
  opacity?: number;
}

export const ShadowVeilCurtain: React.FC<ShadowVeilCurtainProps> = ({
  partProgress,
  width = 1080,
  height = 1920,
  veilColor = '#120D0A',
  edgeGlowColor = '#E6C9A8',
  timeSec = 0,
  opacity = 0.88,
}) => {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');
  const p = clamp(partProgress, 0, 1);
  if (opacity <= 0.01 || p >= 0.995) return null;

  const halfW = width * 0.5;
  const openShift = p * halfW * 0.98;
  const sway = Math.sin(timeSec * 1.45) * 14 * (1 - p * 0.6);

  const lGrad = `svc-l-${uid}`;
  const rGrad = `svc-r-${uid}`;

  const leftEdgeX = halfW - openShift;
  const rightEdgeX = halfW + openShift;

  return (
    <g pointerEvents="none" opacity={opacity * (1 - p * 0.35)}>
      <defs>
        <linearGradient id={lGrad} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor={veilColor} stopOpacity="0.96" />
          <stop offset="78%" stopColor={veilColor} stopOpacity="0.88" />
          <stop offset="96%" stopColor={edgeGlowColor} stopOpacity="0.18" />
          <stop offset="100%" stopColor={edgeGlowColor} stopOpacity="0" />
        </linearGradient>
        <linearGradient id={rGrad} x1="100%" y1="0%" x2="0%" y2="0%">
          <stop offset="0%" stopColor={veilColor} stopOpacity="0.96" />
          <stop offset="78%" stopColor={veilColor} stopOpacity="0.88" />
          <stop offset="96%" stopColor={edgeGlowColor} stopOpacity="0.18" />
          <stop offset="100%" stopColor={edgeGlowColor} stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Left draped fabric veil */}
      <path
        d={`M 0 0 L ${(leftEdgeX + 24).toFixed(1)} 0 C ${(leftEdgeX + sway - 28 * p).toFixed(1)} ${(height * 0.34).toFixed(1)}, ${(leftEdgeX - sway - 56 * p).toFixed(1)} ${(height * 0.68).toFixed(1)}, ${(leftEdgeX + 12 - 36 * p).toFixed(1)} ${height} L 0 ${height} Z`}
        fill={`url(#${lGrad})`}
      />
      {/* Right draped fabric veil */}
      <path
        d={`M ${width} 0 L ${(rightEdgeX - 24).toFixed(1)} 0 C ${(rightEdgeX - sway + 28 * p).toFixed(1)} ${(height * 0.34).toFixed(1)}, ${(rightEdgeX + sway + 56 * p).toFixed(1)} ${(height * 0.68).toFixed(1)}, ${(rightEdgeX - 12 + 36 * p).toFixed(1)} ${height} L ${width} ${height} Z`}
        fill={`url(#${rGrad})`}
      />
    </g>
  );
};
