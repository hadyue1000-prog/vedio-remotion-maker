import React, { useId } from 'react';
import { PropGroundShadow, computeBallisticArc, computeGravityDrop } from '../../../shared';
import { WADI_PALETTES } from '../config';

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
}> = ({ floorY = 1490, color = '#0D0908' }) => {
  const uid = uidClean(useId());
  return (
    <g pointerEvents="none">
      <defs>
        <linearGradient id={`wd-bgf-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={color} stopOpacity={0} />
          <stop offset="56%" stopColor={color} stopOpacity={0.58} />
          <stop offset="100%" stopColor={color} stopOpacity={0.96} />
        </linearGradient>
      </defs>
      <rect x={-260} y={floorY + 32} width={1600} height={460} fill={`url(#wd-bgf-${uid})`} />
    </g>
  );
};

/* ============================================================================
 * SCENE 1 PROP — ELUSIVE GOLDEN MIRAGE FINISH ARCH (SHIFTS AWAY AS YOU APPROACH!)
 * ============================================================================ */

export const ShiftingMirageGoalArch: React.FC<{
  cx: number;
  floorY: number;
  timeSec: number;
  mirageShift: number; // 0 -> 1 arch dematerializes & slides further left!
}> = ({ cx, floorY, timeSec, mirageShift }) => {
  const uid = uidClean(useId());
  const ms = clamp(mirageShift, 0, 1);
  const pulse = 0.78 + 0.22 * Math.sin(timeSec * 5.2);
  const shimmerOffset = Math.sin(timeSec * 11) * ms * 5;
  const archW = 166;
  const archH = 382;
  const topY = floorY - archH;

  return (
    <g transform={`translate(${shimmerOffset}, 0)`}>
      <defs>
        <radialGradient id={`wd-archglow-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFF5C4" stopOpacity="0.65" />
          <stop offset="52%" stopColor="#F0B542" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#F0B542" stopOpacity="0" />
        </radialGradient>
      </defs>

      <PropGroundShadow cx={cx} cy={floorY + 2} rx={115} ry={16} opacity={0.44 * (1 - ms * 0.35)} />

      {/* Ghost echo trailing behind where the goal USED to be! */}
      {ms > 0.05 && (
        <g opacity={ms * 0.35} transform={`translate(${ms * 110}, 0)`}>
          <path
            d={`M ${cx - archW / 2} ${floorY} L ${cx - archW / 2} ${topY + 120} Q ${cx - archW / 2} ${topY} ${cx} ${topY} Q ${cx + archW / 2} ${topY} ${cx + archW / 2} ${topY + 120} L ${cx + archW / 2} ${floorY}`}
            fill="none"
            stroke="#FFE699"
            strokeWidth={4}
            strokeDasharray="10 12"
          />
        </g>
      )}

      {/* Shimmering Golden Mirage Arch */}
      <circle cx={cx} cy={topY + 165} r={168} fill={`url(#wd-archglow-${uid})`} opacity={pulse} />
      <path
        d={`M ${cx - archW / 2} ${floorY} L ${cx - archW / 2} ${topY + 120} Q ${cx - archW / 2} ${topY} ${cx} ${topY} Q ${cx + archW / 2} ${topY} ${cx + archW / 2} ${topY + 120} L ${cx + archW / 2} ${floorY}`}
        fill="#FFE38A"
        fillOpacity={0.14 * pulse}
        stroke="#FFE89C"
        strokeWidth={6}
        strokeDasharray={ms > 0.25 ? '18 10' : undefined}
      />
      <path
        d={`M ${cx - archW / 2 + 20} ${floorY} L ${cx - archW / 2 + 20} ${topY + 130} Q ${cx - archW / 2 + 20} ${topY + 26} ${cx} ${topY + 26} Q ${cx + archW / 2 - 20} ${topY + 26} ${cx + archW / 2 - 20} ${topY + 130} L ${cx + archW / 2 - 20} ${floorY}`}
        fill="none"
        stroke="#FFF8D9"
        strokeWidth={2.2}
        opacity={0.68}
      />

      {/* Crown-shaped gleaming gold gem floating at center of mirage arch */}
      <g transform={`translate(${cx}, ${topY + 165 + Math.sin(timeSec * 4) * 10})`}>
        <polygon points="0,-34 26,-6 0,32 -26,-6" fill="#FFE68C" stroke="#8F5D14" strokeWidth={2.8} />
        <line x1={-26} y1={-6} x2={26} y2={-6} stroke="#FFFFFF" strokeWidth={2.2} opacity={0.85} />
      </g>
    </g>
  );
};

/* ============================================================================
 * SCENE 2 PROP — MULTIPLYING GOLDEN MIRAGE TOKENS RECEDING INTO INFINITY
 * ============================================================================ */

export const MultiplyingMirageTokens: React.FC<{
  timeSec: number;
  fadeOut: number;
}> = ({ timeSec, fadeOut }) => {
  const op = clamp(1 - fadeOut, 0, 1);
  if (op <= 0.02) return null;

  const tokens = Array.from({ length: 12 }).map((_, i) => {
    const cycle = (timeSec * 0.45 + i * 0.083) % 1;
    // Tokens drift AWAY toward the center-left horizon (`RTL` endless pull)
    const x = 760 - cycle * 470 + Math.sin(cycle * 9 + i) * 44;
    const y = 1320 - cycle * 320 + Math.cos(timeSec * 5 + i) * 14;
    const sc = 1.15 - cycle * 0.65;
    const alpha = Math.sin(cycle * Math.PI) * 0.9;
    return { x, y, sc, alpha };
  });

  return (
    <g opacity={op} pointerEvents="none">
      {tokens.map((t, idx) => (
        <g key={idx} transform={`translate(${t.x}, ${t.y}) scale(${t.sc})`} opacity={t.alpha}>
          <circle cx={0} cy={0} r={22} fill="#F5C44E" stroke="#7A4C0E" strokeWidth={2.8} />
          <circle cx={0} cy={0} r={13} fill="none" stroke="#FFF6CC" strokeWidth={2} />
          <polygon points="0,-7 6,0 0,7 -6,0" fill="#FFF9DE" />
        </g>
      ))}
    </g>
  );
};

/* ============================================================================
 * SCENE 4 PROPS — COLOSSAL HOURGLASS OF LIFE + BALLISTIC GOLD COINS + 99.8% VAULT METER
 * ============================================================================ */

export const ColossalHourglassOfLife: React.FC<{
  cx: number;
  floorY: number;
  drainProgress: number; // 0 -> 1 life draining rapidly from top bulb to bottom!
  timeSec: number;
}> = ({ cx, floorY, drainProgress, timeSec }) => {
  const uid = uidClean(useId());
  const d = clamp(drainProgress, 0.08, 0.96);
  const h = 390;
  const topY = floorY - h;
  const midY = topY + h * 0.5;
  const topSandH = (1 - d) * 116;
  const botSandH = d * 116;

  return (
    <g>
      <defs>
        <linearGradient id={`wd-hgbrass-${uid}`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#7C5016" />
          <stop offset="48%" stopColor="#F2C86B" />
          <stop offset="100%" stopColor="#5C390E" />
        </linearGradient>
        <linearGradient id={`wd-hgglass-${uid}`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#FFF7DC" stopOpacity="0.34" />
          <stop offset="50%" stopColor="#FFE6A8" stopOpacity="0.08" />
          <stop offset="100%" stopColor="#FFF7DC" stopOpacity="0.26" />
        </linearGradient>
      </defs>

      <PropGroundShadow cx={cx} cy={floorY + 2} rx={84} ry={15} opacity={0.56} />

      {/* Ornate turned brass side columns */}
      <rect x={cx - 66} y={topY + 18} width={11} height={h - 36} rx={4} fill={`url(#wd-hgbrass-${uid})`} />
      <rect x={cx + 55} y={topY + 18} width={11} height={h - 36} rx={4} fill={`url(#wd-hgbrass-${uid})`} />

      {/* Hourglass crystal bulbs */}
      <path
        d={`M ${cx - 52} ${topY + 22} Q ${cx - 52} ${midY - 26} ${cx - 8} ${midY} Q ${cx - 52} ${midY + 26} ${cx - 52} ${floorY - 22} L ${cx + 52} ${floorY - 22} Q ${cx + 52} ${midY + 26} ${cx + 8} ${midY} Q ${cx + 52} ${midY - 26} ${cx + 52} ${topY + 22} Z`}
        fill={`url(#wd-hgglass-${uid})`}
        stroke="#FFEBB3"
        strokeWidth={3.5}
      />

      {/* Draining top sand cone */}
      <polygon
        points={`${cx - topSandH * 0.44},${midY - topSandH - 12} ${cx + topSandH * 0.44},${midY - topSandH - 12} ${cx},${midY - 2}`}
        fill="#F4C254"
        opacity={0.94}
      />
      {/* Thin streaming sand jet */}
      <line
        x1={cx}
        y1={midY}
        x2={cx}
        y2={floorY - 24 - botSandH * 0.65}
        stroke="#FFE79E"
        strokeWidth={4}
        strokeDasharray="10 6"
        strokeDashoffset={-timeSec * 120}
      />
      {/* Rising bottom sand mound */}
      <path
        d={`M ${cx - 48} ${floorY - 24} Q ${cx} ${floorY - 24 - botSandH * 1.45} ${cx + 48} ${floorY - 24} Z`}
        fill="#E5A838"
      />

      {/* Heavy sculpted brass top & bottom caps */}
      <rect x={cx - 76} y={topY} width={152} height={24} rx={7} fill={`url(#wd-hgbrass-${uid})`} stroke="#3B2308" strokeWidth={2.5} />
      <rect x={cx - 76} y={floorY - 24} width={152} height={24} rx={7} fill={`url(#wd-hgbrass-${uid})`} stroke="#3B2308" strokeWidth={2.5} />
    </g>
  );
};

export const OverflowingGoldVaultAndFlungCoins: React.FC<{
  vaultCx: number;
  throwerX: number;
  floorY: number;
  localSec: number;
}> = ({ vaultCx, throwerX, floorY, localSec }) => {
  const uid = uidClean(useId());

  // 10 continuous ballistic arcs of gold coins being frantically spent/thrown — yet the giant mountain stays FULL!
  const arcs = Array.from({ length: 10 }).map((_, i) => {
    const startSec = (i * 0.55) % 5.5;
    const cycleT = localSec >= startSec ? ((localSec - startSec) % 1.4) : -1;
    return { i, cycleT };
  });

  return (
    <g>
      <defs>
        <linearGradient id={`wd-vgold-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FFF2B3" />
          <stop offset="40%" stopColor="#F2BC46" />
          <stop offset="100%" stopColor="#945D12" />
        </linearGradient>
      </defs>

      <PropGroundShadow cx={vaultCx} cy={floorY + 2} rx={138} ry={18} opacity={0.55} />

      {/* Giant overflowing gold mountain vault strictly inside Dual-UI safe band */}
      <path
        d={`M ${vaultCx - 132} ${floorY} Q ${vaultCx - 100} ${floorY - 285} ${vaultCx} ${floorY - 320} Q ${vaultCx + 100} ${floorY - 285} ${vaultCx + 132} ${floorY} Z`}
        fill={`url(#wd-vgold-${uid})`}
        stroke="#FFF4C2"
        strokeWidth={3.5}
      />
      {/* Sculpted gold ingot clusters inside mound */}
      {[-56, -4, 48, -32, 26].map((ox, i) => (
        <g key={i} transform={`translate(${vaultCx + ox}, ${floorY - 72 - (i % 3) * 60}) rotate(${i % 2 === 0 ? -12 : 11})`}>
          <polygon points="-25,10 -19,-10 19,-10 25,10" fill="#FFE68C" stroke="#784B0E" strokeWidth={2.2} />
        </g>
      ))}

      {/* Vertical sculpted fullness gauge perched cleanly above-left of vault (`x >= 248`, 100% clear even at 1.15x punch!) */}
      <g transform={`translate(${vaultCx - 108}, ${floorY - 375})`}>
        <rect x={-13} y={0} width={26} height={220} rx={13} fill="#241712" stroke="#E8BE68" strokeWidth={3} />
        <rect x={-8} y={7} width={16} height={206} rx={8} fill="#FFE27D" />
        {/* Tiny micro-dip at very top proving spending is a drop in the ocean */}
        <rect x={-8} y={7} width={16} height={5 + (localSec / 7) * 5} rx={4} fill="#362219" />
      </g>

      {/* Physics-driven thrown gold coins (`computeBallisticArc`) flying from thrower's hands! */}
      {arcs.map(({ i, cycleT }) => {
        if (cycleT < 0) return null;
        const arc = computeBallisticArc({
          localSec: cycleT,
          startSec: 0,
          flightDurationSec: 0.62,
          startX: throwerX - 58,
          startY: floorY - 290,
          landX: throwerX - 240 - (i % 3) * 58,
          groundY: floorY - 16,
          arcHeightPx: 140 + (i % 3) * 35,
          bounces: 2,
          restitution: 0.42,
          bounceDriftPx: -36,
        });
        return (
          <g key={i} transform={`translate(${arc.x}, ${arc.y}) rotate(${arc.rotationDeg})`}>
            <circle cx={0} cy={0} r={17} fill="#FFE273" stroke="#7A4C0E" strokeWidth={2.6} />
            <circle cx={0} cy={0} r={10} fill="none" stroke="#FFF9D8" strokeWidth={1.8} />
          </g>
        );
      })}
    </g>
  );
};

/* ============================================================================
 * SCENE 5 PROP — TEMPTATION GOLD MOUND + SHATTERING CHAINS OF DESIRE
 * ============================================================================ */

export const TemptationPileAndBreakingLinks: React.FC<{
  cx: number;
  floorY: number;
  breakProgress: number; // 0 = tempting gold + tether pulling believer, 1 = shattered & fading!
  believerX: number;
  localSec: number;
}> = ({ cx, floorY, breakProgress, believerX, localSec }) => {
  const bp = clamp(breakProgress, 0, 1);
  const tetherFade = clamp(1 - bp * 1.4, 0, 1);

  const shards = Array.from({ length: 8 }).map((_, i) => {
    const drop = computeGravityDrop({
      localSec,
      startSec: 5.05,
      durationSec: 0.65,
      x: (cx + believerX) * 0.5 + (i - 3.5) * 26,
      driftX: (i % 2 === 0 ? 1 : -1) * 42,
      startY: floorY - 235 - (i % 3) * 24,
      groundY: floorY - 12,
      restitution: 0.35,
      bounces: 1,
      initialRotationDeg: i * 35,
      restRotationDeg: i * 95 + 140,
    });
    return drop;
  });

  return (
    <g>
      {/* Tempting dark-amber gold hoard strictly inside safe band (`cx ± 74`) */}
      <g opacity={1 - bp * 0.62}>
        <PropGroundShadow cx={cx} cy={floorY + 2} rx={80} ry={14} opacity={0.48} />
        <path
          d={`M ${cx - 74} ${floorY} Q ${cx} ${floorY - 138} ${cx + 74} ${floorY} Z`}
          fill={WADI_PALETTES.gold.rich}
          stroke="#FFE68C"
          strokeWidth={2.8}
        />
        <polygon
          points={`${cx - 34},${floorY - 42} ${cx - 26},${floorY - 62} ${cx + 26},${floorY - 62} ${cx + 34},${floorY - 42}`}
          fill="#FFE488"
          stroke="#6E440C"
          strokeWidth={2.2}
        />
      </g>

      {/* Glowing golden-amber chain/tether pulling believer right until he breaks free! */}
      {tetherFade > 0.02 && (
        <path
          d={`M ${believerX + 26} ${floorY - 230} Q ${(believerX + cx) * 0.5} ${floorY - 195 + Math.sin(localSec * 12) * 8} ${cx - 24} ${floorY - 90}`}
          fill="none"
          stroke="#F5BA4B"
          strokeWidth={7}
          strokeDasharray="16 10"
          strokeLinecap="round"
          opacity={tetherFade * 0.85}
        />
      )}

      {/* Shattered chain links dropping to the floor with real gravity when he breaks free! */}
      {localSec >= 5.05 && bp < 0.96 && (
        <g opacity={1 - smoothStep(localSec, 6.2, 7.2)}>
          {shards.map((sh, idx) => (
            <ellipse
              key={idx}
              cx={0}
              cy={0}
              rx={12}
              ry={6}
              transform={`translate(${sh.x}, ${sh.y}) rotate(${sh.rotationDeg})`}
              fill="none"
              stroke="#FFE38E"
              strokeWidth={4}
            />
          ))}
        </g>
      )}
    </g>
  );
};

/* ============================================================================
 * SCENE 7 PROP — HAUNTING WIREFRAME PHANTOM THIRD VALLEY («عاوز الثالث!!»)
 * ============================================================================ */

export const PhantomThirdValleyMirage: React.FC<{
  floorY: number;
  appearProgress: number; // 0 -> 1 ghostly 3rd valley shimmering into existence!
  timeSec: number;
  outroClear: number;
}> = ({ floorY, appearProgress, timeSec, outroClear }) => {
  const uid = uidClean(useId());
  const ap = clamp(appearProgress, 0, 1);
  const oc = clamp(outroClear, 0, 1);
  const pulse = 0.72 + 0.28 * Math.sin(timeSec * 5.2);

  return (
    <g>
      <defs>
        <linearGradient id={`wd-s7real-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FFF2B0" />
          <stop offset="45%" stopColor="#E5A835" />
          <stop offset="100%" stopColor="#7A4C0E" />
        </linearGradient>
        <radialGradient id={`wd-s7ph-${uid}`} cx="50%" cy="55%" r="52%">
          <stop offset="0%" stopColor="#FFE99E" stopOpacity="0.48" />
          <stop offset="55%" stopColor="#F5A63B" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#070914" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* RIGHT HALF (`x = 532..880`): TWO REAL, SOLID, OVERFLOWING VALLEYS OF GOLD strictly inside safe band! */}
      <g opacity={0.94}>
        {/* Real Valley 1 */}
        <path
          d={`M 532 ${floorY} Q 618 ${floorY - 210} 704 ${floorY} Z`}
          fill={`url(#wd-s7real-${uid})`}
          stroke="#FFF3BC"
          strokeWidth={2.8}
        />
        {/* Real Valley 2 */}
        <path
          d={`M 692 ${floorY} Q 786 ${floorY - 245} 880 ${floorY} Z`}
          fill={`url(#wd-s7real-${uid})`}
          stroke="#FFF3BC"
          strokeWidth={2.8}
        />
        {/* Gleaming gold pips resting atop both real valleys (1 dot on Wadi 1, 2 dots on Wadi 2 — ZERO text!) */}
        <circle cx={618} cy={floorY - 118} r={8} fill="#FFF9DE" />
        <circle cx={774} cy={floorY - 138} r={8} fill="#FFF9DE" />
        <circle cx={798} cy={floorY - 138} r={8} fill="#FFF9DE" />
      </g>

      {/* LEFT HALF (`x = 200..476`): THE PHANTOM THIRD VALLEY (hollow pulsing dashed wireframe mirage!) */}
      {ap > 0.02 && (
        <g
          opacity={ap * (1 - oc * 0.42)}
          transform={`translate(0, ${(1 - ap) * 55})`}
        >
          <circle cx={338} cy={floorY - 250} r={195} fill={`url(#wd-s7ph-${uid})`} opacity={pulse} />
          {/* Ghostly framing mountain outlines */}
          <path
            d={`M 200 ${floorY} L 274 ${floorY - 395} L 340 ${floorY - 215} L 410 ${floorY - 418} L 478 ${floorY}`}
            fill="none"
            stroke="#FFE58F"
            strokeWidth={3.5}
            strokeDasharray="14 12"
            strokeDashoffset={-timeSec * 42}
            opacity={0.78 * pulse}
          />
          {/* Hollow glowing third valley mirage curve */}
          <path
            d={`M 216 ${floorY} Q 338 ${floorY - 298} 462 ${floorY} Z`}
            fill="#FFE68C"
            fillOpacity={0.14 * pulse}
            stroke="#FFF4BD"
            strokeWidth={5}
            strokeDasharray="18 12"
            strokeDashoffset={timeSec * 55}
          />
          {/* 3 pulsing golden star pips marking "the coveted THIRD" (ZERO text!) */}
          {[-26, 0, 26].map((dx, i) => (
            <circle
              key={i}
              cx={338 + dx}
              cy={floorY - 166 + Math.sin(timeSec * 5 + i) * 6}
              r={8.5}
              fill="#FFF8D4"
              opacity={pulse}
            />
          ))}
        </g>
      )}

      {/* Grounding dark ridge platform beneath the believer's feet */}
      <rect x={-220} y={floorY - 10} width={1520} height={470} fill="#0B0C16" />
      <line x1={-220} y1={floorY - 10} x2={1300} y2={floorY - 10} stroke="#E8BA5D" strokeWidth={2.4} opacity={0.44} />
    </g>
  );
};
