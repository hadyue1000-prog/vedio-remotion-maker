import React, { useId } from 'react';
import { PropGroundShadow } from '../../../shared';
import { SAMA_PALETTES } from '../config';

export function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

export function smoothStep(value: number, edge0: number, edge1: number): number {
  if (edge1 <= edge0) return value >= edge1 ? 1 : 0;
  const x = clamp((value - edge0) / (edge1 - edge0), 0, 1);
  return x * x * (3 - 2 * x);
}

function uidClean(raw: string): string {
  return raw.replace(/[^a-zA-Z0-9]/g, '');
}

export const SubtleBottomGroundingFade: React.FC<{
  floorY?: number;
  color?: string;
}> = ({ floorY = 1490, color = '#090B14' }) => {
  const uid = uidClean(useId());
  return (
    <g pointerEvents="none">
      <defs>
        <linearGradient id={`sm-bgf-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={color} stopOpacity={0} />
          <stop offset="56%" stopColor={color} stopOpacity={0.58} />
          <stop offset="100%" stopColor={color} stopOpacity={0.96} />
        </linearGradient>
      </defs>
      <rect x={-260} y={floorY + 32} width={1600} height={460} fill={`url(#sm-bgf-${uid})`} />
    </g>
  );
};

/* ============================================================================
 * SCENE 1 PROP — DEEP HEART SALAWAT RIPPLE HALO & RISING LIGHT MOTES
 * ============================================================================ */

export const DeepHeartRippleHalo: React.FC<{
  cx: number;
  cy: number;
  timeSec: number;
}> = ({ cx, cy, timeSec }) => {
  const uid = uidClean(useId());
  // 3 staggered concentric golden waves emanating continuously from the believer's heart!
  const rings = [0, 1, 2].map((i) => {
    const phase = (timeSec * 0.58 + i * 0.333) % 1;
    return {
      r: 32 + phase * 240,
      op: (1 - phase) * (1 - phase) * 0.72,
      sw: 4.5 - phase * 2.5,
    };
  });

  // 14 golden light motes ascending from heart toward the open mihrab sky
  const motes = Array.from({ length: 14 }).map((_, i) => {
    const p = (timeSec * 0.28 + i * 0.071) % 1;
    const x = cx - 40 - p * 145 + Math.sin(timeSec * 2.6 + i * 1.4) * 32;
    const y = cy - p * 540;
    const r = 3.2 + (i % 3) * 2.1;
    const op = Math.sin(p * Math.PI) * 0.88;
    return { x, y, r, op };
  });

  return (
    <g pointerEvents="none">
      <defs>
        <radialGradient id={`sm-heart-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFF4C2" stopOpacity="0.65" />
          <stop offset="50%" stopColor="#E8B85A" stopOpacity="0.24" />
          <stop offset="100%" stopColor="#E8B85A" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx={cx} cy={cy} r={112} fill={`url(#sm-heart-${uid})`} />
      {rings.map((rg, idx) => (
        <circle
          key={idx}
          cx={cx}
          cy={cy}
          r={rg.r}
          fill="none"
          stroke={SAMA_PALETTES.accent.goldBright}
          strokeWidth={rg.sw}
          opacity={rg.op}
        />
      ))}
      {motes.map((m, idx) => (
        <g key={idx} transform={`translate(${m.x}, ${m.y})`} opacity={m.op}>
          <circle cx={0} cy={0} r={m.r} fill="#FFF2BA" />
          {idx % 3 === 0 && (
            <path
              d="M 0 -10 L 2.2 -2.2 L 10 0 L 2.2 2.2 L 0 10 L -2.2 2.2 L -10 0 L -2.2 -2.2 Z"
              fill="#FFF6D6"
              opacity={0.78}
            />
          )}
        </g>
      ))}
    </g>
  );
};

/* ============================================================================
 * SCENE 2 PROP — SPEECHLESS QUILL & BLANK ILLUMINATED PARCHMENT SCROLL
 * ============================================================================ */

export const SpeechlessQuillAndScroll: React.FC<{
  cx: number;
  floorY: number;
  pauseProgress: number; // 0 = poised to write, 1 = quill gently lowered in speechless awe
  timeSec: number;
}> = ({ cx, floorY, pauseProgress, timeSec }) => {
  const uid = uidClean(useId());
  const p = clamp(pauseProgress, 0, 1);
  const deskH = 228;
  const topY = floorY - deskH;
  const shimmer = 0.72 + 0.28 * Math.sin(timeSec * 3.4);

  // Quill hesitates gently then rests peacefully across the blank scroll
  const quillHoverY = (1 - p) * -42 + Math.sin(timeSec * 3.2) * (1 - p) * 6;
  const quillRot = -34 + p * 54;

  // Starlight constellations blooming above the untouched scroll (pure geometry, ZERO text!)
  const stars = Array.from({ length: 9 }).map((_, i) => ({
    x: cx - 108 + i * 27,
    y: topY - 82 - Math.sin(i * 0.9 + 0.4) * 58 - p * 46,
    r: 2.8 + (i % 3) * 1.4,
    op: (0.25 + p * 0.72) * (0.65 + 0.35 * Math.sin(timeSec * 3 + i)),
  }));

  return (
    <g>
      <defs>
        <linearGradient id={`sm-lect-${uid}`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#6E472B" />
          <stop offset="55%" stopColor="#52331E" />
          <stop offset="100%" stopColor="#331E11" />
        </linearGradient>
        <radialGradient id={`sm-scrglow-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFF5CC" stopOpacity="0.45" />
          <stop offset="60%" stopColor="#E8B85A" stopOpacity="0.14" />
          <stop offset="100%" stopColor="#E8B85A" stopOpacity="0" />
        </radialGradient>
      </defs>

      <PropGroundShadow cx={cx} cy={floorY + 2} rx={142} ry={18} opacity={0.54} />

      {/* Carved walnut pedestal lectern */}
      <rect x={cx - 88} y={floorY - 24} width={176} height={24} rx={6} fill="#362013" />
      <rect x={cx - 46} y={topY + 30} width={92} height={deskH - 54} fill={`url(#sm-lect-${uid})`} stroke="#C99B52" strokeWidth={2.4} />
      <polygon
        points={`${cx - 128},${topY} ${cx + 128},${topY} ${cx + 112},${topY + 34} ${cx - 112},${topY + 34}`}
        fill="#664126"
        stroke="#E5B96B"
        strokeWidth={3.2}
      />

      {/* Luminous blank illuminated parchment scroll (empty because words fail!) */}
      <circle cx={cx} cy={topY - 38} r={134} fill={`url(#sm-scrglow-${uid})`} opacity={shimmer} />
      <rect
        x={cx - 96}
        y={topY - 22}
        width={192}
        height={32}
        rx={12}
        fill={SAMA_PALETTES.accent.parchmentLight}
        stroke="#C79E5B"
        strokeWidth={3}
      />
      {/* Rolled parchment ends */}
      <circle cx={cx - 94} cy={topY - 6} r={15} fill="#E7C992" stroke="#8C6226" strokeWidth={2.4} />
      <circle cx={cx + 94} cy={topY - 6} r={15} fill="#E7C992" stroke="#8C6226" strokeWidth={2.4} />

      {/* Antique brass inkwell on right corner of lectern */}
      <rect x={cx + 68} y={topY - 34} width={22} height={22} rx={5} fill="#251E28" stroke="#E5B864" strokeWidth={2} />

      {/* Feathered reed quill hesitating in wonder then resting gently */}
      <g transform={`translate(${cx + 16}, ${topY - 18 + quillHoverY}) rotate(${quillRot})`}>
        <path d="M 0 0 L 22 -84 Q 44 -70 28 -34 Q 18 -14 0 0 Z" fill="#FFF8E4" stroke="#B88E4A" strokeWidth={2} />
        <line x1={0} y1={0} x2={26} y2={-80} stroke="#8F631E" strokeWidth={2.4} />
      </g>

      {/* Luminous constellations rising silently above the untouched page */}
      <g pointerEvents="none">
        {stars.map((s, idx) => (
          <g key={idx} transform={`translate(${s.x}, ${s.y})`} opacity={s.op}>
            <circle cx={0} cy={0} r={s.r} fill="#FFF2BA" />
            {idx % 2 === 0 && (
              <path
                d="M 0 -11 L 2.2 -2.2 L 11 0 L 2.2 2.2 L 0 11 L -2.2 2.2 L -11 0 L -2.2 -2.2 Z"
                fill="#FFF8DC"
                opacity={0.75}
              />
            )}
          </g>
        ))}
      </g>
    </g>
  );
};

/* ============================================================================
 * SCENE 3 PROPS — ANDALUSIAN FRAGRANCE CENSER & RISING PERFUME RIBBONS
 * ============================================================================ */

export const AndalusianFragranceCenser: React.FC<{
  cx: number;
  floorY: number;
  timeSec: number;
}> = ({ cx, floorY, timeSec }) => {
  const uid = uidClean(useId());
  const pedH = 186;
  const topY = floorY - pedH;
  const emberGlow = 0.78 + 0.22 * Math.sin(timeSec * 4.2);

  // 5 graceful ascending translucent perfume ribbons curling between earth & sky!
  const ribbons = [
    { dx: -16, amp: 54, freq: 2.1, phase: 0.0, color: '#FFE799', w: 18, op: 0.56 },
    { dx: 12, amp: 68, freq: 1.7, phase: 1.2, color: '#8CEAD2', w: 14, op: 0.48 },
    { dx: -4, amp: 42, freq: 2.5, phase: 2.4, color: '#FFF5CE', w: 10, op: 0.62 },
    { dx: 24, amp: 76, freq: 1.5, phase: 3.6, color: '#F5C469', w: 12, op: 0.44 },
    { dx: -26, amp: 64, freq: 1.9, phase: 4.8, color: '#A5F0DE', w: 9, op: 0.42 },
  ];

  // Rising fragrant light blossoms filling the sky
  const blossoms = Array.from({ length: 16 }).map((_, i) => {
    const p = (timeSec * 0.24 + i * 0.0625) % 1;
    const x = cx + Math.sin(p * 6.5 + i * 1.1) * (48 + p * 125) - p * 30;
    const y = topY - 90 - p * 740;
    const r = 3.5 + (i % 3) * 2.2;
    const op = Math.sin(p * Math.PI) * 0.85;
    return { x, y, r, op };
  });

  return (
    <g>
      <defs>
        <linearGradient id={`sm-brass-${uid}`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#9E6E24" />
          <stop offset="48%" stopColor="#F0C76A" />
          <stop offset="100%" stopColor="#7C5116" />
        </linearGradient>
        <radialGradient id={`sm-ember-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFF4C2" stopOpacity="0.72" />
          <stop offset="55%" stopColor="#7CE6CA" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#7CE6CA" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Swirling golden & emerald perfume ribbons ascending high between earth and sky */}
      <g pointerEvents="none">
        {ribbons.map((rb, idx) => {
          const sx = cx + rb.dx;
          const sy = topY - 82;
          const w1 = Math.sin(timeSec * rb.freq + rb.phase) * rb.amp;
          const w2 = Math.cos(timeSec * rb.freq * 0.85 + rb.phase) * (rb.amp * 1.25);
          const w3 = Math.sin(timeSec * rb.freq * 0.7 + rb.phase + 1.5) * (rb.amp * 1.45);
          const d = `M ${sx} ${sy} C ${sx + w1} ${sy - 190}, ${sx - w2} ${sy - 390}, ${sx + w3 * 0.6} ${sy - 560} S ${sx - w1 * 0.8} ${sy - 720}, ${sx + w2 * 0.7} ${sy - 810}`;
          return (
            <path
              key={idx}
              d={d}
              fill="none"
              stroke={rb.color}
              strokeWidth={rb.w}
              strokeLinecap="round"
              opacity={rb.op}
            />
          );
        })}
        {blossoms.map((b, idx) => (
          <g key={idx} transform={`translate(${b.x}, ${b.y})`} opacity={b.op}>
            <circle cx={0} cy={0} r={b.r} fill={idx % 2 === 0 ? '#FFF2BE' : '#96F2DB'} />
            {idx % 3 === 0 && (
              <path
                d="M 0 -10 L 2 -2 L 10 0 L 2 2 L 0 10 L -2 2 L -10 0 L -2 -2 Z"
                fill="#FFFFFF"
                opacity={0.75}
              />
            )}
          </g>
        ))}
      </g>

      <PropGroundShadow cx={cx} cy={floorY + 2} rx={92} ry={15} opacity={0.52} />

      {/* Carved marble pedestal */}
      <rect x={cx - 56} y={floorY - 22} width={112} height={22} rx={5} fill="#2B3F40" />
      <rect x={cx - 34} y={topY + 22} width={68} height={pedH - 44} rx={4} fill="#364D4D" stroke="#D8B36C" strokeWidth={2.2} />
      <rect x={cx - 62} y={topY} width={124} height={24} rx={6} fill="#466060" stroke="#E8C67E" strokeWidth={2.5} />

      {/* Sculpted Andalusian hammered-brass bukhoor censer */}
      <circle cx={cx} cy={topY - 62} r={96} fill={`url(#sm-ember-${uid})`} opacity={emberGlow} />
      {/* Base & goblet bowl */}
      <path d={`M ${cx - 30} ${topY} L ${cx + 30} ${topY} L ${cx + 14} ${topY - 24} L ${cx - 14} ${topY - 24} Z`} fill={`url(#sm-brass-${uid})`} stroke="#4A2F0A" strokeWidth={2} />
      <path
        d={`M ${cx - 42} ${topY - 56} Q ${cx - 36} ${topY - 22} ${cx} ${topY - 22} Q ${cx + 36} ${topY - 22} ${cx + 42} ${topY - 56} Z`}
        fill={`url(#sm-brass-${uid})`}
        stroke="#4A2F0A"
        strokeWidth={2.4}
      />
      {/* Pierced lattice dome lid */}
      <path
        d={`M ${cx - 38} ${topY - 56} Q ${cx - 32} ${topY - 94} ${cx} ${topY - 108} Q ${cx + 32} ${topY - 94} ${cx + 38} ${topY - 56} Z`}
        fill={`url(#sm-brass-${uid})`}
        stroke="#4A2F0A"
        strokeWidth={2.4}
      />
      <circle cx={cx} cy={topY - 114} r={7} fill="#FFE696" stroke="#5A3A0E" strokeWidth={2} />
      {/* Glowing aromatic vents on dome */}
      {[-14, 0, 14].map((vx, i) => (
        <circle key={i} cx={cx + vx} cy={topY - 72} r={4.5} fill="#FFF5C8" opacity={0.9 * emberGlow} />
      ))}
    </g>
  );
};

/* ============================================================================
 * SCENE 4 PROP — CELESTIAL ASCENT ORBITS (HEAVEN DWARFING EARTH!)
 * ============================================================================ */

export const CelestialAscentOrbits: React.FC<{
  cx: number;
  cy: number;
  timeSec: number;
  outroClear: number;
}> = ({ cx, cy, timeSec, outroClear }) => {
  const uid = uidClean(useId());
  const oc = clamp(outroClear, 0, 1);
  // Gently calm the inner core in the final 1.00s so Sabeel Luminous-Float Outro sits cleanly at y = 34%!
  const calmFactor = 1 - oc * 0.52;
  const pulse = 0.88 + 0.12 * Math.sin(timeSec * 3.4);

  const orbits = [
    { rx: 122, ry: 66, rot: -16, speed: 0.72, color: '#FFF0B3', beads: 4 },
    { rx: 192, ry: 102, rot: 12, speed: -0.52, color: '#E8B85A', beads: 6 },
    { rx: 260, ry: 142, rot: -8, speed: 0.36, color: '#9CE0FF', beads: 7 },
    { rx: 322, ry: 180, rot: 6, speed: -0.24, color: '#FFE499', beads: 8 },
  ];

  // Delicate rising golden threads ascending from Earth's small domes into the vast Heavens!
  const threads = [285, 368, 443, 515].map((tx, i) => {
    const sway = Math.sin(timeSec * 2.2 + i * 1.4) * 28;
    return `M ${tx} 1395 Q ${tx + sway} 1120 ${cx + (i - 1.5) * 44} ${cy + 145}`;
  });

  return (
    <g pointerEvents="none">
      <defs>
        <radialGradient id={`sm-celcore-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFF8D8" stopOpacity="0.62" />
          <stop offset="35%" stopColor="#F5C45E" stopOpacity="0.28" />
          <stop offset="72%" stopColor="#6BB8FF" stopOpacity="0.1" />
          <stop offset="100%" stopColor="#050817" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Delicate threads rising from earth domes -> dwarfed by the immense celestial rings above */}
      {threads.map((d, i) => (
        <path
          key={i}
          d={d}
          fill="none"
          stroke="#FFE69A"
          strokeWidth={2.2}
          strokeDasharray="8 12"
          opacity={0.34 * calmFactor}
        />
      ))}

      {/* Central celestial radiance high in the heavens */}
      <circle cx={cx} cy={cy} r={280 * pulse} fill={`url(#sm-celcore-${uid})`} opacity={calmFactor} />

      {/* 4 concentric rotating celestial rings + orbiting luminous star beads */}
      {orbits.map((ob, idx) => (
        <g key={idx} transform={`translate(${cx}, ${cy}) rotate(${ob.rot})`} opacity={calmFactor}>
          <ellipse
            cx={0}
            cy={0}
            rx={ob.rx}
            ry={ob.ry}
            fill="none"
            stroke={ob.color}
            strokeWidth={idx === 0 ? 3.2 : 2.2}
            strokeDasharray={idx % 2 === 1 ? '14 10' : undefined}
            opacity={0.62 - idx * 0.08}
          />
          {Array.from({ length: ob.beads }).map((_, bi) => {
            const ang = timeSec * ob.speed + (bi * Math.PI * 2) / ob.beads;
            const bx = Math.cos(ang) * ob.rx;
            const by = Math.sin(ang) * ob.ry;
            const br = idx === 0 ? 6.5 : 5;
            return (
              <g key={bi} transform={`translate(${bx}, ${by})`}>
                <circle cx={0} cy={0} r={br} fill="#FFF7D6" opacity={0.92} />
                <circle cx={0} cy={0} r={br * 2.4} fill={ob.color} opacity={0.22} />
              </g>
            );
          })}
        </g>
      ))}
    </g>
  );
};
