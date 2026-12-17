import React, { useId } from 'react';
import {
  OrganicStoneCrack,
  PropGroundShadow,
  SculptedSilhouette,
  WaterRippleMirror,
  computeGravityDrop,
  type V3Pose,
} from '../../../shared';
import { ARBAB_PALETTES, V10_THOBE_STYLE } from '../config';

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

/** Soft dark vignette grounding below the lower UI safe margin */
export const SubtleBottomGroundingFade: React.FC<{
  floorY?: number;
  color?: string;
}> = ({ floorY = 1528, color = '#0B0909' }) => {
  const uid = uidClean(useId());
  return (
    <g pointerEvents="none">
      <defs>
        <linearGradient id={`sbgf-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={color} stopOpacity={0} />
          <stop offset="55%" stopColor={color} stopOpacity={0.54} />
          <stop offset="100%" stopColor={color} stopOpacity={0.94} />
        </linearGradient>
      </defs>
      <rect x={-260} y={floorY + 36} width={1600} height={460} fill={`url(#sbgf-${uid})`} />
    </g>
  );
};

/* ============================================================================
 * PARABLE 1 PROP — CRACKING STONE PEDESTAL OF ARROGANCE (Scene 1)
 * Solid carved limestone dais (`height = 172px`) that visibly fractures under
 * the prideful judge's feet with real `computeGravityDrop` falling stone chips!
 * ============================================================================ */

export const CrackingStonePedestal: React.FC<{
  cx: number;
  floorY: number;
  width?: number;
  height?: number;
  crackProgress: number;
  localSec: number;
  crackStartSec: number;
}> = ({
  cx,
  floorY,
  width = 236,
  height = 172,
  crackProgress,
  localSec,
  crackStartSec,
}) => {
  const uid = uidClean(useId());
  const cp = clamp(crackProgress, 0, 1);
  const topY = floorY - height;
  const leftX = cx - width / 2;
  const wobbleDeg = cp > 0.05 ? Math.sin(localSec * 28) * 1.45 * cp : 0;

  // Real gravity-driven stone chips detaching from the pedestal edge as it fractures!
  const chips = [
    { dx: -92, startY: topY + 26, delay: 0.04, size: 13, vx: -46 },
    { dx: -54, startY: topY + 62, delay: 0.14, size: 10, vx: -28 },
    { dx: 74, startY: topY + 34, delay: 0.1, size: 12, vx: 38 },
    { dx: -18, startY: topY + 95, delay: 0.22, size: 9, vx: -16 },
    { dx: 96, startY: topY + 72, delay: 0.28, size: 11, vx: 32 },
  ];

  return (
    <g>
      <defs>
        <linearGradient id={`ped-body-${uid}`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#9D876E" />
          <stop offset="28%" stopColor="#7C6853" />
          <stop offset="76%" stopColor="#4E4034" />
          <stop offset="100%" stopColor="#322820" />
        </linearGradient>
        <linearGradient id={`ped-cap-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#C8B194" />
          <stop offset="100%" stopColor="#7E6954" />
        </linearGradient>
      </defs>

      {/* Grounded ambient occlusion shadow */}
      <PropGroundShadow cx={cx} cy={floorY + 2} rx={width * 0.62} ry={22} opacity={0.58} />

      <g transform={`rotate(${wobbleDeg} ${cx} ${floorY})`}>
        {/* Stepped stone plinth base */}
        <rect
          x={leftX - 18}
          y={floorY - 26}
          width={width + 36}
          height={26}
          rx={3}
          fill="#5B4B3D"
          stroke="#2E241D"
          strokeWidth={2}
        />
        {/* Main carved pedestal column */}
        <rect
          x={leftX}
          y={topY + 22}
          width={width}
          height={height - 46}
          fill={`url(#ped-body-${uid})`}
          stroke="#2E241D"
          strokeWidth={2}
        />
        {/* Recessed front relief frame */}
        <rect
          x={leftX + 24}
          y={topY + 42}
          width={width - 48}
          height={height - 86}
          rx={3}
          fill="none"
          stroke="#BFA88B"
          strokeWidth={2}
          opacity={0.34}
        />
        {/* Beveled top platform slab where the prideful man stands */}
        <polygon
          points={`${leftX - 16},${topY} ${leftX + width + 16},${topY} ${leftX + width + 8},${topY + 24} ${leftX - 8},${topY + 24}`}
          fill={`url(#ped-cap-${uid})`}
          stroke="#352B23"
          strokeWidth={2}
        />

        {/* Real OrganicStoneCrack propagating down the pedestal face! */}
        {cp > 0.01 && (
          <OrganicStoneCrack
            x={cx - 12}
            y={topY + 56}
            scale={0.76}
            rotateDeg={12}
            progress={cp}
            crackColor="#14100E"
            innerLight={cp * 0.45}
            lightColor="#F2A463"
          />
        )}
      </g>

      {/* Physics-driven falling limestone chips (`computeGravityDrop`) */}
      {cp > 0.02 &&
        chips.map((c, idx) => {
          const dropT = localSec - (crackStartSec + c.delay);
          if (dropT < 0) return null;
          const g = computeGravityDrop({
            localSec,
            startSec: crackStartSec + c.delay,
            durationSec: 0.44,
            x: cx + c.dx,
            driftX: c.vx * 0.72,
            startY: c.startY,
            groundY: floorY - 4,
            restitution: 0.34,
            bounces: 2,
            initialRotationDeg: 0,
            restRotationDeg: c.vx > 0 ? 145 : -155,
          });
          return (
            <polygon
              key={idx}
              points={`${-c.size},${-c.size * 0.45} ${c.size * 0.8},${-c.size * 0.7} ${c.size * 0.9},${c.size * 0.55} ${-c.size * 0.5},${c.size * 0.7}`}
              transform={`translate(${g.x}, ${g.y}) rotate(${g.rotationDeg})`}
              fill={idx % 2 === 0 ? '#A69076' : '#695848'}
              stroke="#241C16"
              strokeWidth={1.4}
            />
          );
        })}
    </g>
  );
};

/* ============================================================================
 * PARABLE 1 & 2 PROP — ANTIQUE BRASS MAGNIFYING LENS
 * Handheld with harsh inspection light beam in Scene 1; drops with real
 * `computeGravityDrop` bounce physics onto the chamber floor in Scene 2!
 * ============================================================================ */

export const BrassMagnifyingLens: React.FC<{
  x: number;
  y: number;
  rotateDeg?: number;
  scale?: number;
  showBeam?: boolean;
  beamTargetX?: number;
  beamTargetY?: number;
  beamIntensity?: number;
}> = ({
  x,
  y,
  rotateDeg = 32,
  scale = 1,
  showBeam = false,
  beamTargetX = 365,
  beamTargetY = 1410,
  beamIntensity = 0.85,
}) => {
  const uid = uidClean(useId());
  const st = ARBAB_PALETTES.stone;
  const bi = clamp(beamIntensity, 0, 1);

  return (
    <g>
      <defs>
        <linearGradient id={`lens-beam-${uid}`} x1="100%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FFE1A6" stopOpacity={0.34 * bi} />
          <stop offset="55%" stopColor="#F09A67" stopOpacity={0.14 * bi} />
          <stop offset="100%" stopColor="#F09A67" stopOpacity={0} />
        </linearGradient>
        <radialGradient id={`lens-glass-${uid}`} cx="38%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#FFF7DE" stopOpacity={0.55} />
          <stop offset="68%" stopColor="#B8D4EE" stopOpacity={0.28} />
          <stop offset="100%" stopColor="#7C98B8" stopOpacity={0.44} />
        </radialGradient>
        <linearGradient id={`lens-rim-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={st.brassBright} />
          <stop offset="50%" stopColor={st.brassGold} />
          <stop offset="100%" stopColor={st.brassDeep} />
        </linearGradient>
      </defs>

      {/* Harsh judgment spotlight cone radiating from the lens center onto the afflicted brother */}
      {showBeam && bi > 0.02 && (
        <g pointerEvents="none">
          <polygon
            points={`${x - 92},${y + 18} ${x - 42},${y + 52} ${beamTargetX + 115},${beamTargetY + 62} ${beamTargetX - 110},${beamTargetY - 38}`}
            fill={`url(#lens-beam-${uid})`}
          />
          <ellipse
            cx={beamTargetX}
            cy={beamTargetY + 46}
            rx={118}
            ry={24}
            fill="#F4BA7A"
            opacity={0.16 * bi}
          />
        </g>
      )}

      {/* Sculpted antique brass magnifying glass: (0,0) is the handle grip point; lens extends left (-84, 0) */}
      <g transform={`translate(${x}, ${y}) rotate(${rotateDeg}) scale(${scale})`}>
        {/* Turned walnut handle centered on grip (0,0) -> collar (-38, 0) */}
        <path
          d="M 16 -8 L -38 -6 L -38 6 L 16 8 Q 24 8 24 0 Q 24 -8 16 -8 Z"
          fill="#4A2E1D"
          stroke="#23140B"
          strokeWidth={2.2}
        />
        {/* Brass collar ferrule */}
        <rect x={-46} y={-8} width={14} height={16} rx={3} fill={st.brassGold} />
        {/* Translucent refractive glass */}
        <circle cx={-86} cy={0} r={40} fill={`url(#lens-glass-${uid})`} />
        {/* Crisp specular glass crescent */}
        <path
          d="M -108 -16 Q -92 -28 -72 -20"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth={4}
          strokeLinecap="round"
          opacity={0.62}
        />
        {/* Outer beveled brass rim */}
        <circle cx={-86} cy={0} r={42} fill="none" stroke={`url(#lens-rim-${uid})`} strokeWidth={8.5} />
        <circle cx={-86} cy={0} r={37} fill="none" stroke="#3E2A12" strokeWidth={1.5} opacity={0.5} />
      </g>
    </g>
  );
};

/* ============================================================================
 * PARABLE 1 VISUAL — MAGNIFIED LOOMING WALL SHADOW (Scene 1)
 * Shows how judging people's slips "like lords" enlarges a tiny fault into
 * a giant menacing silhouette on the stone wall behind the afflicted man!
 * ============================================================================ */

export const MagnifiedWallShadow: React.FC<{
  cx: number;
  floorHorizonY: number;
  intensity: number;
  timeSec: number;
}> = ({ cx, floorHorizonY, intensity, timeSec }) => {
  const uid = uidClean(useId());
  const k = clamp(intensity, 0, 1);
  if (k <= 0.01) return null;

  const pulse = 1 + Math.sin(timeSec * 2.8) * 0.025;

  return (
    <g pointerEvents="none" opacity={k * 0.72}>
      <defs>
        <radialGradient id={`mws-halo-${uid}`} cx="50%" cy="52%" r="50%">
          <stop offset="0%" stopColor="#120E14" stopOpacity={0.86} />
          <stop offset="68%" stopColor="#1C151D" stopOpacity={0.42} />
          <stop offset="100%" stopColor="#1C151D" stopOpacity={0} />
        </radialGradient>
      </defs>

      {/* Enlarged circular lens cast aura on the recessed center wall */}
      <ellipse
        cx={cx}
        cy={floorHorizonY - 255}
        rx={172 * pulse}
        ry={225 * pulse}
        fill={`url(#mws-halo-${uid})`}
      />
      {/* Looming exaggerated hunched shadow projected by the magnifying lens */}
      <g transform={`translate(${cx}, ${floorHorizonY - 28}) scale(${1.05 * pulse}, ${1.08 * pulse})`}>
        <path
          d="M -112 0 C -126 -110 -116 -248 -68 -338 C -42 -384 -10 -416 28 -414 C 72 -412 106 -362 114 -290 C 122 -218 124 -110 106 0 Z"
          fill="#0F0B0E"
          opacity={0.78}
        />
        {/* Subtle harsh crimson-amber edge ring from the judgment lens */}
        <ellipse
          cx={0}
          cy={-224}
          rx={158}
          ry={208}
          fill="none"
          stroke="#E59862"
          strokeWidth={2.4}
          opacity={0.32}
        />
      </g>
    </g>
  );
};

/* ============================================================================
 * PARABLE 2 PROP — STANDING BRASS MIRROR REVEALING HIS OWN HIDDEN BOULDER
 * Grounded full-height antique brass arched mirror on the left of Scene 2.
 * Inside the mirror glass: the hero's reflection carrying a MASSIVE dark cracked
 * stone boulder of his own sins on his back — invisible until he faces himself!
 * ============================================================================ */

export const StandingBrassMirror: React.FC<{
  cx: number;
  floorY: number;
  heroPose: V3Pose;
  revealProgress: number;
  humilityProgress: number;
  timeSec: number;
}> = ({ cx, floorY, heroPose, revealProgress, humilityProgress, timeSec }) => {
  const uid = uidClean(useId());
  const st = ARBAB_PALETTES.stone;
  const rev = clamp(revealProgress, 0, 1);
  const hum = clamp(humilityProgress, 0, 1);

  const mirrorW = 248;
  const mirrorH = 665;
  const mirrorBottomY = floorY - 36;
  const mirrorTopY = mirrorBottomY - mirrorH;
  const archStartY = mirrorTopY + 128;

  const glassPath = `M ${cx - mirrorW / 2 + 16} ${mirrorBottomY - 12} L ${cx - mirrorW / 2 + 16} ${archStartY} Q ${cx - mirrorW / 2 + 16} ${mirrorTopY + 26} ${cx} ${mirrorTopY + 14} Q ${cx + mirrorW / 2 - 16} ${mirrorTopY + 26} ${cx + mirrorW / 2 - 16} ${archStartY} L ${cx + mirrorW / 2 - 16} ${mirrorBottomY - 12} Z`;
  const framePath = `M ${cx - mirrorW / 2} ${mirrorBottomY} L ${cx - mirrorW / 2} ${archStartY} Q ${cx - mirrorW / 2} ${mirrorTopY + 10} ${cx} ${mirrorTopY - 4} Q ${cx + mirrorW / 2} ${mirrorTopY + 10} ${cx + mirrorW / 2} ${archStartY} L ${cx + mirrorW / 2} ${mirrorBottomY} Z`;

  // Boulder rests firmly BEHIND & ON TOP of his hunched back inside the reflection!
  const boulderX = cx - 44 + hum * 12;
  const boulderY = mirrorBottomY - 340 + hum * 108;
  const boulderPulse = 1 + Math.sin(timeSec * 3.1) * 0.016;

  return (
    <g>
      <defs>
        <clipPath id={`mir-clip-${uid}`}>
          <path d={glassPath} />
        </clipPath>
        <linearGradient id={`mir-glass-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#263348" />
          <stop offset="52%" stopColor="#1A2434" />
          <stop offset="100%" stopColor="#121822" />
        </linearGradient>
        <linearGradient id={`mir-frame-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={st.brassBright} />
          <stop offset="46%" stopColor={st.brassGold} />
          <stop offset="100%" stopColor={st.brassDeep} />
        </linearGradient>
        <radialGradient id={`mir-boulder-${uid}`} cx="38%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#463C42" />
          <stop offset="60%" stopColor="#221C22" />
          <stop offset="100%" stopColor="#0D0A0E" />
        </radialGradient>
        <linearGradient id={`mir-sheen-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity={0.22} />
          <stop offset="50%" stopColor="#FFFFFF" stopOpacity={0.04} />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity={0} />
        </linearGradient>
      </defs>

      {/* Ground shadow anchored cleanly on the chamber floor */}
      <PropGroundShadow cx={cx} cy={floorY + 2} rx={152} ry={22} opacity={0.62} />

      {/* Ornate carved standing brass feet */}
      <path
        d={`M ${cx - mirrorW / 2 - 14} ${floorY} L ${cx - mirrorW / 2 + 12} ${mirrorBottomY - 8} L ${cx - mirrorW / 2 + 34} ${mirrorBottomY - 8} L ${cx - mirrorW / 2 + 18} ${floorY} Z`}
        fill={st.brassDeep}
      />
      <path
        d={`M ${cx + mirrorW / 2 + 14} ${floorY} L ${cx + mirrorW / 2 - 12} ${mirrorBottomY - 8} L ${cx + mirrorW / 2 - 34} ${mirrorBottomY - 8} L ${cx + mirrorW / 2 - 18} ${floorY} Z`}
        fill={st.brassDeep}
      />

      {/* Outer sculpted brass mirror frame */}
      <path d={framePath} fill={`url(#mir-frame-${uid})`} stroke="#3B2912" strokeWidth={2.4} />
      {/* Crown brass finial */}
      <circle cx={cx} cy={mirrorTopY - 14} r={10} fill={st.brassGold} stroke="#3B2912" strokeWidth={1.8} />

      {/* Reflective mirror interior */}
      <path d={glassPath} fill={`url(#mir-glass-${uid})`} />

      {/* CLIPPED REFLECTION: Hero mirrored (`facing = 1`) carrying the MASSIVE HIDDEN BOULDER of his own sins! */}
      <g clipPath={`url(#mir-clip-${uid})`}>
        {/* Subtle cold truth glow inside the mirror glass */}
        <ellipse
          cx={cx}
          cy={mirrorTopY + 310}
          rx={140}
          ry={250}
          fill="#8FB5E6"
          opacity={0.14 + rev * 0.14}
        />

        {/* THE TANGIBLE PARABLE: Massive heavy jagged dark boulder strapped onto his OWN back (drawn behind torso so his head & posture stay 100% readable!) */}
        <g
          opacity={0.34 + rev * 0.66}
          transform={`translate(${boulderX}, ${boulderY}) scale(${0.86 * boulderPulse})`}
        >
          {/* Ominous crimson-slate weight aura around the boulder */}
          <ellipse cx={-6} cy={4} rx={116} ry={96} fill="#C85242" opacity={0.22 * rev * (1 - hum * 0.5)} />
          {/* Heavy sculpted dark basalt boulder */}
          <path
            d="M -88 32 C -106 -16 -84 -78 -34 -92 C 12 -106 68 -80 86 -36 C 102 6 88 58 46 74 C 8 88 -66 74 -88 32 Z"
            fill={`url(#mir-boulder-${uid})`}
            stroke="#59474C"
            strokeWidth={2.6}
          />
          {/* Cracked glowing fault fissures across the boulder (guilt weight!) */}
          <path
            d="M -46 -52 L -14 -24 L 18 -38 L 48 -8 M -14 -24 L -26 16 L 14 42"
            fill="none"
            stroke="#DF7B5E"
            strokeWidth={3.2}
            strokeLinecap="round"
            opacity={0.78 * rev}
          />
          {/* Small dark rubble pebbles weighing down around shoulders */}
          <circle cx={-68} cy={-48} r={14} fill="#1B161C" stroke="#4D3D43" strokeWidth={1.6} />
          <circle cx={64} cy={-56} r={11} fill="#1B161C" stroke="#4D3D43" strokeWidth={1.6} />
        </g>

        {/* Mirrored character silhouette facing right toward the real hero (front silhouette clearly readable against the boulder on his back!) */}
        <g opacity={0.86}>
          <SculptedSilhouette
            {...V10_THOBE_STYLE}
            {...ARBAB_PALETTES.prideful}
            pose={heroPose}
            x={cx + 34}
            y={0}
            groundY={mirrorBottomY - 18}
            scale={1.82}
            facing={1}
            moodPreset="sorrow"
            lightSide="right"
            timeSec={timeSec}
          />
        </g>

        {/* Diagonal glass sheen lines across the mirror */}
        <polygon
          points={`${cx - 120},${mirrorTopY + 120} ${cx + 90},${mirrorTopY - 20} ${cx + 125},${mirrorTopY + 25} ${cx - 120},${mirrorTopY + 200}`}
          fill={`url(#mir-sheen-${uid})`}
        />
      </g>

      {/* Inner brass bezel trim */}
      <path d={glassPath} fill="none" stroke="#4F3818" strokeWidth={3} opacity={0.7} />
    </g>
  );
};

/* ============================================================================
 * PARABLE 3 VISUAL — SLANTED RAINSTORM OVER THE AFFLICTED + MERCY WARMTH
 * Real rain streaks falling strictly on the left exposed courtyard (`x < 524`),
 * splashing `WaterRippleMirror` ripples, calming & warming as mercy arrives!
 * ============================================================================ */

export const RainstormOverTrial: React.FC<{
  floorY: number;
  timeSec: number;
  calmProgress: number;
}> = ({ floorY, timeSec, calmProgress }) => {
  const calm = clamp(calmProgress, 0, 1);
  const rainAlpha = 0.56 * (1 - calm * 0.78);

  const drops = Array.from({ length: 28 }).map((_, i) => {
    const seedX = (i * 73 + 29) % 505;
    const speed = 760 + (i % 5) * 115;
    const phase = ((timeSec * speed + i * 193) % 1280);
    const y1 = 270 + phase;
    const x1 = 18 + seedX - phase * 0.14;
    const len = 34 + (i % 4) * 14;
    return { x1, y1, x2: x1 - len * 0.16, y2: y1 + len, opacity: rainAlpha * (0.45 + (i % 3) * 0.22) };
  });

  return (
    <g pointerEvents="none">
      {/* Live ripples expanding in the left rain basin */}
      <WaterRippleMirror
        cx={325}
        cy={floorY + 2}
        maxRx={165}
        aspect={0.18}
        ringColor={calm > 0.45 ? '#F6D99C' : '#8EB5E0'}
        rings={3}
        timeSec={timeSec}
        intensity={0.78 * (1 - calm * 0.55)}
      />

      {/* Slanted rain streaks strictly left of the sheltered arcade eaves (`x < 516`) */}
      {rainAlpha > 0.04 &&
        drops.map((d, idx) => {
          if (d.x1 > 514 || d.y2 > floorY + 18) return null;
          return (
            <line
              key={idx}
              x1={d.x1}
              y1={d.y1}
              x2={d.x2}
              y2={d.y2}
              stroke="#A9C8EB"
              strokeWidth={1.8}
              strokeLinecap="round"
              opacity={d.opacity}
            />
          );
        })}
    </g>
  );
};

/* ============================================================================
 * PARABLE 4 PROP — CARVED LIMESTONE PEDESTAL FOR THE RIGHTEOUS BALANCE SCALE
 * Grounded physically at `floorY` in Scene 4 so the brass balance sits solidly!
 * ============================================================================ */

export const ScaleStonePlinth: React.FC<{
  cx: number;
  floorY: number;
  height?: number;
}> = ({ cx, floorY, height = 166 }) => {
  const uid = uidClean(useId());
  const topY = floorY - height;

  return (
    <g pointerEvents="none">
      <defs>
        <linearGradient id={`ssp-col-${uid}`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#8E7962" />
          <stop offset="40%" stopColor="#6E5B48" />
          <stop offset="100%" stopColor="#3B3026" />
        </linearGradient>
      </defs>
      <PropGroundShadow cx={cx} cy={floorY + 2} rx={84} ry={16} opacity={0.52} />
      <rect x={cx - 64} y={floorY - 18} width={128} height={18} rx={3} fill="#4D3E31" />
      <rect x={cx - 46} y={topY + 16} width={92} height={height - 34} fill={`url(#ssp-col-${uid})`} />
      <rect x={cx - 66} y={topY} width={132} height={18} rx={4} fill="#B8A084" stroke="#4D3E31" strokeWidth={1.8} />
    </g>
  );
};
