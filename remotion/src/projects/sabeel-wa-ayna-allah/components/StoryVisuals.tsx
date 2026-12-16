import React, { useId } from 'react';
import { PropGroundShadow } from '../../../shared';

export function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

export function smoothStep(value: number, edge0: number, edge1: number): number {
  const t = clamp((value - edge0) / Math.max(1e-5, edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

function uidClean(raw: string): string {
  return raw.replace(/[^a-zA-Z0-9]/g, '');
}

/* ============================================================================
 * 1. MATTE-GOUACHE ARABIAN SHEEP FLOCK (`SculptedSheep` & `SculptedSheepFlock`)
 * Aniconic minimalist gouache wool silhouettes — ZERO eyes or cartoon faces!
 * ============================================================================ */

export interface SculptedSheepProps {
  x: number;
  floorY: number;
  scale?: number;
  facing?: 1 | -1;
  grazing?: boolean;
  resting?: boolean;
  timeSec?: number;
  phase?: number;
  tint?: 'cream' | 'warmSand' | 'twilight';
}

export const SculptedSheep: React.FC<SculptedSheepProps> = ({
  x,
  floorY,
  scale = 1,
  facing = 1,
  grazing = false,
  resting = false,
  timeSec = 0,
  phase = 0,
  tint = 'cream',
}) => {
  const uid = uidClean(useId());
  const breathe = Math.sin(timeSec * 2.6 + phase) * 1.6;
  const grazeNod = grazing ? Math.sin(timeSec * 1.9 + phase) * 5.5 : Math.sin(timeSec * 1.4 + phase) * 2.2;
  const headY = resting ? -28 : grazing ? -14 + grazeNod * 0.45 : -54 + grazeNod * 0.35;
  const headX = resting ? 42 : grazing ? 52 : 46;
  const bodyY = resting ? -22 : -46 + breathe * 0.45;

  const palette =
    tint === 'twilight'
      ? { woolTop: '#BCC8D8', woolMid: '#8C9BB0', woolDark: '#5A687D', head: '#2B3544' }
      : tint === 'warmSand'
        ? { woolTop: '#F3E3CA', woolMid: '#D8BE9A', woolDark: '#A88A65', head: '#4A3628' }
        : { woolTop: '#FAF3E6', woolMid: '#E3D4BE', woolDark: '#B8A48C', head: '#3E2E23' };

  return (
    <g transform={`translate(${x.toFixed(1)}, ${floorY.toFixed(1)}) scale(${(facing * scale).toFixed(3)}, ${scale.toFixed(3)})`}>
      <defs>
        <linearGradient id={`sh-wl-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={palette.woolTop} />
          <stop offset="65%" stopColor={palette.woolMid} />
          <stop offset="100%" stopColor={palette.woolDark} />
        </linearGradient>
      </defs>

      {/* Soft grounded shadow directly beneath hooves/body */}
      <ellipse cx={2} cy={3} rx={resting ? 54 : 46} ry={9} fill="#140C07" opacity={0.42} />

      {/* Grounded slender legs (hidden neatly when resting peacefully in dawn finale) */}
      {!resting && (
        <g stroke={palette.head} strokeWidth={6.5} strokeLinecap="round">
          <line x1={-28} y1={-32} x2={-30} y2={0} />
          <line x1={-16} y1={-30} x2={-14} y2={0} opacity={0.82} />
          <line x1={20} y1={-30} x2={22} y2={0} />
          <line x1={30} y1={-32} x2={34} y2={0} opacity={0.85} />
        </g>
      )}

      {/* Sculpted fluffy gouache fleece body */}
      <path
        d={`M -44 ${bodyY} C -54 ${bodyY - 22}, -32 ${bodyY - 40}, -10 ${bodyY - 34} C 4 ${bodyY - 44}, 30 ${bodyY - 40}, 38 ${bodyY - 22} C 52 ${bodyY - 14}, 48 ${bodyY + 14}, 30 ${bodyY + 16} C 16 ${bodyY + 24}, -16 ${bodyY + 24}, -32 ${bodyY + 16} C -48 ${bodyY + 16}, -52 ${bodyY + 2}, -44 ${bodyY} Z`}
        fill={`url(#sh-wl-${uid})`}
      />

      {/* Soft wool texture highlight puff */}
      <path
        d={`M -26 ${(bodyY - 16).toFixed(1)} Q -6 ${(bodyY - 28).toFixed(1)} 16 ${(bodyY - 18).toFixed(1)}`}
        fill="none"
        stroke="#FFFFFF"
        strokeWidth={2.4}
        strokeLinecap="round"
        opacity={0.45}
      />

      {/* Aniconic smooth dark oval sheep head & drooping ear (ZERO facial features!) */}
      <g transform={`translate(${headX.toFixed(1)}, ${headY.toFixed(1)}) rotate(${(grazing ? 34 : 10 + grazeNod).toFixed(1)})`}>
        <ellipse cx={6} cy={0} rx={15} ry={10.5} fill={palette.head} />
        <ellipse cx={-4} cy={-3} rx={6.5} ry={3.8} transform="rotate(-24 -4 -3)" fill={palette.head} />
        {/* Little wool crown tuft */}
        <circle cx={-5} cy={-8} r={7.5} fill={palette.woolTop} />
      </g>
    </g>
  );
};

export const SculptedSheepFlock: React.FC<{
  floorY: number;
  timeSec: number;
  tint?: 'cream' | 'warmSand' | 'twilight';
  resting?: boolean;
  /** Optional center shift for framing different scenes */
  offsetX?: number;
}> = ({ floorY, timeSec, tint = 'cream', resting = false, offsetX = 0 }) => (
  <g transform={`translate(${offsetX.toFixed(1)}, 0)`}>
    <SculptedSheep x={235} floorY={floorY - 16} scale={0.78} facing={1} grazing={!resting} resting={resting} timeSec={timeSec} phase={0.4} tint={tint} />
    <SculptedSheep x={325} floorY={floorY - 4} scale={0.92} facing={-1} grazing={false} resting={resting} timeSec={timeSec} phase={1.7} tint={tint} />
    <SculptedSheep x={820} floorY={floorY - 18} scale={0.76} facing={-1} grazing={!resting} resting={resting} timeSec={timeSec} phase={2.9} tint={tint} />
  </g>
);

/* ============================================================================
 * 2. SHEPHERD'S CARVED ACACIA WOODEN STAFF (`ShepherdWoodenStaff`)
 * ============================================================================ */

export const ShepherdWoodenStaff: React.FC<{
  x: number;
  bottomY: number;
  height?: number;
  tiltDeg?: number;
  opacity?: number;
}> = ({ x, bottomY, height = 310, tiltDeg = -8, opacity = 1 }) => (
  <g transform={`translate(${x.toFixed(1)}, ${bottomY.toFixed(1)}) rotate(${tiltDeg.toFixed(1)})`} opacity={opacity}>
    <path
      d={`M 0 0 L 0 ${(-height + 34).toFixed(1)} C 0 ${(-height - 8).toFixed(1)}, 34 ${(-height - 10).toFixed(1)}, 34 ${(-height + 16).toFixed(1)} C 34 ${(-height + 30).toFixed(1)}, 20 ${(-height + 34).toFixed(1)}, 14 ${(-height + 24).toFixed(1)}`}
      fill="none"
      stroke="#5C3B22"
      strokeWidth={9.5}
      strokeLinecap="round"
    />
    <path
      d={`M -1.5 -6 L -1.5 ${(-height + 34).toFixed(1)} C -1.5 ${(-height - 6).toFixed(1)}, 30 ${(-height - 8).toFixed(1)}, 31 ${(-height + 14).toFixed(1)}`}
      fill="none"
      stroke="#B68556"
      strokeWidth={2.4}
      strokeLinecap="round"
      opacity={0.72}
    />
  </g>
);

/* ============================================================================
 * 3. TRIVIAL IDLE CHATTER SMOKE PUFFS (`IdleChatterSmoke` — Scene 1)
 * Visualizes frivolous worldly chatter ("لما حد يهيف في الكلام") dissolving before Tawheed light!
 * ============================================================================ */

export const IdleChatterSmoke: React.FC<{
  fromX: number;
  fromY: number;
  barrierX: number;
  intensity: number;
  timeSec: number;
}> = ({ fromX, fromY, barrierX, intensity, timeSec }) => {
  const p = clamp(intensity, 0, 1);
  if (p <= 0.02) return null;

  return (
    <g opacity={p} pointerEvents="none">
      {[0, 1, 2, 3, 4].map((i) => {
        const life = (timeSec * 0.72 + i * 0.2) % 1;
        const x = fromX + (barrierX - fromX) * life;
        const y = fromY - life * 48 + Math.sin(timeSec * 4.5 + i * 1.4) * 14;
        const r = 10 + life * 22;
        const fade = life < 0.15 ? life / 0.15 : 1 - Math.pow((life - 0.15) / 0.85, 1.4);
        return (
          <g key={i} opacity={fade * 0.56}>
            <circle cx={x} cy={y} r={r} fill="#505B6B" />
            <circle cx={x + 8} cy={y - 6} r={r * 0.65} fill="#2A313C" opacity={0.65} />
          </g>
        );
      })}
    </g>
  );
};

/* ============================================================================
 * 4. DESERT WOLF SHADOW SILHOUETTE (`DesertWolfShadow` — Scenes 3 & 4)
 * Evocative matte-gouache silhouette creeping along ridge ("قل: أكلها الذئب") — ZERO eyes!
 * ============================================================================ */

export const DesertWolfShadow: React.FC<{
  x: number;
  y: number;
  scale?: number;
  opacity?: number;
  timeSec?: number;
}> = ({ x, y, scale = 1, opacity = 1, timeSec = 0 }) => {
  const uid = uidClean(useId());
  const op = clamp(opacity, 0, 1);
  if (op <= 0.02) return null;
  const prowlY = Math.sin(timeSec * 2.8) * 3.5;

  return (
    <g transform={`translate(${x.toFixed(1)}, ${(y + prowlY).toFixed(1)}) scale(${scale.toFixed(3)})`} opacity={op} pointerEvents="none">
      <defs>
        <radialGradient id={`wlf-h-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#9C312C" stopOpacity={0.34} />
          <stop offset="100%" stopColor="#9C312C" stopOpacity={0} />
        </radialGradient>
      </defs>
      <ellipse cx={0} cy={-38} rx={120} ry={70} fill={`url(#wlf-h-${uid})`} />
      {/* Sculpted prowling wolf silhouette (ears, snout profile, arched back, bushy tail — ZERO facial features!) */}
      <path
        d="M -92 -18 C -72 -32, -52 -42, -32 -40 C -18 -64, 18 -72, 48 -60 L 66 -78 L 72 -62 L 84 -74 L 84 -52 L 108 -42 C 110 -34, 98 -28, 82 -28 C 72 -18, 56 -14, 46 2 L 54 34 L 40 34 L 30 6 L 14 34 L 2 34 L 12 2 C -12 4, -28 2, -40 10 L -34 34 L -48 34 L -56 4 L -70 34 L -82 34 L -68 -6 C -84 -4, -104 4, -118 -4 C -110 -14, -102 -18, -92 -18 Z"
        fill="#191318"
        stroke="#B55A44"
        strokeWidth={1.6}
        strokeOpacity={0.45}
      />
    </g>
  );
};

/* ============================================================================
 * 5. HEAVENLY SKY RIPPLES (`HeavenlySkyRipples` — Scene 6 «وأين الله؟!»)
 * Radiant golden concentric waves expanding across the twilight heaven on each cry!
 * ============================================================================ */

export const HeavenlySkyRipples: React.FC<{
  cx: number;
  cy: number;
  intensity: number;
  timeSec: number;
}> = ({ cx, cy, intensity, timeSec }) => {
  const p = clamp(intensity, 0, 1);
  if (p <= 0.02) return null;

  return (
    <g opacity={p} pointerEvents="none">
      {[0, 1, 2].map((i) => {
        const life = (timeSec * 0.62 + i * 0.33) % 1;
        const r = 42 + life * 340;
        const alpha = (1 - life) * 0.62;
        return (
          <circle
            key={i}
            cx={cx}
            cy={cy}
            r={r}
            fill="none"
            stroke={i % 2 === 0 ? '#FFF2C8' : '#F2BE68'}
            strokeWidth={3.2 - life * 2}
            opacity={alpha}
          />
        );
      })}
    </g>
  );
};

/* ============================================================================
 * 6. HUMBLE DRY BREAD VS FADING FEAST PARABLE (`HumbleBreadParable` — Scene 8)
 * «مش عايز ياكل لحمة.. وممكن يروح لصاحبه يأكله عيش ناشف — وكفى بالله وكيلا»
 * Right ("أصحاب اليمين") = luminous humble clay plate with rustic dry flatbread!
 * Left = ornate dark feast platter dissolving cleanly into dust!
 * ============================================================================ */

export const HumbleBreadParable: React.FC<{
  x: number;
  y: number;
  scale?: number;
  /** `0..1` progression: feast fades away on left while dry bread glows warmly on right! */
  dissolveFeast?: number;
  breadGlow?: number;
  timeSec?: number;
}> = ({ x, y, scale = 1, dissolveFeast = 0.5, breadGlow = 0.8, timeSec = 0 }) => {
  const uid = uidClean(useId());
  const df = clamp(dissolveFeast, 0, 1);
  const bg = clamp(breadGlow, 0, 1);
  const floatY = Math.sin(timeSec * 2.1) * 4;

  return (
    <g transform={`translate(${x.toFixed(1)}, ${(y + floatY).toFixed(1)}) scale(${scale.toFixed(3)})`} pointerEvents="none">
      <defs>
        <radialGradient id={`hb-glow-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFF4D0" stopOpacity={0.58 * bg} />
          <stop offset="56%" stopColor="#F0BD68" stopOpacity={0.24 * bg} />
          <stop offset="100%" stopColor="#F0BD68" stopOpacity={0} />
        </radialGradient>
      </defs>

      {/* LEFT: Fading Worldly Meat Feast Platter dissolving gently into mist/dust */}
      <g transform={`translate(-155, 16) scale(${(1 - df * 0.14).toFixed(3)})`} opacity={(1 - df * 0.78) * 0.92}>
        <PropGroundShadow cx={0} cy={38} rx={86} ry={14} opacity={0.32 * (1 - df * 0.7)} />
        {/* Ornate dark copper platter */}
        <ellipse cx={0} cy={20} rx={82} ry={22} fill="#4A2F22" stroke="#9B6E4A" strokeWidth={2.2} />
        {/* Stylized roasted meat dome */}
        <path
          d="M -52 16 C -54 -20, -18 -34, 16 -26 C 46 -20, 56 2, 48 18 Q 0 28 -52 16 Z"
          fill="#6E352A"
          stroke="#9E5643"
          strokeWidth={1.8}
        />
        {/* Dissolving dust wisps drifting upward & away */}
        {df > 0.1 &&
          [-38, -12, 16, 40].map((dx, i) => {
            const lift = ((timeSec * 24 + i * 16) % 48) * df;
            return (
              <circle
                key={i}
                cx={dx + Math.sin(timeSec * 3 + i) * 6}
                cy={-10 - lift}
                r={5.5 * (1 - lift / 56)}
                fill="#B89B82"
                opacity={(1 - lift / 56) * df * 0.72}
              />
            );
          })}
      </g>

      {/* RIGHT («أصحاب اليمين»): Radiant Humble Clay Plate with Rustic Dry Flatbread */}
      <g transform="translate(132, 0)">
        <circle cx={0} cy={-8} r={136} fill={`url(#hb-glow-${uid})`} />
        <PropGroundShadow cx={0} cy={42} rx={88} ry={15} opacity={0.38} />
        {/* Humble hand-thrown terracotta clay plate */}
        <ellipse cx={0} cy={22} rx={84} ry={24} fill="#875639" stroke="#D9A874" strokeWidth={2.2} />
        <ellipse cx={0} cy={18} rx={64} ry={16} fill="#694028" />
        {/* Simple stacked rustic dry flatbread loaves (broken warm edge) */}
        <path
          d="M -54 12 C -52 -6, -12 -14, 24 -8 C 52 -4, 58 10, 46 20 C 20 28, -32 28, -54 12 Z"
          fill="#D9B17C"
          stroke="#9E7244"
          strokeWidth={2}
        />
        <path
          d="M -42 2 C -38 -14, -4 -20, 28 -14 C 48 -10, 48 4, 34 12 C 12 18, -28 16, -42 2 Z"
          fill="#EAD0A3"
          stroke="#B58958"
          strokeWidth={1.8}
        />
        {/* Cracked dry-bread artisan crust marks (pure tactile texture, zero text) */}
        <path d="M -18 -4 L -4 2 L 10 -6 M 8 4 L 22 0" fill="none" stroke="#9B6E40" strokeWidth={1.8} strokeLinecap="round" opacity={0.65} />

        {/* Warm golden Barakah light sparkles rising from humble contentment */}
        {[
          { sx: -46, sy: -36, r: 9, ph: 0.3 },
          { sx: 48, sy: -44, r: 10.5, ph: 1.9 },
          { sx: 4, sy: -68, r: 12, ph: 3.1 },
        ].map((st, i) => {
          const tw = 0.6 + 0.4 * Math.sin(timeSec * 5.2 + st.ph);
          const r = st.r * tw * bg;
          return (
            <path
              key={i}
              d={`M ${st.sx} ${st.sy - r} Q ${st.sx} ${st.sy} ${st.sx + r} ${st.sy} Q ${st.sx} ${st.sy} ${st.sx} ${st.sy + r} Q ${st.sx} ${st.sy} ${st.sx - r} ${st.sy} Q ${st.sx} ${st.sy} ${st.sx} ${st.sy - r} Z`}
              fill="#FFF6D6"
              opacity={0.92 * bg}
            />
          );
        })}
      </g>
    </g>
  );
};

/* ============================================================================
 * 7. SUBTLE BOTTOM GROUNDING VIGNETTE (`SubtleBottomGroundingFade`)
 * ============================================================================ */

export const SubtleBottomGroundingFade: React.FC<{
  floorY?: number;
}> = ({ floorY = 1540 }) => {
  const uid = uidClean(useId());
  return (
    <g pointerEvents="none">
      <defs>
        <linearGradient id={`sbg-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#0D0907" stopOpacity={0} />
          <stop offset="68%" stopColor="#0D0907" stopOpacity={0.56} />
          <stop offset="100%" stopColor="#090604" stopOpacity={0.88} />
        </linearGradient>
      </defs>
      <rect x={-260} y={floorY} width={1600} height={480} fill={`url(#sbg-${uid})`} />
    </g>
  );
};
