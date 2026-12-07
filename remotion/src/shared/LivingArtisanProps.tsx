import React, { useId } from 'react';

/**
 * Sabeel Studio v7.0 — Living Artisan Visual Props Library (مكتبة الأشكال المتقنة النابضة بالحياة)
 *
 * Crafted to eliminate crude geometric placeholders (flat diamonds, plain circles, stick icons):
 * 100% Zero On-Screen Text, 100% GPU-fast gradient volumetric shading (zero heavy `<feGaussianBlur>`),
 * 100% native FPS-independent `timeSec` choreography (works seamlessly at 30fps!).
 *
 * Components:
 *   1. LivingPulsingHeart    — Sculptural living heart with true `lub-dub` cardiac physics, pulsing veins & 5 states
 *   2. LivingFlame           — Multi-layered swaying organic flame with luminous core & rising ember sparks
 *   3. LivingTearDrop        — Crystal refractive liquid tear/raindrop with caustic bounce & splash ripples
 *   4. SculptedOpenMushaf    — 3D curved open book/Mushaf on optional wooden Rehal with turning page & gold borders (zero text)
 *   5. LivingBalanceScales   — Ornate brass justice scales with chained pans & damped tilt physics
 *   6. SculptedKeyAndLock    — Forged iron padlock + ornate brass key unlocking with keyhole light burst
 *   7. LivingSeedToBlossom   — Organic seed cracking into curved stem, veined leaves & blooming multi-petal flower
 *   8. SculptedCompass       — Brass guidance compass with geometric rose (zero letters) & settling magnetic needle
 */

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

/* ============================================================================
 * 1. LIVING PULSING HEART (القلب النابض بالحياة — نبضة Lub-Dub فسيولوجية حقيقية)
 * ============================================================================ */

export type HeartEmotionalState = 'alive' | 'illuminated' | 'wounded' | 'healing' | 'anxious';

export interface LivingPulsingHeartProps {
  x: number;
  y: number;
  scale?: number;
  /** Emotional / spiritual visual state of the heart */
  state?: HeartEmotionalState;
  /** `'sculpted'` = iconic lush 3D living heart; `'anatomical'` = adds subtle aortic/vessel crown */
  variant?: 'sculpted' | 'anatomical';
  /** Beats per minute (default: 72 alive, 62 illuminated, 54 wounded, 108 anxious) */
  bpm?: number;
  /** Continuous `0..1` healing/awakening blend (used smoothly in `'healing'` or cross-state transitions) */
  vitality?: number;
  /** Render subtle rhythmic ECG/vitality pulse wave behind the heart */
  showVitalWave?: boolean;
  /** Native seconds (preferred in v7.0 @ 30fps) */
  timeSec?: number;
  /** Legacy 60fps frame fallback */
  frame?: number;
}

/**
 * Computes realistic two-stage physiological cardiac rhythm ("Lub-Dub" systole + diastole)
 */
export function computeCardiacPulse(timeSec: number, bpm = 72): {
  beatScale: number;
  veinFlash: number;
  ringProgress: number;
} {
  const period = 60 / Math.max(30, bpm);
  const phase = ((timeSec % period) + period) % period;
  const u = phase / period; // 0..1 within single heartbeat cycle

  // Primary ventricular contraction ("LUB" at u=0.10) + secondary valve echo ("DUB" at u=0.28)
  const lub = Math.exp(-Math.pow((u - 0.1) / 0.048, 2));
  const dub = Math.exp(-Math.pow((u - 0.27) / 0.058, 2)) * 0.58;
  const combined = lub + dub;

  return {
    beatScale: 1 + combined * 0.095,
    veinFlash: clamp(combined, 0, 1),
    ringProgress: u,
  };
}

const HEART_PALETTES: Record<
  HeartEmotionalState,
  {
    highlight: string;
    mid: string;
    deep: string;
    rim: string;
    aura: string;
    vein: string;
    defaultBpm: number;
  }
> = {
  alive: {
    highlight: '#FF7D86',
    mid: '#D9263A',
    deep: '#5C0915',
    rim: '#FFC6BC',
    aura: '#FF5A67',
    vein: '#FFD89E',
    defaultBpm: 72,
  },
  illuminated: {
    highlight: '#FFFDF2',
    mid: '#F5B562',
    deep: '#A14620',
    rim: '#FFFDF5',
    aura: '#FFE49C',
    vein: '#FFFFFF',
    defaultBpm: 64,
  },
  wounded: {
    highlight: '#59424B',
    mid: '#2E1E24',
    deep: '#120A0E',
    rim: '#A37B84',
    aura: '#9C2B3A',
    vein: '#FF7B54',
    defaultBpm: 52,
  },
  healing: {
    highlight: '#FF9888',
    mid: '#CC2F44',
    deep: '#4D111C',
    rim: '#FFE6A8',
    aura: '#FFBE6B',
    vein: '#FFE999',
    defaultBpm: 68,
  },
  anxious: {
    highlight: '#CC5878',
    mid: '#781D3D',
    deep: '#240A1E',
    rim: '#A0B8F0',
    aura: '#8CB6F0',
    vein: '#B0C8FF',
    defaultBpm: 108,
  },
};

export const LivingPulsingHeart: React.FC<LivingPulsingHeartProps> = ({
  x,
  y,
  scale = 1,
  state = 'alive',
  variant = 'sculpted',
  bpm,
  vitality = 1,
  showVitalWave = false,
  timeSec,
  frame = 0,
}) => {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');
  const tSec = timeSec !== undefined ? timeSec : frame / 60;
  const pal = HEART_PALETTES[state];
  const resolvedBpm = bpm ?? pal.defaultBpm;
  const v = clamp(vitality, 0, 1);

  const { beatScale, veinFlash, ringProgress } = computeCardiacPulse(tSec, resolvedBpm);
  const effectiveBeat = 1 + (beatScale - 1) * (0.45 + v * 0.55);
  const anxiousJitterX = state === 'anxious' ? Math.sin(tSec * 42) * 1.6 : 0;
  const anxiousJitterY = state === 'anxious' ? Math.cos(tSec * 37) * 1.2 : 0;

  // Lush, full-bodied sculptural organic heart curve (centered around 0,0, ~140x132 units)
  const heartSilhouette =
    'M 0 -30 C -8 -56, -42 -66, -60 -42 C -78 -18, -70 16, -44 42 C -26 60, -8 74, 0 84 C 8 74, 26 60, 44 42 C 70 16, 78 -18, 60 -42 C 42 -66, 8 -56, 0 -30 Z';

  return (
    <g transform={`translate(${(x + anxiousJitterX).toFixed(1)}, ${(y + anxiousJitterY).toFixed(1)}) scale(${scale})`}>
      <defs>
        {/* Outer atmospheric vitality halo */}
        <radialGradient id={`lh-aura-${uid}`} cx="50%" cy="48%" r="50%">
          <stop offset="0%" stopColor={pal.highlight} stopOpacity={0.55 + veinFlash * 0.25} />
          <stop offset="38%" stopColor={pal.aura} stopOpacity={0.28 + veinFlash * 0.16} />
          <stop offset="100%" stopColor={pal.aura} stopOpacity="0" />
        </radialGradient>

        {/* Rich 3D sculptural body subsurface shading */}
        <radialGradient id={`lh-body-${uid}`} cx="34%" cy="30%" r="72%" fx="30%" fy="26%">
          <stop offset="0%" stopColor={pal.highlight} />
          <stop offset="44%" stopColor={pal.mid} />
          <stop offset="86%" stopColor={pal.deep} />
          <stop offset="100%" stopColor="#1B0509" />
        </radialGradient>

        {/* Soft specular sheen highlight on upper-left chamber */}
        <linearGradient id={`lh-gloss-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.68" />
          <stop offset="55%" stopColor="#FFF5EC" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>

        {/* Inner chamber warm radiance */}
        <radialGradient id={`lh-core-${uid}`} cx="48%" cy="46%" r="50%">
          <stop offset="0%" stopColor="#FFFDF5" stopOpacity={state === 'illuminated' ? 0.92 : 0.42 + veinFlash * 0.34} />
          <stop offset="55%" stopColor={pal.vein} stopOpacity={0.24 + veinFlash * 0.22} />
          <stop offset="100%" stopColor={pal.mid} stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Optional subtle ECG / life-pulse horizon wave */}
      {showVitalWave && (
        <g opacity={0.46 + veinFlash * 0.42}>
          <path
            d="M -210 10 L -102 10 L -82 10 L -70 -14 L -56 22 L -42 -48 L -28 34 L -15 10 L 15 10 L 28 -16 L 40 20 L 54 -40 L 68 28 L 80 10 L 210 10"
            fill="none"
            stroke={pal.vein}
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity="0.32"
          />
          <path
            d="M -210 10 L -102 10 L -82 10 L -70 -14 L -56 22 L -42 -48 L -28 34 L -15 10 L 15 10 L 28 -16 L 40 20 L 54 -40 L 68 28 L 80 10 L 210 10"
            fill="none"
            stroke="#FFF8E2"
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray="120 340"
            strokeDashoffset={-tSec * 240}
          />
        </g>
      )}

      {/* Breathing outer halo + expanding concentric systolic shockwave rings */}
      <circle cx="0" cy="8" r={116 + veinFlash * 28} fill={`url(#lh-aura-${uid})`} />
      <circle
        cx="0"
        cy="8"
        r={58 + ringProgress * 92}
        fill="none"
        stroke={pal.rim}
        strokeWidth={2.4 * (1 - ringProgress)}
        opacity={(1 - ringProgress) * (0.48 + v * 0.32)}
      />
      {state === 'illuminated' && (
        <circle
          cx="0"
          cy="8"
          r={48 + ((ringProgress + 0.5) % 1) * 98}
          fill="none"
          stroke="#FFE49C"
          strokeWidth="1.8"
          opacity={(1 - ((ringProgress + 0.5) % 1)) * 0.55}
        />
      )}

      {/* Main beating cardiac body */}
      <g transform={`rotate(-3) scale(${effectiveBeat.toFixed(4)})`}>
        {/* Optional subtle anatomical arterial vessels arch behind top lobes */}
        {variant === 'anatomical' && (
          <g>
            {/* Ascending aortic arch */}
            <path
              d="M -4 -36 C -6 -68, 12 -86, 28 -74 C 38 -66, 36 -48, 28 -36"
              fill="none"
              stroke={pal.mid}
              strokeWidth="14"
              strokeLinecap="round"
            />
            <path
              d="M -4 -36 C -6 -68, 12 -86, 28 -74"
              fill="none"
              stroke={pal.highlight}
              strokeWidth="4.2"
              strokeLinecap="round"
              opacity="0.65"
            />
            {/* Superior branch vessels */}
            <path d="M 4 -76 L 0 -92 M 16 -78 L 18 -94 M 26 -72 L 34 -85" stroke={pal.deep} strokeWidth="6.5" strokeLinecap="round" />
            <path d="M 4 -76 L 0 -92 M 16 -78 L 18 -94 M 26 -72 L 34 -85" stroke={pal.mid} strokeWidth="3.5" strokeLinecap="round" />
            {/* Left pulmonary curve */}
            <path
              d="M -24 -46 C -34 -68, -48 -72, -56 -64"
              fill="none"
              stroke={pal.deep}
              strokeWidth="11"
              strokeLinecap="round"
            />
          </g>
        )}

        {/* Base 3D shaded sculptural heart */}
        <path
          d={heartSilhouette}
          fill={`url(#lh-body-${uid})`}
          stroke={pal.rim}
          strokeOpacity={0.55 + veinFlash * 0.25}
          strokeWidth="2.2"
        />

        {/* Deep lower-right ambient shadow contour for crisp 3D volume */}
        <path
          d="M 56 -32 C 68 -8, 60 20, 36 44 C 20 58, 6 70, 0 79 C 16 64, 44 40, 56 8 C 63 -10, 62 -22, 56 -32 Z"
          fill="#180307"
          opacity="0.38"
        />

        {/* Warm inner glowing chamber core */}
        <ellipse cx="-2" cy="8" rx={42 + veinFlash * 6} ry={38 + veinFlash * 5} fill={`url(#lh-core-${uid})`} />

        {/* Pulsing luminous organic coronary veins (brighten on every lub-dub beat!) */}
        <g
          fill="none"
          stroke={pal.vein}
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity={state === 'wounded' ? 0.25 : 0.34 + veinFlash * 0.56}
        >
          {/* Main left anterior descending trunk */}
          <path d="M -2 -26 C -8 -6, -12 18, -4 48 C -2 58, 0 66, 0 74" strokeWidth={2.5 + veinFlash * 1.1} />
          {/* Left chamber tributaries */}
          <path d="M -8 -4 C -24 2, -38 10, -48 22" strokeWidth={1.9 + veinFlash * 0.7} />
          <path d="M -10 18 C -22 24, -30 32, -34 42" strokeWidth={1.6 + veinFlash * 0.6} />
          <path d="M -26 6 C -34 -4, -44 -10, -52 -10" strokeWidth={1.4 + veinFlash * 0.5} />
          {/* Right chamber tributaries */}
          <path d="M 2 -16 C 18 -6, 34 4, 46 18" strokeWidth={1.9 + veinFlash * 0.7} />
          <path d="M 18 -4 C 28 -14, 40 -18, 50 -16" strokeWidth={1.5 + veinFlash * 0.5} />
          <path d="M -4 34 C 12 32, 24 38, 32 46" strokeWidth={1.5 + veinFlash * 0.5} />
        </g>

        {/* Wounded / Healing golden Kintsugi fissures */}
        {(state === 'wounded' || state === 'healing') && (
          <g fill="none" strokeLinecap="round" strokeLinejoin="round">
            <path
              d="M -38 -28 L -18 -8 L -28 12 L -6 32 L -12 56"
              stroke={state === 'healing' ? '#FFE49C' : '#12080B'}
              strokeWidth={state === 'healing' ? 3.2 : 4.2}
              opacity={state === 'healing' ? 0.85 : 0.92}
            />
            <path
              d="M -38 -28 L -18 -8 L -28 12 L -6 32 L -12 56"
              stroke={state === 'healing' ? '#FFFFFF' : '#FF6B4A'}
              strokeWidth={state === 'healing' ? 1.6 : 1.5}
              opacity={state === 'healing' ? 0.9 : 0.65 + veinFlash * 0.3}
            />
            <path
              d="M 36 -22 L 20 -2 L 30 16 L 10 38"
              stroke={state === 'healing' ? '#FFE49C' : '#12080B'}
              strokeWidth={state === 'healing' ? 2.6 : 3.4}
              opacity="0.88"
            />
            <path
              d="M 36 -22 L 20 -2 L 30 16 L 10 38"
              stroke={state === 'healing' ? '#FFFFFF' : '#FF6B4A'}
              strokeWidth="1.3"
              opacity={0.7 + veinFlash * 0.25}
            />
          </g>
        )}

        {/* Anxious state: subtle cool tension arcs wrapping edges */}
        {state === 'anxious' && (
          <g fill="none" stroke="#8CB6F0" strokeWidth="2.2" strokeLinecap="round" opacity={0.45 + veinFlash * 0.35}>
            <path d="M -78 -14 C -84 4, -76 26, -62 42" strokeDasharray="8 6" />
            <path d="M 78 -14 C 84 4, 76 26, 62 42" strokeDasharray="8 6" />
          </g>
        )}

        {/* Sculpted wet-gloss specular highlight on upper-left lobe */}
        <path
          d="M -46 -38 C -34 -50, -18 -46, -14 -34 C -24 -34, -36 -26, -44 -10 C -50 -20, -52 -30, -46 -38 Z"
          fill={`url(#lh-gloss-${uid})`}
        />
        {/* Tiny secondary jewel specular dot on right lobe */}
        <ellipse cx="32" cy="-34" rx="10" ry="5.5" transform="rotate(24 32 -34)" fill="#FFFFFF" opacity="0.26" />
      </g>
    </g>
  );
};

/* ============================================================================
 * 2. LIVING FLAME (الشعلة الحية المتوهجة مع الشرر الصاعد)
 * ============================================================================ */

export interface LivingFlameProps {
  x: number;
  y: number;
  scale?: number;
  intensity?: number;
  wind?: number;
  timeSec?: number;
  frame?: number;
}

export const LivingFlame: React.FC<LivingFlameProps> = ({
  x,
  y,
  scale = 1,
  intensity = 1,
  wind = 0,
  timeSec,
  frame = 0,
}) => {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');
  const tSec = timeSec !== undefined ? timeSec : frame / 60;
  const p = clamp(intensity, 0, 1.4);
  if (p <= 0.02) return null;

  const sway1 = Math.sin(tSec * 7.8) * 6 + Math.cos(tSec * 12.2) * 2.8 + wind * 14;
  const sway2 = Math.cos(tSec * 9.4 + 0.8) * 4.5 + wind * 8;
  const stretch = 0.94 + Math.sin(tSec * 11.2) * 0.08;

  return (
    <g transform={`translate(${x}, ${y}) scale(${(scale * p).toFixed(3)})`}>
      <defs>
        <radialGradient id={`lf-glow-${uid}`} cx="50%" cy="62%" r="50%">
          <stop offset="0%" stopColor="#FFF5C8" stopOpacity="0.62" />
          <stop offset="42%" stopColor="#FF9B3D" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#E64B22" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`lf-outer-${uid}`} x1="50%" y1="0%" x2="50%" y2="100%">
          <stop offset="0%" stopColor="#FF5424" />
          <stop offset="52%" stopColor="#FF9C36" />
          <stop offset="100%" stopColor="#FFE17D" />
        </linearGradient>
        <linearGradient id={`lf-inner-${uid}`} x1="50%" y1="0%" x2="50%" y2="100%">
          <stop offset="0%" stopColor="#FFF6B8" />
          <stop offset="70%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#B8DCFF" />
        </linearGradient>
      </defs>

      <circle cx="0" cy="-34" r={96 * stretch} fill={`url(#lf-glow-${uid})`} />

      {/* Outer crimson-amber dancing tongue */}
      <path
        d={`M 0 0 C -34 -4, -38 -42, -16 -68 C -6 -82, ${(-4 + sway1 * 0.5).toFixed(1)} -96, ${sway1.toFixed(1)} ${(-118 * stretch).toFixed(1)} C ${(14 + sway1 * 0.45).toFixed(1)} -94, 24 -76, 30 -52 C 38 -24, 28 -2, 0 0 Z`}
        fill={`url(#lf-outer-${uid})`}
      />

      {/* Mid golden flame tongue */}
      <path
        d={`M 0 -3 C -21 -5, -24 -34, -10 -56 C -3 -68, ${(sway2 * 0.6).toFixed(1)} -78, ${sway2.toFixed(1)} ${(-88 * stretch).toFixed(1)} C ${(10 + sway2 * 0.5).toFixed(1)} -70, 22 -44, 18 -18 C 15 -6, 8 -3, 0 -3 Z`}
        fill="#FFE484"
        opacity="0.92"
      />

      {/* White-hot core teardrop */}
      <path
        d={`M 0 -6 C -10 -8, -12 -24, -4 -38 C 0 -46, ${(sway2 * 0.35).toFixed(1)} -52, ${(sway2 * 0.45).toFixed(1)} ${(-56 * stretch).toFixed(1)} C 8 -42, 12 -22, 8 -10 C 6 -7, 3 -6, 0 -6 Z`}
        fill={`url(#lf-inner-${uid})`}
      />

      {/* Rising glowing ember sparks */}
      {[0, 1, 2, 3, 4].map((i) => {
        const life = (tSec * (0.65 + i * 0.13) + i * 0.21) % 1;
        const ex = Math.sin(tSec * 4 + i * 2.3) * (10 + life * 22) + wind * life * 34;
        const ey = -58 - life * 96;
        return (
          <circle
            key={i}
            cx={ex}
            cy={ey}
            r={(1 - life) * (2.6 + (i % 2) * 1.2)}
            fill={i % 2 === 0 ? '#FFF4C4' : '#FF9A44'}
            opacity={(1 - life) * 0.9}
          />
        );
      })}
    </g>
  );
};

/* ============================================================================
 * 3. LIVING TEAR / RAINDROP (الدمعة النقية / قطرة المطر الحية مع انكسار الضوء)
 * ============================================================================ */

export interface LivingTearDropProps {
  x: number;
  y: number;
  scale?: number;
  /** `0..1` ripple splash expansion after hitting floor/surface */
  splashProgress?: number;
  tint?: string;
  timeSec?: number;
  frame?: number;
}

export const LivingTearDrop: React.FC<LivingTearDropProps> = ({
  x,
  y,
  scale = 1,
  splashProgress = 0,
  tint = '#B8E0FF',
  timeSec,
  frame = 0,
}) => {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');
  const tSec = timeSec !== undefined ? timeSec : frame / 60;
  const sp = clamp(splashProgress, 0, 1);
  const wobbleX = 1 + Math.sin(tSec * 9.5) * 0.035;
  const wobbleY = 1 / wobbleX;

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      <defs>
        <radialGradient id={`lt-body-${uid}`} cx="38%" cy="62%" r="60%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.88" />
          <stop offset="45%" stopColor={tint} stopOpacity="0.62" />
          <stop offset="88%" stopColor="#4678A8" stopOpacity="0.72" />
          <stop offset="100%" stopColor="#1B3654" stopOpacity="0.82" />
        </radialGradient>
        <radialGradient id={`lt-caustic-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
          <stop offset="55%" stopColor={tint} stopOpacity="0.35" />
          <stop offset="100%" stopColor={tint} stopOpacity="0" />
        </radialGradient>
      </defs>

      {sp < 0.15 && (
        <g transform={`scale(${wobbleX.toFixed(3)}, ${wobbleY.toFixed(3)})`} opacity={1 - sp / 0.15}>
          {/* Soft crystal halo */}
          <circle cx="0" cy="8" r="46" fill={`url(#lt-caustic-${uid})`} opacity="0.45" />
          {/* Refractive teardrop silhouette */}
          <path
            d="M 0 -46 C 8 -26, 28 -4, 28 16 C 28 33, 15.5 44, 0 44 C -15.5 44, -28 33, -28 16 C -28 -4, -8 -26, 0 -46 Z"
            fill={`url(#lt-body-${uid})`}
            stroke="#E8F6FF"
            strokeWidth="1.8"
            strokeOpacity="0.82"
          />
          {/* Bottom internal caustic light bounce */}
          <ellipse cx="4" cy="30" rx="14" ry="7" fill={`url(#lt-caustic-${uid})`} />
          {/* Sharp curved glass specular crescent */}
          <path
            d="M -14 2 C -18 14, -14 26, -6 32"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="4.2"
            strokeLinecap="round"
            opacity="0.88"
          />
          <circle cx="-13" cy="-8" r="2.6" fill="#FFFFFF" opacity="0.92" />
        </g>
      )}

      {/* Concentric water impact ripples */}
      {sp > 0.02 && (
        <g>
          {[0, 0.25, 0.5].map((lag, idx) => {
            const rp = clamp((sp - lag) / (1 - lag), 0, 1);
            if (rp <= 0) return null;
            return (
              <ellipse
                key={idx}
                cx="0"
                cy="42"
                rx={14 + rp * (96 - idx * 14)}
                ry={5 + rp * (24 - idx * 3)}
                fill="none"
                stroke={idx === 0 ? '#FFFFFF' : tint}
                strokeWidth={2.6 * (1 - rp)}
                opacity={(1 - rp) * 0.85}
              />
            );
          })}
        </g>
      )}
    </g>
  );
};

/* ============================================================================
 * 4. SCULPTED OPEN MUSHAF / BOOK (المصحف / الكتاب المفتوح المتقن — بدون أي نص!)
 * ============================================================================ */

export interface SculptedOpenMushafProps {
  x: number;
  y: number;
  scale?: number;
  /** `0..1` gentle page-turning sweep animation */
  pageTurn?: number;
  /**
   * Book reading & page-turn direction:
   * - `'rtl'` (default — Arabic Mushaf): forward turn lifts the **left** page (`-92`) over to the **right** (`+92`).
   * - `'ltr'`: forward turn lifts the right page (`+92`) over to the left (`-92`).
   */
  readingDirection?: 'rtl' | 'ltr';
  /** `0..1` warm serene radiance rising from the open pages */
  glowIntensity?: number;
  showStand?: boolean;
  timeSec?: number;
  frame?: number;
}

/**
 * Pure geometry helper for Mushaf/book page-turning leaf X tip.
 * In an Arabic RTL Mushaf, advancing to the next page sweeps LEFT (`-leafSpan`) -> RIGHT (`+leafSpan`).
 */
export function computeMushafPageTurnX(
  pageTurn: number,
  readingDirection: 'rtl' | 'ltr' = 'rtl',
  leafSpan = 92
): number {
  const turn = clamp(pageTurn, 0, 1);
  const sign = readingDirection === 'ltr' ? 1 : -1;
  return sign * Math.cos(Math.PI * turn) * leafSpan;
}

export const SculptedOpenMushaf: React.FC<SculptedOpenMushafProps> = ({
  x,
  y,
  scale = 1,
  pageTurn = 0,
  readingDirection = 'rtl',
  glowIntensity = 0.85,
  showStand = true,
  timeSec,
  frame = 0,
}) => {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');
  const tSec = timeSec !== undefined ? timeSec : frame / 60;
  const turn = clamp(pageTurn, 0, 1);
  const turnAng = Math.PI * turn;
  const leafTipX = computeMushafPageTurnX(turn, readingDirection, 92);
  const leafLiftY = -Math.sin(turnAng) * 44;

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      <defs>
        <radialGradient id={`bk-glow-${uid}`} cx="50%" cy="60%" r="55%">
          <stop offset="0%" stopColor="#FFFDF4" stopOpacity={0.58 * glowIntensity} />
          <stop offset="48%" stopColor="#FFE08A" stopOpacity={0.24 * glowIntensity} />
          <stop offset="100%" stopColor="#BA855E" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`bk-pageL-${uid}`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#EFE3CE" />
          <stop offset="78%" stopColor="#FBF6EC" />
          <stop offset="100%" stopColor="#D6C3A8" />
        </linearGradient>
        <linearGradient id={`bk-pageR-${uid}`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#D6C3A8" />
          <stop offset="22%" stopColor="#FBF6EC" />
          <stop offset="100%" stopColor="#EDE0C9" />
        </linearGradient>
      </defs>

      {glowIntensity > 0.02 && <ellipse cx="0" cy="-34" rx="165" ry="125" fill={`url(#bk-glow-${uid})`} />}

      {/* Carved wooden Rehal stand (رحل خشبي تراثي) */}
      {showStand && (
        <g>
          <path d="M -92 14 L -32 48 L -78 96 L -54 96 L 0 54 L 54 96 L 78 96 L 32 48 L 92 14 L 78 6 L 0 38 L -78 6 Z" fill="#4A2C19" stroke="#BA855E" strokeWidth="2.2" />
          <path d="M -26 48 L 0 34 L 26 48 L 0 60 Z" fill="#2E1A0E" stroke="#D49A6A" strokeWidth="1.6" />
        </g>
      )}

      {/* Rich embossed emerald-bronze leather outer cover */}
      <path
        d="M -116 10 Q -58 26 0 22 Q 58 26 116 10 L 108 24 Q 56 38 0 32 Q -56 38 -108 24 Z"
        fill="#24382C"
        stroke="#D4A662"
        strokeWidth="2.4"
      />

      {/* Layered page stack thickness */}
      <path d="M -108 6 Q -54 20 0 16 Q 54 20 108 6 L 106 16 Q 54 28 0 22 Q -54 28 -106 16 Z" fill="#D4C2A6" />

      {/* Curved Left & Right Parchment Pages */}
      <path d="M 0 14 C -26 -2, -72 -8, -106 4 L -96 -62 C -64 -72, -22 -66, 0 -48 Z" fill={`url(#bk-pageL-${uid})`} stroke="#C4A67C" strokeWidth="1.6" />
      <path d="M 0 14 C 26 -2, 72 -8, 106 4 L 96 -62 C 64 -72, 22 -66, 0 -48 Z" fill={`url(#bk-pageR-${uid})`} stroke="#C4A67C" strokeWidth="1.6" />

      {/* Ornamental Golden Illumination Borders (Pure Geometric Frame — ZERO Text!) */}
      <path d="M -12 -42 C -32 -54, -62 -58, -84 -50 L -91 -4 C -64 -12, -32 -8, -12 4 Z" fill="none" stroke="#C8934A" strokeWidth="1.6" opacity="0.72" />
      <path d="M 12 -42 C 32 -54, 62 -58, 84 -50 L 91 -4 C 64 -12, 32 -8, 12 4 Z" fill="none" stroke="#C8934A" strokeWidth="1.6" opacity="0.72" />
      {/* Subtle ornamental line bands & medallion rosettes (zero letters!) */}
      {[-36, -24, -12].map((ly, idx) => (
        <g key={idx} opacity="0.34" stroke="#9E7442" strokeWidth="2.2" strokeLinecap="round">
          <path d={`M -78 ${ly} Q -48 ${ly - 4} -22 ${ly + 3}`} fill="none" />
          <path d={`M 22 ${ly + 3} Q 48 ${ly - 4} 78 ${ly}`} fill="none" />
        </g>
      ))}
      <circle cx="-50" cy="-54" r="4" fill="#D8A458" opacity="0.75" />
      <circle cx="50" cy="-54" r="4" fill="#D8A458" opacity="0.75" />

      {/* Animated turning leaf mid-air */}
      {turn > 0.02 && turn < 0.98 && (
        <path
          d={`M 0 14 Q ${(leafTipX * 0.5).toFixed(1)} ${(leafLiftY * 0.65).toFixed(1)} ${leafTipX.toFixed(1)} ${(4 + leafLiftY * 0.45).toFixed(1)} L ${(leafTipX * 0.92).toFixed(1)} ${(-58 + leafLiftY).toFixed(1)} Q ${(leafTipX * 0.45).toFixed(1)} ${(-64 + leafLiftY * 0.85).toFixed(1)} 0 -48 Z`}
          fill="#FFFBF2"
          stroke="#D4B282"
          strokeWidth="1.6"
        />
      )}

      {/* Rising golden dust motes of tranquility */}
      {glowIntensity > 0.1 &&
        [0, 1, 2, 3, 4].map((i) => {
          const p = (tSec * 0.35 + i * 0.2) % 1;
          const mx = (i - 2) * 32 + Math.sin(tSec * 2 + i) * 10;
          const my = -32 - p * 92;
          return (
            <circle
              key={i}
              cx={mx}
              cy={my}
              r={2.5 * (1 - p * 0.5)}
              fill="#FFF4CC"
              opacity={Math.sin(p * Math.PI) * 0.85 * glowIntensity}
            />
          );
        })}
    </g>
  );
};

/* ============================================================================
 * 5. LIVING BALANCE SCALES (ميزان العدل والحق المتقن)
 * ============================================================================ */

export interface LivingBalanceScalesProps {
  x: number;
  y: number;
  scale?: number;
  /** Beam tilt in degrees (`-22` = left heavier, `0` = balanced, `+22` = right heavier) */
  tiltDeg?: number;
  /** Optional luminous orb resting in the left/right pan */
  lightPan?: 'none' | 'left' | 'right' | 'both';
  timeSec?: number;
  frame?: number;
}

export const LivingBalanceScales: React.FC<LivingBalanceScalesProps> = ({
  x,
  y,
  scale = 1,
  tiltDeg = 0,
  lightPan = 'right',
  timeSec,
  frame = 0,
}) => {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');
  const tSec = timeSec !== undefined ? timeSec : frame / 60;
  const microOsc = Math.sin(tSec * 2.2) * 1.4;
  const deg = clamp(tiltDeg + microOsc, -25, 25);
  const rad = (deg * Math.PI) / 180;

  const armLen = 104;
  const lx = -Math.cos(rad) * armLen;
  const ly = -94 - Math.sin(rad) * armLen;
  const rx = Math.cos(rad) * armLen;
  const ry = -94 + Math.sin(rad) * armLen;

  const renderPan = (px: number, py: number, hasLight: boolean) => (
    <g transform={`translate(${px.toFixed(1)}, ${py.toFixed(1)})`}>
      {/* Triple brass chains */}
      <line x1="0" y1="0" x2="-34" y2="74" stroke="#D4A46A" strokeWidth="1.8" />
      <line x1="0" y1="0" x2="34" y2="74" stroke="#D4A46A" strokeWidth="1.8" />
      <line x1="0" y1="0" x2="0" y2="78" stroke="#BA855E" strokeWidth="1.4" opacity="0.7" />
      {/* Hammered brass pan bowl */}
      <path d="M -38 74 Q 0 98 38 74 Z" fill={`url(#sc-brass-${uid})`} stroke="#FFE49C" strokeWidth="1.8" />
      <ellipse cx="0" cy="74" rx="38" ry="6" fill="#5A3A20" stroke="#E6C9A8" strokeWidth="1.5" />
      {/* Optional radiant truth orb inside pan */}
      {hasLight && (
        <g>
          <circle cx="0" cy="58" r="34" fill={`url(#sc-light-${uid})`} />
          <circle cx="0" cy="60" r="13" fill="#FFFDF4" />
        </g>
      )}
    </g>
  );

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      <defs>
        <linearGradient id={`sc-brass-${uid}`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#855834" />
          <stop offset="45%" stopColor="#F0CB8B" />
          <stop offset="100%" stopColor="#7C502E" />
        </linearGradient>
        <radialGradient id={`sc-light-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
          <stop offset="45%" stopColor="#FFE08A" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#FFE08A" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Stepped pedestal base */}
      <path d="M -56 122 L 56 122 L 42 106 L -42 106 Z" fill={`url(#sc-brass-${uid})`} stroke="#FFE49C" strokeWidth="1.6" />
      <rect x="-32" y="96" width="64" height="10" rx="4" fill="#6E4728" stroke="#D4A46A" strokeWidth="1.4" />

      {/* Carved central pillar & finial */}
      <path d="M -9 96 L -5 -96 L 5 -96 L 9 96 Z" fill={`url(#sc-brass-${uid})`} />
      <circle cx="0" cy="-94" r="11" fill="#F2CF91" stroke="#6E4728" strokeWidth="2.2" />
      <path d="M 0 -132 C 8 -118, 8 -108, 0 -104 C -8 -108, -8 -118, 0 -132 Z" fill="#FFE49C" />

      {/* Tilting sculpted crossbeam */}
      <g transform={`translate(0, -94) rotate(${deg.toFixed(2)})`}>
        <path
          d="M -112 0 Q -56 -12 0 -4 Q 56 -12 112 0 Q 56 6 0 4 Q -56 6 -112 0 Z"
          fill={`url(#sc-brass-${uid})`}
          stroke="#FFE49C"
          strokeWidth="1.6"
        />
        <circle cx="-104" cy="0" r="5" fill="#FFE49C" />
        <circle cx="104" cy="0" r="5" fill="#FFE49C" />
      </g>

      {/* Gravity-aligned vertical hanging pans */}
      {renderPan(lx, ly, lightPan === 'left' || lightPan === 'both')}
      {renderPan(rx, ry, lightPan === 'right' || lightPan === 'both')}
    </g>
  );
};

/* ============================================================================
 * 6. SCULPTED KEY & PADLOCK (المفتاح والقفل الحديدي المتقن — فتح الأبواب والفرج)
 * ============================================================================ */

export interface SculptedKeyAndLockProps {
  x: number;
  y: number;
  scale?: number;
  /** `0` = locked shut, `0.5` = key inserted & turning, `1` = shackle popped open & golden burst! */
  unlockProgress: number;
  timeSec?: number;
  frame?: number;
}

export const SculptedKeyAndLock: React.FC<SculptedKeyAndLockProps> = ({
  x,
  y,
  scale = 1,
  unlockProgress,
}) => {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');
  const u = clamp(unlockProgress, 0, 1);
  const shackleLift = clamp((u - 0.55) / 0.45, 0, 1);
  const keyApproach = clamp(u / 0.45, 0, 1);
  const keyTurn = clamp((u - 0.38) / 0.32, 0, 1);

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      <defs>
        <radialGradient id={`lk-burst-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFFDF5" stopOpacity={0.9 * shackleLift} />
          <stop offset="45%" stopColor="#FFE08A" stopOpacity={0.42 * shackleLift} />
          <stop offset="100%" stopColor="#FFE08A" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`lk-iron-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#4F4952" />
          <stop offset="50%" stopColor="#262228" />
          <stop offset="100%" stopColor="#121014" />
        </linearGradient>
      </defs>

      {shackleLift > 0.02 && <circle cx="0" cy="18" r={115 * shackleLift} fill={`url(#lk-burst-${uid})`} />}

      {/* Heavy forged steel U-shackle lifting & rotating open */}
      <g transform={`translate(0, ${(-shackleLift * 28).toFixed(1)}) rotate(${(shackleLift * 14).toFixed(1)}, -34, -22)`}>
        <path
          d="M -34 -22 L -34 -68 C -34 -102, 34 -102, 34 -68 L 34 -22"
          fill="none"
          stroke="#7A7580"
          strokeWidth="16"
          strokeLinecap="round"
        />
        <path
          d="M -34 -22 L -34 -68 C -34 -102, 34 -102, 34 -68 L 34 -22"
          fill="none"
          stroke="#C2BDC9"
          strokeWidth="4"
          strokeLinecap="round"
          opacity="0.55"
        />
      </g>

      {/* Forged iron padlock body with brass rivets */}
      <rect x="-58" y="-26" width="116" height="96" rx="16" fill={`url(#lk-iron-${uid})`} stroke="#8C7B6B" strokeWidth="2.8" />
      <rect x="-48" y="-16" width="96" height="76" rx="10" fill="none" stroke="#BA855E" strokeWidth="1.4" opacity="0.45" />
      {[
        [-40, -8],
        [40, -8],
        [-40, 52],
        [40, 52],
      ].map(([rx, ry], idx) => (
        <circle key={idx} cx={rx} cy={ry} r="3.5" fill="#BA855E" />
      ))}

      {/* Keyhole emitting warm golden light as lock releases */}
      <circle cx="0" cy="12" r="11" fill={shackleLift > 0.1 ? '#FFE49C' : '#0B090C'} stroke="#C49A6A" strokeWidth="1.8" />
      <path d="M -5 18 L 5 18 L 8 42 L -8 42 Z" fill={shackleLift > 0.1 ? '#FFE49C' : '#0B090C'} />

      {/* Ornate Arabesque Brass Key sliding & turning into keyhole */}
      <g
        transform={`translate(${((1 - keyApproach) * 95).toFixed(1)}, 22) rotate(${(-24 + keyTurn * 24).toFixed(1)})`}
        opacity={0.96}
      >
        <circle cx="54" cy="0" r="18" fill="none" stroke="#FFE08A" strokeWidth="6" />
        <circle cx="54" cy="0" r="8" fill="none" stroke="#BA855E" strokeWidth="2.2" />
        <rect x="-10" y="-3.5" width="48" height="7" rx="3" fill="#F0C674" stroke="#85582A" strokeWidth="1.2" />
        <path d="M -4 3.5 L -4 16 L 3 16 L 3 10 L 10 10 L 10 16 L 16 16 L 16 3.5 Z" fill="#F0C674" />
      </g>
    </g>
  );
};

/* ============================================================================
 * 7. LIVING SEED TO BLOSSOM (البذرة النابتة والزهرة المتفتحة)
 * ============================================================================ */

export interface LivingSeedToBlossomProps {
  x: number;
  groundY: number;
  /** `0` = resting seed in soil, `0.4` = sprouting stem & veined leaves, `1` = full luminous blooming blossom */
  growth: number;
  scale?: number;
  petalColor?: string;
  timeSec?: number;
  frame?: number;
}

export const LivingSeedToBlossom: React.FC<LivingSeedToBlossomProps> = ({
  x,
  groundY,
  growth,
  scale = 1,
  petalColor = '#FFE49C',
  timeSec,
  frame = 0,
}) => {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');
  const tSec = timeSec !== undefined ? timeSec : frame / 60;
  const g = clamp(growth, 0, 1);
  const stemP = clamp((g - 0.08) / 0.48, 0, 1);
  const leafP = clamp((g - 0.3) / 0.35, 0, 1);
  const bloomP = clamp((g - 0.52) / 0.48, 0, 1);
  const sway = Math.sin(tSec * 2.1) * 6 * stemP;

  const topX = sway;
  const topY = -18 - stemP * 142;

  return (
    <g transform={`translate(${x}, ${groundY}) scale(${scale})`}>
      <defs>
        <radialGradient id={`sb-glow-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFFDF4" stopOpacity={0.75 * bloomP} />
          <stop offset="48%" stopColor={petalColor} stopOpacity={0.34 * bloomP} />
          <stop offset="100%" stopColor={petalColor} stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Rich organic soil mound */}
      <path d="M -68 6 Q -34 -18 0 -14 Q 34 -18 68 6 Z" fill="#3B2518" stroke="#6E472D" strokeWidth="1.8" />
      {/* Cracked seed shell */}
      <ellipse cx="0" cy="-10" rx="14" ry="9" fill="#8C5A34" stroke="#D4A06A" strokeWidth="1.6" />

      {/* Growing curved organic stem */}
      {stemP > 0.02 && (
        <path
          d={`M 0 -12 Q ${(-16 + sway * 0.4).toFixed(1)} ${(-12 - stemP * 74).toFixed(1)} ${topX.toFixed(1)} ${topY.toFixed(1)}`}
          fill="none"
          stroke="#4EC99B"
          strokeWidth={5.5 - stemP * 1.2}
          strokeLinecap="round"
        />
      )}

      {/* Symmetrical veined leaves */}
      {leafP > 0.02 && (
        <g>
          <g transform={`translate(${(-7 + sway * 0.45).toFixed(1)}, ${(-74 * stemP).toFixed(1)}) rotate(-38) scale(${leafP.toFixed(3)})`}>
            <path d="M 0 0 C -14 -24, -42 -26, -54 -6 C -40 12, -16 14, 0 0 Z" fill="#46B88D" stroke="#8CE4C2" strokeWidth="1.3" />
            <path d="M -2 -1 Q -26 -8 -48 -6" fill="none" stroke="#B8F6DE" strokeWidth="1.4" opacity="0.7" />
          </g>
          <g transform={`translate(${(5 + sway * 0.55).toFixed(1)}, ${(-98 * stemP).toFixed(1)}) rotate(34) scale(${(leafP * 0.92).toFixed(3)})`}>
            <path d="M 0 0 C 14 -24, 42 -26, 54 -6 C 40 12, 16 14, 0 0 Z" fill="#54CC9E" stroke="#96ECD0" strokeWidth="1.3" />
            <path d="M 2 -1 Q 26 -8 48 -6" fill="none" stroke="#C8FBE8" strokeWidth="1.4" opacity="0.7" />
          </g>
        </g>
      )}

      {/* Multi-layered blooming luminous flower */}
      {bloomP > 0.02 && (
        <g transform={`translate(${topX.toFixed(1)}, ${topY.toFixed(1)})`}>
          <circle cx="0" cy="0" r={82 * bloomP} fill={`url(#sb-glow-${uid})`} />
          {Array.from({ length: 8 }).map((_, i) => {
            const ang = (i * 45) + sway * 0.4;
            return (
              <g key={i} transform={`rotate(${ang}) scale(${bloomP.toFixed(3)})`}>
                <path
                  d="M 0 0 C -13 -16, -12 -38, 0 -46 C 12 -38, 13 -16, 0 0 Z"
                  fill={i % 2 === 0 ? petalColor : '#FFF4D4'}
                  stroke="#E6B268"
                  strokeWidth="1.2"
                  opacity="0.92"
                />
              </g>
            );
          })}
          <circle cx="0" cy="0" r={11 * bloomP} fill="#FFFDF5" stroke="#E0A048" strokeWidth="2.2" />
        </g>
      )}
    </g>
  );
};

/* ============================================================================
 * 8. SCULPTED GUIDANCE COMPASS (البوصلة المضيئة — الهداية والاستقامة بلا أحرف)
 * ============================================================================ */

export interface SculptedCompassProps {
  x: number;
  y: number;
  scale?: number;
  /** `0` = confused spinning/trembling needle, `1` = firmly locked onto True Guidance (top) */
  lockProgress: number;
  targetAngleDeg?: number;
  timeSec?: number;
  frame?: number;
}

export const SculptedCompass: React.FC<SculptedCompassProps> = ({
  x,
  y,
  scale = 1,
  lockProgress,
  targetAngleDeg = 0,
  timeSec,
  frame = 0,
}) => {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');
  const tSec = timeSec !== undefined ? timeSec : frame / 60;
  const lk = clamp(lockProgress, 0, 1);

  const wobble = (1 - lk) * (Math.sin(tSec * 6.5) * 68 + Math.cos(tSec * 11.2) * 28);
  const needleDeg = targetAngleDeg + wobble;

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      <defs>
        <linearGradient id={`cp-bezel-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFE6A8" />
          <stop offset="50%" stopColor="#BA855E" />
          <stop offset="100%" stopColor="#5C3B22" />
        </linearGradient>
        <radialGradient id={`cp-dial-${uid}`} cx="45%" cy="40%" r="60%">
          <stop offset="0%" stopColor="#26211E" />
          <stop offset="100%" stopColor="#0E0B0A" />
        </radialGradient>
      </defs>

      {/* Top brass ring loop */}
      <circle cx="0" cy="-98" r="14" fill="none" stroke={`url(#cp-bezel-${uid})`} strokeWidth="5.5" />

      {/* Outer machined brass case */}
      <circle cx="0" cy="0" r="88" fill={`url(#cp-bezel-${uid})`} />
      <circle cx="0" cy="0" r="76" fill={`url(#cp-dial-${uid})`} stroke="#E6C9A8" strokeWidth="2" />

      {/* Geometric degree tick marks (ZERO letters!) */}
      {Array.from({ length: 16 }).map((_, i) => {
        const a = (i * 22.5 * Math.PI) / 180;
        const isMajor = i % 4 === 0;
        const r1 = isMajor ? 58 : 66;
        const r2 = 73;
        return (
          <line
            key={i}
            x1={(Math.sin(a) * r1).toFixed(1)}
            y1={(-Math.cos(a) * r1).toFixed(1)}
            x2={(Math.sin(a) * r2).toFixed(1)}
            y2={(-Math.cos(a) * r2).toFixed(1)}
            stroke={isMajor ? '#FFE49C' : '#9C846B'}
            strokeWidth={isMajor ? 2.8 : 1.4}
            strokeLinecap="round"
          />
        );
      })}

      {/* 8-pointed recessed geometric compass rose */}
      <path d="M 0 -46 L 8 -8 L 46 0 L 8 8 L 0 46 L -8 8 L -46 0 L -8 -8 Z" fill="#BA855E" opacity="0.24" />

      {/* True Guidance star marker at top */}
      <polygon points="0,-68 6,-56 0,-59 -6,-56" fill="#FFE49C" opacity={0.55 + lk * 0.45} />

      {/* Sculpted rotating magnetic needle */}
      <g transform={`rotate(${needleDeg.toFixed(1)})`}>
        {/* North/Guidance luminous golden-crimson tip */}
        <polygon points="0,-58 9,0 0,-6 -9,0" fill="#FFE49C" stroke="#FFFDF5" strokeWidth="1" />
        {/* South counterweight tail */}
        <polygon points="0,52 8,0 0,6 -8,0" fill="#5A4B42" stroke="#9E8672" strokeWidth="1" />
        <circle cx="0" cy="0" r="7.5" fill="#FFE49C" stroke="#3D2616" strokeWidth="2.2" />
      </g>

      {/* Curved glass crystal reflection arc */}
      <path d="M -52 -32 A 64 64 0 0 1 28 -56" fill="none" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" opacity="0.22" />
    </g>
  );
};
