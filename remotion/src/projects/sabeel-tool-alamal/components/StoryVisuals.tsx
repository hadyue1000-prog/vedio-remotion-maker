import React, { useId } from 'react';
import { computeGravityDrop } from '../../../shared';

export function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

export function smoothStep(t: number, start: number, end: number): number {
  if (end <= start) return t >= end ? 1 : 0;
  const u = clamp((t - start) / (end - start), 0, 1);
  return u * u * (3 - 2 * u);
}

function uidClean(raw: string): string {
  return raw.replace(/[^a-zA-Z0-9]/g, '');
}

/* ============================================================================
 * 1. SUBTLE BOTTOM GROUNDING FADE (below safe feet `y <= 1580`)
 * ============================================================================ */

export const SubtleBottomGroundingFade: React.FC<{
  floorY?: number;
  color?: string;
}> = ({ floorY = 1522, color = '#090C0E' }) => {
  const uid = uidClean(useId());
  return (
    <g pointerEvents="none">
      <defs>
        <linearGradient id={`sbgf-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={color} stopOpacity={0} />
          <stop offset="55%" stopColor={color} stopOpacity={0.58} />
          <stop offset="100%" stopColor={color} stopOpacity={0.94} />
        </linearGradient>
      </defs>
      <rect x={-260} y={floorY + 72} width={1600} height={1920 - floorY + 260} fill={`url(#sbgf-${uid})`} />
    </g>
  );
};

/* ============================================================================
 * 2. HANGING SCULPTED BRASS MOSQUE LANTERNS (قناديل المسجد النحاسية المتأرجحة)
 * ============================================================================ */

export const HangingMosqueLanterns: React.FC<{
  timeSec: number;
  darkMood?: boolean;
  /** Optional lantern positions array `{ x, dropY, scale }` */
  lanterns?: ReadonlyArray<{ x: number; dropY: number; scale?: number }>;
}> = ({
  timeSec,
  darkMood = false,
  lanterns = [
    { x: 356, dropY: 365, scale: 0.92 },
    { x: 598, dropY: 320, scale: 1.04 },
    { x: 832, dropY: 372, scale: 0.88 },
  ],
}) => {
  const uid = uidClean(useId());

  return (
    <g pointerEvents="none">
      <defs>
        <radialGradient id={`hml-glow-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFF4CB" stopOpacity={darkMood ? 0.66 : 0.42} />
          <stop offset="48%" stopColor="#F2BC64" stopOpacity={darkMood ? 0.28 : 0.16} />
          <stop offset="100%" stopColor="#F2BC64" stopOpacity={0} />
        </radialGradient>
        <linearGradient id={`hml-brass-${uid}`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#6A451E" />
          <stop offset="48%" stopColor="#F5D38E" />
          <stop offset="100%" stopColor="#5C3B18" />
        </linearGradient>
      </defs>

      {lanterns.map((l, idx) => {
        const swayDeg = Math.sin(timeSec * 1.15 + idx * 1.8) * 1.65;
        const sc = l.scale ?? 1;
        const flicker = 0.9 + 0.1 * Math.sin(timeSec * 6.2 + idx * 2.1);

        return (
          <g key={idx} transform={`translate(${l.x}, 0) rotate(${swayDeg.toFixed(2)})`}>
            {/* Slender hanging brass chain from upper vault */}
            <line
              x1={0}
              y1={-40}
              x2={0}
              y2={l.dropY}
              stroke="#C99B58"
              strokeWidth={2.4}
              opacity={0.78}
            />
            <g transform={`translate(0, ${l.dropY}) scale(${sc})`}>
              {/* Ambient radial lantern glow */}
              <circle cx={0} cy={38} r={96 * flicker} fill={`url(#hml-glow-${uid})`} />

              {/* Domed brass crown cap */}
              <path
                d="M -18 14 Q 0 -10 18 14 Z"
                fill={`url(#hml-brass-${uid})`}
                stroke="#FFE8AE"
                strokeWidth={1.2}
              />
              <circle cx={0} cy={-2} r={4.5} fill="#F5D38E" />

              {/* Sculpted Islamic hexagonal glass body */}
              <path
                d="M -19 14 L -24 54 L -12 72 L 12 72 L 24 54 L 19 14 Z"
                fill="#FFE9A8"
                fillOpacity={darkMood ? 0.88 : 0.72}
                stroke={`url(#hml-brass-${uid})`}
                strokeWidth={3}
              />
              {/* Inner luminous wick core */}
              <ellipse cx={0} cy={44} rx={8} ry={16 * flicker} fill="#FFFDF4" opacity={0.92} />

              {/* Decorative side brass ribs & lower finial tassel */}
              <line x1={-9} y1={14} x2={-11} y2={72} stroke="#8C5D2A" strokeWidth={1.6} opacity={0.72} />
              <line x1={9} y1={14} x2={11} y2={72} stroke="#8C5D2A" strokeWidth={1.6} opacity={0.72} />
              <path d="M -12 72 L 0 92 L 12 72 Z" fill={`url(#hml-brass-${uid})`} />
              <circle cx={0} cy={97} r={3.5} fill="#E6BC72" />
            </g>
          </g>
        );
      })}
    </g>
  );
};

/* ============================================================================
 * 3. DUSK HEART CORRUPTION VEIL (Scene 1: «لو ذهب ذكر الموت عني ساعة فسد قلبي»)
 * ============================================================================ */

export const DuskHeartCorruptionCloud: React.FC<{
  cx: number;
  cy: number;
  /** `0..1` encroachment of dark heedlessness over the living heart */
  corruption: number;
  timeSec: number;
}> = ({ cx, cy, corruption, timeSec }) => {
  const uid = uidClean(useId());
  const c = clamp(corruption, 0, 1);
  if (c <= 0.01) return null;

  const wisps = [
    { ang: -35, dist: 145 * (1 - c * 0.72), rx: 72, ry: 34, rot: -18 },
    { ang: 28, dist: 150 * (1 - c * 0.7), rx: 76, ry: 36, rot: 22 },
    { ang: 150, dist: 140 * (1 - c * 0.74), rx: 68, ry: 32, rot: -12 },
    { ang: -145, dist: 148 * (1 - c * 0.72), rx: 70, ry: 34, rot: 16 },
    { ang: 90, dist: 120 * (1 - c * 0.68), rx: 82, ry: 38, rot: 0 },
  ];

  return (
    <g transform={`translate(${cx}, ${cy})`} pointerEvents="none">
      <defs>
        <radialGradient id={`dhcc-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#120B12" stopOpacity={0.82 * c} />
          <stop offset="62%" stopColor="#261824" stopOpacity={0.48 * c} />
          <stop offset="100%" stopColor="#261824" stopOpacity={0} />
        </radialGradient>
      </defs>

      {wisps.map((w, i) => {
        const rad = (w.ang * Math.PI) / 180;
        const drift = Math.sin(timeSec * 2.2 + i * 1.4) * 7;
        const wx = Math.cos(rad) * w.dist + drift;
        const wy = Math.sin(rad) * w.dist - Math.cos(timeSec * 1.8 + i) * 5;
        return (
          <ellipse
            key={i}
            cx={wx}
            cy={wy}
            rx={w.rx * (0.7 + c * 0.45)}
            ry={w.ry * (0.7 + c * 0.45)}
            transform={`rotate(${w.rot}, ${wx}, ${wy})`}
            fill={`url(#dhcc-${uid})`}
          />
        );
      })}
    </g>
  );
};

/* ============================================================================
 * 4. MOSQUE DHUHR-vs-ASR SUN ARC PARABLE (Scene 3 — 100% Pure Visual, ZERO Text!)
 * Right radiant Noon Zenith Sun (الظهر — accepted) vs Left declining Asr Sun (العصر — waved away!)
 * ============================================================================ */

export const MosquePrayerSunArc: React.FC<{
  cx?: number;
  cy?: number;
  /** `0..1` overall entrance reveal */
  reveal: number;
  /** `0..1` emphasis on Dhuhr zenith sun (right side — "أصلي بكم الظهر") */
  dhuhrHighlight: number;
  /** `0..1` rejection / dimming of Asr declining sun (left side — "ولا أصلي التي تليها / العصر") */
  asrReject: number;
  timeSec: number;
}> = ({ cx = 540, cy = 620, reveal, dhuhrHighlight, asrReject, timeSec }) => {
  const uid = uidClean(useId());
  const rev = clamp(reveal, 0, 1);
  if (rev <= 0.01) return null;

  const dh = clamp(dhuhrHighlight, 0, 1);
  const ar = clamp(asrReject, 0, 1);
  const pulse = 1 + 0.05 * Math.sin(timeSec * 3.4);

  // RTL temporal progression: Right = NOW (Dhuhr Zenith Sun), Left = LATER (Asr Declining Sun)
  const dhuhrX = 118;
  const dhuhrY = -82;
  const asrX = -132 - ar * 18;
  const asrY = -22 + ar * 14;

  return (
    <g transform={`translate(${cx}, ${cy}) scale(${(0.86 + rev * 0.14).toFixed(3)})`} opacity={rev} pointerEvents="none">
      <defs>
        <radialGradient id={`mpsa-dhuhr-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFFDF2" stopOpacity={0.95} />
          <stop offset="42%" stopColor="#FFE18E" stopOpacity={0.62} />
          <stop offset="100%" stopColor="#F5B452" stopOpacity={0} />
        </radialGradient>
        <radialGradient id={`mpsa-asr-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#F5B26B" stopOpacity={0.78 * (1 - ar * 0.58)} />
          <stop offset="55%" stopColor="#C96F44" stopOpacity={0.34 * (1 - ar * 0.55)} />
          <stop offset="100%" stopColor="#C96F44" stopOpacity={0} />
        </radialGradient>
        <linearGradient id={`mpsa-arc-${uid}`} x1="100%" y1="0%" x2="0%" y2="0%">
          <stop offset="0%" stopColor="#FFE9A8" stopOpacity={0.85} />
          <stop offset="52%" stopColor="#E6B66E" stopOpacity={0.55} />
          <stop offset="100%" stopColor="#C8754B" stopOpacity={0.35 * (1 - ar * 0.5)} />
        </linearGradient>
      </defs>

      {/* Graceful celestial celestial sun-path arc spanning Right (Dhuhr) -> Left (Asr) */}
      <path
        d="M 220 26 Q 10 -178 -225 42"
        fill="none"
        stroke={`url(#mpsa-arc-${uid})`}
        strokeWidth={4}
        strokeDasharray="10 8"
      />

      {/* Subtle horizon mosque silhouette baseline under the celestial arc */}
      <line x1={-245} y1={34} x2={245} y2={34} stroke="#E4BE80" strokeWidth={2} opacity={0.38} />

      {/* 1. RIGHT SUN — DHUHR (الظهر: high, radiant, crisp golden confirmation ring) */}
      <g transform={`translate(${dhuhrX}, ${dhuhrY}) scale(${(pulse * (1 + dh * 0.14)).toFixed(3)})`}>
        <circle cx={0} cy={0} r={92} fill={`url(#mpsa-dhuhr-${uid})`} />
        <circle cx={0} cy={0} r={32} fill="#FFF7D6" stroke="#F4C264" strokeWidth={3} />
        {/* 8 delicate radiant noon rays */}
        {Array.from({ length: 8 }).map((_, i) => {
          const ang = (i * Math.PI) / 4 + timeSec * 0.35;
          return (
            <line
              key={i}
              x1={Math.cos(ang) * 40}
              y1={Math.sin(ang) * 40}
              x2={Math.cos(ang) * (54 + dh * 10)}
              y2={Math.sin(ang) * (54 + dh * 10)}
              stroke="#FFE7A0"
              strokeWidth={3.2}
              strokeLinecap="round"
              opacity={0.78 + dh * 0.22}
            />
          );
        })}
        {/* Bright affirming halo ring around Dhuhr */}
        {dh > 0.05 && (
          <circle
            cx={0}
            cy={0}
            r={62 + dh * 8}
            fill="none"
            stroke="#FFF4C9"
            strokeWidth={2.5}
            opacity={dh * 0.72}
          />
        )}
      </g>

      {/* 2. LEFT SUN — ASR (العصر: lower declining amber orb, crossed/pushed aside by hand!) */}
      <g transform={`translate(${asrX}, ${asrY})`} opacity={1 - ar * 0.34}>
        <circle cx={0} cy={0} r={74} fill={`url(#mpsa-asr-${uid})`} />
        <circle
          cx={0}
          cy={0}
          r={26}
          fill={ar > 0.4 ? '#8E6254' : '#F4AE66'}
          stroke="#E59858"
          strokeWidth={2.4}
          opacity={1 - ar * 0.35}
        />
        {/* Painterly organic barrier slash ("no Asr!") appearing smoothly as Imam waves it away */}
        {ar > 0.08 && (
          <g opacity={ar * 0.88}>
            <circle cx={0} cy={0} r={42} fill="none" stroke="#F07556" strokeWidth={4} />
            <line
              x1={-28}
              y1={-28}
              x2={28}
              y2={28}
              stroke="#F07556"
              strokeWidth={4.5}
              strokeLinecap="round"
            />
          </g>
        )}
      </g>
    </g>
  );
};

/* ============================================================================
 * 5. SHATTERING "LONG HOPE" MIRAGE ARC (Scene 4: «وتظن أنك تحيا إلى الصلاة التي تليها؟! نعوذ بالله من طول الأمل!»)
 * A golden mirage bridge of assumed future hours/suns that cracks & crumbles under true gravity!
 * ============================================================================ */

export const ShatteringLongHopeBridge: React.FC<{
  cx?: number;
  cy?: number;
  floorY?: number;
  /** `0..1` shatter progression (`0` = intact mirage bridge, `1` = shattered into falling golden dust) */
  shatter: number;
  localSec: number;
  shatterStartSec: number;
}> = ({ cx = 540, cy = 620, floorY = 1522, shatter, localSec, shatterStartSec }) => {
  const uid = uidClean(useId());
  const sh = clamp(shatter, 0, 1);

  const fragments = [
    { ox: 195, oy: -48, w: 46, h: 12, driftX: 28, delay: 0.0 },
    { ox: 122, oy: -98, w: 54, h: 13, driftX: 16, delay: 0.05 },
    { ox: 42, oy: -124, w: 56, h: 14, driftX: -6, delay: 0.1 },
    { ox: -42, oy: -120, w: 54, h: 14, driftX: -18, delay: 0.14 },
    { ox: -120, oy: -92, w: 50, h: 13, driftX: -28, delay: 0.18 },
    { ox: -190, oy: -42, w: 44, h: 12, driftX: -36, delay: 0.22 },
  ];

  return (
    <g pointerEvents="none">
      <defs>
        <radialGradient id={`slhb-glow-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFE6A2" stopOpacity={0.72 * (1 - sh * 0.78)} />
          <stop offset="60%" stopColor="#E69B56" stopOpacity={0.28 * (1 - sh * 0.8)} />
          <stop offset="100%" stopColor="#E69B56" stopOpacity={0} />
        </radialGradient>
      </defs>

      {/* Distant assumed future sun ("الصلاة التي تليها") fracturing & dissolving into ash */}
      <g transform={`translate(${cx - 190}, ${cy - 42})`} opacity={clamp(1 - sh * 1.15, 0, 1)}>
        <circle cx={0} cy={0} r={86} fill={`url(#slhb-glow-${uid})`} />
        <circle cx={0} cy={0} r={28} fill="#F2B76E" opacity={0.85} />
        {/* Sharp fracture lines slicing the mirage orb right before it crumbles */}
        {sh > 0.05 && (
          <path
            d="M -18 -20 L 2 -4 L -6 10 L 18 22 M 16 -18 L -2 2"
            stroke="#101829"
            strokeWidth={3.5}
            fill="none"
            opacity={clamp(sh * 2.2, 0, 1)}
          />
        )}
      </g>

      {/* Intact glowing mirage arc fading out as fragments break loose */}
      {sh < 0.45 && (
        <path
          d={`M ${cx + 215} ${cy - 20} Q ${cx} ${cy - 220} ${cx - 210} ${cy - 20}`}
          fill="none"
          stroke="#F7CE84"
          strokeWidth={5}
          strokeDasharray="12 8"
          opacity={(1 - sh / 0.45) * 0.78}
        />
      )}

      {/* True Gravity-Drop Shattering Golden Mirage Shards + Drifting Ash Dust */}
      {fragments.map((frag, idx) => {
        const drop = computeGravityDrop({
          localSec,
          startSec: shatterStartSec + frag.delay,
          durationSec: 1.05,
          x: cx + frag.ox,
          startY: cy + frag.oy,
          groundY: floorY - 30,
          driftX: frag.driftX,
          bounces: 1,
          restitution: 0.22,
          initialRotationDeg: idx * 18 - 40,
          restRotationDeg: idx * 35,
        });

        const fadeOut = drop.isActive
          ? clamp(1 - (localSec - (shatterStartSec + frag.delay)) / 1.35, 0, 1)
          : 0.92;

        if (fadeOut <= 0.01) return null;

        return (
          <g
            key={idx}
            transform={`translate(${drop.x.toFixed(1)}, ${drop.y.toFixed(1)}) rotate(${drop.rotationDeg.toFixed(1)})`}
            opacity={fadeOut * (drop.isActive ? 0.95 : 0.78)}
          >
            <polygon
              points={`${-frag.w * 0.5},0 ${-frag.w * 0.15},${-frag.h * 0.55} ${frag.w * 0.5},${-frag.h * 0.1} ${frag.w * 0.25},${frag.h * 0.55}`}
              fill="#F6CA7E"
              stroke="#FFF2CE"
              strokeWidth={1.2}
            />
            {/* Secondary drifting dust motes trailing each falling shard */}
            {drop.isActive && (
              <>
                <circle cx={-14} cy={-18} r={3.2} fill="#FFE9B0" opacity={0.65} />
                <circle cx={16} cy={-26} r={2.4} fill="#E6A962" opacity={0.5} />
              </>
            )}
          </g>
        );
      })}
    </g>
  );
};

/* ============================================================================
 * 6. LIVING EXHALED BREATH VAPOR PARABLE (Scene 5: «إذا خرج نفَسي لا أضمن أن يعود!»)
 * Multi-layered luminous silver-gold breath plume flowing RTL from the Scholar into stillness!
 * ============================================================================ */

export const LivingBreathVapor: React.FC<{
  originX: number;
  originY: number;
  /** `0..1` outward exhale extension RTL (`x` moving left) */
  exhaleProgress: number;
  /** `0..1` fragile hovering doubt/dissolution at the outer tip ("لا أضمن أن يعود") */
  dissolveTip: number;
  timeSec: number;
}> = ({ originX, originY, exhaleProgress, dissolveTip, timeSec }) => {
  const uid = uidClean(useId());
  const ex = clamp(exhaleProgress, 0, 1);
  if (ex <= 0.01) return null;

  const dis = clamp(dissolveTip, 0, 1);
  const reach = 212 * ex;
  const wave1 = Math.sin(timeSec * 2.6) * 12;
  const wave2 = Math.cos(timeSec * 2.1) * 16;

  const p1 = `M 0 0 C ${(-reach * 0.28).toFixed(1)} ${(-12 + wave1 * 0.4).toFixed(1)}, ${(-reach * 0.62).toFixed(1)} ${(16 + wave2 * 0.5).toFixed(1)}, ${(-reach).toFixed(1)} ${(-18 + wave1).toFixed(1)}`;
  const p2 = `M 0 4 C ${(-reach * 0.34).toFixed(1)} ${(14 - wave1 * 0.5).toFixed(1)}, ${(-reach * 0.7).toFixed(1)} ${(-22 + wave2 * 0.4).toFixed(1)}, ${(-reach * 0.92).toFixed(1)} ${(10 - wave2 * 0.7).toFixed(1)}`;
  const p3 = `M 0 -2 C ${(-reach * 0.22).toFixed(1)} ${(-22 + wave2 * 0.3).toFixed(1)}, ${(-reach * 0.55).toFixed(1)} ${(-6 - wave1 * 0.4).toFixed(1)}, ${(-reach * 0.78).toFixed(1)} ${(-32 + wave2 * 0.5).toFixed(1)}`;

  return (
    <g transform={`translate(${originX}, ${originY})`} pointerEvents="none">
      <defs>
        <linearGradient id={`lbv-grad-${uid}`} x1="100%" y1="50%" x2="0%" y2="50%">
          <stop offset="0%" stopColor="#FFF7DC" stopOpacity={0.08} />
          <stop offset="22%" stopColor="#FFF5D6" stopOpacity={0.86 * (1 - dis * 0.25)} />
          <stop offset="68%" stopColor="#BFD9F8" stopOpacity={0.62 * (1 - dis * 0.45)} />
          <stop offset="100%" stopColor="#94BCEF" stopOpacity={0} />
        </linearGradient>
        <radialGradient id={`lbv-halo-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#E6F0FF" stopOpacity={0.34 * ex * (1 - dis * 0.4)} />
          <stop offset="100%" stopColor="#94BCEF" stopOpacity={0} />
        </radialGradient>
      </defs>

      {/* Soft translucent air halo around the breath plume */}
      <ellipse cx={-reach * 0.54} cy={-6} rx={Math.max(24, reach * 0.58)} ry={48} fill={`url(#lbv-halo-${uid})`} />

      {/* 3 layered wispy calligraphic breath currents */}
      <path d={p1} fill="none" stroke={`url(#lbv-grad-${uid})`} strokeWidth={10} strokeLinecap="round" opacity={0.44} />
      <path d={p1} fill="none" stroke={`url(#lbv-grad-${uid})`} strokeWidth={3.6} strokeLinecap="round" opacity={0.92} />
      <path d={p2} fill="none" stroke={`url(#lbv-grad-${uid})`} strokeWidth={2.6} strokeLinecap="round" opacity={0.72} />
      <path d={p3} fill="none" stroke={`url(#lbv-grad-${uid})`} strokeWidth={2.0} strokeLinecap="round" opacity={0.58} />

      {/* Fragile suspended silver-gold motes drifting away at the tip ("لا أضمن أن يعود") */}
      {ex > 0.35 &&
        [0, 1, 2, 3, 4, 5, 6].map((mIdx) => {
          const frac = 0.45 + (mIdx / 6) * 0.65;
          const mx = -reach * frac - dis * (16 + mIdx * 9);
          const my =
            Math.sin(timeSec * 2.2 + mIdx * 1.3) * 18 -
            dis * (14 + (mIdx % 3) * 14) +
            (mIdx % 2 === 0 ? -10 : 12);
          const mAlpha = clamp((ex - 0.3) * 1.4, 0, 1) * (0.78 - dis * (mIdx * 0.08));
          if (mAlpha <= 0.02) return null;
          return (
            <circle
              key={mIdx}
              cx={mx}
              cy={my}
              r={2.4 + (mIdx % 3) * 1.2}
              fill={mIdx % 2 === 0 ? '#FFF6D6' : '#C8E0FF'}
              opacity={mAlpha}
            />
          );
        })}
    </g>
  );
};
