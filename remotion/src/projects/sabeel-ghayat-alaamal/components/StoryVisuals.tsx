import React, { useId } from 'react';
import { VISUAL_STYLE_TOKENS, computeBallisticArc } from '../../../shared';

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

const STROKE = VISUAL_STYLE_TOKENS.strokeWidth.base; // 2.4px unified Flat Minimal Luminous

/**
 * 1. MinimalHardshipStormAndSovereignRing (Scene 1)
 * - Driving diagonal slate hardship wind & shards (`stormIntensity`: 1 -> 0)
 * - Sovereign luminous golden ring descending overhead (`sovereignReveal`: 0 -> 1) gathering & calming every storm shard!
 */
export const MinimalHardshipStormAndSovereignRing: React.FC<{
  cx: number;
  groundY: number;
  stormIntensity: number;
  sovereignReveal: number;
  timeSec: number;
}> = ({ cx, groundY, stormIntensity, sovereignReveal, timeSec }) => {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');
  const st = clamp(stormIntensity, 0, 1);
  const sr = clamp(sovereignReveal, 0, 1);

  const windStreaks = [
    { y: 740, len: 240, speed: 1.55, phase: 0.1 },
    { y: 890, len: 310, speed: 1.85, phase: 0.42 },
    { y: 1050, len: 260, speed: 1.65, phase: 0.74 },
    { y: 1210, len: 290, speed: 1.95, phase: 0.25 },
    { y: 1350, len: 220, speed: 1.5, phase: 0.58 },
  ];

  const shards = [
    { baseX: 250, baseY: 960, rot: -24, s: 1.0 },
    { baseX: 390, baseY: 850, rot: 18, s: 0.88 },
    { baseX: 620, baseY: 880, rot: -15, s: 0.94 },
    { baseX: 775, baseY: 985, rot: 28, s: 0.82 },
    { baseX: 520, baseY: 790, rot: -8, s: 0.76 },
  ];

  const ringY = 665;

  return (
    <g>
      <defs>
        <radialGradient id={`sov-halo-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFFDF2" stopOpacity={0.72 * sr} />
          <stop offset="44%" stopColor="#FFE49C" stopOpacity={0.34 * sr} />
          <stop offset="100%" stopColor="#BA855E" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`sov-beam-${uid}`} x1="50%" y1="0%" x2="50%" y2="100%">
          <stop offset="0%" stopColor="#FFE49C" stopOpacity={0.32 * sr} />
          <stop offset="65%" stopColor="#E6C9A8" stopOpacity={0.1 * sr} />
          <stop offset="100%" stopColor="#BA855E" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Diagonal cool hardship wind lines sweeping across the corridor */}
      {st > 0.02 && (
        <g opacity={st * 0.52}>
          {windStreaks.map((w, idx) => {
            const p = (timeSec * w.speed + w.phase) % 1;
            const xEnd = 1220 - p * 1460;
            const xStart = xEnd + w.len;
            const yOffset = 34;
            return (
              <line
                key={idx}
                x1={xStart.toFixed(1)}
                y1={(w.y - yOffset).toFixed(1)}
                x2={xEnd.toFixed(1)}
                y2={(w.y + yOffset).toFixed(1)}
                stroke="#8CB6F0"
                strokeWidth="2.0"
                strokeLinecap="round"
                opacity={Math.sin(p * Math.PI)}
              />
            );
          })}
        </g>
      )}

      {/* Sovereign Radiant Beam & Geometric Ring ("والشدائد بيدي وأنا الحي القيوم") */}
      {sr > 0.01 && (
        <g>
          <path
            d={`M ${(cx - 115 * sr).toFixed(1)} ${ringY} L ${(cx + 115 * sr).toFixed(1)} ${ringY} L ${(cx + 295 * sr).toFixed(1)} ${groundY + 18} L ${(cx - 295 * sr).toFixed(1)} ${groundY + 18} Z`}
            fill={`url(#sov-beam-${uid})`}
          />
          <circle cx={cx} cy={ringY} r={240 * sr} fill={`url(#sov-halo-${uid})`} />
          <circle
            cx={cx}
            cy={ringY}
            r={126 * sr}
            fill="none"
            stroke="#FFE49C"
            strokeWidth={STROKE}
            opacity={0.86 * sr}
          />
          <circle
            cx={cx}
            cy={ringY}
            r={154 * sr}
            fill="none"
            stroke="#E6C9A8"
            strokeWidth="1.6"
            strokeDasharray="16 12"
            strokeDashoffset={-timeSec * 28}
            opacity={0.62 * sr}
          />
          {/* Minimal aniconic 8-point sovereign star core */}
          <g transform={`translate(${cx}, ${ringY}) rotate(${(timeSec * 12).toFixed(1)}) scale(${sr.toFixed(3)})`}>
            <rect x="-24" y="-24" width="48" height="48" fill="none" stroke="#FFF4D2" strokeWidth={STROKE} />
            <rect
              x="-24"
              y="-24"
              width="48"
              height="48"
              fill="none"
              stroke="#FFE49C"
              strokeWidth={STROKE}
              transform="rotate(45)"
            />
            <circle cx="0" cy="0" r="8" fill="#FFFDF2" />
          </g>
        </g>
      )}

      {/* Hardship shards frozen & lifted cleanly into the Sovereign Ring as light takes control */}
      {shards.map((sh, i) => {
        const pull = clamp((sr - 0.08) / 0.85, 0, 1);
        const curX = sh.baseX + (cx - sh.baseX) * pull * 0.72 + Math.sin(timeSec * 2.2 + i) * 10 * (1 - pull);
        const curY = sh.baseY + (ringY - sh.baseY) * pull * 0.78 + Math.cos(timeSec * 1.9 + i) * 8 * (1 - pull);
        const curScale = sh.s * (1 - pull * 0.65);
        const alpha = (1 - pull * 0.92) * Math.max(st, 0.25);
        if (alpha <= 0.03) return null;
        return (
          <g
            key={i}
            opacity={alpha}
            transform={`translate(${curX.toFixed(1)}, ${curY.toFixed(1)}) rotate(${(sh.rot + pull * 45).toFixed(1)}) scale(${curScale.toFixed(3)})`}
          >
            <path
              d="M 0 -28 L 17 -4 L 4 26 L -15 8 Z"
              fill="#151D2B"
              stroke={pull > 0.35 ? '#FFE49C' : '#8CB6F0'}
              strokeWidth={STROKE * 0.9}
              strokeLinejoin="round"
            />
          </g>
        );
      })}
    </g>
  );
};

/**
 * 2. MinimalClosedMortalDoor (Scene 2)
 * - Heavy bolted cold-iron/slate mortal door on left ("ويرجى باب غيري ويطرق بالبكرات")
 * - Emits tactile radial knock ripples synced with character knocking!
 */
export const MinimalClosedMortalDoor: React.FC<{
  x: number;
  groundY: number;
  width?: number;
  height?: number;
  knockImpact?: number;
  dimOut?: number;
}> = ({ x, groundY, width = 200, height = 470, knockImpact = 0, dimOut = 0 }) => {
  const ki = clamp(knockImpact, 0, 1);
  const opacity = 1 - clamp(dimOut, 0, 0.55);
  const left = x - width / 2;
  const top = groundY - height;
  const shakeX = ki > 0.05 ? Math.sin(ki * Math.PI * 3) * 3.5 * ki : 0;

  return (
    <g opacity={opacity} transform={`translate(${shakeX.toFixed(1)}, 0)`}>
      {/* Recessed heavy architectural stone jamb */}
      <rect
        x={left - 18}
        y={top - 18}
        width={width + 36}
        height={height + 18}
        rx="4"
        fill="#10151F"
        stroke="#465872"
        strokeWidth={STROKE}
      />
      {/* Cold shut door leaf */}
      <rect
        x={left}
        y={top}
        width={width}
        height={height}
        fill="#192130"
        stroke="#627899"
        strokeWidth={STROKE}
      />
      {/* Minimal sunken geometric panels */}
      <rect
        x={left + 24}
        y={top + 32}
        width={width - 48}
        height={178}
        rx="3"
        fill="#141B28"
        stroke="#3F516B"
        strokeWidth="1.8"
      />
      <rect
        x={left + 24}
        y={top + 238}
        width={width - 48}
        height={196}
        rx="3"
        fill="#141B28"
        stroke="#3F516B"
        strokeWidth="1.8"
      />
      {/* Heavy horizontal iron lock bar + brass knocker ring */}
      <line
        x1={left - 6}
        y1={top + 224}
        x2={left + width + 6}
        y2={top + 224}
        stroke="#889BB8"
        strokeWidth="6"
        strokeLinecap="round"
      />
      <circle
        cx={left + width - 38}
        cy={top + 224}
        r="16"
        fill="#192130"
        stroke="#9DB4D4"
        strokeWidth={STROKE}
      />
      <circle cx={left + width - 38} cy={top + 224} r="4.5" fill="#9DB4D4" />

      {/* Crisp Flat Minimal knock impact rings */}
      {ki > 0.02 && (
        <g>
          {[0, 1].map((idx) => {
            const prog = clamp((1 - ki) * 1.15 + idx * 0.22, 0, 1);
            return (
              <circle
                key={idx}
                cx={left + width - 16}
                cy={top + 190}
                r={18 + prog * 78}
                fill="none"
                stroke="#B8D2F5"
                strokeWidth={2.4 * (1 - prog)}
                opacity={(1 - prog) * 0.85}
              />
            );
          })}
        </g>
      )}
    </g>
  );
};

/**
 * 3. MinimalTreasuryKeysArray (Scene 2)
 * - Radiant Flat Minimal golden keys of Divine Treasuries ("وبيدي مفاتيح الخزائن")
 */
export const MinimalTreasuryKeysArray: React.FC<{
  cx: number;
  cy: number;
  reveal: number;
  timeSec: number;
}> = ({ cx, cy, reveal, timeSec }) => {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');
  const r = clamp(reveal, 0, 1);
  if (r <= 0.01) return null;

  const keys = [
    { dx: -110, dy: 42, scale: 0.78, rot: -16, phase: 0.4 },
    { dx: 0, dy: -16, scale: 1.12, rot: 0, phase: 0 },
    { dx: 112, dy: 46, scale: 0.78, rot: 16, phase: 1.1 },
  ];

  return (
    <g opacity={r}>
      <defs>
        <radialGradient id={`keys-glow-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFFDF2" stopOpacity={0.74 * r} />
          <stop offset="45%" stopColor="#FFE49C" stopOpacity={0.34 * r} />
          <stop offset="100%" stopColor="#BA855E" stopOpacity="0" />
        </radialGradient>
      </defs>

      <circle cx={cx} cy={cy} r={245 * r} fill={`url(#keys-glow-${uid})`} />
      <circle
        cx={cx}
        cy={cy}
        r={158 * r}
        fill="none"
        stroke="#FFE49C"
        strokeWidth="1.8"
        strokeDasharray="12 10"
        strokeDashoffset={-timeSec * 22}
        opacity={0.55 * r}
      />

      {keys.map((k, idx) => {
        const hoverY = Math.sin(timeSec * 2.6 + k.phase) * 9;
        const dropY = (1 - r) * -75;
        const kx = cx + k.dx * r;
        const ky = cy + k.dy + hoverY + dropY;
        return (
          <g
            key={idx}
            transform={`translate(${kx.toFixed(1)}, ${ky.toFixed(1)}) rotate(${k.rot}) scale(${(k.scale * (0.72 + r * 0.28)).toFixed(3)})`}
          >
            {/* Geometric 8-point bow of the key */}
            <circle cx="0" cy="-42" r="24" fill="#231911" stroke="#FFE49C" strokeWidth={STROKE * 1.1} />
            <rect
              x="-10"
              y="-52"
              width="20"
              height="20"
              fill="none"
              stroke="#FFF8E2"
              strokeWidth="1.8"
              transform="rotate(45 0 -42)"
            />
            {/* Key shaft */}
            <line x1="0" y1="-18" x2="0" y2="66" stroke="#FFE49C" strokeWidth={STROKE * 1.35} strokeLinecap="round" />
            {/* Collar notches */}
            <line x1="-10" y1="-6" x2="10" y2="-6" stroke="#FFF4D2" strokeWidth="2.2" strokeLinecap="round" />
            {/* Clean minimalist geometric wards/teeth */}
            <path
              d="M 0 36 L 22 36 L 22 46 L 10 46 L 10 56 L 24 56 L 24 64 L 0 64"
              fill="none"
              stroke="#FFE49C"
              strokeWidth={STROKE * 1.1}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
        );
      })}
    </g>
  );
};

/**
 * 4. MinimalDivineOpenPortal (Scenes 3 & 8)
 * - Majestic arched golden sanctuary portal whose doors smoothly swing wide open (`openProgress`: 0 -> 1)
 */
export const MinimalDivineOpenPortal: React.FC<{
  x: number;
  groundY: number;
  width?: number;
  height?: number;
  openProgress: number;
  timeSec: number;
}> = ({ x, groundY, width = 256, height = 560, openProgress, timeSec }) => {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');
  const op = clamp(openProgress, 0, 1);
  const halfW = width / 2;
  const topY = groundY - height;
  const archSpringY = topY + halfW * 1.02;

  const archPath = [
    `M ${(x - halfW).toFixed(1)} ${groundY}`,
    `L ${(x - halfW).toFixed(1)} ${archSpringY.toFixed(1)}`,
    `Q ${(x - halfW).toFixed(1)} ${(topY + 18).toFixed(1)} ${x.toFixed(1)} ${topY.toFixed(1)}`,
    `Q ${(x + halfW).toFixed(1)} ${(topY + 18).toFixed(1)} ${(x + halfW).toFixed(1)} ${archSpringY.toFixed(1)}`,
    `L ${(x + halfW).toFixed(1)} ${groundY}`,
    'Z',
  ].join(' ');

  const leafVisW = halfW * (1 - op * 0.86);

  return (
    <g>
      <defs>
        <linearGradient id={`portal-radiance-${uid}`} x1="50%" y1="0%" x2="50%" y2="100%">
          <stop offset="0%" stopColor="#FFFDF5" stopOpacity={0.28 + op * 0.66} />
          <stop offset="55%" stopColor="#FFE49C" stopOpacity={0.18 + op * 0.56} />
          <stop offset="100%" stopColor="#BA855E" stopOpacity={0.08 + op * 0.34} />
        </linearGradient>
        <linearGradient id={`portal-spill-${uid}`} x1="80%" y1="40%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FFE49C" stopOpacity={0.34 * op} />
          <stop offset="100%" stopColor="#FFE49C" stopOpacity="0" />
        </linearGradient>
        <clipPath id={`portal-clip-${uid}`}>
          <path d={archPath} />
        </clipPath>
      </defs>

      {/* Warm floor light spill streaming out from open portal */}
      {op > 0.04 && (
        <path
          d={`M ${(x - halfW).toFixed(1)} ${groundY} L ${(x + halfW).toFixed(1)} ${groundY} L ${(x + halfW * 1.1).toFixed(1)} ${(groundY + 130).toFixed(1)} L ${(x - halfW - 320 * op).toFixed(1)} ${(groundY + 115).toFixed(1)} Z`}
          fill={`url(#portal-spill-${uid})`}
        />
      )}

      {/* Radiant Sanctuary Interior */}
      <path d={archPath} fill={`url(#portal-radiance-${uid})`} />

      {/* Subtle golden vertical dawn rays inside the open doorway */}
      <g clipPath={`url(#portal-clip-${uid})`}>
        {op > 0.12 &&
          [-0.55, 0, 0.55].map((off, idx) => (
            <line
              key={idx}
              x1={x + off * halfW}
              y1={topY + 24}
              x2={x + off * halfW * 1.35 + Math.sin(timeSec * 1.4 + idx) * 10}
              y2={groundY}
              stroke="#FFFDF2"
              strokeWidth={14 * op}
              opacity={0.16 * op}
            />
          ))}

        {/* Left & Right Minimalist Arch Doors sliding/swinging open cleanly */}
        {leafVisW > 3 && (
          <>
            <rect
              x={x - halfW}
              y={topY}
              width={leafVisW}
              height={height}
              fill="#261B13"
              stroke="#D8B68C"
              strokeWidth="2.0"
            />
            <rect
              x={x + halfW - leafVisW}
              y={topY}
              width={leafVisW}
              height={height}
              fill="#261B13"
              stroke="#D8B68C"
              strokeWidth="2.0"
            />
          </>
        )}
      </g>

      {/* Crisp Flat Minimal outer & inner golden arch molding */}
      <path d={archPath} fill="none" stroke="#FFE49C" strokeWidth={STROKE * 1.2} strokeLinejoin="round" />
      <path
        d={`M ${(x - halfW - 16).toFixed(1)} ${groundY} L ${(x - halfW - 16).toFixed(1)} ${archSpringY.toFixed(1)} Q ${(x - halfW - 16).toFixed(1)} ${(topY - 2).toFixed(1)} ${x.toFixed(1)} ${(topY - 18).toFixed(1)} Q ${(x + halfW + 16).toFixed(1)} ${(topY - 2).toFixed(1)} ${(x + halfW + 16).toFixed(1)} ${archSpringY.toFixed(1)} L ${(x + halfW + 16).toFixed(1)} ${groundY}`}
        fill="none"
        stroke="#E6C9A8"
        strokeWidth="1.6"
        opacity="0.72"
      />
    </g>
  );
};

/**
 * 5. MinimalVictoryShieldBurst (Scene 3C: «ومن الذي استنصرني فخذلته؟»)
 * - Uses true `computeBallisticArc` physics to repel & shatter dark storm shards outward with gravity & bounce!
 */
export const MinimalVictoryShieldBurst: React.FC<{
  cx: number;
  groundY: number;
  burstSec: number;
  localSec: number;
}> = ({ cx, groundY, burstSec, localSec }) => {
  const rel = localSec - burstSec;
  const presence = clamp((localSec - (burstSec - 1.5)) / 0.55, 0, 1);
  if (presence <= 0.01) return null;

  const shieldProgress = clamp(rel / 0.45, 0, 1);
  const shardSpecs = [
    { startX: cx - 125, startY: groundY - 350, landX: cx - 340, arc: 85, rot: -26 },
    { startX: cx - 55, startY: groundY - 430, landX: cx - 235, arc: 120, rot: 14 },
    { startX: cx + 65, startY: groundY - 415, landX: cx + 255, arc: 115, rot: -18 },
    { startX: cx + 130, startY: groundY - 335, landX: cx + 335, arc: 75, rot: 24 },
  ];

  return (
    <g>
      {/* Blazing Golden Victory Aegis Ring expanding from hero */}
      {shieldProgress > 0.01 && (
        <g>
          <circle
            cx={cx}
            cy={groundY - 230}
            r={95 + shieldProgress * 165}
            fill="none"
            stroke="#FFF4D2"
            strokeWidth={3.2 * (1 - shieldProgress * 0.55)}
            opacity={Math.max(0.28, 1 - shieldProgress * 0.58)}
          />
          <path
            d={`M ${(cx - 190 * shieldProgress).toFixed(1)} ${groundY} L ${(cx - 190 * shieldProgress).toFixed(1)} ${(groundY - 320).toFixed(1)} Q ${cx} ${(groundY - 565).toFixed(1)} ${(cx + 190 * shieldProgress).toFixed(1)} ${(groundY - 320).toFixed(1)} L ${(cx + 190 * shieldProgress).toFixed(1)} ${groundY}`}
            fill="none"
            stroke="#FFE49C"
            strokeWidth={STROKE}
            opacity={0.78 * shieldProgress}
          />
        </g>
      )}

      {/* Dark oppressor shards shattered outward with true parabolic gravity arcs + floor bounce */}
      {shardSpecs.map((sh, i) => {
        const arc = computeBallisticArc({
          localSec,
          startSec: burstSec,
          flightDurationSec: 0.72 + i * 0.04,
          startX: sh.startX,
          startY: sh.startY,
          landX: sh.landX,
          groundY: groundY - 12,
          arcHeightPx: sh.arc,
          bounces: 2,
          restitution: 0.34,
          spinDegPerSec: 260,
          initialRotationDeg: sh.rot,
          restRotationDeg: sh.rot + 90,
        });
        const fade = rel > 0.9 ? Math.max(0, 1 - (rel - 0.9) / 0.85) : presence;
        if (fade <= 0.02) return null;
        return (
          <g
            key={i}
            opacity={fade}
            transform={`translate(${arc.x.toFixed(1)}, ${arc.y.toFixed(1)}) rotate(${arc.rotationDeg.toFixed(1)}) scale(${arc.scaleX.toFixed(3)}, ${arc.scaleY.toFixed(3)})`}
          >
            <path
              d="M 0 -22 L 15 -2 L 4 22 L -14 6 Z"
              fill="#172030"
              stroke={rel >= 0 ? '#FFE49C' : '#FF7B6B'}
              strokeWidth={STROKE * 0.85}
              strokeLinejoin="round"
            />
          </g>
        );
      })}
    </g>
  );
};

/**
 * 6. MinimalGhayatAlAamalBeacon (Scene 4: «أنا غاية الآمال، فكيف تنقطع الآمال دوني؟»)
 * - Soaring celestial 8-point beacon at center-top with golden hope-threads reconnecting to all 3 seekers!
 */
export const MinimalGhayatAlAamalBeacon: React.FC<{
  cx: number;
  beaconY: number;
  targets: Array<{ x: number; y: number; connected: number }>;
  timeSec: number;
}> = ({ cx, beaconY, targets, timeSec }) => {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');
  const pulse = 0.94 + Math.sin(timeSec * 3.1) * 0.06;

  return (
    <g>
      <defs>
        <radialGradient id={`beacon-core-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFFDF5" stopOpacity="0.92" />
          <stop offset="38%" stopColor="#FFE49C" stopOpacity="0.46" />
          <stop offset="100%" stopColor="#BA855E" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Luminous Hope-Threads connecting Celestial Beacon to each seeker */}
      {targets.map((t, idx) => {
        const c = clamp(t.connected, 0, 1);
        if (c <= 0.02) return null;
        const midX = (cx + t.x) * 0.5 + (t.x < cx ? -45 : t.x > cx ? 45 : 0);
        const midY = (beaconY + t.y) * 0.48;
        const endX = cx + (t.x - cx) * c;
        const endY = beaconY + (t.y - beaconY) * c;
        return (
          <g key={idx} opacity={0.28 + c * 0.55}>
            <path
              d={`M ${cx} ${beaconY + 26} Q ${midX.toFixed(1)} ${midY.toFixed(1)} ${endX.toFixed(1)} ${endY.toFixed(1)}`}
              fill="none"
              stroke="#FFE49C"
              strokeWidth={2.0 + c * 0.8}
              strokeDasharray="14 10"
              strokeDashoffset={-timeSec * 46}
              strokeLinecap="round"
            />
          </g>
        );
      })}

      {/* Celestial Beacon of All Hopes ("غاية الآمال") */}
      <circle cx={cx} cy={beaconY} r={215 * pulse} fill={`url(#beacon-core-${uid})`} />
      <circle
        cx={cx}
        cy={beaconY}
        r={118 * pulse}
        fill="none"
        stroke="#FFE49C"
        strokeWidth="1.8"
        strokeDasharray="16 12"
        strokeDashoffset={timeSec * 20}
        opacity="0.65"
      />
      <circle cx={cx} cy={beaconY} r={78} fill="none" stroke="#FFF4D2" strokeWidth={STROKE} opacity="0.88" />
      <g transform={`translate(${cx}, ${beaconY}) rotate(${(timeSec * 10).toFixed(1)})`}>
        <rect x="-28" y="-28" width="56" height="56" fill="none" stroke="#FFFDF2" strokeWidth={STROKE} />
        <rect
          x="-28"
          y="-28"
          width="56"
          height="56"
          fill="none"
          stroke="#FFE49C"
          strokeWidth={STROKE}
          transform="rotate(45)"
        />
        <circle cx="0" cy="0" r="10" fill="#FFFDF5" />
      </g>
    </g>
  );
};

/**
 * 7. MinimalEndlessBountyHalo (Scene 5: «أبخيل أنا فيبخلني عبدي؟»)
 * - Expanding concentric rings of Infinite Divine Generosity & gentle descending light motes
 */
export const MinimalEndlessBountyHalo: React.FC<{
  cx: number;
  cy: number;
  bloom: number;
  timeSec: number;
}> = ({ cx, cy, bloom, timeSec }) => {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');
  const b = clamp(bloom, 0, 1);

  return (
    <g>
      <defs>
        <radialGradient id={`bounty-glow-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFFDF2" stopOpacity={0.35 + b * 0.45} />
          <stop offset="50%" stopColor="#FFE49C" stopOpacity={0.14 + b * 0.28} />
          <stop offset="100%" stopColor="#BA855E" stopOpacity="0" />
        </radialGradient>
      </defs>

      <circle cx={cx} cy={cy} r={240 + b * 190} fill={`url(#bounty-glow-${uid})`} />
      {[0, 1, 2].map((i) => {
        const wave = (timeSec * 0.45 + i * 0.33) % 1;
        const rad = 110 + wave * (250 + b * 120);
        return (
          <circle
            key={i}
            cx={cx}
            cy={cy}
            r={rad}
            fill="none"
            stroke="#FFE49C"
            strokeWidth={2.2 * (1 - wave * 0.6)}
            opacity={(1 - wave) * (0.28 + b * 0.54)}
          />
        );
      })}
    </g>
  );
};

/**
 * 8. MinimalCosmicGatheringGifts (Scene 6: «لو اجتمع أهل السماوات وأهل الأرض... وأعطيتهم جميعاً!»)
 * - Celestial star canopy + luminous gift orbs descending directly into EVERY raised hand across all 5 seekers!
 */
export const MinimalCosmicGatheringGifts: React.FC<{
  handTargets: Array<{ x: number; y: number }>;
  giftRelease: number;
  timeSec: number;
}> = ({ handTargets, giftRelease, timeSec }) => {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');
  const gr = clamp(giftRelease, 0, 1);

  return (
    <g>
      <defs>
        <radialGradient id={`cosmic-top-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFFDF5" stopOpacity={0.45 + gr * 0.45} />
          <stop offset="55%" stopColor="#FFE49C" stopOpacity={0.18 + gr * 0.26} />
          <stop offset="100%" stopColor="#BA855E" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Celestial Dome Arch above the vast gathering */}
      <ellipse cx="540" cy="480" rx={420} ry={165} fill={`url(#cosmic-top-${uid})`} />
      <path
        d="M 110 790 Q 540 310 970 790"
        fill="none"
        stroke="#FFE49C"
        strokeWidth="2.0"
        strokeDasharray="16 14"
        strokeDashoffset={-timeSec * 22}
        opacity={0.36 + gr * 0.42}
      />

      {/* Luminous Golden Gifts descending smoothly into every single believer's raised hands */}
      {gr > 0.02 &&
        handTargets.map((ht, idx) => {
          const dropT = clamp((gr - idx * 0.04) / 0.65, 0, 1);
          const startY = 470;
          const curY = startY + (ht.y - startY) * (1 - Math.pow(1 - dropT, 3));
          const curX = 540 + (ht.x - 540) * Math.pow(dropT, 0.72);
          const landed = dropT > 0.88 ? (dropT - 0.88) / 0.12 : 0;
          return (
            <g key={idx}>
              <line
                x1={curX}
                y1={Math.max(startY, curY - 95)}
                x2={curX}
                y2={curY}
                stroke="#FFE49C"
                strokeWidth="2.0"
                opacity={0.58 * (1 - landed * 0.6)}
                strokeLinecap="round"
              />
              <circle cx={curX} cy={curY} r={14 + landed * 8} fill="#FFE49C" opacity={0.35 + landed * 0.25} />
              <circle cx={curX} cy={curY} r={6.5} fill="#FFFDF5" />
              {landed > 0.05 && (
                <circle
                  cx={ht.x}
                  cy={ht.y}
                  r={18 + landed * 38}
                  fill="none"
                  stroke="#FFF4D2"
                  strokeWidth={2.0 * (1 - landed * 0.65)}
                  opacity={1 - landed * 0.7}
                />
              )}
            </g>
          );
        })}
    </g>
  );
};

/**
 * 9. MinimalInfiniteOceanMosquitoMetaphor (Scene 7: «ما نقص ذلك من ملكي مثل ما ينقص قائم بعوضة — رجل ناموسة!»)
 * - Boundless glowing Ocean of Divine Dominion (NEVER drops!)
 * - Ultra-clean Flat Minimal geometric mosquito leg-tip dipping to the water surface & lifting ONE microscopic drop
 *   framed inside a minimalist optical magnification loupe ring!
 */
export const MinimalInfiniteOceanMosquitoMetaphor: React.FC<{
  waterY: number;
  dipProgress: number; // 0 = high, 0.5 = touches surface, 1 = lifted with microscopic droplet
  loupeReveal: number; // 0..1 magnification ring on "رجل ناموسة!"
  timeSec: number;
}> = ({ waterY, dipProgress, loupeReveal, timeSec }) => {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');
  const dp = clamp(dipProgress, 0, 1);
  const lr = clamp(loupeReveal, 0, 1);

  // Smooth descend (0..0.48) -> kiss surface (0.48..0.56) -> lift gently (0.56..1.0)
  const descendT = clamp(dp / 0.48, 0, 1);
  const liftT = clamp((dp - 0.56) / 0.44, 0, 1);
  const tipY =
    dp <= 0.52
      ? waterY - 260 + descendT * 260
      : waterY - liftT * 135;

  const hasTouched = dp >= 0.48;
  const rippleProg = clamp((dp - 0.48) / 0.42, 0, 1);

  return (
    <g>
      <defs>
        <linearGradient id={`sea-band-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FFE49C" stopOpacity="0.46" />
          <stop offset="18%" stopColor="#72A4DE" stopOpacity="0.34" />
          <stop offset="100%" stopColor="#0C172B" stopOpacity="0.06" />
        </linearGradient>
        <radialGradient id={`loupe-bg-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#1B2A44" stopOpacity={0.78 * lr} />
          <stop offset="75%" stopColor="#0E1728" stopOpacity={0.62 * lr} />
          <stop offset="100%" stopColor="#0E1728" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Boundless Horizon Sea of Infinite Dominion (100% steady, unshaken, untouched!) */}
      <rect x="0" y={waterY} width="1080" height="240" fill={`url(#sea-band-${uid})`} />
      <line
        x1="40"
        y1={waterY}
        x2="1040"
        y2={waterY}
        stroke="#FFE49C"
        strokeWidth="2.8"
        opacity="0.88"
      />
      {[0, 1, 2, 3].map((row) => {
        const ry = waterY + 26 + row * 34;
        const drift = Math.sin(timeSec * 1.6 + row * 1.4) * 32;
        return (
          <line
            key={row}
            x1={140 + row * 50 + drift}
            y1={ry}
            x2={940 - row * 50 + drift}
            y2={ry}
            stroke={row === 0 ? '#FFE49C' : '#9DC2F0'}
            strokeWidth={row === 0 ? 1.8 : 1.4}
            strokeDasharray="48 26 18 22"
            opacity={0.58 - row * 0.11}
            strokeLinecap="round"
          />
        );
      })}

      {/* Tiny microscopic surface touch ripple */}
      {hasTouched && rippleProg < 0.98 && (
        <>
          <ellipse
            cx="540"
            cy={waterY}
            rx={14 + rippleProg * 140}
            ry={4 + rippleProg * 22}
            fill="none"
            stroke="#FFF4D2"
            strokeWidth={2.2 * (1 - rippleProg)}
            opacity={(1 - rippleProg) * 0.9}
          />
          <ellipse
            cx="540"
            cy={waterY}
            rx={8 + rippleProg * 84}
            ry={2.5 + rippleProg * 13}
            fill="none"
            stroke="#FFE49C"
            strokeWidth={1.6 * (1 - rippleProg)}
            opacity={(1 - rippleProg) * 0.72}
          />
        </>
      )}

      {/* Loupe background lens placed BEHIND mosquito leg & droplet so the microscopic drop shines crystal-clear! */}
      {lr > 0.02 && (
        <g opacity={lr} transform={`translate(540, ${(tipY - 8).toFixed(1)}) scale(${(0.75 + lr * 0.25).toFixed(3)})`}>
          <circle cx="0" cy="0" r="102" fill={`url(#loupe-bg-${uid})`} />
        </g>
      )}

      {/* Minimalist Geometric Mosquito Silhouette & Delicate Hairline Leg-Tip ("قائم بعوضة") */}
      <g transform={`translate(540, ${tipY.toFixed(1)})`}>
        {/* Delicate articulated insect leg descending cleanly to (0, 0) */}
        <path
          d="M 16 -142 L 32 -96 L 8 -46 L 0 0"
          fill="none"
          stroke="#FFE49C"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Secondary folded slender leg & minimal body silhouette */}
        <path
          d="M -12 -142 L -28 -102 L -14 -54"
          fill="none"
          stroke="#D8B68C"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="0.78"
        />
        {/* Slender minimalist body */}
        <path
          d="M -26 -148 Q 0 -158 32 -142 Q 6 -136 -26 -148 Z"
          fill="#241D18"
          stroke="#FFE49C"
          strokeWidth="1.8"
        />
        {/* Translucent delicate geometric wings fluttering subtly */}
        <ellipse
          cx="-4"
          cy="-166"
          rx="32"
          ry="9"
          fill="#FFF4D2"
          fillOpacity="0.18"
          stroke="#FFE49C"
          strokeWidth="1.4"
          transform={`rotate(${(-22 + Math.sin(timeSec * 38) * 14).toFixed(1)} -4 -150)`}
        />
        <ellipse
          cx="12"
          cy="-164"
          rx="26"
          ry="8"
          fill="#FFF4D2"
          fillOpacity="0.14"
          stroke="#E6C9A8"
          strokeWidth="1.3"
          transform={`rotate(${(18 - Math.sin(timeSec * 38) * 14).toFixed(1)} 12 -150)`}
        />

        {/* Single microscopic luminous droplet clinging to the needle-tip after touching the vast sea */}
        {hasTouched && (
          <g>
            <circle cx="0" cy="4" r="14" fill="#FFE49C" opacity="0.34" />
            <circle cx="0" cy="4" r="8" fill="#FFF4D2" opacity="0.52" />
            <path
              d="M 0 -4 C 4.2 1.8, 4.0 8.2, 0 9.6 C -4.0 8.2, -4.2 1.8, 0 -4 Z"
              fill="#FFFFFF"
              stroke="#FFE49C"
              strokeWidth="1.4"
            />
          </g>
        )}
      </g>

      {/* Clean Flat Minimal Optical Magnification Loupe Ring & Crosshairs framing the glowing droplet ("رِجل ناموسة!") */}
      {lr > 0.02 && (
        <g opacity={lr} transform={`translate(540, ${(tipY - 8).toFixed(1)}) scale(${(0.75 + lr * 0.25).toFixed(3)})`}>
          <circle cx="0" cy="0" r="98" fill="none" stroke="#FFE49C" strokeWidth={STROKE} />
          <circle
            cx="0"
            cy="0"
            r="112"
            fill="none"
            stroke="#E6C9A8"
            strokeWidth="1.4"
            strokeDasharray="10 8"
            strokeDashoffset={-timeSec * 24}
            opacity="0.72"
          />
          {/* Crosshair ticks */}
          <line x1="-124" y1="0" x2="-102" y2="0" stroke="#FFE49C" strokeWidth="1.8" strokeLinecap="round" />
          <line x1="102" y1="0" x2="124" y2="0" stroke="#FFE49C" strokeWidth="1.8" strokeLinecap="round" />
          <line x1="0" y1="-124" x2="0" y2="-102" stroke="#FFE49C" strokeWidth="1.8" strokeLinecap="round" />
          <line x1="0" y1="102" x2="0" y2="124" stroke="#FFE49C" strokeWidth="1.8" strokeLinecap="round" />
        </g>
      )}
    </g>
  );
};
