import React, { useId } from 'react';
import { Easing } from 'remotion';
import { PropGroundShadow, computeBallisticArc, computeGravityDrop } from '../../../shared';

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

function uidClean(raw: string): string {
  return raw.replace(/[^a-zA-Z0-9]/g, '');
}

export function smoothStep(t: number, a: number, b: number): number {
  return Easing.inOut(Easing.cubic)(clamp((t - a) / Math.max(0.01, b - a), 0, 1));
}

/* ============================================================================
 * 1. GROUNDING FADE & CARVED STONE PLINTH
 * ============================================================================ */

export const SubtleBottomGroundingFade: React.FC<{
  floorY?: number;
  topColor?: string;
  bottomColor?: string;
  opacity?: number;
}> = ({
  floorY = 1380,
  topColor = '#140F0B',
  bottomColor = '#080605',
  opacity = 0.86,
}) => {
  const id = `sbg-${uidClean(useId())}`;
  return (
    <g pointerEvents="none">
      <defs>
        <linearGradient id={id} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={topColor} stopOpacity={0} />
          <stop offset="22%" stopColor={topColor} stopOpacity={opacity * 0.52} />
          <stop offset="56%" stopColor={bottomColor} stopOpacity={opacity * 0.88} />
          <stop offset="100%" stopColor={bottomColor} stopOpacity={0.98} />
        </linearGradient>
      </defs>
      <rect x={-180} y={floorY - 22} width={1440} height={1920 - floorY + 260} fill={`url(#${id})`} />
    </g>
  );
};

export const CarvedTravertinePlinth: React.FC<{
  x: number;
  floorY: number;
  width?: number;
  height?: number;
  tone?: 'warm' | 'basalt';
}> = ({ x, floorY, width = 186, height = 148, tone = 'warm' }) => {
  const hw = width / 2;
  const topY = floorY - height;
  const isWarm = tone === 'warm';
  return (
    <g pointerEvents="none">
      <PropGroundShadow cx={x} cy={floorY + 3} rx={hw + 26} ry={12} opacity={0.58} />
      {/* Plinth shaft */}
      <rect
        x={x - hw * 0.84}
        y={topY + 20}
        width={width * 0.84}
        height={height - 34}
        fill={isWarm ? '#3B2C20' : '#1E2028'}
        stroke={isWarm ? '#9C7856' : '#454A59'}
        strokeWidth={2}
      />
      {/* Recessed geometric panel */}
      <rect
        x={x - hw * 0.56}
        y={topY + 36}
        width={width * 0.56}
        height={Math.max(24, height - 66)}
        rx={3}
        fill={isWarm ? '#2B1F16' : '#14161D'}
        stroke={isWarm ? '#C49A74' : '#585F73'}
        strokeWidth={1.4}
        opacity={0.72}
      />
      {/* Top capstone */}
      <rect
        x={x - hw}
        y={topY}
        width={width}
        height={22}
        rx={4}
        fill={isWarm ? '#5A4330' : '#2C2F3A'}
        stroke={isWarm ? '#E6C9A8' : '#747B8F'}
        strokeWidth={2}
      />
      {/* Base trim */}
      <rect
        x={x - hw * 0.94}
        y={floorY - 16}
        width={width * 0.94}
        height={16}
        rx={3}
        fill={isWarm ? '#4A3626' : '#232630'}
      />
    </g>
  );
};

/* ============================================================================
 * 2. SCENE 1 & 6: MATTE OVER-EAR HEADPHONES (سماعات الرأس — بدون نص)
 * ============================================================================ */

export const OverEarHeadphones: React.FC<{
  x: number;
  y: number;
  scale?: number;
  dimProgress?: number;
  rotateDeg?: number;
  showShadow?: boolean;
}> = ({ x, y, scale = 1, dimProgress = 0, rotateDeg = 0, showShadow = true }) => {
  const uid = uidClean(useId());
  const d = clamp(dimProgress, 0, 1);
  const rimCol = d > 0.5 ? '#545B6E' : '#8C96AD';

  return (
    <g transform={`translate(${x}, ${y}) rotate(${rotateDeg}) scale(${scale})`} pointerEvents="none">
      <defs>
        <linearGradient id={`hp-band-${uid}`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#1B1E26" />
          <stop offset="50%" stopColor="#3D4354" />
          <stop offset="100%" stopColor="#181A22" />
        </linearGradient>
      </defs>
      {showShadow && <PropGroundShadow cx={0} cy={42} rx={52} ry={10} opacity={0.55} />}

      <g opacity={1 - d * 0.42}>
        {/* Curved headband */}
        <path
          d="M -38 8 C -42 -48, 42 -48, 38 8"
          fill="none"
          stroke={`url(#hp-band-${uid})`}
          strokeWidth={11}
          strokeLinecap="round"
        />
        <path
          d="M -33 2 C -36 -40, 36 -40, 33 2"
          fill="none"
          stroke={rimCol}
          strokeWidth={2}
          opacity={0.48}
        />
        {/* Left & right padded matte earcups */}
        <rect x={-48} y={-2} width={22} height={42} rx={10} fill="#181B22" stroke={rimCol} strokeWidth={2} />
        <rect x={-30} y={2} width={8} height={34} rx={4} fill="#2A2F3B" />
        <rect x={26} y={-2} width={22} height={42} rx={10} fill="#181B22" stroke={rimCol} strokeWidth={2} />
        <rect x={22} y={2} width={8} height={34} rx={4} fill="#2A2F3B" />
        {/* Subtle dim bronze accent dots on earcup backs */}
        <circle cx={-39} cy={19} r={4} fill="#6E5540" opacity={0.7 - d * 0.3} />
        <circle cx={39} cy={19} r={4} fill="#6E5540" opacity={0.7 - d * 0.3} />
      </g>
    </g>
  );
};

/* ============================================================================
 * 3. SCENE 2: FOUR CHASTE SYMBOLIC PROPS FOR THE HADITH ALCOVES (RTL 1 -> 4)
 * 100% modest, dignified symbolism:
 *   1. BrokenBondRingProp  (الحِرَ — cracked gold covenant seal behind iron bars)
 *   2. DrapedSilkFabricProp (الحريرَ — flowing burgundy silk drape slipping off stone)
 *   3. TiltedGobletProp     (الخمرَ — tipped bronze goblet + dark shadow spill)
 *   4. ShadowedLuteProp     (المعازف — antique wooden oud/lute + crimson tension arcs)
 * ============================================================================ */

export const BrokenBondRingProp: React.FC<{
  x: number;
  y: number;
  lit: number;
}> = ({ x, y, lit }) => {
  const op = 0.25 + clamp(lit, 0, 1) * 0.75;
  return (
    <g transform={`translate(${x}, ${y})`} opacity={op} pointerEvents="none">
      {/* Subtle iron sanctuary barrier lattice behind */}
      <g stroke="#3E3634" strokeWidth={3} opacity={0.62}>
        <line x1={-32} y1={-95} x2={-32} y2={0} />
        <line x1={0} y1={-105} x2={0} y2={0} />
        <line x1={32} y1={-95} x2={32} y2={0} />
      </g>
      {/* Fractured golden covenant ring (left & right halves split apart) */}
      <g transform={`translate(${(-lit * 7).toFixed(1)}, 0) rotate(${(-lit * 10).toFixed(1)})`}>
        <path
          d="M -2 -76 A 30 30 0 1 0 -2 -16"
          fill="none"
          stroke="#D4A46A"
          strokeWidth={7}
          strokeLinecap="round"
        />
      </g>
      <g transform={`translate(${(lit * 7).toFixed(1)}, 0) rotate(${(lit * 10).toFixed(1)})`}>
        <path
          d="M 4 -76 A 30 30 0 1 1 4 -16"
          fill="none"
          stroke="#9E6E42"
          strokeWidth={7}
          strokeLinecap="round"
        />
      </g>
    </g>
  );
};

export const DrapedSilkFabricProp: React.FC<{
  x: number;
  y: number;
  lit: number;
  timeSec: number;
}> = ({ x, y, lit, timeSec }) => {
  const uid = uidClean(useId());
  const op = 0.26 + clamp(lit, 0, 1) * 0.74;
  const slip = lit * 16 + Math.sin(timeSec * 2.2) * 3;

  return (
    <g transform={`translate(${x}, ${y})`} opacity={op} pointerEvents="none">
      <defs>
        <linearGradient id={`silk-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#9C2D3C" />
          <stop offset="48%" stopColor="#6E1826" />
          <stop offset="100%" stopColor="#3B0B14" />
        </linearGradient>
      </defs>
      {/* Draped rich burgundy silk ribbon slipping over stone shelf */}
      <path
        d={`M -34 -78 C -10 -94, 24 -90, 38 -62 C 44 -36, 26 -14, 34 ${(24 + slip).toFixed(1)} C 12 ${(34 + slip).toFixed(1)}, -8 ${(18 + slip).toFixed(1)}, -22 ${(30 + slip).toFixed(1)} C -28 -8, -42 -42, -34 -78 Z`}
        fill={`url(#silk-${uid})`}
        stroke="#C96472"
        strokeWidth={1.8}
      />
      {/* Silky specular fold sheen */}
      <path
        d={`M -16 -72 C -4 -52, 8 -22, 6 ${(16 + slip * 0.7).toFixed(1)}`}
        fill="none"
        stroke="#F0A8B0"
        strokeWidth={2.6}
        strokeLinecap="round"
        opacity={0.45}
      />
    </g>
  );
};

export const TiltedGobletProp: React.FC<{
  x: number;
  y: number;
  lit: number;
}> = ({ x, y, lit }) => {
  const op = 0.25 + clamp(lit, 0, 1) * 0.75;
  const tilt = 38 + lit * 34;

  return (
    <g transform={`translate(${x}, ${y})`} opacity={op} pointerEvents="none">
      {/* Dark shadow spill pool spreading across the shelf */}
      <ellipse cx={-12} cy={4} rx={16 + lit * 36} ry={5 + lit * 4} fill="#2B090E" opacity={0.85} />
      <g transform={`translate(14, -14) rotate(${(-tilt).toFixed(1)})`}>
        {/* Antique bronze goblet */}
        <path
          d="M -20 -54 L 20 -54 C 22 -24, 10 -12, 4 -8 L 4 14 L 18 20 L -18 20 L -4 14 L -4 -8 C -10 -12, -22 -24, -20 -54 Z"
          fill="#4A3222"
          stroke="#C49A74"
          strokeWidth={2}
        />
        <ellipse cx={0} cy={-54} rx={20} ry={5} fill="#24090D" stroke="#BA855E" strokeWidth={1.6} />
      </g>
    </g>
  );
};

export const ShadowedLuteProp: React.FC<{
  x: number;
  y: number;
  scale?: number;
  lit: number;
  timeSec: number;
}> = ({ x, y, scale = 1, lit, timeSec }) => {
  const uid = uidClean(useId());
  const l = clamp(lit, 0, 1);
  const pulse = 0.55 + 0.45 * Math.sin(timeSec * 6.5);

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`} opacity={0.3 + l * 0.7} pointerEvents="none">
      <defs>
        <radialGradient id={`lute-g-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FF6B63" stopOpacity={0.32 * l} />
          <stop offset="60%" stopColor="#7A0E1C" stopOpacity={0.12 * l} />
          <stop offset="100%" stopColor="#7A0E1C" stopOpacity={0} />
        </radialGradient>
      </defs>

      {/* Subtle crimson-shadow warning harmonic rings radiating off the lute */}
      {l > 0.15 && (
        <g>
          <circle cx={0} cy={-62} r={88} fill={`url(#lute-g-${uid})`} />
          {[0, 1].map((i) => {
            const u = (timeSec * 0.9 + i * 0.5) % 1;
            return (
              <circle
                key={i}
                cx={0}
                cy={-56}
                r={36 + u * 54}
                fill="none"
                stroke="#FF6B63"
                strokeWidth={2.2 * (1 - u)}
                opacity={(1 - u) * l * 0.55}
              />
            );
          })}
        </g>
      )}

      {/* Sculpted matte dark-walnut antique Oud / Lute silhouette */}
      <g transform="rotate(-14 0 -40)">
        {/* Pear-shaped wooden soundbox */}
        <path
          d="M 0 -10 C -34 -10, -42 -42, -30 -70 C -22 -88, -10 -100, -6 -112 L 6 -112 C 10 -100, 22 -88, 30 -70 C 42 -42, 34 -10, 0 -10 Z"
          fill="#261812"
          stroke={l > 0.35 ? '#D48A6A' : '#6E503E'}
          strokeWidth={2.4}
        />
        {/* Neck & angled pegbox */}
        <rect x={-5.5} y={-172} width={11} height={62} rx={2} fill="#1C120E" stroke="#7A5A46" strokeWidth={1.6} />
        <path d="M -5.5 -172 L 16 -196 L 24 -188 L 5.5 -168 Z" fill="#18100C" stroke="#8C674A" strokeWidth={1.5} />
        {/* Rosette soundhole */}
        <circle cx={0} cy={-54} r={12} fill="#100A08" stroke="#9C7552" strokeWidth={1.6} />
        {/* Bridge & subtle taut strings */}
        <rect x={-16} y={-28} width={32} height={4} rx={1.5} fill="#5A3D2B" />
        {[-3, 0, 3].map((sx) => (
          <line
            key={sx}
            x1={sx}
            y1={-168}
            x2={sx * 1.8}
            y2={-28}
            stroke="#E6C9A8"
            strokeWidth={0.9}
            opacity={0.42 + pulse * 0.22 * l}
          />
        ))}
      </g>
    </g>
  );
};

/* ============================================================================
 * 4. SCENE 3: ACOUSTIC EAVES SHOCKWAVES («تضرب على رؤوسهم القيان» — 100% Modest!)
 * Heavy downward-pulsing acoustic pressure arcs from overhead storm cornice.
 * ============================================================================ */

export const AcousticEavesPulse: React.FC<{
  cx: number;
  topY: number;
  timeSec: number;
  rms: number;
  intensity?: number;
}> = ({ cx, topY, timeSec, rms, intensity = 1 }) => {
  const op = clamp(intensity, 0, 1);
  if (op <= 0.02) return null;

  return (
    <g pointerEvents="none" opacity={op}>
      {[0, 1, 2, 3].map((i) => {
        const u = (timeSec * 0.85 + i * 0.25) % 1;
        const r = 110 + u * 440;
        const alpha = Math.sin(u * Math.PI) * (0.34 + rms * 0.34) * (1 - u * 0.4);
        return (
          <path
            key={i}
            d={`M ${(cx - r).toFixed(1)} ${topY} A ${r.toFixed(1)} ${(r * 0.62).toFixed(1)} 0 0 0 ${(cx + r).toFixed(1)} ${topY}`}
            fill="none"
            stroke={i % 2 === 0 ? '#D96B52' : '#7CAEFF'}
            strokeWidth={3.2 * (1 - u * 0.55)}
            opacity={alpha}
          />
        );
      })}
    </g>
  );
};

/* ============================================================================
 * 5. SCENE 4: CRACKED DIGNITY MONOLITH («فيصبحون وقد مسخوا...» — Dignified Symbol!)
 * Upright stone stele that cracks and drops its carved crown with real ballistic
 * gravity & bounce physics (`computeBallisticArc` + `computeGravityDrop`).
 * ============================================================================ */

export const CrackedDignityMonolith: React.FC<{
  x: number;
  floorY: number;
  localSec: number;
  crackProgress: number;
  shatterStartSec: number;
}> = ({ x, floorY, localSec, crackProgress, shatterStartSec }) => {
  const uid = uidClean(useId());
  const cp = clamp(crackProgress, 0, 1);
  const broken = localSec >= shatterStartSec;

  // Falling fractured crown stone chunk (real parabolic arc + bounce!)
  const crownDrop = computeBallisticArc({
    localSec,
    startSec: shatterStartSec,
    flightDurationSec: 0.62,
    startX: x,
    startY: floorY - 385,
    landX: x - 118,
    groundY: floorY - 12,
    arcHeightPx: 34,
    bounces: 2,
    restitution: 0.32,
    bounceDriftPx: -34,
    spinDegPerSec: -165,
    initialRotationDeg: 0,
    restRotationDeg: -72,
  });

  // Secondary tumbling basalt rubble shards
  const shards = [
    { ox: -36, dx: -72, delay: 0.04, sz: 11, sy: floorY - 340 },
    { ox: 28, dx: 64, delay: 0.08, sz: 9.5, sy: floorY - 355 },
    { ox: -14, dx: -44, delay: 0.14, sz: 7.5, sy: floorY - 310 },
    { ox: 42, dx: 82, delay: 0.18, sz: 8.5, sy: floorY - 325 },
  ];

  return (
    <g pointerEvents="none">
      <defs>
        <linearGradient id={`mon-body-${uid}`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#1B1D24" />
          <stop offset="52%" stopColor="#323540" />
          <stop offset="100%" stopColor="#181A20" />
        </linearGradient>
      </defs>

      <PropGroundShadow cx={x} cy={floorY + 2} rx={88} ry={14} opacity={0.65} />

      {/* Lower intact basalt monolith shaft (with jagged fracture top once shattered) */}
      <path
        d={`M ${x - 66} ${floorY} L ${x - 56} ${floorY - 310} L ${x - 24} ${floorY - 332} L ${x + 8} ${floorY - 302} L ${x + 34} ${floorY - 328} L ${x + 56} ${floorY - 306} L ${x + 66} ${floorY} Z`}
        fill={`url(#mon-body-${uid})`}
        stroke="#4D5160"
        strokeWidth={2.2}
      />

      {/* Glowing faint crimson ember seam running along fracture line */}
      {cp > 0.05 && (
        <polyline
          points={`${x - 54},${floorY - 310} ${x - 24},${floorY - 332} ${x + 8},${floorY - 302} ${x + 34},${floorY - 328} ${x + 54},${floorY - 306}`}
          fill="none"
          stroke={broken ? '#9E2B30' : '#D94A44'}
          strokeWidth={3.2}
          opacity={broken ? 0.52 : cp * 0.9}
        />
      )}

      {/* Upper carved stepped rectangular architectural capital (clean solemn stone block — zero accidental organic shape!) */}
      <g
        transform={`translate(${crownDrop.x.toFixed(1)}, ${crownDrop.y.toFixed(1)}) rotate(${crownDrop.rotationDeg.toFixed(1)}) scale(${crownDrop.scaleX.toFixed(3)}, ${crownDrop.scaleY.toFixed(3)})`}
      >
        {/* Main fractured rectangular stone block matching shaft seam */}
        <path
          d="M -56 75 L -54 -44 L 54 -44 L 56 79 L 34 57 L 8 83 L -24 53 Z"
          fill={`url(#mon-body-${uid})`}
          stroke="#72788A"
          strokeWidth={2.2}
        />
        {/* Stepped cornice crown cap */}
        <rect x={-64} y={-62} width={128} height={18} rx={3} fill="#3A3E4C" stroke="#858C9E" strokeWidth={2} />
        <rect x={-48} y={-76} width={96} height={14} rx={2} fill="#2A2D38" stroke="#6E7485" strokeWidth={1.6} />
        {/* Carved recessed geometric diamond seal on stele face */}
        <polygon points="0,-24 18,4 0,32 -18,4" fill="none" stroke="#B0B6C7" strokeWidth={2} opacity={0.62} />
      </g>

      {/* Contact shadow under fallen crown after impact */}
      {crownDrop.hasImpacted && (
        <PropGroundShadow cx={crownDrop.x} cy={floorY + 4} rx={58} ry={10} opacity={0.55} />
      )}

      {/* Falling fractured rubble shards with real gravity & bounce */}
      {shards.map((s, idx) => {
        const drop = computeGravityDrop({
          localSec,
          startSec: shatterStartSec + s.delay,
          durationSec: 0.48 + idx * 0.05,
          x: x + s.ox,
          driftX: s.dx,
          startY: s.sy,
          groundY: floorY,
          bounces: 2,
          restitution: 0.34,
          restRotationDeg: (idx % 2 === 0 ? 1 : -1) * 45,
        });
        if (!drop.isActive) return null;
        return (
          <polygon
            key={idx}
            points={`${-s.sz},${-s.sz * 0.5} ${s.sz * 0.8},${-s.sz * 0.8} ${s.sz},${s.sz * 0.6} ${-s.sz * 0.6},${s.sz}`}
            transform={`translate(${drop.x.toFixed(1)}, ${(drop.y - s.sz * 0.5).toFixed(1)}) rotate(${drop.rotationDeg.toFixed(1)})`}
            fill="#3B3E4A"
            stroke="#6C7182"
            strokeWidth={1.2}
          />
        );
      })}
    </g>
  );
};

/* ============================================================================
 * 6. SCENE 6: ARTISAN SOLID WOODEN DUFF («الدُّفّ المُصمَت — بدون شخاليل!»)
 * Features:
 *  - Rich walnut solid continuous frame with zero slits/cutouts once jingles fall
 *  - Taut natural matte cream-parchment skin with subtle edge tacks
 *  - Animated temporary warning brass jingles that PHYSICALLY DETACH & FALL off
 *    via `computeGravityDrop` right on «اللي ما فيهوش شخاليل»!
 *  - 360° golden verification light trace gliding around the smooth solid wooden rim
 *    right on «اللي هو مُصمَت ده»!
 * ============================================================================ */

export const ArtisanSolidDuff: React.FC<{
  x: number;
  y: number;
  scale?: number;
  localSec: number;
  /** Scene-local time when the jingles briefly appear as a contrast */
  jingleShowStartSec?: number;
  /** Scene-local time when the jingles detach & fall off via gravity («اللي ما فيهوش شخاليل») */
  jingleDropSec?: number;
  /** `0..1` 360° golden highlight trace gliding around the uninterrupted solid wooden rim («مُصمَت») */
  rimTraceProgress?: number;
  /** Floor/table Y for falling jingles to bounce on */
  tableBounceY?: number;
  glowIntensity?: number;
}> = ({
  x,
  y,
  scale = 1,
  localSec,
  jingleShowStartSec = 5.4,
  jingleDropSec = 7.2,
  rimTraceProgress = 0,
  tableBounceY = 1265,
  glowIntensity = 0.85,
}) => {
  const uid = uidClean(useId());
  const g = clamp(glowIntensity, 0, 1);
  const trace = clamp(rimTraceProgress, 0, 1);

  const jingleAngles = [-145, -105, -65, -25, 25, 65, 105, 145];
  const jingleIntro = smoothStep(localSec, jingleShowStartSec, jingleShowStartSec + 0.45);
  const rimCircumference = 2 * Math.PI * 124;

  return (
    <g pointerEvents="none">
      {/* Grounded contact shadow on walnut tabletop */}
      <PropGroundShadow cx={x} cy={y + 132 * scale} rx={118 * scale} ry={18 * scale} opacity={0.62} />

      <g transform={`translate(${x}, ${y}) scale(${scale})`}>
        <defs>
          <radialGradient id={`duff-halo-${uid}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFF5D6" stopOpacity={0.34 * g} />
            <stop offset="55%" stopColor="#E6BA7A" stopOpacity={0.14 * g} />
            <stop offset="100%" stopColor="#E6BA7A" stopOpacity={0} />
          </radialGradient>
          {/* Natural matte parchment skin shading */}
          <radialGradient id={`duff-skin-${uid}`} cx="42%" cy="36%" r="64%">
            <stop offset="0%" stopColor="#FBF4E6" />
            <stop offset="58%" stopColor="#EFE1C8" />
            <stop offset="88%" stopColor="#D6BE9B" />
            <stop offset="100%" stopColor="#B89B75" />
          </radialGradient>
          {/* Solid continuous dark walnut circular frame */}
          <linearGradient id={`duff-wood-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#6E492D" />
            <stop offset="45%" stopColor="#422918" />
            <stop offset="100%" stopColor="#24150C" />
          </linearGradient>
        </defs>

        {/* Warm golden spotlight aura behind the Duff */}
        {g > 0.04 && <circle cx={0} cy={0} r={186} fill={`url(#duff-halo-${uid})`} />}

        {/* 3D Side depth thickness of the completely SOLID uninterrupted circular walnut wooden rim */}
        <ellipse cx={10} cy={4} rx={126} ry={126} fill="#1E1109" stroke="#5E3E26" strokeWidth={3} />
        <circle cx={0} cy={0} r={126} fill={`url(#duff-wood-${uid})`} stroke="#A67A52" strokeWidth={3.5} />

        {/* Subtle hand-crafted wood-grain curved sheen along outer rim */}
        <path
          d="M -112 -46 A 121 121 0 0 1 68 -100"
          fill="none"
          stroke="#D4A674"
          strokeWidth={3.5}
          strokeLinecap="round"
          opacity={0.42}
        />

        {/* Taut matte ivory-cream natural skin surface */}
        <circle cx={0} cy={0} r={108} fill={`url(#duff-skin-${uid})`} stroke="#7A5234" strokeWidth={4} />

        {/* Subtle concentric inner ring tone where wood meets skin */}
        <circle cx={0} cy={0} r={101} fill="none" stroke="#9C7A56" strokeWidth={1.6} opacity={0.42} />

        {/* Small flush brass-headed upholstery tacks around solid wooden frame perimeter */}
        {Array.from({ length: 16 }).map((_, i) => {
          const a = (i / 16) * Math.PI * 2;
          return (
            <circle
              key={i}
              cx={(Math.cos(a) * 116).toFixed(1)}
              cy={(Math.sin(a) * 116).toFixed(1)}
              r={2.2}
              fill="#D4A46A"
              opacity={0.72}
            />
          );
        })}

        {/* 360° Golden Light-Trace verifying 100% SOLID, uninterrupted smooth wooden rim («اللي هو مُصمَت ده!») */}
        {trace > 0.01 && (
          <g>
            <circle
              cx={0}
              cy={0}
              r={124}
              fill="none"
              stroke="#FFE49C"
              strokeWidth={6}
              strokeLinecap="round"
              strokeDasharray={rimCircumference}
              strokeDashoffset={rimCircumference * (1 - trace)}
              transform="rotate(-90)"
              opacity={0.85}
            />
            {/* Leading luminous bead gliding around the solid rim */}
            {trace < 0.99 && (
              <circle
                cx={(Math.cos(trace * Math.PI * 2 - Math.PI / 2) * 124).toFixed(1)}
                cy={(Math.sin(trace * Math.PI * 2 - Math.PI / 2) * 124).toFixed(1)}
                r={9}
                fill="#FFFDF5"
                opacity={0.92}
              />
            )}
          </g>
        )}
      </g>

      {/* Contrast Brass Tambourine Jingles: briefly appear, then DETACH & FALL off with gravity («اللي ما فيهوش شخاليل!») */}
      {jingleIntro > 0.02 &&
        jingleAngles.map((deg, idx) => {
          const rad = (deg * Math.PI) / 180;
          const startX = x + Math.cos(rad) * 136 * scale;
          const startY = y + Math.sin(rad) * 136 * scale;
          const drop = computeGravityDrop({
            localSec,
            startSec: jingleDropSec + idx * 0.03,
            durationSec: 0.44,
            x: startX,
            driftX: Math.cos(rad) * 72,
            startY,
            groundY: tableBounceY,
            bounces: 2,
            restitution: 0.36,
            initialRotationDeg: deg,
            restRotationDeg: deg + 120,
          });
          const fadeOut = clamp(1 - (localSec - (jingleDropSec + 1.05)) / 0.55, 0, 1);
          const alpha = jingleIntro * fadeOut;
          if (alpha <= 0.02) return null;

          const px = drop.isActive ? drop.x : startX;
          const py = drop.isActive ? drop.y : startY;
          const rot = drop.isActive ? drop.rotationDeg : deg;

          return (
            <g
              key={idx}
              transform={`translate(${px.toFixed(1)}, ${py.toFixed(1)}) rotate(${rot.toFixed(1)}) scale(${scale})`}
              opacity={alpha * 0.88}
            >
              {/* Pair of miniature brass tambourine jingle discs */}
              <ellipse cx={0} cy={-4} rx={13} ry={5} fill="#C9A258" stroke="#5A421C" strokeWidth={1.6} />
              <ellipse cx={0} cy={4} rx={13} ry={5} fill="#A6803C" stroke="#4A3414" strokeWidth={1.6} />
              {!drop.isActive && (
                /* Subtle crimson X-strike pulse right before detachment */
                <circle cx={0} cy={0} r={18} fill="none" stroke="#FF6B63" strokeWidth={1.8} opacity={0.55} />
              )}
            </g>
          );
        })}
    </g>
  );
};

/* ============================================================================
 * 7. SCENE 6: SHADOWED FORBIDDEN INSTRUMENTS GROUP (LEFT SIDE OF TABLE)
 * Dim shadowed headphones + curved oud resting on the left half of the table.
 * ============================================================================ */

export const ShadowedInstrumentsTableGroup: React.FC<{
  x: number;
  y: number;
  fadeAwayProgress: number;
  timeSec: number;
}> = ({ x, y, fadeAwayProgress, timeSec }) => {
  const f = clamp(fadeAwayProgress, 0, 1);
  const shiftX = -f * 46;
  const op = clamp(1 - f * 0.62, 0.34, 1);

  return (
    <g transform={`translate(${(x + shiftX).toFixed(1)}, ${y})`} opacity={op} pointerEvents="none">
      <ShadowedLuteProp x={-32} y={42} scale={0.96} lit={Math.max(0.32, 0.92 - f * 0.58)} timeSec={timeSec} />
      <OverEarHeadphones x={66} y={-4} scale={0.92} dimProgress={0.12 + f * 0.55} rotateDeg={-8} />
    </g>
  );
};

/* ============================================================================
 * 8. SCENE 7: CLEAR GLASS CUP OF STILL WATER (كوب ماء ساكن يرتجف برنّة الهاتف!)
 * ============================================================================ */

export const WaterGlassProp: React.FC<{
  x: number;
  y: number;
  scale?: number;
  rippleIntensity: number;
  timeSec: number;
}> = ({ x, y, scale = 1, rippleIntensity, timeSec }) => {
  const uid = uidClean(useId());
  const r = clamp(rippleIntensity, 0, 1);
  const waveY = Math.sin(timeSec * 24) * 2.2 * r;

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`} pointerEvents="none">
      <defs>
        <linearGradient id={`wg-liq-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#E6F4FF" stopOpacity={0.54} />
          <stop offset="100%" stopColor="#8CB6D9" stopOpacity={0.32} />
        </linearGradient>
      </defs>
      <PropGroundShadow cx={0} cy={4} rx={24} ry={6} opacity={0.48} />
      {/* Tapered clear tumbler silhouette */}
      <path
        d="M -18 -46 L -14 0 Q 0 6 14 0 L 18 -46 Z"
        fill="rgba(255, 248, 236, 0.14)"
        stroke="#D8C8B4"
        strokeWidth={2}
      />
      {/* Water fill */}
      <path
        d={`M -16 ${(-28 + waveY).toFixed(1)} L -13 -1 Q 0 4 13 -1 L 16 ${(-28 - waveY).toFixed(1)} Z`}
        fill={`url(#wg-liq-${uid})`}
      />
      {/* Water meniscus ellipse + tiny vibration ripple rings when phone buzzes */}
      <ellipse cx={0} cy={-28} rx={16} ry={4.2} fill="#FFFDF4" opacity={0.46} />
      {r > 0.05 &&
        [0, 1].map((i) => {
          const u = (timeSec * 3.2 + i * 0.5) % 1;
          return (
            <ellipse
              key={i}
              cx={0}
              cy={-28}
              rx={4 + u * 12}
              ry={1.2 + u * 3}
              fill="none"
              stroke="#FFF8E2"
              strokeWidth={1.4}
              opacity={(1 - u) * r * 0.85}
            />
          );
        })}
      {/* Crisp vertical glass reflection highlight */}
      <line x1={-11} y1={-40} x2={-9} y2={-6} stroke="#FFFFFF" strokeWidth={2.4} strokeLinecap="round" opacity={0.45} />
      <ellipse cx={0} cy={-46} rx={18} ry={4.5} fill="none" stroke="#F6EFE4" strokeWidth={1.6} opacity={0.72} />
    </g>
  );
};
