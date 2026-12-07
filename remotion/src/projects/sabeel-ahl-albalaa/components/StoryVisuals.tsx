import React, { useId } from 'react';
import { VISUAL_STYLE_TOKENS, computeCardiacPulse } from '../../../shared';

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

const STROKE = VISUAL_STYLE_TOKENS.strokeWidth.base; // 2.4px unified Flat Minimal Luminous

/**
 * 1. MinimalTrialShardsAndMercyRain
 * - Pure Visual Metaphor for Scene 1:
 *   - `trialPresence` (1 -> 0): dark slate geometric shards of worldly affliction hovering above the weary believer
 *   - `mercyFlow` (0 -> 1): upper celestial aperture pouring abundant golden ribbons & droplets of Rahmah ("فيصب الله عليهم الرحمات صباً")
 * - 100% Zero Text, Unified Flat Minimal Luminous style.
 */
export const MinimalTrialShardsAndMercyRain: React.FC<{
  heroX: number;
  groundY: number;
  trialPresence: number;
  mercyFlow: number;
  timeSec: number;
}> = ({ heroX, groundY, trialPresence, mercyFlow, timeSec }) => {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');
  const tp = clamp(trialPresence, 0, 1);
  const mf = clamp(mercyFlow, 0, 1);

  const shardOffsets = [
    { dx: -95, dy: -455, rot: -22, s: 1.0 },
    { dx: -32, dy: -495, rot: 14, s: 0.85 },
    { dx: 46, dy: -475, rot: -12, s: 0.92 },
    { dx: 102, dy: -440, rot: 26, s: 0.78 },
  ];

  const dropColumns = [
    { dx: -135, speed: 1.18, phase: 0.08, len: 54 },
    { dx: -82, speed: 1.42, phase: 0.41, len: 68 },
    { dx: -36, speed: 1.28, phase: 0.73, len: 76 },
    { dx: 0, speed: 1.52, phase: 0.19, len: 86 },
    { dx: 42, speed: 1.34, phase: 0.58, len: 72 },
    { dx: 88, speed: 1.46, phase: 0.84, len: 64 },
    { dx: 138, speed: 1.22, phase: 0.31, len: 52 },
  ];

  return (
    <g>
      <defs>
        <linearGradient id={`mercy-beam-${uid}`} x1="50%" y1="0%" x2="50%" y2="100%">
          <stop offset="0%" stopColor="#FFF6D6" stopOpacity={0.44 * mf} />
          <stop offset="52%" stopColor="#FFE08A" stopOpacity={0.22 * mf} />
          <stop offset="100%" stopColor="#BA855E" stopOpacity="0" />
        </linearGradient>
        <radialGradient id={`mercy-aperture-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFFDF2" stopOpacity={0.85 * mf} />
          <stop offset="45%" stopColor="#FFE49C" stopOpacity={0.42 * mf} />
          <stop offset="100%" stopColor="#BA855E" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Dark Worldly Trial Shards hovering above weary shoulders -> dissolve into warm motes as Mercy pours */}
      {tp > 0.02 && (
        <g opacity={tp}>
          {shardOffsets.map((sh, idx) => {
            const bob = Math.sin(timeSec * 2.4 + idx * 1.5) * 8;
            const dissolveLift = (1 - tp) * 42;
            const sx = heroX + sh.dx;
            const sy = groundY + sh.dy + bob - dissolveLift;
            return (
              <g
                key={idx}
                transform={`translate(${sx.toFixed(1)}, ${sy.toFixed(1)}) rotate(${(sh.rot + (1 - tp) * 28).toFixed(1)}) scale(${(sh.s * (0.65 + tp * 0.35)).toFixed(3)})`}
              >
                <path
                  d="M 0 -24 L 15 -4 L 5 22 L -13 8 Z"
                  fill="#192130"
                  stroke={mf > 0.15 ? '#FFE49C' : '#8CB6F0'}
                  strokeWidth={STROKE * 0.9}
                  strokeLinejoin="round"
                />
                <line
                  x1="0"
                  y1="-16"
                  x2="2"
                  y2="12"
                  stroke={mf > 0.15 ? '#FFE49C' : '#647C9E'}
                  strokeWidth="1.4"
                  strokeLinecap="round"
                  opacity="0.7"
                />
              </g>
            );
          })}
        </g>
      )}

      {/* Upper Celestial Aperture & Abundant Cascade of Golden Mercy ("الرحمات صباً") */}
      {mf > 0.01 && (
        <g>
          {/* Broad volumetric golden cascade cone */}
          <path
            d={`M ${(heroX - 115 * mf).toFixed(1)} 230 L ${(heroX + 115 * mf).toFixed(1)} 230 L ${(heroX + 245 * mf).toFixed(1)} ${groundY + 18} L ${(heroX - 245 * mf).toFixed(1)} ${groundY + 18} Z`}
            fill={`url(#mercy-beam-${uid})`}
          />

          {/* Celestial sky opening arc */}
          <ellipse
            cx={heroX}
            cy={230}
            rx={195 * mf}
            ry={48 * mf}
            fill={`url(#mercy-aperture-${uid})`}
          />
          <ellipse
            cx={heroX}
            cy={230}
            rx={136 * mf}
            ry={24 * mf}
            fill="none"
            stroke="#FFF4D2"
            strokeWidth={STROKE}
            opacity={0.82 * mf}
          />

          {/* Pouring golden ribbons & luminous tear-droplets of Rahmah */}
          {dropColumns.map((col, i) => {
            const cycle = (timeSec * col.speed + col.phase) % 1;
            const yTop = 245;
            const ySpan = groundY - 265;
            const dy = yTop + cycle * ySpan;
            const dx = heroX + col.dx * (0.65 + cycle * 0.55);
            const alpha = Math.sin(cycle * Math.PI) * mf;
            if (alpha <= 0.03) return null;

            return (
              <g key={i} opacity={alpha}>
                <line
                  x1={dx}
                  y1={dy - col.len}
                  x2={dx}
                  y2={dy}
                  stroke="#FFE49C"
                  strokeWidth={2.2}
                  strokeLinecap="round"
                />
                <path
                  d={`M ${dx.toFixed(1)} ${(dy - 8).toFixed(1)} C ${(dx + 6).toFixed(1)} ${(dy + 1).toFixed(1)}, ${(dx + 5).toFixed(1)} ${(dy + 9).toFixed(1)}, ${dx.toFixed(1)} ${(dy + 11).toFixed(1)} C ${(dx - 5).toFixed(1)} ${(dy + 9).toFixed(1)}, ${(dx - 6).toFixed(1)} ${(dy + 1).toFixed(1)}, ${dx.toFixed(1)} ${(dy - 8).toFixed(1)} Z`}
                  fill="#FFFDF2"
                  stroke="#FFE49C"
                  strokeWidth="1.4"
                />
              </g>
            );
          })}

          {/* Expanding golden floor sanctuary ripples where Mercy lands */}
          {[0, 1, 2].map((rIdx) => {
            const p = (timeSec * 0.72 + rIdx * 0.33) % 1;
            return (
              <ellipse
                key={rIdx}
                cx={heroX}
                cy={groundY + 4}
                rx={65 + p * 215}
                ry={12 + p * 34}
                fill="none"
                stroke="#FFE49C"
                strokeWidth={2.2 * (1 - p)}
                opacity={(1 - p) * 0.62 * mf}
              />
            );
          })}
        </g>
      )}
    </g>
  );
};

/**
 * 2. MinimalSanctuaryAegisDome
 * - Bespoke Flat Minimal Luminous protective dome of the Divine Promise ("وعزتي وجلالي لا أجمع عليكم عذابين")
 * - Deflects & shatters the second orb of trial cleanly on impact!
 */
export const MinimalSanctuaryAegisDome: React.FC<{
  cx: number;
  groundY: number;
  shieldProgress: number;
  deflectFlash?: number;
  timeSec: number;
}> = ({ cx, groundY, shieldProgress, deflectFlash = 0, timeSec }) => {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');
  const sp = clamp(shieldProgress, 0, 1);
  const df = clamp(deflectFlash, 0, 1);
  if (sp <= 0.01) return null;

  const rx = 242 * (0.84 + sp * 0.16);
  const archTopY = groundY - 655 * (0.86 + sp * 0.14);

  return (
    <g opacity={sp}>
      <defs>
        <linearGradient id={`aegis-fill-${uid}`} x1="50%" y1="0%" x2="50%" y2="100%">
          <stop offset="0%" stopColor="#FFE49C" stopOpacity={0.24 + df * 0.32} />
          <stop offset="48%" stopColor="#BA855E" stopOpacity={0.08 + df * 0.12} />
          <stop offset="100%" stopColor="#BA855E" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Luminous protective sanctuary vault */}
      <path
        d={`M ${(cx - rx).toFixed(1)} ${groundY} L ${(cx - rx).toFixed(1)} ${(groundY - 395).toFixed(1)} Q ${cx} ${(archTopY - 105).toFixed(1)} ${(cx + rx).toFixed(1)} ${(groundY - 395).toFixed(1)} L ${(cx + rx).toFixed(1)} ${groundY} Z`}
        fill={`url(#aegis-fill-${uid})`}
      />

      {/* Crisp primary Flat Minimal outer golden arch */}
      <path
        d={`M ${(cx - rx).toFixed(1)} ${groundY} L ${(cx - rx).toFixed(1)} ${(groundY - 395).toFixed(1)} Q ${cx} ${(archTopY - 105).toFixed(1)} ${(cx + rx).toFixed(1)} ${(groundY - 395).toFixed(1)} L ${(cx + rx).toFixed(1)} ${groundY}`}
        fill="none"
        stroke={df > 0.1 ? '#FFFDF4' : '#FFE49C'}
        strokeWidth={STROKE + df * 1.6}
        strokeLinecap="round"
      />

      {/* Secondary harmonic inner geometric rib */}
      <path
        d={`M ${(cx - rx + 18).toFixed(1)} ${groundY} L ${(cx - rx + 18).toFixed(1)} ${(groundY - 386).toFixed(1)} Q ${cx} ${(archTopY - 76).toFixed(1)} ${(cx + rx - 18).toFixed(1)} ${(groundY - 386).toFixed(1)} L ${(cx + rx - 18).toFixed(1)} ${groundY}`}
        fill="none"
        stroke="#E6C9A8"
        strokeWidth="1.5"
        strokeDasharray="14 10"
        strokeDashoffset={-timeSec * 28}
        opacity="0.65"
      />

      {/* Apex keystone star emblem (aniconic 8-point geometric seal) */}
      <g transform={`translate(${cx}, ${(archTopY + 18).toFixed(1)}) scale(${(0.9 + df * 0.35).toFixed(3)})`}>
        <rect x="-11" y="-11" width="22" height="22" fill="#1F1610" stroke="#FFE49C" strokeWidth="2" />
        <rect
          x="-11"
          y="-11"
          width="22"
          height="22"
          fill="none"
          stroke="#FFE49C"
          strokeWidth="2"
          transform="rotate(45)"
        />
      </g>

      {/* Impact shockwave ring at dome crown when second trial is repelled */}
      {df > 0.02 && (
        <ellipse
          cx={cx}
          cy={archTopY + 6}
          rx={45 + (1 - df) * 190}
          ry={20 + (1 - df) * 65}
          fill="none"
          stroke="#FFFDF2"
          strokeWidth={3.2 * df}
          opacity={df}
        />
      )}
    </g>
  );
};

/**
 * 3. MinimalAfflictionOrb
 * - Flat Minimal dark slate/crimson weight orb representing Trial ("عذابين / بلاء")
 * - Supports faded cracked earthly-trial state AND mid-air shattering into golden dust upon hitting the Aegis Dome!
 */
export const MinimalAfflictionOrb: React.FC<{
  x: number;
  y: number;
  scale?: number;
  cracked?: boolean;
  shatterProgress?: number;
  opacity?: number;
}> = ({ x, y, scale = 1, cracked = false, shatterProgress = 0, opacity = 1 }) => {
  const sp = clamp(shatterProgress, 0, 1);
  if (opacity <= 0.01 || sp >= 0.99) return null;

  const coreOpacity = clamp(1 - sp * 2.4, 0, 1);

  return (
    <g transform={`translate(${x.toFixed(1)}, ${y.toFixed(1)}) scale(${scale})`} opacity={opacity}>
      {coreOpacity > 0.02 && (
        <g opacity={coreOpacity}>
          <circle
            cx="0"
            cy="0"
            r="32"
            fill="#161922"
            stroke={cracked ? '#7B8CA6' : '#FF7B6B'}
            strokeWidth={STROKE}
          />
          <circle
            cx="0"
            cy="0"
            r="22"
            fill="none"
            stroke={cracked ? '#526078' : '#BA855E'}
            strokeWidth="1.5"
            opacity="0.7"
          />
          {cracked ? (
            <path
              d="M -14 -18 L -3 -4 L 8 -10 L 2 8 L 13 20"
              fill="none"
              stroke="#9CB4D4"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          ) : (
            <path
              d="M 0 -13 L 11 0 L 0 13 L -11 0 Z"
              fill="none"
              stroke="#FF7B6B"
              strokeWidth="2"
            />
          )}
        </g>
      )}

      {/* Shattering radial fragments dissolving into harmless golden motes */}
      {sp > 0.04 &&
        [0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
          const ang = (i * Math.PI) / 4 + 0.25;
          const dist = 16 + sp * (95 + (i % 2) * 38);
          const fx = Math.cos(ang) * dist;
          const fy = Math.sin(ang) * dist - sp * 24;
          return (
            <g
              key={i}
              transform={`translate(${fx.toFixed(1)}, ${fy.toFixed(1)}) rotate(${(i * 45 + sp * 110).toFixed(1)})`}
              opacity={(1 - sp) * 0.92}
            >
              <polygon
                points="0,-7 6,4 -5,5"
                fill="#FFE49C"
                stroke="#FFFDF2"
                strokeWidth="1.2"
              />
            </g>
          );
        })}
    </g>
  );
};

/**
 * 4. MinimalTearToLotusPearl
 * - Head-relative proportional (`delicateTear`) Flat Minimal tear drop that blooms into a serene golden pearl blossom on floor impact!
 */
export const MinimalTearToLotusPearl: React.FC<{
  x: number;
  y: number;
  scale?: number;
  bloomProgress: number;
  opacity?: number;
}> = ({ x, y, scale = 1, bloomProgress, opacity = 1 }) => {
  const bp = clamp(bloomProgress, 0, 1);
  if (opacity <= 0.01) return null;

  return (
    <g transform={`translate(${x.toFixed(1)}, ${y.toFixed(1)}) scale(${scale})`} opacity={opacity}>
      {/* Falling delicate tear phase */}
      {bp < 0.45 && (
        <path
          d="M 0 -22 C 11 -6, 13 10, 0 18 C -13 10, -11 -6, 0 -22 Z"
          fill="#CFE4FF"
          fillOpacity={1 - bp * 2.1}
          stroke="#FFFFFF"
          strokeWidth={STROKE}
        />
      )}

      {/* Blooming Flat Minimal golden pearl & lotus petals on ground */}
      {bp > 0.12 && (
        <g opacity={clamp((bp - 0.12) / 0.45, 0, 1)} transform={`scale(${(0.55 + bp * 0.85).toFixed(3)})`}>
          {[-52, -26, 0, 26, 52].map((deg, idx) => (
            <path
              key={idx}
              d="M 0 0 C -9 -16, -7 -36, 0 -46 C 7 -36, 9 -16, 0 0 Z"
              fill="#261B12"
              stroke="#FFE49C"
              strokeWidth="2"
              transform={`rotate(${deg * bp})`}
            />
          ))}
          <circle cx="0" cy="-10" r="8.5" fill="#FFFDF2" stroke="#FFE49C" strokeWidth="2" />
        </g>
      )}
    </g>
  );
};

/**
 * 5. MinimalJannahArchPortal
 * - Radiant Flat Minimal Sanctuary Gate of Jannah ("ثم يدخلون الجنة")
 * - Sliding lattice doors open cleanly BEFORE character traverses X threshold (100% Spatial Anti-Clipping!)
 */
export const MinimalJannahArchPortal: React.FC<{
  x: number;
  groundY: number;
  width?: number;
  height?: number;
  openProgress: number;
  timeSec: number;
}> = ({ x, groundY, width = 268, height = 560, openProgress, timeSec }) => {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');
  const p = clamp(openProgress, 0, 1);
  const hw = width / 2;
  const leafW = hw * (1 - p * 0.94);
  const pulse = 0.92 + 0.08 * Math.sin(timeSec * 2.4);

  return (
    <g transform={`translate(${x.toFixed(1)}, ${groundY.toFixed(1)})`}>
      <defs>
        <linearGradient id={`jannah-core-${uid}`} x1="50%" y1="0%" x2="50%" y2="100%">
          <stop offset="0%" stopColor="#FFFDF4" stopOpacity={(0.52 + p * 0.38) * pulse} />
          <stop offset="55%" stopColor="#FFE49C" stopOpacity={(0.28 + p * 0.28) * pulse} />
          <stop offset="100%" stopColor="#BA855E" stopOpacity={0.08 + p * 0.14} />
        </linearGradient>
        <radialGradient id={`jannah-aura-${uid}`} cx="50%" cy="48%" r="55%">
          <stop offset="0%" stopColor="#FFE49C" stopOpacity={0.36 * p * pulse} />
          <stop offset="100%" stopColor="#BA855E" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Warm paradise halo behind portal */}
      <ellipse cx="0" cy={-height * 0.48} rx={hw * 2.1} ry={height * 0.68} fill={`url(#jannah-aura-${uid})`} />

      {/* Radiant Jannah interior */}
      <path
        d={`M ${-hw} 0 L ${-hw} ${-height * 0.7} Q 0 ${-height * 1.05} ${hw} ${-height * 0.7} L ${hw} 0 Z`}
        fill={`url(#jannah-core-${uid})`}
      />

      {/* Golden floor light carpet spilling leftward from the open gate */}
      {p > 0.1 && (
        <polygon
          points={`${-hw},0 ${hw},0 ${hw - 40},28 ${-hw - 320 * p},38`}
          fill="#FFE49C"
          opacity={0.18 * p}
        />
      )}

      {/* Sliding ornate Flat Minimal door leaves */}
      {leafW > 3 && (
        <>
          <rect
            x={-hw}
            y={-height * 0.7}
            width={leafW}
            height={height * 0.7}
            fill="#1D1611"
            stroke="#E6C9A8"
            strokeWidth="2"
          />
          <rect
            x={hw - leafW}
            y={-height * 0.7}
            width={leafW}
            height={height * 0.7}
            fill="#1D1611"
            stroke="#E6C9A8"
            strokeWidth="2"
          />
        </>
      )}

      {/* Double Flat Minimal Luminous Archway Frame */}
      <path
        d={`M ${-hw} 0 L ${-hw} ${-height * 0.7} Q 0 ${-height * 1.05} ${hw} ${-height * 0.7} L ${hw} 0`}
        fill="none"
        stroke="#FFF4D4"
        strokeWidth="3.4"
        strokeLinecap="round"
      />
      <path
        d={`M ${-hw - 16} 0 L ${-hw - 16} ${-height * 0.72} Q 0 ${-height * 1.1} ${hw + 16} ${-height * 0.72} L ${hw + 16} 0`}
        fill="none"
        stroke="#FFE49C"
        strokeOpacity="0.55"
        strokeWidth="2"
      />
    </g>
  );
};

/**
 * 6. MinimalPatientMemoryMedallion
 * - Appears gently in Scene 3 when Ahl Al-Mahshar wonder: "مين دول؟ قالوا الناس المبتلين اللي كانوا عيانين ومرضانين..."
 * - Depicts a minimalist storm cloud + teardrop smoothly morphing into an 8-point Golden Crown Star of Honor (ZERO text!).
 */
export const MinimalPatientMemoryMedallion: React.FC<{
  x: number;
  y: number;
  scale?: number;
  revealProgress: number;
  honorMorph: number;
  timeSec: number;
}> = ({ x, y, scale = 1, revealProgress, honorMorph, timeSec }) => {
  const rp = clamp(revealProgress, 0, 1);
  const hm = clamp(honorMorph, 0, 1);
  if (rp <= 0.01) return null;

  const floatY = Math.sin(timeSec * 2.2) * 5;

  return (
    <g
      transform={`translate(${x.toFixed(1)}, ${(y + floatY).toFixed(1)}) scale(${(scale * (0.85 + rp * 0.15)).toFixed(3)})`}
      opacity={rp}
    >
      {/* Translucent memory halo ring */}
      <circle
        cx="0"
        cy="0"
        r="58"
        fill="#141822"
        fillOpacity="0.76"
        stroke={hm > 0.5 ? '#FFE49C' : '#8CB6F0'}
        strokeWidth={STROKE}
      />
      <circle
        cx="0"
        cy="0"
        r="48"
        fill="none"
        stroke={hm > 0.5 ? '#BA855E' : '#647C9E'}
        strokeWidth="1.4"
        strokeDasharray="8 6"
        strokeDashoffset={-timeSec * 18}
      />

      {/* Worldly sickness/trial cloud & drop (fades out as honor star blooms) */}
      {hm < 0.85 && (
        <g opacity={1 - hm * 1.15}>
          <path
            d="M -22 -2 C -26 -2, -30 -6, -30 -12 C -30 -18, -24 -22, -18 -21 C -15 -29, -5 -32, 3 -27 C 10 -30, 19 -26, 20 -18 C 26 -17, 30 -12, 29 -6 C 28 -2, 23 -2, 18 -2 Z"
            fill="#1E2738"
            stroke="#8CB6F0"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path
            d="M 0 6 C 7 15, 8 24, 0 29 C -8 24, -7 15, 0 6 Z"
            fill="none"
            stroke="#CFE4FF"
            strokeWidth="2"
          />
        </g>
      )}

      {/* Radiant 8-point Star of Honor & Mercy ("اتكرموا وخدوا رحمات") */}
      {hm > 0.15 && (
        <g opacity={clamp((hm - 0.15) / 0.65, 0, 1)} transform={`scale(${(0.6 + hm * 0.4).toFixed(3)})`}>
          <rect x="-18" y="-18" width="36" height="36" fill="#281C12" stroke="#FFE49C" strokeWidth="2.2" />
          <rect
            x="-18"
            y="-18"
            width="36"
            height="36"
            fill="#281C12"
            fillOpacity="0.65"
            stroke="#FFE49C"
            strokeWidth="2.2"
            transform="rotate(45)"
          />
          <circle cx="0" cy="0" r="7" fill="#FFFDF2" />
        </g>
      )}
    </g>
  );
};

/**
 * 7. MinimalShearsOfLonging & CelestialStationStar
 * - Poetic, non-gruesome Flat Minimal Geometric Shears ("المقاريض / المقص") for Scenes 4 & 5:
 *   When the blades close (`snipClose: 0..1`), golden sparks & ascending light-petals rise toward a lofty celestial station!
 */
export const MinimalShearsOfLonging: React.FC<{
  x: number;
  y: number;
  scale?: number;
  rotationDeg?: number;
  /** `0` = open blades, `1` = crisp closed snip */
  snipClose: number;
  sparkBurst?: number;
  opacity?: number;
}> = ({ x, y, scale = 1, rotationDeg = -28, snipClose, sparkBurst = 0, opacity = 1 }) => {
  const sc = clamp(snipClose, 0, 1);
  const sb = clamp(sparkBurst, 0, 1);
  if (opacity <= 0.01) return null;

  // Half-angle between blades: 24 deg open -> 3 deg closed
  const halfAng = 24 - sc * 21;

  return (
    <g
      transform={`translate(${x.toFixed(1)}, ${y.toFixed(1)}) rotate(${rotationDeg.toFixed(1)}) scale(${scale})`}
      opacity={opacity}
    >
      {/* Upper Shear Blade + Finger Ring */}
      <g transform={`rotate(${(-halfAng).toFixed(1)})`}>
        <path
          d="M -12 0 L 74 -4 C 66 5, 44 8, -12 5 Z"
          fill="#1B2230"
          stroke="#DCE8F8"
          strokeWidth={STROKE}
          strokeLinejoin="round"
        />
        <line x1="-42" y1="2" x2="-12" y2="2" stroke="#B6C8E2" strokeWidth={STROKE + 0.4} strokeLinecap="round" />
        <circle cx="-58" cy="6" r="15" fill="#131824" stroke="#DCE8F8" strokeWidth={STROKE} />
      </g>

      {/* Lower Shear Blade + Finger Ring */}
      <g transform={`rotate(${halfAng.toFixed(1)})`}>
        <path
          d="M -12 0 L 74 4 C 66 -5, 44 -8, -12 -5 Z"
          fill="#1B2230"
          stroke="#FFE49C"
          strokeWidth={STROKE}
          strokeLinejoin="round"
        />
        <line x1="-42" y1="-2" x2="-12" y2="-2" stroke="#E6C9A8" strokeWidth={STROKE + 0.4} strokeLinecap="round" />
        <circle cx="-58" cy="-6" r="15" fill="#131824" stroke="#FFE49C" strokeWidth={STROKE} />
      </g>

      {/* Golden Pivot Jewel */}
      <circle cx="0" cy="0" r="5.5" fill="#FFE49C" stroke="#131824" strokeWidth="1.6" />

      {/* Snip flash & golden sparks bursting from shear tips */}
      {sb > 0.02 && (
        <g transform="translate(52, 0)" opacity={sb}>
          <circle cx="0" cy="0" r={12 + (1 - sb) * 26} fill="none" stroke="#FFFDF2" strokeWidth={2.4 * sb} />
          {[0, 1, 2, 3, 4].map((k) => {
            const a = -1.2 + k * 0.6;
            const r1 = 8 + (1 - sb) * 14;
            const r2 = 22 + (1 - sb) * 34;
            return (
              <line
                key={k}
                x1={Math.cos(a) * r1}
                y1={Math.sin(a) * r1}
                x2={Math.cos(a) * r2}
                y2={Math.sin(a) * r2}
                stroke="#FFE49C"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
            );
          })}
        </g>
      )}
    </g>
  );
};

export const CelestialLoftyStation: React.FC<{
  x: number;
  y: number;
  scale?: number;
  glowProgress: number;
  timeSec: number;
}> = ({ x, y, scale = 1, glowProgress, timeSec }) => {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');
  const gp = clamp(glowProgress, 0, 1);
  if (gp <= 0.01) return null;

  const pulse = 0.94 + 0.06 * Math.sin(timeSec * 2.8);

  return (
    <g transform={`translate(${x.toFixed(1)}, ${y.toFixed(1)}) scale(${(scale * pulse).toFixed(3)})`} opacity={gp}>
      <defs>
        <radialGradient id={`station-halo-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFFDF2" stopOpacity="0.65" />
          <stop offset="42%" stopColor="#FFE49C" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#BA855E" stopOpacity="0" />
        </radialGradient>
      </defs>

      <circle cx="0" cy="0" r="145" fill={`url(#station-halo-${uid})`} />

      {/* Elevated Sanctuary Terrace Steps ("ونبلغ ما بلغ هؤلاء") */}
      <line x1="-88" y1="36" x2="88" y2="36" stroke="#FFE49C" strokeWidth="2.4" strokeLinecap="round" opacity="0.7" />
      <line x1="-62" y1="20" x2="62" y2="20" stroke="#FFE49C" strokeWidth="2.4" strokeLinecap="round" opacity="0.85" />
      <path
        d="M -38 20 L -38 -24 Q 0 -64 38 -24 L 38 20"
        fill="#241911"
        fillOpacity="0.75"
        stroke="#FFF6D8"
        strokeWidth="2.6"
      />
      <path d="M 0 -36 L 9 -12 L 32 -12 L 13 2 L 20 24 L 0 11 L -20 24 L -13 2 L -32 -12 L -9 -12 Z" fill="#FFFDF2" transform="translate(0, -4) scale(0.48)" />
    </g>
  );
};

/**
 * 8. MinimalFleetingMomentRing & MinimalFeltRewardHeart
 * - Scene 6: "لكن الإنسان ابن لحظته.. فإذا سكن المرء إلى المثوبة وأصل الثواب يا إخواننا بيتحس!"
 * - Zero numbers, zero text, pure Flat Minimal Luminous!
 */
export const MinimalFleetingMomentRing: React.FC<{
  cx: number;
  cy: number;
  radius?: number;
  dissolveProgress: number;
  timeSec: number;
}> = ({ cx, cy, radius = 235, dissolveProgress, timeSec }) => {
  const dp = clamp(dissolveProgress, 0, 1);
  if (dp >= 0.99) return null;

  const r = radius + dp * 145;
  const handAng = timeSec * 115 * (Math.PI / 180);

  return (
    <g opacity={(1 - dp) * 0.85}>
      <circle
        cx={cx}
        cy={cy}
        r={r}
        fill="none"
        stroke="#8CB6F0"
        strokeWidth={STROKE}
        strokeDasharray="12 14"
        strokeDashoffset={-timeSec * 42}
      />
      {/* 12 pure geometric tick marks — ZERO numbers */}
      {Array.from({ length: 12 }).map((_, idx) => {
        const a = (idx * Math.PI) / 6;
        const r1 = r - 12;
        const r2 = r - 3;
        return (
          <line
            key={idx}
            x1={cx + Math.cos(a) * r1}
            y1={cy + Math.sin(a) * r1}
            x2={cx + Math.cos(a) * r2}
            y2={cy + Math.sin(a) * r2}
            stroke="#B6CEF2"
            strokeWidth="2"
            strokeLinecap="round"
          />
        );
      })}
      {/* Sweeping ephemeral second-needle ("ابن لحظته") */}
      <line
        x1={cx}
        y1={cy}
        x2={cx + Math.cos(handAng) * (r - 28)}
        y2={cy + Math.sin(handAng) * (r - 28)}
        stroke="#8CB6F0"
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.55"
      />
    </g>
  );
};

export const MinimalFeltRewardHeart: React.FC<{
  x: number;
  y: number;
  scale?: number;
  intensity: number;
  timeSec: number;
}> = ({ x, y, scale = 0.44, intensity, timeSec }) => {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');
  const it = clamp(intensity, 0, 1);
  if (it <= 0.01) return null;

  const { beatScale, veinFlash, ringProgress } = computeCardiacPulse(timeSec, 66);
  const s = scale * (1 + (beatScale - 1) * (0.6 + it * 0.6));

  return (
    <g transform={`translate(${x.toFixed(1)}, ${y.toFixed(1)})`} opacity={it}>
      <defs>
        <radialGradient id={`felt-heart-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFFDF4" stopOpacity={0.78 + veinFlash * 0.2} />
          <stop offset="40%" stopColor="#FFE49C" stopOpacity={0.38 + veinFlash * 0.16} />
          <stop offset="100%" stopColor="#BA855E" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Expanding serenity waves ("وأصل الثواب يا إخواننا بيتحس!") */}
      <circle
        cx="0"
        cy="0"
        r={42 + ringProgress * 260 * it}
        fill="none"
        stroke="#FFE49C"
        strokeWidth={2.4 * (1 - ringProgress)}
        opacity={(1 - ringProgress) * 0.72 * it}
      />
      <circle
        cx="0"
        cy="0"
        r={42 + ((ringProgress + 0.5) % 1) * 260 * it}
        fill="none"
        stroke="#BA855E"
        strokeWidth={1.8 * (1 - ((ringProgress + 0.5) % 1))}
        opacity={(1 - ((ringProgress + 0.5) % 1)) * 0.52 * it}
      />

      {/* Warm luminous aura */}
      <circle cx="0" cy="0" r={135 * s * 2.1} fill={`url(#felt-heart-${uid})`} />

      {/* Unified Flat Minimal Luminous Sculpted Heart Silhouette */}
      <g transform={`scale(${s.toFixed(3)})`}>
        <path
          d="M 0 -28 C -9 -54, -44 -64, -60 -40 C -76 -16, -68 18, -42 42 C -24 58, -8 72, 0 82 C 8 72, 24 58, 42 42 C 68 18, 76 -16, 60 -40 C 44 -64, 9 -54, 0 -28 Z"
          fill="#2D1D12"
          stroke="#FFFDF2"
          strokeWidth={STROKE / Math.max(0.35, s)}
          strokeLinejoin="round"
        />
        <path
          d="M 0 -14 C -6 -32, -28 -38, -38 -22 C -48 -8, -42 12, -26 28 C -14 38, -5 48, 0 54 C 5 48, 14 38, 26 28 C 42 12, 48 -8, 38 -22 C 28 -38, 6 -32, 0 -14 Z"
          fill="#FFE49C"
          opacity={0.78 + veinFlash * 0.22}
        />
      </g>
    </g>
  );
};
