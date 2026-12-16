import React, { useId } from 'react';
import { Easing } from 'remotion';
import { computeGravityDrop } from '../../../shared';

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
 * 1. GROUNDING & MATTE ARCHITECTURAL GOUACHE BACKDROPS (100% Zero Text / Faces)
 * Layered seamlessly over raster gouache plates OR rich standalone if plate empty.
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
  opacity = 0.88,
}) => {
  const id = `sbg-${uidClean(useId())}`;
  return (
    <g pointerEvents="none">
      <defs>
        <linearGradient id={id} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={topColor} stopOpacity={0} />
          <stop offset="22%" stopColor={topColor} stopOpacity={opacity * 0.52} />
          <stop offset="55%" stopColor={bottomColor} stopOpacity={opacity * 0.88} />
          <stop offset="100%" stopColor={bottomColor} stopOpacity={0.98} />
        </linearGradient>
      </defs>
      <rect x={-160} y={floorY - 22} width={1400} height={1920 - floorY + 260} fill={`url(#${id})`} />
    </g>
  );
};

/** Procedural Matte Gouache Stone Colonnade (used in S1 & S8, blends gently with any raster plate) */
export const GouacheColonnadeBackdrop: React.FC<{
  floorY?: number;
  warmRightStrength?: number;
  coolLeftStrength?: number;
}> = ({ floorY = 1390, warmRightStrength = 0.72, coolLeftStrength = 0.58 }) => {
  const uid = uidClean(useId());
  return (
    <g pointerEvents="none">
      <defs>
        <linearGradient id={`col-sky-${uid}`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#121A2B" stopOpacity={coolLeftStrength} />
          <stop offset="46%" stopColor="#201814" stopOpacity={0.42} />
          <stop offset="100%" stopColor="#4A3220" stopOpacity={warmRightStrength} />
        </linearGradient>
        <linearGradient id={`col-flr-${uid}`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#141824" />
          <stop offset="48%" stopColor="#1E1712" />
          <stop offset="100%" stopColor="#2F2116" />
        </linearGradient>
      </defs>
      <rect x={-120} y={-120} width={1320} height={floorY + 120} fill={`url(#col-sky-${uid})`} />

      {/* Layered matte pointed travertine arches receding softly */}
      {[
        { x: 160, w: 220, fill: '#171C28', op: 0.54 },
        { x: 540, w: 320, fill: '#231A14', op: 0.36 },
        { x: 920, w: 220, fill: '#352418', op: 0.56 },
      ].map((a, idx) => (
        <g key={idx} opacity={a.op}>
          <path
            d={`M ${a.x - a.w / 2} ${floorY} L ${a.x - a.w / 2} 560 Q ${a.x - a.w / 2} 360 ${a.x} 275 Q ${a.x + a.w / 2} 360 ${a.x + a.w / 2} 560 L ${a.x + a.w / 2} ${floorY} Z`}
            fill="none"
            stroke={idx === 2 ? '#C49A74' : idx === 0 ? '#5C7296' : '#8C6B50'}
            strokeWidth={6}
            opacity={0.42}
          />
          <rect x={a.x - a.w / 2 - 28} y={140} width={32} height={floorY - 140} fill={a.fill} />
          <rect x={a.x + a.w / 2 - 4} y={140} width={32} height={floorY - 140} fill={a.fill} />
        </g>
      ))}

      {/* Subtle architectural cornice band */}
      <rect x={-120} y={168} width={1320} height={18} fill="#140F0C" opacity={0.48} />
      <line x1={-120} y1={186} x2={1200} y2={186} stroke="#E6C9A8" strokeWidth={1.6} opacity={0.18} />

      {/* Calm flat matte travertine floor with subtle perspective joints */}
      <rect x={-120} y={floorY} width={1320} height={660} fill={`url(#col-flr-${uid})`} opacity={0.9} />
      <line x1={-120} y1={floorY} x2={1200} y2={floorY} stroke="#B89778" strokeWidth={2} opacity={0.28} />
      {[-340, -140, 80, 300, 520].map((dx, i) => (
        <line
          key={i}
          x1={540 + dx * 0.45}
          y1={floorY}
          x2={540 + dx * 1.9}
          y2={1920}
          stroke="#0A0706"
          strokeWidth={1.8}
          opacity={0.25}
        />
      ))}
    </g>
  );
};

/** Procedural Matte Gouache Warm Sanctuary Atrium Archway (S2, S3, S7) */
export const GouacheSanctuaryBackdrop: React.FC<{
  floorY?: number;
  lightVariant?: 'dawnGold' | 'warmAmber' | 'quietEvening';
  archCenterX?: number;
  archWidth?: number;
}> = ({
  floorY = 1390,
  lightVariant = 'dawnGold',
  archCenterX = 540,
  archWidth = 560,
}) => {
  const uid = uidClean(useId());
  const isDawn = lightVariant === 'dawnGold';
  const isAmber = lightVariant === 'warmAmber';
  const wallOuter = isDawn ? '#2F2217' : isAmber ? '#2A1D14' : '#1E1611';
  const wallMid = isDawn ? '#4A3524' : isAmber ? '#3E2B1C' : '#2C2018';
  const innerTop = isDawn ? '#FFF6DE' : isAmber ? '#F7D9A4' : '#D9B17C';
  const innerBot = isDawn ? '#E6C28E' : isAmber ? '#BA855E' : '#6A4B34';
  const floorCol = isDawn ? '#3B2B1E' : isAmber ? '#291D14' : '#1D1510';

  const hw = archWidth / 2;
  const springY = 660;
  const apexY = 310;
  const archPath = `M ${archCenterX - hw} ${floorY} L ${archCenterX - hw} ${springY} Q ${archCenterX - hw} ${apexY + 95} ${archCenterX} ${apexY} Q ${archCenterX + hw} ${apexY + 95} ${archCenterX + hw} ${springY} L ${archCenterX + hw} ${floorY} Z`;

  return (
    <g pointerEvents="none">
      <defs>
        <linearGradient id={`san-wall-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={wallOuter} />
          <stop offset="65%" stopColor={wallMid} />
          <stop offset="100%" stopColor={wallOuter} />
        </linearGradient>
        <linearGradient id={`san-in-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={innerTop} stopOpacity={isDawn ? 0.92 : 0.72} />
          <stop offset="58%" stopColor={innerBot} stopOpacity={isDawn ? 0.65 : 0.45} />
          <stop offset="100%" stopColor={floorCol} stopOpacity={0.35} />
        </linearGradient>
        <radialGradient id={`san-pool-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFF5DA" stopOpacity={isDawn ? 0.34 : 0.22} />
          <stop offset="65%" stopColor="#E6C9A8" stopOpacity={0.09} />
          <stop offset="100%" stopColor="#E6C9A8" stopOpacity={0} />
        </radialGradient>
      </defs>

      {/* Matte gouache plaster wall */}
      <rect x={-120} y={-120} width={1320} height={floorY + 120} fill={`url(#san-wall-${uid})`} opacity={0.84} />
      {/* Warm sunlit pointed Islamic arch opening */}
      <path d={archPath} fill={`url(#san-in-${uid})`} />
      {/* Recessed inner soffit thickness + delicate bronze line */}
      <path d={archPath} fill="none" stroke="#1E140D" strokeWidth={24} opacity={0.35} />
      <path d={archPath} fill="none" stroke="#E6C9A8" strokeWidth={3.5} opacity={0.55} />
      {/* Subtle secondary outer molding arch */}
      <path
        d={`M ${archCenterX - hw - 36} ${floorY} L ${archCenterX - hw - 36} ${springY - 10} Q ${archCenterX - hw - 36} ${apexY + 55} ${archCenterX} ${apexY - 46} Q ${archCenterX + hw + 36} ${apexY + 55} ${archCenterX + hw + 36} ${springY - 10} L ${archCenterX + hw + 36} ${floorY}`}
        fill="none"
        stroke="#C49A74"
        strokeWidth={2}
        opacity={0.32}
      />

      {/* Quiet matte travertine floor + warm arched light pool */}
      <rect x={-120} y={floorY} width={1320} height={660} fill={floorCol} opacity={0.92} />
      <line x1={-120} y1={floorY} x2={1200} y2={floorY} stroke="#E6C9A8" strokeWidth={2} opacity={0.35} />
      <ellipse cx={archCenterX} cy={floorY + 24} rx={hw * 1.15} ry={66} fill={`url(#san-pool-${uid})`} />
    </g>
  );
};

/* ============================================================================
 * 2. BESPOKE VISUAL PARABLE PROPS (Scene-specific organic metaphors!)
 * ============================================================================ */

/**
 * S1: PROTECTIVE BARRIER WALL («حائط صد»)
 * Carved travertine stone wall rising with physics + falling masonry chips + dust puff.
 */
export const ProtectiveBarrierWall: React.FC<{
  x: number;
  floorY: number;
  /** `0` = hidden below floor, `1` = fully raised monumental stone barrier */
  riseProgress: number;
  localSec: number;
  impactSec?: number;
  wallWidth?: number;
  maxHeight?: number;
}> = ({
  x,
  floorY,
  riseProgress,
  localSec,
  impactSec = 4.2,
  wallWidth = 96,
  maxHeight = 690,
}) => {
  const uid = uidClean(useId());
  const p = clamp(riseProgress, 0, 1);
  if (p <= 0.005) return null;

  const h = maxHeight * p;
  const topY = floorY - h;
  const hw = wallWidth / 2;
  const clipId = `pbw-clip-${uid}`;
  const faceGrad = `pbw-face-${uid}`;
  const dustEnv = Math.max(0, 1 - Math.abs(localSec - (impactSec + 0.55)) / 0.9);

  // Small falling dust/stone pebbles using real computeGravityDrop
  const chips = [
    { ox: -hw - 18, delay: 0.12, r: 5.5, vy: 280 },
    { ox: hw + 22, delay: 0.18, r: 4.5, vy: 240 },
    { ox: -hw - 36, delay: 0.28, r: 3.8, vy: 190 },
    { ox: hw + 40, delay: 0.34, r: 5.0, vy: 260 },
  ];

  return (
    <g>
      <defs>
        <clipPath id={clipId}>
          <rect x={x - hw - 24} y={floorY - maxHeight - 40} width={wallWidth + 48} height={maxHeight + 44} />
        </clipPath>
        {/* Warm amber key on RIGHT (safe side), cool slate shadow on LEFT (temptation side) */}
        <linearGradient id={faceGrad} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#262B38" />
          <stop offset="28%" stopColor="#463C35" />
          <stop offset="70%" stopColor="#8E725A" />
          <stop offset="100%" stopColor="#DFC09C" />
        </linearGradient>
      </defs>

      {/* Floor fissure & base AO shadow */}
      <ellipse cx={x} cy={floorY + 3} rx={hw + 44 * p} ry={14 * p} fill="#080605" opacity={0.68} />

      <g clipPath={`url(#${clipId})`}>
        {/* Stone pillar body */}
        <rect
          x={x - hw}
          y={topY}
          width={wallWidth}
          height={h + 12}
          rx={4}
          fill={`url(#${faceGrad})`}
          stroke="#2A1E16"
          strokeWidth={2.5}
        />
        {/* Stepped carved stone capstone */}
        <rect
          x={x - hw - 10}
          y={topY - 12}
          width={wallWidth + 20}
          height={22}
          rx={4}
          fill="#6E5745"
          stroke="#E6C9A8"
          strokeWidth={1.8}
        />
        {/* Crisp dressed masonry courses */}
        {[0.18, 0.36, 0.54, 0.72, 0.88].map((frac, idx) => {
          const cy = topY + maxHeight * frac;
          if (cy > floorY) return null;
          return (
            <g key={idx} opacity={0.42}>
              <line x1={x - hw + 4} y1={cy} x2={x + hw - 4} y2={cy} stroke="#1B130E" strokeWidth={2} />
              <line x1={x - hw + 4} y1={cy + 2} x2={x + hw - 4} y2={cy + 2} stroke="#FFE6BE" strokeWidth={1} opacity={0.35} />
              <line
                x1={x + (idx % 2 === 0 ? -12 : 14)}
                y1={cy}
                x2={x + (idx % 2 === 0 ? -12 : 14)}
                y2={Math.min(floorY, cy + maxHeight * 0.18)}
                stroke="#1B130E"
                strokeWidth={1.6}
              />
            </g>
          );
        })}
        {/* Subtle carved geometric diamond seal near top (100% pure visual, zero text) */}
        <polygon
          points={`${x},${topY + 58} ${x + 18},${topY + 86} ${x},${topY + 114} ${x - 18},${topY + 86}`}
          fill="none"
          stroke="#FFE2A8"
          strokeWidth={2}
          opacity={0.62}
        />
        <circle cx={x} cy={topY + 86} r={5} fill="#FFE2A8" opacity={0.75} />

        {/* Bright warm rim along RIGHT (safe sanctuary side) */}
        <line x1={x + hw - 2} y1={topY} x2={x + hw - 2} y2={floorY} stroke="#FFE8BE" strokeWidth={3.5} opacity={0.75} />
      </g>

      {/* Soft rising dust clouds at floor seam during emergence */}
      {dustEnv > 0.03 && (
        <g opacity={dustEnv * 0.45} pointerEvents="none">
          <ellipse cx={x - hw - 22} cy={floorY - 8} rx={48 + (1 - dustEnv) * 34} ry={18} fill="#BFA488" />
          <ellipse cx={x + hw + 24} cy={floorY - 10} rx={52 + (1 - dustEnv) * 38} ry={20} fill="#DFC5A6" />
        </g>
      )}

      {/* Rebounding stone chips with real gravity physics */}
      {chips.map((c, idx) => {
        const drop = computeGravityDrop({
          localSec,
          startSec: impactSec + c.delay,
          durationSec: 0.42 + idx * 0.04,
          x: x + c.ox,
          driftX: c.ox > 0 ? 18 : -18,
          startY: floorY - 120 - idx * 35,
          groundY: floorY,
          bounces: 2,
          restitution: 0.36,
        });
        if (localSec < impactSec + c.delay) return null;
        const fade = clamp(1 - (localSec - (impactSec + 2.4)) / 1.2, 0, 1);
        return (
          <circle
            key={idx}
            cx={drop.x}
            cy={drop.y - c.r}
            r={c.r}
            fill={c.ox > 0 ? '#C7A98B' : '#5C544E'}
            opacity={fade * 0.85}
          />
        );
      })}
    </g>
  );
};

/**
 * S1 & S7: COLD SHIMMERING MIRAGE SPARKS (Chaste symbolic motif for fleeting worldly temptation)
 * Drifting cold violet-blue & pale crimson moth-like light wisps — ZERO inappropriate imagery!
 */
export const MirageSparkCluster: React.FC<{
  cx: number;
  cy: number;
  timeSec: number;
  intensity?: number;
  /** X coordinate of barrier wall that physically deflects sparks away from the right side! */
  blockedAtX?: number;
}> = ({ cx, cy, timeSec, intensity = 1, blockedAtX }) => {
  const uid = uidClean(useId());
  const op = clamp(intensity, 0, 1);
  if (op <= 0.02) return null;

  const wisps = [
    { ox: -40, oy: -120, rx: 42, ry: 22, speed: 1.9, col: '#9B82F3', sz: 10 },
    { ox: 25, oy: -60, rx: 56, ry: 28, speed: 2.3, col: '#E87A90', sz: 8.5 },
    { ox: -15, oy: 10, rx: 48, ry: 34, speed: 1.6, col: '#64B5FF', sz: 11 },
    { ox: 44, oy: -175, rx: 38, ry: 18, speed: 2.7, col: '#D67CE6', sz: 7.5 },
    { ox: -62, oy: -35, rx: 32, ry: 24, speed: 2.1, col: '#7EA8FF', sz: 6.5 },
    { ox: 12, oy: 75, rx: 44, ry: 20, speed: 1.8, col: '#F07E88', sz: 8 },
  ];

  return (
    <g opacity={op} pointerEvents="none">
      <defs>
        <radialGradient id={`mir-aura-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#9B82F3" stopOpacity={0.28} />
          <stop offset="55%" stopColor="#64B5FF" stopOpacity={0.1} />
          <stop offset="100%" stopColor="#64B5FF" stopOpacity={0} />
        </radialGradient>
      </defs>
      <ellipse cx={cx} cy={cy - 40} rx={165} ry={215} fill={`url(#mir-aura-${uid})`} />

      {wisps.map((w, i) => {
        const rawX = cx + w.ox + Math.sin(timeSec * w.speed + i * 1.4) * w.rx;
        const clampedX = blockedAtX !== undefined ? Math.min(blockedAtX - 18 - (i % 3) * 10, rawX) : rawX;
        const wy = cy + w.oy + Math.cos(timeSec * (w.speed * 0.85) + i * 2.1) * w.ry;
        const wing = 0.55 + 0.45 * Math.sin(timeSec * 8 + i * 1.9);
        const pulse = 0.72 + 0.28 * Math.sin(timeSec * 3.8 + i);
        return (
          <g key={i} transform={`translate(${clampedX.toFixed(1)}, ${wy.toFixed(1)})`} opacity={pulse}>
            <circle cx={0} cy={0} r={w.sz * 2.5} fill={w.col} opacity={0.18} />
            {/* Stylized abstract glowing diamond-moth wisp */}
            <path
              d={`M 0 ${-w.sz} L ${(w.sz * 1.2 * wing).toFixed(1)} 0 L 0 ${w.sz} L ${(-w.sz * 1.2 * wing).toFixed(1)} 0 Z`}
              fill={w.col}
              opacity={0.86}
            />
            <circle cx={0} cy={0} r={w.sz * 0.35} fill="#FFFFFF" opacity={0.9} />
          </g>
        );
      })}
    </g>
  );
};

/**
 * S5: CRACKED GLASS LIGHT VESSEL («الوعاء المثقوب — عدم الاكتفاء»)
 * Warm golden liquid light pours into the vessel from above, yet leaks out through a dark bottom crack!
 */
export const CrackedLightVessel: React.FC<{
  x: number;
  y: number;
  scale?: number;
  fillRatio: number;
  leakIntensity: number;
  timeSec: number;
}> = ({ x, y, scale = 1, fillRatio, leakIntensity, timeSec }) => {
  const uid = uidClean(useId());
  const fill = clamp(fillRatio, 0.08, 0.92);
  const leak = clamp(leakIntensity, 0, 1);
  const clipId = `clv-clip-${uid}`;
  const liqId = `clv-liq-${uid}`;
  const waterTopY = 76 - fill * 136;

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`} pointerEvents="none">
      <defs>
        <clipPath id={clipId}>
          <path d="M -38 -64 L 38 -64 C 54 -20, 56 36, 36 74 C 18 88, -18 88, -36 74 C -56 36, -54 -20, -38 -64 Z" />
        </clipPath>
        <linearGradient id={liqId} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FFF5D4" stopOpacity={0.82} />
          <stop offset="55%" stopColor="#FFD275" stopOpacity={0.62} />
          <stop offset="100%" stopColor="#BA7A3A" stopOpacity={0.75} />
        </linearGradient>
      </defs>

      {/* Incoming golden pour stream from above */}
      <line
        x1={0}
        y1={-170}
        x2={0}
        y2={waterTopY}
        stroke="#FFE5A3"
        strokeWidth={5 + Math.sin(timeSec * 6) * 1}
        strokeLinecap="round"
        opacity={0.65}
      />

      {/* Glowing golden light-water trapped inside goblet/vessel */}
      <g clipPath={`url(#${clipId})`}>
        <rect x={-70} y={waterTopY} width={140} height={180} fill={`url(#${liqId})`} />
        <ellipse cx={0} cy={waterTopY} rx={48} ry={7} fill="#FFFDF4" opacity={0.72} />
      </g>

      {/* Sculpted matte blown-glass vessel silhouette */}
      <path
        d="M -42 -72 L -38 -64 C -54 -20, -56 36, -36 74 C -18 88, 18 88, 36 74 C 56 36, 54 -20, 38 -64 L 42 -72 Z"
        fill="rgba(255, 244, 218, 0.08)"
        stroke="#E6C9A8"
        strokeWidth={3.2}
        strokeLinejoin="round"
      />
      <ellipse cx={0} cy={-70} rx={42} ry={9} fill="none" stroke="#FFE4A6" strokeWidth={2.4} />
      <path d="M -30 -44 C -40 -10, -40 28, -26 56" fill="none" stroke="#FFFFFF" strokeWidth={3} strokeLinecap="round" opacity={0.28} />

      {/* Dark diagonal jagged hairline fracture near lower-left wall */}
      {leak > 0.04 && (
        <g opacity={leak}>
          <polyline
            points="-18,32 -6,48 -14,62 -4,78 6,84"
            fill="none"
            stroke="#0A0C16"
            strokeWidth={3.4}
            strokeLinejoin="round"
          />
          <polyline
            points="-6,48 8,54"
            fill="none"
            stroke="#64B5FF"
            strokeWidth={1.6}
            opacity={0.7}
          />
          {/* Leaking droplets falling endlessly out the bottom */}
          {[0, 0.33, 0.66].map((phase, i) => {
            const u = (timeSec * 1.35 + phase) % 1;
            const dy = 86 + u * u * 155;
            const alpha = (1 - u) * leak;
            return (
              <ellipse
                key={i}
                cx={-4 + (i - 1) * 5}
                cy={dy}
                rx={3.6 * (1 - u * 0.35)}
                ry={7.5 * (1 - u * 0.2)}
                fill="#FFE29E"
                opacity={alpha * 0.85}
              />
            );
          })}
        </g>
      )}
    </g>
  );
};

/**
 * S6: DARK COLD MAGNETIC LODESTONE SHARD («مغناطيس الحرام المحرّف للفطرة»)
 * Pulls the brass compass needle sideways with subtle curved field arcs (matte painterly, NO sci-fi HUD!)
 */
export const DarkLodestoneShard: React.FC<{
  x: number;
  y: number;
  targetX: number;
  targetY: number;
  pullStrength: number;
  timeSec: number;
}> = ({ x, y, targetX, targetY, pullStrength, timeSec }) => {
  const uid = uidClean(useId());
  const p = clamp(pullStrength, 0, 1);
  if (p <= 0.02) return null;

  const hoverY = Math.sin(timeSec * 2.8) * 9;
  const sx = x;
  const sy = y + hoverY;

  return (
    <g opacity={p} pointerEvents="none">
      <defs>
        <radialGradient id={`lode-glow-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#64B5FF" stopOpacity={0.34} />
          <stop offset="52%" stopColor="#7842A8" stopOpacity={0.14} />
          <stop offset="100%" stopColor="#14090B" stopOpacity={0} />
        </radialGradient>
      </defs>

      {/* Subtle organic smoke-like magnetic tug threads pulling compass toward the cold shard */}
      {[-34, 0, 34].map((bend, i) => {
        const mx = (sx + targetX) * 0.5;
        const my = (sy + targetY) * 0.5 + bend + Math.sin(timeSec * 5 + i) * 10;
        const waveAlpha = (0.28 + 0.16 * Math.sin(timeSec * 6.5 + i * 1.4)) * p;
        return (
          <path
            key={i}
            d={`M ${sx + 24} ${sy} Q ${mx} ${my} ${targetX - 70} ${targetY}`}
            fill="none"
            stroke={i === 1 ? '#FF6B63' : '#7CAEFF'}
            strokeWidth={i === 1 ? 2.8 : 1.8}
            strokeDasharray="14 12"
            strokeDashoffset={timeSec * 62 * (i % 2 === 0 ? 1 : 1.25)}
            strokeLinecap="round"
            opacity={waveAlpha}
          />
        );
      })}

      {/* Jagged dark basalt shard glowing with cold blue-crimson edge */}
      <circle cx={sx} cy={sy} r={92} fill={`url(#lode-glow-${uid})`} />
      <g transform={`translate(${sx.toFixed(1)}, ${sy.toFixed(1)}) rotate(${(Math.sin(timeSec * 2.1) * 5).toFixed(2)})`}>
        <polygon
          points="0,-58 34,-18 24,48 -8,62 -36,16 -26,-36"
          fill="#161924"
          stroke="#7CAEFF"
          strokeWidth={2.4}
          strokeLinejoin="round"
        />
        <polygon points="0,-58 34,-18 4,6 -26,-36" fill="#252C40" opacity={0.75} />
        <polyline points="-14,-18 6,6 -2,38" fill="none" stroke="#FF6B63" strokeWidth={2.2} opacity={0.82} />
      </g>
    </g>
  );
};

/**
 * S2/S3/S5: Brass Hanging Chain connecting ceiling beam down to each `GuidingLantern`.
 */
export const HangingLanternChain: React.FC<{
  x: number;
  topY?: number;
  lanternY: number;
  color?: string;
  opacity?: number;
}> = ({ x, topY = -80, lanternY, color = '#9E7855', opacity = 0.72 }) => (
  <g pointerEvents="none" opacity={opacity}>
    <line x1={x} y1={topY} x2={x} y2={lanternY + 4} stroke={color} strokeWidth={2.6} strokeDasharray="8 5" />
    <circle cx={x} cy={lanternY + 3} r={4} fill="#E6C9A8" />
  </g>
);

/**
 * S3: Carved Travertine Pedestal elevating the First Lantern («الأولى») on the RIGHT virtue side.
 */
export const StonePedestal: React.FC<{
  x: number;
  floorY: number;
  height?: number;
  width?: number;
  highlighted?: boolean;
}> = ({ x, floorY, height = 165, width = 112, highlighted = true }) => {
  const hw = width / 2;
  const topY = floorY - height;
  return (
    <g pointerEvents="none">
      <ellipse cx={x} cy={floorY + 3} rx={hw + 22} ry={11} fill="#090604" opacity={0.55} />
      <rect
        x={x - hw * 0.8}
        y={topY + 18}
        width={width * 0.8}
        height={height - 18}
        fill={highlighted ? '#594230' : '#32261E'}
        stroke={highlighted ? '#E6C9A8' : '#7A614C'}
        strokeWidth={2}
      />
      <rect
        x={x - hw}
        y={topY}
        width={width}
        height={22}
        rx={4}
        fill={highlighted ? '#87664B' : '#45352A'}
        stroke={highlighted ? '#FFE4A6' : '#8A6F58'}
        strokeWidth={2}
      />
      <rect
        x={x - hw * 0.94}
        y={floorY - 16}
        width={width * 0.94}
        height={16}
        rx={3}
        fill={highlighted ? '#6E523C' : '#3A2C23'}
      />
    </g>
  );
};
