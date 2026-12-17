import React, { useId } from 'react';
import { PropGroundShadow, WaterRippleMirror, computeGravityDrop } from '../../../shared';
import { COMEDY_PALETTES } from '../config';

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
}> = ({ floorY = 1492, color = '#0D0A09' }) => {
  const uid = uidClean(useId());
  return (
    <g pointerEvents="none">
      <defs>
        <linearGradient id={`csbgf-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={color} stopOpacity={0} />
          <stop offset="56%" stopColor={color} stopOpacity={0.56} />
          <stop offset="100%" stopColor={color} stopOpacity={0.95} />
        </linearGradient>
      </defs>
      <rect x={-260} y={floorY + 34} width={1600} height={460} fill={`url(#csbgf-${uid})`} />
    </g>
  );
};

/* ============================================================================
 * SCENE 1 PROPS — GROOM BOUQUET, SALON ARMCHAIR, COFFEE TABLE & ASTRONAUT HELMET
 * ============================================================================ */

export const GroomBouquet: React.FC<{
  x: number;
  y: number;
  rotateDeg?: number;
  scale?: number;
}> = ({ x, y, rotateDeg = -18, scale = 1 }) => (
  <g transform={`translate(${x}, ${y}) rotate(${rotateDeg}) scale(${scale})`}>
    {/* Kraft wrapping cone */}
    <polygon points="-24,0 24,0 8,62 -8,62" fill="#D9AE76" stroke="#6E4926" strokeWidth={2.2} />
    <rect x={-12} y={24} width={24} height={9} rx={4} fill="#D93B34" />
    {/* Leaves */}
    <ellipse cx={-26} cy={-10} rx={14} ry={8} transform="rotate(-32 -26 -10)" fill="#3A8E62" />
    <ellipse cx={26} cy={-10} rx={14} ry={8} transform="rotate(32 26 -10)" fill="#3A8E62" />
    {/* Festive flowers */}
    <circle cx={-16} cy={-18} r={14} fill="#EE5B53" stroke="#7A1F1C" strokeWidth={1.6} />
    <circle cx={16} cy={-16} r={13} fill="#FFE073" stroke="#8C6214" strokeWidth={1.6} />
    <circle cx={0} cy={-28} r={15} fill="#FF8FA3" stroke="#8A2E44" strokeWidth={1.6} />
    <circle cx={0} cy={-28} r={5} fill="#FFE680" />
    <circle cx={-16} cy={-18} r={4.5} fill="#FFF2B2" />
    <circle cx={16} cy={-16} r={4.5} fill="#EE6C4D" />
  </g>
);

export const PlushSalonArmchair: React.FC<{
  cx: number;
  floorY: number;
  liftY?: number;
  tiltDeg?: number;
}> = ({ cx, floorY, liftY = 0, tiltDeg = 0 }) => {
  const uid = uidClean(useId());
  const shadowScale = clamp(1 - liftY / 420, 0.35, 1);

  return (
    <g>
      <defs>
        <linearGradient id={`ch-velvet-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#9C3841" />
          <stop offset="100%" stopColor="#5C1C23" />
        </linearGradient>
      </defs>
      {/* Floor shadow shrinks as the armchair levitates into outer space! */}
      <PropGroundShadow
        cx={cx}
        cy={floorY + 2}
        rx={122 * shadowScale}
        ry={18 * shadowScale}
        opacity={0.55 * shadowScale}
      />

      <g transform={`translate(${cx}, ${floorY - liftY}) rotate(${tiltDeg} 0 -130)`}>
        {/* Carved wooden legs */}
        <rect x={-94} y={-44} width={16} height={44} rx={4} fill="#4A2E1B" />
        <rect x={78} y={-44} width={16} height={44} rx={4} fill="#4A2E1B" />
        {/* Tall plush backrest */}
        <path
          d="M -104 -105 L -104 -258 Q -104 -296 -52 -296 L 52 -296 Q 104 -296 104 -258 L 104 -105 Z"
          fill={`url(#ch-velvet-${uid})`}
          stroke="#D9AE62"
          strokeWidth={4}
        />
        {/* Seat cushion */}
        <rect
          x={-114}
          y={-122}
          width={228}
          height={82}
          rx={22}
          fill="#852B34"
          stroke="#D9AE62"
          strokeWidth={3.5}
        />
        {/* Side armrests */}
        <rect x={-124} y={-168} width={34} height={92} rx={16} fill="#6F222A" stroke="#D9AE62" strokeWidth={2.5} />
        <rect x={90} y={-168} width={34} height={92} rx={16} fill="#6F222A" stroke="#D9AE62" strokeWidth={2.5} />
      </g>
    </g>
  );
};

/** Translucent glass Astronaut Space Helmet popping onto the Father's head in outer space! */
export const AstronautHelmetBubble: React.FC<{
  cx: number;
  cy: number;
  scale?: number;
  opacity?: number;
}> = ({ cx, cy, scale = 1, opacity = 1 }) => {
  const uid = uidClean(useId());
  if (opacity <= 0.02) return null;
  return (
    <g transform={`translate(${cx}, ${cy}) scale(${scale})`} opacity={opacity} pointerEvents="none">
      <defs>
        <radialGradient id={`astro-${uid}`} cx="35%" cy="32%" r="65%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity={0.42} />
          <stop offset="68%" stopColor="#9EDDFF" stopOpacity={0.14} />
          <stop offset="100%" stopColor="#65B8F0" stopOpacity={0.45} />
        </radialGradient>
      </defs>
      {/* Glass dome */}
      <circle cx={0} cy={0} r={58} fill={`url(#astro-${uid})`} stroke="#D8F3FF" strokeWidth={4} />
      {/* Glossy visor glint */}
      <path d="M -34 -24 Q -14 -42 16 -32" fill="none" stroke="#FFFFFF" strokeWidth={6} strokeLinecap="round" opacity={0.78} />
      {/* Metallic spacesuit neck ring */}
      <rect x={-44} y={46} width={88} height={16} rx={8} fill="#D9E2EC" stroke="#4D627A" strokeWidth={2.4} />
      {/* Little antenna on side */}
      <line x1={48} y1={-12} x2={68} y2={-48} stroke="#D9E2EC" strokeWidth={4} strokeLinecap="round" />
      <circle cx={68} cy={-50} r={6} fill="#FF5A52" />
    </g>
  );
};

/* ============================================================================
 * SCENE 2 PROPS — 4 GOLD RINGS MORPHING INTO 4 BURSTING RED WATER VALVES!
 * ============================================================================ */

export const FourRingsToBurstingValves: React.FC<{
  localSec: number;
  morphStartSec: number;
  floorY: number;
}> = ({ localSec, morphStartSec, floorY }) => {
  const uid = uidClean(useId());
  const morph = smoothStep(localSec, morphStartSec, morphStartSec + 0.28);
  const jetActive = smoothStep(localSec, morphStartSec + 0.14, morphStartSec + 0.48);
  const acc = COMEDY_PALETTES.accent;

  // 4 valves/rings arrayed horizontally across upper-mid wall (`x ∈ [230..850]`), popping rapidly 1-2-3-4!
  const positions = [
    { x: 256, y: 760, delay: 0.06 },
    { x: 438, y: 760, delay: 0.2 },
    { x: 620, y: 760, delay: 0.34 },
    { x: 802, y: 760, delay: 0.48 },
  ];

  return (
    <g>
      <defs>
        <linearGradient id={`copper-pipe-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#F0B57D" />
          <stop offset="48%" stopColor="#B86B3B" />
          <stop offset="100%" stopColor="#63331A" />
        </linearGradient>
        <linearGradient id={`gold-ring-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFF4BE" />
          <stop offset="48%" stopColor="#F0B843" />
          <stop offset="100%" stopColor="#946212" />
        </linearGradient>
      </defs>

      {/* Copper plumbing manifold sliding in behind the 4 valves right when they morph! */}
      {morph > 0.02 && (
        <g opacity={morph}>
          <rect x={140} y={744} width={800} height={32} rx={10} fill={`url(#copper-pipe-${uid})`} stroke="#45210F" strokeWidth={3} />
          {positions.map((p, idx) => (
            <g key={idx}>
              <rect x={p.x - 16} y={760} width={32} height={96} rx={6} fill={`url(#copper-pipe-${uid})`} stroke="#45210F" strokeWidth={2.5} />
              <rect x={p.x - 24} y={846} width={48} height={16} rx={4} fill="#8C4B24" stroke="#45210F" strokeWidth={2} />
            </g>
          ))}
        </g>
      )}

      {/* Pressurized arcs of blue water SPRAYING wildly out of all 4 pipes! */}
      {jetActive > 0.02 && (
        <g opacity={jetActive}>
          {positions.map((p, idx) => {
            const wobble = Math.sin(localSec * 22 + idx * 1.9) * 14;
            const spread = (idx - 1.5) * 34;
            const dJet = `M ${p.x} 862 Q ${p.x + spread + wobble} 1120 ${p.x + spread * 1.6 + wobble * 1.4} ${floorY - 6}`;
            return (
              <g key={idx}>
                <path
                  d={dJet}
                  fill="none"
                  stroke={acc.waterDeep}
                  strokeWidth={24}
                  strokeLinecap="round"
                  opacity={0.78}
                />
                <path
                  d={dJet}
                  fill="none"
                  stroke={acc.waterBright}
                  strokeWidth={11}
                  strokeLinecap="round"
                  strokeDasharray="24 14"
                  strokeDashoffset={-localSec * 420}
                />
                {/* Comic water splash droplets bursting out at bottom */}
                <circle cx={p.x + spread * 1.6 - 24} cy={floorY - 26 - Math.abs(Math.sin(localSec * 15 + idx) * 28)} r={8} fill="#B8F0FF" />
                <circle cx={p.x + spread * 1.6 + 26} cy={floorY - 18 - Math.abs(Math.cos(localSec * 18 + idx) * 24)} r={7} fill="#76DCFF" />
              </g>
            );
          })}

          <WaterRippleMirror
            cx={530}
            cy={floorY + 4}
            maxRx={340}
            aspect={0.14}
            ringColor="#96E4FF"
            rings={3}
            timeSec={localSec}
            intensity={0.9 * jetActive}
          />
        </g>
      )}

      {/* The 4 Rings -> 4 Red Spinning Plumbing Valve Wheels! */}
      {positions.map((p, idx) => {
        const pop = smoothStep(localSec, p.delay, p.delay + 0.18);
        if (pop <= 0.01) return null;
        const spin = morph > 0.05 ? localSec * 280 * (idx % 2 === 0 ? 1 : -1) : 0;
        return (
          <g key={idx} transform={`translate(${p.x}, ${p.y}) scale(${0.4 + pop * 0.6})`}>
            {/* Phase A: Gleaming Gold Wedding Band (`محبس ذهب`) */}
            {morph < 0.98 && (
              <g opacity={1 - morph}>
                <circle cx={0} cy={0} r={54} fill="none" stroke={`url(#gold-ring-${uid})`} strokeWidth={18} />
                {/* Sparkly diamond gem on top of each ring */}
                <polygon points="0,-78 18,-56 0,-42 -18,-56" fill="#E3F8FF" stroke="#7CC4E8" strokeWidth={2.5} />
              </g>
            )}
            {/* Phase B: GIANT RED INDUSTRIAL WATER VALVE WHEEL (`محبس ميّة`)! */}
            {morph > 0.02 && (
              <g opacity={morph} transform={`rotate(${spin})`}>
                <circle cx={0} cy={0} r={54} fill="none" stroke={acc.valveRed} strokeWidth={16} />
                <circle cx={0} cy={0} r={54} fill="none" stroke="#FF8D85" strokeWidth={3} opacity={0.55} />
                {/* 4 valve spokes */}
                <line x1={-48} y1={0} x2={48} y2={0} stroke={acc.valveRed} strokeWidth={12} strokeLinecap="round" />
                <line x1={0} y1={-48} x2={0} y2={48} stroke={acc.valveRed} strokeWidth={12} strokeLinecap="round" />
                {/* Center brass nut */}
                <circle cx={0} cy={0} r={16} fill="#E5B24C" stroke="#593A11" strokeWidth={3} />
              </g>
            )}
          </g>
        );
      })}
    </g>
  );
};

/* ============================================================================
 * SCENE 3 PROPS — 500 TOWEL SKYSCRAPERS + PLANET EARTH WRAPPED IN TOWELS!
 * ============================================================================ */

const TOWEL_COLORS = [
  '#EE6C4D',
  '#5CD6B5',
  '#F5C451',
  '#E883A8',
  '#63B8E8',
  '#F4EDE1',
  '#967ADC',
];

export const TowelSkyscraperAvalanche: React.FC<{
  localSec: number;
  floorY: number;
}> = ({ localSec, floorY }) => {
  // Two towering wobbling stacks of colorful folded towels flanking the stage (`x = 268` and `x = 812`)
  const renderStack = (baseX: number, count: number, seedOffset: number) =>
    Array.from({ length: count }).map((_, i) => {
      const targetY = floorY - 18 - i * 38;
      const startSec = i * 0.065 + seedOffset * 0.03;
      if (localSec < startSec) return null;
      const g = computeGravityDrop({
        localSec,
        startSec,
        durationSec: 0.34,
        x: baseX + Math.sin(i * 1.4 + seedOffset) * 10,
        driftX: 0,
        startY: 260,
        groundY: targetY,
        restitution: 0.24,
        bounces: 1,
        initialRotationDeg: (i % 2 === 0 ? -1 : 1) * 10,
        restRotationDeg: Math.sin(i * 2.1 + seedOffset) * 3.5,
      });
      const color = TOWEL_COLORS[(i + seedOffset) % TOWEL_COLORS.length];
      return (
        <g key={i} transform={`translate(${g.x}, ${g.y}) rotate(${g.rotationDeg})`}>
          {/* Folded fluffy towel silhouette with cozy rounded fold edge */}
          <rect x={-76} y={-18} width={152} height={36} rx={16} fill={color} stroke="#231915" strokeWidth={2.6} />
          <line x1={-58} y1={0} x2={58} y2={0} stroke="#FFFFFF" strokeWidth={2.5} opacity={0.42} />
          {/* Decorative stitched stripes */}
          <rect x={-64} y={-12} width={12} height={24} rx={3} fill="#FFFFFF" opacity={0.34} />
          <rect x={52} y={-12} width={12} height={24} rx={3} fill="#FFFFFF" opacity={0.34} />
        </g>
      );
    });

  return (
    <g>
      <PropGroundShadow cx={268} cy={floorY + 2} rx={96} ry={16} opacity={0.5} />
      <PropGroundShadow cx={812} cy={floorY + 2} rx={96} ry={16} opacity={0.5} />
      {renderStack(268, 12, 0)}
      {renderStack(812, 12, 3)}
    </g>
  );
};

/** Hilarious visual gag: Planet Earth literally getting wrapped & folded in giant bath towels! */
export const FoldingPlanetEarth: React.FC<{
  cx: number;
  cy: number;
  progress: number;
  timeSec: number;
}> = ({ cx, cy, progress, timeSec }) => {
  const uid = uidClean(useId());
  const p = clamp(progress, 0, 1);
  if (p <= 0.01) return null;

  const squishX = 1 + Math.sin(timeSec * 8) * 0.055 * p;
  const squishY = 1 / squishX;
  const wrapFold = smoothStep(p, 0.3, 0.9);

  return (
    <g transform={`translate(${cx}, ${cy}) scale(${(0.35 + p * 0.65) * squishX}, ${(0.35 + p * 0.65) * squishY})`}>
      <defs>
        <radialGradient id={`fe-ocean-${uid}`} cx="36%" cy="34%" r="68%">
          <stop offset="0%" stopColor="#7DE2FF" />
          <stop offset="56%" stopColor="#2680C2" />
          <stop offset="100%" stopColor="#123C66" />
        </radialGradient>
      </defs>

      {/* Planet Earth sphere */}
      <circle cx={0} cy={0} r={116} fill={`url(#fe-ocean-${uid})`} stroke="#FFFFFF" strokeWidth={4} />
      {/* Painted continents */}
      <path d="M -58 -42 Q -12 -74 36 -34 Q 44 10 4 28 Q -38 22 -58 -42 Z" fill="#52C47C" />
      <path d="M 28 24 Q 72 10 82 54 Q 42 84 14 60 Z" fill="#52C47C" />
      <path d="M -86 24 Q -52 18 -40 62 Q -74 78 -92 48 Z" fill="#6CD48F" />

      {/* Giant coral & turquoise towels wrapping & squeezing Planet Earth like folded laundry! */}
      {wrapFold > 0.02 && (
        <g opacity={wrapFold}>
          {/* Bottom-right towel flap folding UP over Earth */}
          <path
            d={`M -126 ${124 - wrapFold * 66} Q 0 ${146 - wrapFold * 78} 126 ${124 - wrapFold * 66} L 116 112 Q 0 132 -116 112 Z`}
            fill="#EE6C4D"
            stroke="#3B1912"
            strokeWidth={3.2}
          />
          {/* Left fluffy turquoise towel band wrapping tight across Earth's equator */}
          <rect
            x={-130}
            y={-22}
            width={260 * wrapFold}
            height={48}
            rx={20}
            fill="#5CD6B5"
            stroke="#164A3E"
            strokeWidth={3.2}
          />
          {/* Neat yellow ribbon knot tying the folded planet! */}
          <rect x={-16} y={-28} width={32} height={60} rx={8} fill="#FFE27A" stroke="#7A5610" strokeWidth={2.6} />
        </g>
      )}
    </g>
  );
};

/* ============================================================================
 * SCENE 4 PROPS — MONUMENTAL EGYPTIAN NEESH + CAFÉ AWNING + WAITER COFFEE TRAY
 * ============================================================================ */

export const MonumentalNeeshAndCafeAwning: React.FC<{
  cx: number;
  floorY: number;
  cafeProgress: number;
  timeSec: number;
}> = ({ cx, floorY, cafeProgress, timeSec }) => {
  const uid = uidClean(useId());
  const cp = clamp(cafeProgress, 0, 1);
  const cabW = 360;
  const cabH = 685;
  const topY = floorY - cabH;
  const leftX = cx - cabW / 2;

  return (
    <g>
      <defs>
        <linearGradient id={`neesh-wood-${uid}`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#6E4427" />
          <stop offset="50%" stopColor="#8C5935" />
          <stop offset="100%" stopColor="#4A2B18" />
        </linearGradient>
      </defs>

      <PropGroundShadow cx={cx} cy={floorY + 2} rx={210} ry={22} opacity={0.56} />

      {/* Towering Carved Wood Egyptian Neesh Cabinet */}
      <rect x={leftX} y={topY} width={cabW} height={cabH} rx={12} fill={`url(#neesh-wood-${uid})`} stroke="#2B180D" strokeWidth={4} />
      {/* Ornate wooden crown moulding */}
      <path
        d={`M ${leftX - 18} ${topY + 12} Q ${cx} ${topY - 42} ${leftX + cabW + 18} ${topY + 12} L ${leftX + cabW + 8} ${topY + 34} L ${leftX - 8} ${topY + 34} Z`}
        fill="#7D4E2E"
        stroke="#D9AE62"
        strokeWidth={3}
      />

      {/* Glass display interior (`4` packed shelves of plates & sparkling crystal glasses!) */}
      <rect x={leftX + 20} y={topY + 46} width={cabW - 40} height={470} rx={6} fill="#212C3B" stroke="#D9AE62" strokeWidth={3} />

      {[0, 1, 2, 3].map((row) => {
        const sy = topY + 148 + row * 112;
        const rattle = Math.sin(timeSec * 16 + row * 1.3) * (cp < 0.2 ? 1.5 : 0.4);
        return (
          <g key={row}>
            {/* Glass shelf */}
            <rect x={leftX + 24} y={sy} width={cabW - 48} height={8} fill="#A3C7E0" opacity={0.75} />
            {/* Crammed rows of stacked plates & crystal goblets! */}
            {Array.from({ length: 7 }).map((_, col) => {
              const gx = leftX + 46 + col * 44;
              if (row % 2 === 0) {
                // Tall crystal goblet / teacup
                return (
                  <g key={col} transform={`translate(${gx}, ${sy + rattle})`}>
                    <path d="M -11 -48 L 11 -48 L 7 -22 L -7 -22 Z" fill="#DDF5FF" opacity={0.86} stroke="#FFFFFF" strokeWidth={1.4} />
                    <line x1={0} y1={-22} x2={0} y2={-4} stroke="#DDF5FF" strokeWidth={3} />
                    <line x1={-9} y1={-4} x2={9} y2={-4} stroke="#DDF5FF" strokeWidth={3} />
                  </g>
                );
              }
              // Stack of porcelain plates + café espresso cups
              return (
                <g key={col} transform={`translate(${gx}, ${sy + rattle})`}>
                  <ellipse cx={0} cy={-8} rx={16} ry={5} fill="#FFF8EA" stroke="#C9A26B" strokeWidth={1.4} />
                  <ellipse cx={0} cy={-16} rx={16} ry={5} fill="#FFF2D6" stroke="#C9A26B" strokeWidth={1.4} />
                  <ellipse cx={0} cy={-24} rx={16} ry={5} fill="#FFFDF8" stroke="#C9A26B" strokeWidth={1.4} />
                  <rect x={-9} y={-44} width={18} height={18} rx={4} fill={col % 2 === 0 ? '#EE6C4D' : '#FFE08A'} />
                </g>
              );
            })}
          </g>
        );
      })}

      {/* Lower wooden cabinet drawers */}
      <rect x={leftX + 22} y={topY + 534} width={cabW / 2 - 30} height={126} rx={6} fill="#5C3720" stroke="#D9AE62" strokeWidth={2.4} />
      <rect x={cx + 8} y={topY + 534} width={cabW / 2 - 30} height={126} rx={6} fill="#5C3720" stroke="#D9AE62" strokeWidth={2.4} />
      <circle cx={cx - 22} cy={topY + 595} r={7} fill="#FFE294" />
      <circle cx={cx + 22} cy={topY + 595} r={7} fill="#FFE294" />

      {/* Giant comic padlock guarding the Neesh (fades out as it turns into a Café!) */}
      {cp < 0.85 && (
        <g transform={`translate(${cx}, ${topY + 340})`} opacity={1 - cp}>
          <path d="M -22 -16 L -22 -36 A 22 22 0 0 1 22 -36 L 22 -16" fill="none" stroke="#E5B24C" strokeWidth={9} />
          <rect x={-32} y={-18} width={64} height={54} rx={10} fill="#D93B34" stroke="#FFE48F" strokeWidth={3.5} />
          <circle cx={0} cy={5} r={8} fill="#FFE48F" />
          <rect x={-4} y={10} width={8} height={15} rx={3} fill="#FFE48F" />
        </g>
      )}

      {/* Striped Vintage RED & CREAM CAFÉ AWNING rolling down right over the top of the Neesh! */}
      {cp > 0.02 && (
        <g transform={`translate(${cx}, ${topY + 26}) scale(1, ${0.15 + cp * 0.85})`} opacity={cp}>
          {Array.from({ length: 8 }).map((_, i) => {
            const sx = -200 + i * 50;
            const isRed = i % 2 === 0;
            return (
              <g key={i}>
                <path
                  d={`M ${sx} 0 L ${sx + 50} 0 L ${sx + 56} 92 Q ${sx + 25} 118 ${sx - 6} 92 Z`}
                  fill={isRed ? '#B52B3B' : '#FFF4DC'}
                  stroke="#3A151B"
                  strokeWidth={2.2}
                />
              </g>
            );
          })}
          {/* Coffee cup icon emblem on awning center (pure geometry, ZERO text) */}
          <circle cx={0} cy={46} r={30} fill="#2B1615" stroke="#FFE48F" strokeWidth={3.5} />
          <path d="M -14 40 L 12 40 L 9 58 Q 0 64 -11 58 Z" fill="#FFF4DC" />
          <path d="M 12 43 Q 20 43 20 50 Q 20 56 10 56" fill="none" stroke="#FFF4DC" strokeWidth={3.2} />
        </g>
      )}
    </g>
  );
};

/** Waiter's silver tray piled high with teetering steaming espresso cups! */
export const WaiterServingTray: React.FC<{
  x: number;
  y: number;
  tiltDeg?: number;
  timeSec: number;
  opacity?: number;
}> = ({ x, y, tiltDeg = 0, timeSec, opacity = 1 }) => {
  if (opacity <= 0.02) return null;
  const steamLift = (timeSec * 36) % 28;
  return (
    <g transform={`translate(${x}, ${y}) rotate(${tiltDeg})`} opacity={opacity}>
      {/* Silver platter */}
      <ellipse cx={0} cy={0} rx={86} ry={12} fill="#CFD8E3" stroke="#4D5B6B" strokeWidth={2.5} />
      {/* 3 colorful café cups + tall latte glass teetering on top */}
      {[-44, 0, 44].map((cx, i) => (
        <g key={i} transform={`translate(${cx}, -6)`}>
          <rect x={-14} y={-28} width={28} height={26} rx={5} fill={i === 1 ? '#EE6C4D' : '#FFF7E8'} stroke="#3B2418" strokeWidth={2} />
          <path d="M 14 -22 Q 22 -22 22 -14 Q 22 -7 14 -7" fill="none" stroke="#3B2418" strokeWidth={2.4} />
          {/* Rising steam curl */}
          <path
            d={`M -2 ${-34 - steamLift * 0.5} Q 6 ${-46 - steamLift * 0.5} -2 ${-56 - steamLift * 0.5}`}
            fill="none"
            stroke="#FFF4DC"
            strokeWidth={3}
            strokeLinecap="round"
            opacity={0.75}
          />
        </g>
      ))}
      {/* Stacked bonus cup on top of middle cup! */}
      <rect x={-12} y={-60} width={24} height={24} rx={4} fill="#FFE285" stroke="#3B2418" strokeWidth={2} />
    </g>
  );
};

/* ============================================================================
 * SCENE 5 PROP — BURNT SMOKING POT & JUMPING LID ON KITCHEN STOVE!
 * ============================================================================ */

export const BurntSmokingKitchenStove: React.FC<{
  cx: number;
  floorY: number;
  localSec: number;
  popOutSec: number;
}> = ({ cx, floorY, localSec, popOutSec }) => {
  const uid = uidClean(useId());
  const stoveW = 284;
  const stoveH = 266;
  const topY = floorY - stoveH;
  const lidJump = Math.abs(Math.sin(localSec * 19)) * 18;
  const lidTilt = Math.sin(localSec * 23) * 14;

  // Charred blackened burnt food disk popping straight out of the pot on «محدّش بيعرف يطبخ»!
  const burntPop = computeGravityDrop({
    localSec,
    startSec: popOutSec,
    durationSec: 0.56,
    x: cx + 22,
    driftX: 118,
    startY: topY - 124,
    groundY: floorY - 10,
    restitution: 0.32,
    bounces: 2,
    initialRotationDeg: -20,
    restRotationDeg: 185,
  });

  // Rising thick billowing smoke clouds from the burnt pot
  const smokePuffs = Array.from({ length: 8 }).map((_, i) => {
    const cycle = ((localSec * 0.85 + i * 0.19) % 1);
    const px = cx + Math.sin(cycle * 5 + i) * (24 + cycle * 48);
    const py = topY - 108 - cycle * 320;
    const pr = 26 + cycle * 58;
    const op = (1 - cycle) * 0.72;
    return { px, py, pr, op };
  });

  return (
    <g>
      <defs>
        <linearGradient id={`stove-body-${uid}`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#D6DADF" />
          <stop offset="50%" stopColor="#ECEFF2" />
          <stop offset="100%" stopColor="#9DA6B0" />
        </linearGradient>
      </defs>

      <PropGroundShadow cx={cx} cy={floorY + 2} rx={165} ry={18} opacity={0.58} />

      {/* Thick billowing comic burnt smoke rising up */}
      {smokePuffs.map((s, idx) => (
        <circle
          key={idx}
          cx={s.px}
          cy={s.py}
          r={s.pr}
          fill={idx % 2 === 0 ? '#2C2A2E' : '#454248'}
          opacity={s.op}
        />
      ))}

      {/* Modern white/steel gas kitchen range */}
      <rect x={cx - stoveW / 2} y={topY} width={stoveW} height={stoveH} rx={10} fill={`url(#stove-body-${uid})`} stroke="#2B3038" strokeWidth={3.5} />
      {/* Burner control knobs strip */}
      <rect x={cx - stoveW / 2 + 12} y={topY + 14} width={stoveW - 24} height={36} rx={6} fill="#2B3038" />
      {[-88, -32, 32, 88].map((kx, i) => (
        <circle key={i} cx={cx + kx} cy={topY + 32} r={10} fill={i === 1 ? '#FF5938' : '#C2CAD4'} />
      ))}
      {/* Oven window */}
      <rect x={cx - 106} y={topY + 72} width={212} height={154} rx={10} fill="#1E2228" stroke="#69727D" strokeWidth={4} />
      <rect x={cx - 94} y={topY + 60} width={188} height={10} rx={5} fill="#87919E" />

      {/* Wild orange stove flames licking the sides of the charred pot! */}
      <g>
        {[-52, -24, 0, 26, 52].map((fx, i) => {
          const fh = 26 + Math.sin(localSec * 24 + i * 1.7) * 10;
          return (
            <path
              key={i}
              d={`M ${cx + fx - 12} ${topY} Q ${cx + fx} ${topY - fh - 16} ${cx + fx + 12} ${topY} Z`}
              fill={i % 2 === 0 ? '#FF6A2B' : '#FFD34E'}
            />
          );
        })}
      </g>

      {/* PITCH-BLACK CHARRED COOKING POT */}
      <rect x={cx - 76} y={topY - 98} width={152} height={92} rx={12} fill="#181619" stroke="#4D484F" strokeWidth={3.5} />
      {/* Pot side handles */}
      <path d={`M ${cx - 76} ${topY - 78} Q ${cx - 104} ${topY - 68} ${cx - 76} ${topY - 54}`} fill="none" stroke="#3B373D" strokeWidth={7} />
      <path d={`M ${cx + 76} ${topY - 78} Q ${cx + 104} ${topY - 68} ${cx + 76} ${topY - 54}`} fill="none" stroke="#3B373D" strokeWidth={7} />

      {/* Rattling jumping pot lid */}
      <g transform={`translate(${cx}, ${topY - 104 - lidJump}) rotate(${lidTilt})`}>
        <path d="M -82 6 Q 0 -22 82 6 Z" fill="#2A272D" stroke="#625C66" strokeWidth={3} />
        <rect x={-16} y={-22} width={32} height={12} rx={6} fill="#D94A38" />
      </g>

      {/* Charred blackened burnt food disk flying out & bouncing onto the kitchen floor! */}
      {localSec >= popOutSec && (
        <g transform={`translate(${burntPop.x}, ${burntPop.y}) rotate(${burntPop.rotationDeg})`}>
          <ellipse cx={0} cy={0} rx={26} ry={12} fill="#110E10" stroke="#594C4C" strokeWidth={2.5} />
          <ellipse cx={4} cy={-2} rx={10} ry={5} fill="#362C2B" />
        </g>
      )}
    </g>
  );
};
