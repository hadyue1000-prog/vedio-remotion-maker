import React, { useId } from 'react';
import { VISUAL_STYLE_TOKENS } from '../../../shared';

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

const STROKE = VISUAL_STYLE_TOKENS.strokeWidth.base;

/**
 * 1. MinimalGoldCoin — Unified Flat Minimal Luminous gold coin/dirham
 * Proportional to character head size (never oversized/cartoonish!), zero 3D/flat style mixing.
 */
export const MinimalGoldCoin: React.FC<{
  x: number;
  y: number;
  scale?: number;
  rotationDeg?: number;
  scaleX?: number;
  scaleY?: number;
  opacity?: number;
  glowColor?: string;
}> = ({
  x,
  y,
  scale = 1,
  rotationDeg = 0,
  scaleX = 1,
  scaleY = 1,
  opacity = 1,
  glowColor = '#FFE49C',
}) => {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');
  if (opacity <= 0.01) return null;

  return (
    <g
      transform={`translate(${x.toFixed(1)}, ${y.toFixed(1)}) rotate(${rotationDeg.toFixed(1)}) scale(${(scale * scaleX).toFixed(3)}, ${(scale * scaleY).toFixed(3)})`}
      opacity={opacity}
    >
      <defs>
        <radialGradient id={`coin-glow-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={glowColor} stopOpacity="0.46" />
          <stop offset="55%" stopColor="#BA855E" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#BA855E" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="0" cy="0" r="34" fill={`url(#coin-glow-${uid})`} />
      <circle
        cx="0"
        cy="0"
        r="17"
        fill="#2A1D13"
        stroke="#FFE49C"
        strokeWidth={STROKE}
      />
      <circle
        cx="0"
        cy="0"
        r="11.5"
        fill="none"
        stroke="#BA855E"
        strokeWidth="1.5"
        opacity="0.85"
      />
      <path
        d="M 0 -6 L 5 0 L 0 6 L -5 0 Z"
        fill="#FFE49C"
        opacity="0.92"
      />
    </g>
  );
};

/**
 * 2. MinimalDeedKey — Flat Minimal luminous property key that dissolves gently into golden dust
 */
export const MinimalDeedKey: React.FC<{
  x: number;
  y: number;
  scale?: number;
  dissolve?: number;
  timeSec: number;
}> = ({ x, y, scale = 1, dissolve = 0, timeSec }) => {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');
  const d = clamp(dissolve, 0, 1);
  const solidOpacity = clamp(1 - d * 1.35, 0, 1);
  if (d >= 0.99) return null;

  const hoverY = Math.sin(timeSec * 2.6) * 4 * (1 - d);

  return (
    <g transform={`translate(${x.toFixed(1)}, ${(y + hoverY).toFixed(1)}) scale(${scale})`}>
      <defs>
        <radialGradient id={`key-glow-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFE49C" stopOpacity={0.34 * (1 - d * 0.7)} />
          <stop offset="100%" stopColor="#BA855E" stopOpacity="0" />
        </radialGradient>
      </defs>

      <circle cx="0" cy="0" r="64" fill={`url(#key-glow-${uid})`} />

      {solidOpacity > 0.02 && (
        <g opacity={solidOpacity} transform={`translate(0, ${(-d * 18).toFixed(1)}) rotate(${(-18 + d * 14).toFixed(1)})`}>
          {/* Flat Minimal Key Bow */}
          <circle
            cx="-22"
            cy="0"
            r="16"
            fill="#1D1510"
            stroke="#FFE49C"
            strokeWidth={STROKE}
          />
          <circle
            cx="-22"
            cy="0"
            r="7.5"
            fill="none"
            stroke="#E6C9A8"
            strokeWidth="1.8"
          />
          {/* Flat Minimal Shaft & Teeth */}
          <path
            d="M -6 0 L 34 0 M 18 0 L 18 11 M 28 0 L 28 14"
            fill="none"
            stroke="#FFE49C"
            strokeWidth={STROKE + 0.3}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      )}

      {/* Dissolving upward golden embers when property fades */}
      {d > 0.08 &&
        [0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
          const driftP = clamp((d - i * 0.04) / 0.72, 0, 1);
          if (driftP <= 0) return null;
          const px = (i - 3.5) * 11 + Math.sin(timeSec * 3.5 + i * 1.7) * 9;
          const py = -driftP * (55 + (i % 3) * 28);
          return (
            <circle
              key={i}
              cx={px}
              cy={py}
              r={2.8 * (1 - driftP * 0.6)}
              fill="#FFE49C"
              opacity={(1 - driftP) * 0.85}
            />
          );
        })}
    </g>
  );
};

/**
 * 3. MinimalTransitArchway — Clean Flat Minimal doorway whose light leaves open BEFORE character passes (Anti-Clipping!)
 */
export const MinimalTransitArchway: React.FC<{
  x: number;
  groundY: number;
  width?: number;
  height?: number;
  openProgress: number;
  glowColor?: string;
}> = ({
  x,
  groundY,
  width = 230,
  height = 460,
  openProgress,
  glowColor = '#8CB6F0',
}) => {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');
  const p = clamp(openProgress, 0, 1);
  const hw = width / 2;
  const leafW = hw * (1 - p * 0.92);

  return (
    <g transform={`translate(${x}, ${groundY})`}>
      <defs>
        <linearGradient id={`arch-in-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={glowColor} stopOpacity={0.28 + p * 0.34} />
          <stop offset="100%" stopColor={glowColor} stopOpacity={0.06 + p * 0.14} />
        </linearGradient>
      </defs>

      {/* Luminous open interior */}
      <path
        d={`M ${-hw} 0 L ${-hw} ${-height * 0.72} Q 0 ${-height * 1.04} ${hw} ${-height * 0.72} L ${hw} 0 Z`}
        fill={`url(#arch-in-${uid})`}
      />

      {/* Sliding minimal frosted leaves opening cleanly outward before hero arrives */}
      {leafW > 3 && (
        <>
          <rect
            x={-hw}
            y={-height * 0.72}
            width={leafW}
            height={height * 0.72}
            fill="rgba(14, 22, 38, 0.82)"
            stroke={glowColor}
            strokeOpacity={0.55}
            strokeWidth="2"
          />
          <rect
            x={hw - leafW}
            y={-height * 0.72}
            width={leafW}
            height={height * 0.72}
            fill="rgba(14, 22, 38, 0.82)"
            stroke={glowColor}
            strokeOpacity={0.55}
            strokeWidth="2"
          />
        </>
      )}

      {/* Clean Flat Minimal Architectural Arch Frame */}
      <path
        d={`M ${-hw} 0 L ${-hw} ${-height * 0.72} Q 0 ${-height * 1.04} ${hw} ${-height * 0.72} L ${hw} 0`}
        fill="none"
        stroke="#C6DCF5"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <path
        d={`M ${-hw - 14} 0 L ${-hw - 14} ${-height * 0.73} Q 0 ${-height * 1.08} ${hw + 14} ${-height * 0.73} L ${hw + 14} 0`}
        fill="none"
        stroke={glowColor}
        strokeOpacity="0.45"
        strokeWidth="1.8"
      />
    </g>
  );
};

/**
 * 4. MinimalEstateBlueprint — Bespoke Flat Minimal modern architectural home that splits cleanly into 3 heir shares
 */
export const MinimalEstateBlueprint: React.FC<{
  cx: number;
  groundY: number;
  scale?: number;
  /** `0` = unified warm estate in one owner's name, `0..1` = sliced & separated into 3 shares */
  splitProgress: number;
  glowIntensity?: number;
}> = ({ cx, groundY, scale = 1, splitProgress, glowIntensity = 0.85 }) => {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');
  const s = clamp(splitProgress, 0, 1);
  const spread = s * 68;
  const sliceFlash = s > 0.02 && s < 0.75 ? Math.sin(Math.min(1, s / 0.75) * Math.PI) : 0;

  return (
    <g transform={`translate(${cx}, ${groundY}) scale(${scale})`}>
      <defs>
        <radialGradient id={`est-glow-${uid}`} cx="50%" cy="62%" r="54%">
          <stop offset="0%" stopColor="#FFE49C" stopOpacity={0.28 * glowIntensity * (1 - s * 0.35)} />
          <stop offset="58%" stopColor="#BA855E" stopOpacity={0.1 * glowIntensity} />
          <stop offset="100%" stopColor="#BA855E" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`est-fill-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#2A2018" />
          <stop offset="100%" stopColor="#140F0C" />
        </linearGradient>
      </defs>

      <ellipse cx="0" cy="-120" rx="260" ry="180" fill={`url(#est-glow-${uid})`} />

      {/* LEFT WING SHARE (drifts left upon division) */}
      <g transform={`translate(${(-spread).toFixed(1)}, 0)`}>
        <path
          d="M -165 0 L -165 -148 L -62 -208 L -62 0 Z"
          fill={`url(#est-fill-${uid})`}
          stroke={s > 0.1 ? '#E6C9A8' : '#FFE49C'}
          strokeWidth={STROKE}
          strokeLinejoin="round"
        />
        <rect x="-136" y="-116" width="44" height="58" rx="4" fill="#FFE49C" fillOpacity={0.22 * (1 - s * 0.3)} stroke="#E6C9A8" strokeWidth="1.6" />
      </g>

      {/* CENTER MAIN PORTAL SHARE */}
      <g transform={`translate(0, ${(-s * 14).toFixed(1)})`}>
        <path
          d="M -62 0 L -62 -208 L 0 -248 L 62 -208 L 62 0 Z"
          fill={`url(#est-fill-${uid})`}
          stroke="#FFE49C"
          strokeWidth={STROKE + 0.3}
          strokeLinejoin="round"
        />
        {/* Minimalist arched sanctuary door */}
        <path
          d="M -24 0 L -24 -88 Q 0 -116 24 -88 L 24 0 Z"
          fill="#FFE49C"
          fillOpacity={0.26 * (1 - s * 0.4)}
          stroke="#FFE49C"
          strokeWidth="2"
        />
        <circle cx="0" cy="-168" r="14" fill="none" stroke="#FFE49C" strokeWidth="2" opacity="0.82" />
      </g>

      {/* RIGHT WING SHARE (drifts right upon division) */}
      <g transform={`translate(${spread.toFixed(1)}, 0)`}>
        <path
          d="M 62 0 L 62 -208 L 165 -148 L 165 0 Z"
          fill={`url(#est-fill-${uid})`}
          stroke={s > 0.1 ? '#E6C9A8' : '#FFE49C'}
          strokeWidth={STROKE}
          strokeLinejoin="round"
        />
        <rect x="92" y="-116" width="44" height="58" rx="4" fill="#FFE49C" fillOpacity={0.22 * (1 - s * 0.3)} stroke="#E6C9A8" strokeWidth="1.6" />
      </g>

      {/* Luminous inheritance division hairlines slicing down vertically */}
      {sliceFlash > 0.02 && (
        <g opacity={sliceFlash}>
          <line
            x1={-62 - spread * 0.5}
            y1="-295"
            x2={-62 - spread * 0.5}
            y2="14"
            stroke="#FF7B6B"
            strokeWidth={3.2 * sliceFlash}
            strokeDasharray="10 8"
            strokeLinecap="round"
          />
          <line
            x1={62 + spread * 0.5}
            y1="-295"
            x2={62 + spread * 0.5}
            y2="14"
            stroke="#FF7B6B"
            strokeWidth={3.2 * sliceFlash}
            strokeDasharray="10 8"
            strokeLinecap="round"
          />
        </g>
      )}
    </g>
  );
};
