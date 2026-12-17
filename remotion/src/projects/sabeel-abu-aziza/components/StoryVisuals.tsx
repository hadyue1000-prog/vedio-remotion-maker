import React, { useId } from 'react';
import { PropGroundShadow, computeGravityDrop } from '../../../shared';
import { AZIZA_PALETTES } from '../config';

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
}> = ({ floorY = 1490, color = '#0D0A09' }) => {
  const uid = uidClean(useId());
  return (
    <g pointerEvents="none">
      <defs>
        <linearGradient id={`azbgf-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={color} stopOpacity={0} />
          <stop offset="56%" stopColor={color} stopOpacity={0.56} />
          <stop offset="100%" stopColor={color} stopOpacity={0.95} />
        </linearGradient>
      </defs>
      <rect x={-260} y={floorY + 34} width={1600} height={460} fill={`url(#azbgf-${uid})`} />
    </g>
  );
};

/* ============================================================================
 * SCENE 1 PROPS — WRITING DESK + ENDLESS SCROLL + DAYDREAM WISH BUBBLES + FLYING SCROLL
 * ============================================================================ */

export const WritingDeskWithEndlessScroll: React.FC<{
  cx: number;
  floorY: number;
  scrollUnroll: number;
  timeSec: number;
}> = ({ cx, floorY, scrollUnroll, timeSec }) => {
  const uid = uidClean(useId());
  const su = clamp(scrollUnroll, 0, 1);
  const deskW = 246;
  const deskH = 232;
  const topY = floorY - deskH;
  const quillWiggle = Math.sin(timeSec * 18) * 10;
  const rollTailX = cx - 118 - su * 54;
  const floorDropY = topY + 34 + su * (deskH - 52);

  return (
    <g>
      <defs>
        <linearGradient id={`az-desk-${uid}`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#7C5132" />
          <stop offset="55%" stopColor="#603D24" />
          <stop offset="100%" stopColor="#3B2314" />
        </linearGradient>
      </defs>

      <PropGroundShadow cx={cx} cy={floorY + 2} rx={154} ry={18} opacity={0.54} />

      {/* Carved wooden writing desk */}
      <rect x={cx - deskW / 2 + 12} y={topY + 18} width={20} height={deskH - 18} rx={4} fill="#4A2D1A" />
      <rect x={cx + deskW / 2 - 32} y={topY + 18} width={20} height={deskH - 18} rx={4} fill="#4A2D1A" />
      <rect x={cx - deskW / 2 + 24} y={topY + 20} width={deskW - 48} height={58} rx={4} fill="#5C3921" stroke="#D9AE62" strokeWidth={2} />
      <rect x={cx - deskW / 2 - 12} y={topY} width={deskW + 24} height={24} rx={6} fill={`url(#az-desk-${uid})`} stroke="#2B180C" strokeWidth={2.5} />

      {/* Antique brass inkwell + enthusiastically scribbling feathered quill */}
      <rect x={cx + 52} y={topY - 24} width={24} height={24} rx={5} fill="#252128" stroke="#E5B24C" strokeWidth={2.2} />
      <g transform={`translate(${cx + 18}, ${topY - 8}) rotate(${-22 + quillWiggle})`}>
        <path d="M 0 0 L 22 -86 Q 42 -74 28 -36 Q 18 -14 0 0 Z" fill="#FFF7E2" stroke="#B08A52" strokeWidth={2} />
        <line x1={0} y1={0} x2={26} y2={-82} stroke="#8E621C" strokeWidth={2.4} />
      </g>

      {/* COMICALLY LONG PARCHMENT SCROLL cascading off the desk cleanly into its floor roll! */}
      <path
        d={`M ${cx + 22} ${topY - 4} L ${cx - 88} ${topY - 4} Q ${cx - 118} ${topY - 4} ${cx - 118} ${topY + 28} L ${cx - 118} ${floorDropY} ${su > 0.72 ? `L ${rollTailX} ${floorDropY}` : ''}`}
        fill="none"
        stroke={AZIZA_PALETTES.accent.parchmentLight}
        strokeWidth={42}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d={`M ${cx + 22} ${topY - 4} L ${cx - 88} ${topY - 4} Q ${cx - 118} ${topY - 4} ${cx - 118} ${topY + 28} L ${cx - 118} ${floorDropY} ${su > 0.72 ? `L ${rollTailX} ${floorDropY}` : ''}`}
        fill="none"
        stroke={AZIZA_PALETTES.accent.parchmentEdge}
        strokeWidth={3}
        strokeDasharray="10 14"
      />
      {/* Coiled parchment roll attached directly to the scrolling tip! */}
      <g transform={`translate(${su > 0.72 ? rollTailX : cx - 118}, ${floorDropY})`}>
        <ellipse cx={0} cy={0} rx={24} ry={18} fill={AZIZA_PALETTES.accent.parchmentMid} stroke="#7A5628" strokeWidth={3} />
        <ellipse cx={0} cy={0} rx={10} ry={7} fill="none" stroke="#8C622B" strokeWidth={2.5} />
      </g>
    </g>
  );
};

export const WishDreamBubbles: React.FC<{
  cx: number;
  cy: number;
  progress: number;
  timeSec: number;
}> = ({ cx, cy, progress, timeSec }) => {
  const p = clamp(progress, 0, 1);
  if (p <= 0.01) return null;
  const bob = Math.sin(timeSec * 4.5) * 8;

  return (
    <g transform={`translate(${cx}, ${cy + bob}) scale(${0.4 + p * 0.6})`} opacity={p}>
      {/* Cloud bubble */}
      <ellipse cx={0} cy={0} rx={142} ry={78} fill="#FFF9EA" stroke="#E5B149" strokeWidth={5} />
      <circle cx={88} cy={78} r={16} fill="#FFF9EA" stroke="#E5B149" strokeWidth={3.5} />
      <circle cx={114} cy={104} r={10} fill="#FFF9EA" stroke="#E5B149" strokeWidth={3} />

      {/* Left icon: Golden Tiara Crown ("حلوة جداً") */}
      <g transform="translate(-72, 6)">
        <polygon points="-28,16 -34,-18 -12,0 0,-26 12,0 34,-18 28,16" fill="#F2B844" stroke="#7A4F10" strokeWidth={2.6} />
        <circle cx={0} cy={-26} r={5} fill="#FF6454" />
      </g>
      {/* Center icon: Giant Sparkly Diamond */}
      <g transform="translate(0, 2)">
        <polygon points="0,-30 26,-6 0,28 -26,-6" fill="#7CE4FF" stroke="#1E6DA8" strokeWidth={2.8} />
        <line x1={-26} y1={-6} x2={26} y2={-6} stroke="#FFFFFF" strokeWidth={2.4} />
      </g>
      {/* Right icon: Fat Bag of Gold Coins ("وثرية جداً") */}
      <g transform="translate(72, 8)">
        <path d="M -24 20 C -30 -4 -16 -22 0 -22 C 16 -22 30 -4 24 20 Z" fill="#D99B3E" stroke="#633D0E" strokeWidth={2.6} />
        <path d="M -14 -24 L 14 -24 L 8 -14 L -8 -14 Z" fill="#C4852D" stroke="#633D0E" strokeWidth={2.2} />
        <circle cx={0} cy={4} r={10} fill="#FFE894" stroke="#7A4F10" strokeWidth={2} />
      </g>
    </g>
  );
};

export const FlyingScrollEnvelope: React.FC<{
  fromX: number;
  toX: number;
  y: number;
  progress: number;
}> = ({ fromX, toX, y, progress }) => {
  const p = clamp(progress, 0, 1);
  if (p <= 0.01 || p >= 0.99) return null;
  const x = fromX + (toX - fromX) * p;
  const arcY = y - Math.sin(p * Math.PI) * 140;
  const rot = (p - 0.5) * 32;

  return (
    <g transform={`translate(${x}, ${arcY}) rotate(${rot})`}>
      <rect x={-48} y={-18} width={96} height={36} rx={16} fill="#FFF4D4" stroke="#8C622B" strokeWidth={3.2} />
      <rect x={-10} y={-20} width={20} height={40} rx={4} fill="#D93B34" />
      {/* Speed swoosh trails */}
      <line x1={58} y1={-8} x2={98} y2={-8} stroke="#FFE894" strokeWidth={4} strokeLinecap="round" opacity={0.7} />
      <line x1={64} y1={8} x2={112} y2={8} stroke="#FFE894" strokeWidth={3} strokeLinecap="round" opacity={0.55} />
    </g>
  );
};

/* ============================================================================
 * SCENE 2 PROPS — GIANT FLOOR-LENGTH SCROLL + CRY/LAUGH MOOD ORBS
 * ============================================================================ */

export const GiantMajlisScrollAndMasks: React.FC<{
  sheikhX: number;
  floorY: number;
  unroll: number;
  cryVsLaugh: number; // -1 = cry, +1 = laugh
  timeSec: number;
}> = ({ sheikhX, floorY, unroll, cryVsLaugh, timeSec }) => {
  const u = clamp(unroll, 0, 1);
  const tailX = sheikhX + 86 + u * 270;

  return (
    <g>
      {/* Absurdly long parchment scroll cascading from Sheikh's hands across the floor! */}
      <path
        d={`M ${sheikhX + 74} 1120 Q ${sheikhX + 108} 1290 ${sheikhX + 108} ${floorY - 22} L ${tailX} ${floorY - 22}`}
        fill="none"
        stroke="#FFF4D8"
        strokeWidth={54}
        strokeLinecap="round"
      />
      <path
        d={`M ${sheikhX + 74} 1120 Q ${sheikhX + 108} 1290 ${sheikhX + 108} ${floorY - 22} L ${tailX} ${floorY - 22}`}
        fill="none"
        stroke="#B08A52"
        strokeWidth={4}
        strokeDasharray="12 16"
      />
      {/* Rolled end cylinder on floor */}
      <ellipse cx={tailX + 12} cy={floorY - 22} rx={24} ry={28} fill="#E6CA96" stroke="#7A5628" strokeWidth={3} />

      {/* Twin visual emblems floating cleanly in the upper arch space (ZERO overlap with heads/emotion crowns!) */}
      <g
        transform={`translate(${sheikhX + 144}, ${770 + Math.sin(timeSec * 5) * 10}) scale(${cryVsLaugh < 0 ? 1.14 : 0.86})`}
        opacity={cryVsLaugh < 0 ? 1 : 0.74}
      >
        <circle cx={0} cy={0} r={54} fill="#1E4B78" stroke="#9CE0FF" strokeWidth={4.5} />
        <path d="M 0 -28 Q 22 2 22 14 A 22 22 0 1 1 -22 14 Q -22 2 0 -28 Z" fill="#8CE4FF" />
      </g>

      <g
        transform={`translate(${sheikhX + 306}, ${770 + Math.cos(timeSec * 5.5) * 10}) scale(${cryVsLaugh >= 0 ? 1.14 : 0.86})`}
        opacity={cryVsLaugh >= 0 ? 1 : 0.78}
      >
        <circle cx={0} cy={0} r={54} fill="#E5A22E" stroke="#FFF2B8" strokeWidth={4.5} />
        {/* Joyful sunburst star (ZERO facial features!) */}
        <polygon
          points="0,-32 9,-10 32,-8 14,7 20,30 0,16 -20,30 -14,7 -32,-8 -9,-10"
          fill="#FFF8D8"
        />
      </g>
    </g>
  );
};

/* ============================================================================
 * SCENE 3 PROPS — 5-STAR IMPOSSIBLE CHECKLIST CARDS (PURE GEOMETRY ICONS + ✓!)
 * ============================================================================ */

export const FantasyChecklistStack: React.FC<{
  x: number;
  localSec: number;
}> = ({ x, localSec }) => {
  const items = [
    { delay: 0.4, color: '#F5C451', kind: 'crown' as const },
    { delay: 2.3, color: '#5CD6B5', kind: 'tree' as const },
    { delay: 4.5, color: '#EE6C4D', kind: 'gem' as const },
    { delay: 6.2, color: '#6CE0FF', kind: 'bulb' as const },
    { delay: 7.4, color: '#C692F5', kind: 'scales' as const },
  ];

  return (
    <g>
      {items.map((it, idx) => {
        const pop = smoothStep(localSec, it.delay, it.delay + 0.32);
        if (pop <= 0.01) return null;
        const cy = 670 + idx * 144;
        const slideX = x - (1 - pop) * 110;
        const checkPop = smoothStep(localSec, it.delay + 0.18, it.delay + 0.42);

        return (
          <g key={idx} transform={`translate(${slideX}, ${cy}) scale(${0.7 + pop * 0.3})`} opacity={pop}>
            {/* Card pill */}
            <rect x={-168} y={-52} width={336} height={104} rx={26} fill="#FFF7E6" stroke="#2B1F16" strokeWidth={5} />
            {/* Left colored icon badge */}
            <circle cx={-104} cy={0} r={36} fill={it.color} stroke="#2B1F16" strokeWidth={3} />
            {it.kind === 'crown' && (
              <polygon points="-122,12 -126,-12 -112,0 -104,-18 -96,0 -82,-12 -86,12" fill="#FFFDF4" />
            )}
            {it.kind === 'tree' && (
              <g>
                <rect x={-108} y={4} width={8} height={16} fill="#5C3B1E" />
                <circle cx={-104} cy={-6} r={16} fill="#1E5C45" />
              </g>
            )}
            {it.kind === 'gem' && (
              <polygon points="-104,-20 -86,-2 -104,20 -122,-2" fill="#FFFDF4" />
            )}
            {it.kind === 'bulb' && (
              <g>
                <circle cx={-104} cy={-6} r={15} fill="#FFF8CE" stroke="#1E4B6E" strokeWidth={2.5} />
                <rect x={-110} y={9} width={12} height={8} rx={2} fill="#1E4B6E" />
              </g>
            )}
            {it.kind === 'scales' && (
              <g stroke="#2B1F16" strokeWidth={3} fill="none">
                <line x1={-104} y1={-18} x2={-104} y2={16} />
                <line x1={-124} y1={-8} x2={-84} y2={-8} />
                <circle cx={-124} cy={6} r={6} fill="#FFE894" />
                <circle cx={-84} cy={6} r={6} fill="#FFE894" />
              </g>
            )}

            {/* Abstract decorative rating bars (ZERO text!) */}
            <rect x={-48} y={-18} width={116} height={14} rx={7} fill="#36281E" opacity={0.82} />
            <rect x={-48} y={8} width={84} height={11} rx={5} fill="#8C735B" opacity={0.62} />

            {/* Crisp animated green Checkmark Stamp! */}
            <g transform={`translate(114, 0) scale(${0.3 + checkPop * 0.7})`} opacity={checkPop}>
              <circle cx={0} cy={0} r={28} fill="#2BB673" stroke="#144D31" strokeWidth={3.5} />
              <path d="M -12 0 L -3 10 L 14 -10" fill="none" stroke="#FFFFFF" strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
            </g>
          </g>
        );
      })}
    </g>
  );
};

/* ============================================================================
 * SCENE 4 PROPS — RAINING GOLD COINS & MONEY BAGS + PAPER KING CROWN + SLAMMED DOOR
 * ============================================================================ */

export const GoldCoinShowerAndSacks: React.FC<{
  localSec: number;
  floorY: number;
  fadeOut: number;
}> = ({ localSec, floorY, fadeOut }) => {
  const op = clamp(1 - fadeOut, 0, 1);
  if (op <= 0.02) return null;

  const coins = Array.from({ length: 20 }).map((_, i) => ({
    x: 265 + ((i * 97 + 41) % 545),
    delay: i * 0.21,
    r: 18 + (i % 3) * 5,
  }));

  const sacks = [
    { x: 548, delay: 0.55 },
    { x: 785, delay: 1.15 },
  ];

  return (
    <g opacity={op}>
      {/* Falling bouncing gold coins (`computeGravityDrop`) strictly inside safe zone */}
      {coins.map((c, idx) => {
        if (localSec < c.delay) return null;
        const g = computeGravityDrop({
          localSec,
          startSec: c.delay,
          durationSec: 0.72,
          x: c.x,
          driftX: (idx % 2 === 0 ? 1 : -1) * 14,
          startY: 330,
          groundY: floorY - c.r,
          restitution: 0.42,
          bounces: 2,
          initialRotationDeg: 0,
          restRotationDeg: 180,
        });
        return (
          <g key={idx} transform={`translate(${g.x}, ${g.y}) rotate(${g.rotationDeg})`}>
            <circle cx={0} cy={0} r={c.r} fill="#F5C042" stroke="#855812" strokeWidth={3} />
            <circle cx={0} cy={0} r={c.r * 0.62} fill="none" stroke="#FFF4B8" strokeWidth={2} />
          </g>
        );
      })}

      {/* Chunky money bags slamming onto the floor! */}
      {sacks.map((s, idx) => {
        if (localSec < s.delay) return null;
        const g = computeGravityDrop({
          localSec,
          startSec: s.delay,
          durationSec: 0.45,
          x: s.x,
          driftX: 0,
          startY: 300,
          groundY: floorY - 46,
          restitution: 0.28,
          bounces: 1,
        });
        return (
          <g key={idx} transform={`translate(${g.x}, ${g.y})`}>
            <path d="M -46 42 C -58 -8 -32 -44 0 -44 C 32 -44 58 -8 46 42 Z" fill="#D99B3E" stroke="#59350A" strokeWidth={3.5} />
            <path d="M -26 -50 L 26 -50 L 14 -30 L -14 -30 Z" fill="#C4852D" stroke="#59350A" strokeWidth={3} />
            <rect x={-18} y={-36} width={36} height={10} rx={5} fill="#B52B3B" />
            <circle cx={0} cy={6} r={18} fill="#FFE894" stroke="#7A4F10" strokeWidth={2.5} />
          </g>
        );
      })}
    </g>
  );
};

/** Slammed Wooden Family House Door with Giant Red "X" Seal («وتهجرُ أهلها!») */
export const SlammedFamilyDoorGag: React.FC<{
  cx: number;
  floorY: number;
  progress: number;
}> = ({ cx, floorY, progress }) => {
  const p = clamp(progress, 0, 1);
  if (p <= 0.02) return null;
  const doorW = 164;
  const doorH = 368;
  const topY = floorY - doorH;

  return (
    <g transform={`translate(${cx}, ${floorY}) scale(${0.5 + p * 0.5}) translate(${-cx}, ${-floorY})`} opacity={p}>
      <PropGroundShadow cx={cx} cy={floorY + 2} rx={98} ry={15} opacity={0.55} />
      <rect x={cx - doorW / 2 - 10} y={topY - 10} width={doorW + 20} height={doorH + 10} rx={12} fill="#362116" stroke="#D9AE62" strokeWidth={3} />
      <rect x={cx - doorW / 2} y={topY} width={doorW} height={doorH} rx={6} fill="#6E4429" stroke="#2B170C" strokeWidth={3} />
      <rect x={cx - 58} y={topY + 24} width={116} height={128} rx={6} fill="#5C3720" stroke="#8C5B3A" strokeWidth={2.5} />
      <rect x={cx - 58} y={topY + 184} width={116} height={140} rx={6} fill="#5C3720" stroke="#8C5B3A" strokeWidth={2.5} />
      <circle cx={cx + 56} cy={topY + 184} r={10} fill="#FFE48F" stroke="#5C3B0C" strokeWidth={2.5} />

      {/* Giant comic red STOP / X seal bolted right over the family door! */}
      <g transform={`translate(${cx}, ${topY + 180})`}>
        <circle cx={0} cy={0} r={56} fill="#D93B34" stroke="#FFF4DC" strokeWidth={6} />
        <line x1={-25} y1={-25} x2={25} y2={25} stroke="#FFF4DC" strokeWidth={11} strokeLinecap="round" />
        <line x1={25} y1={-25} x2={-25} y2={25} stroke="#FFF4DC" strokeWidth={11} strokeLinecap="round" />
      </g>
    </g>
  );
};

export const PaperKingCrown: React.FC<{
  cx: number;
  cy: number;
  opacity: number;
}> = ({ cx, cy, opacity }) => {
  if (opacity <= 0.02) return null;
  return (
    <g transform={`translate(${cx}, ${cy}) rotate(6)`} opacity={opacity}>
      <polygon
        points="-34,14 -40,-24 -14,-2 0,-32 14,-2 40,-24 34,14"
        fill="#FFE273"
        stroke="#7A4F10"
        strokeWidth={3.2}
      />
      <circle cx={0} cy={-32} r={6} fill="#D93B34" />
      <circle cx={-38} cy={-24} r={5} fill="#6CE0FF" />
      <circle cx={38} cy={-24} r={5} fill="#5CD6B5" />
    </g>
  );
};

/* ============================================================================
 * SCENE 5 PROP — SHEIKH'S CARVED LECTERN & REPLY SCROLL
 * ============================================================================ */

export const SheikhLecternAndReplyScroll: React.FC<{
  cx: number;
  floorY: number;
  timeSec: number;
}> = ({ cx, floorY, timeSec }) => {
  const deskH = 214;
  const topY = floorY - deskH;
  const shimmer = 0.78 + 0.22 * Math.sin(timeSec * 4.5);

  return (
    <g>
      <PropGroundShadow cx={cx} cy={floorY + 2} rx={136} ry={18} opacity={0.56} />
      {/* Carved pedestal lectern */}
      <rect x={cx - 88} y={floorY - 24} width={176} height={24} rx={6} fill="#3E2618" />
      <rect x={cx - 48} y={topY + 28} width={96} height={deskH - 52} fill="#593822" stroke="#D9AE62" strokeWidth={2.5} />
      {/* Slanted brass-trimmed reading surface */}
      <polygon
        points={`${cx - 122},${topY} ${cx + 122},${topY} ${cx + 106},${topY + 32} ${cx - 106},${topY + 32}`}
        fill="#754C2E"
        stroke="#E5B869"
        strokeWidth={3.5}
      />
      {/* Glowing poetic reply scroll on lectern */}
      <rect x={cx - 78} y={topY - 12} width={156} height={28} rx={10} fill="#FFF5D9" stroke="#C99642" strokeWidth={3} />
      <circle cx={cx} cy={topY - 28} r={46} fill="#FFE89C" opacity={0.18 * shimmer} />
    </g>
  );
};

/* ============================================================================
 * SCENE 6 PROPS — BRASS SPYGLASS SEARCH + EXPLOSIVE COMIC CONFETTI BURST!
 * ============================================================================ */

export const BrassSpyglassProp: React.FC<{
  x: number;
  y: number;
  rotateDeg: number;
  scale?: number;
}> = ({ x, y, rotateDeg, scale = 1 }) => (
  <g transform={`translate(${x}, ${y}) rotate(${rotateDeg}) scale(${scale})`}>
    {/* Collapsible brass telescope segments */}
    <rect x={-16} y={-10} width={44} height={20} rx={5} fill="#8C5B20" stroke="#362008" strokeWidth={2.4} />
    <rect x={24} y={-14} width={54} height={28} rx={5} fill="#D9A648" stroke="#362008" strokeWidth={2.4} />
    <rect x={74} y={-19} width={56} height={38} rx={6} fill="#F2C86B" stroke="#362008" strokeWidth={2.6} />
    <ellipse cx={130} cy={0} rx={8} ry={19} fill="#8EE4FF" stroke="#362008" strokeWidth={2.4} />
  </g>
);

export const ComicConfettiBurst: React.FC<{
  cx: number;
  cy: number;
  localSec: number;
  burstStartSec: number;
  outroClear: number;
}> = ({ cx, cy, localSec, burstStartSec, outroClear }) => {
  const t = localSec - burstStartSec;
  if (t <= 0) return null;
  const op = clamp(1 - outroClear, 0, 1);
  if (op <= 0.02) return null;

  const colors = ['#FFE48F', '#EE6C4D', '#5CD6B5', '#6CE0FF', '#FF8FA3', '#FFFFFF'];
  const pieces = Array.from({ length: 24 }).map((_, i) => {
    const ang = ((i * 15 - 165) * Math.PI) / 180;
    const speed = 180 + (i % 5) * 75;
    const px = cx + Math.cos(ang) * speed * Math.min(t, 1.4);
    const py = cy + Math.sin(ang) * speed * Math.min(t, 1.4) + 120 * Math.min(t, 1.4) * Math.min(t, 1.4);
    const rot = t * (i % 2 === 0 ? 240 : -210);
    return { px, py, rot, color: colors[i % colors.length], w: 12 + (i % 3) * 5 };
  });

  return (
    <g opacity={op * clamp(1.3 - t * 0.25, 0.25, 1)} pointerEvents="none">
      {pieces.map((p, idx) => (
        <rect
          key={idx}
          x={-p.w / 2}
          y={-6}
          width={p.w}
          height={12}
          rx={3}
          transform={`translate(${p.px}, ${p.py}) rotate(${p.rot})`}
          fill={p.color}
        />
      ))}
    </g>
  );
};
