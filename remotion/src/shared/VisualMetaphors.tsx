import React, { useId } from 'react';
import type { Vec2 } from './SculptedSilhouetteRig';
import { LivingPulsingHeart } from './LivingArtisanProps';

/**
 * Sabeel v7.0 Expressive Visual Storytelling & Symbolic Prop Toolkit
 * 100% Aniconic, 100% Zero Text, 100% Native `timeSec` (30fps First-Class) SVG Choreography.
 *
 * Upgraded v7.0 Craftsmanship:
 *   1. GuidingLantern          — Ornate Mamluk/Andalusian pierced brass sanctuary fanoos with multi-tongue living flame
 *   2. ShatteringChains        — Molten-fissure heavy iron links snapping with gravity physics
 *   3. SproutingTreeOfLight    — Organic roots, tapered forked bark & botanical leaf clusters
 *   4. CelestialHourglass      — Sculpted crystal & brass hourglass with specular arc & tumbling sand grains
 *   5. MonumentalPortalGate    — Carved geometric doors with brass ring knockers swinging open into radiant light
 *   6. HeartLightCore          — Powered by v7.0 `LivingPulsingHeart` (true `lub-dub` pulsing living heart — zero flat diamonds!)
 *   7. FlockOfBirds            — Sculpted soaring birds with body, tail & articulated two-stage sweeping wings
 *   8. SanctuaryRidaPillar     — Vertical cathedral shaft + geometric prayer seal deflecting outer chaos/fire
 *   9. WorldlyIllusionsToDust  — Ornate crowns, goblets, towers & fetters crumbling into wind-blown desert dust
 */

/* 1. GUIDING LANTERN (سراج الهداية والبصيرة — فانوس تراثي مملوكي/أندلسي) */
export interface GuidingLanternProps {
  x: number;
  y: number;
  scale?: number;
  swingDeg?: number;
  glowIntensity?: number;
  glowColor?: string;
  timeSec?: number;
  frame?: number;
}

export const GuidingLantern: React.FC<GuidingLanternProps> = ({
  x,
  y,
  scale = 1,
  swingDeg = 0,
  glowIntensity = 1,
  glowColor = '#FFE08A',
  timeSec,
  frame = 0,
}) => {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');
  const f60 = timeSec !== undefined ? timeSec * 60 : frame;
  const flicker = 0.93 + 0.07 * Math.sin(f60 * 0.29) * Math.cos(f60 * 0.17);
  const haloR = 138 * glowIntensity * flicker;

  return (
    <g transform={`translate(${x}, ${y}) rotate(${swingDeg}) scale(${scale})`}>
      <defs>
        <radialGradient id={`lan-halo-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFFDF4" stopOpacity={0.58 * glowIntensity} />
          <stop offset="35%" stopColor={glowColor} stopOpacity={0.3 * glowIntensity} />
          <stop offset="100%" stopColor={glowColor} stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Soft volumetric light aura */}
      <circle cx="0" cy="44" r={haloR} fill={`url(#lan-halo-${uid})`} />

      {/* Brass suspension ring & pierced Mamluk dome */}
      <circle cx="0" cy="3" r="5.5" fill="none" stroke="#E6C9A8" strokeWidth="2.4" />
      <path
        d="M -7 9 C -4 4, 4 4, 7 9 L 19 20 L -19 20 Z"
        fill="#241811"
        stroke="#D49A6A"
        strokeWidth="2"
      />
      {/* Pierced light vents on Mamluk dome */}
      {[-6, 0, 6].map((vx) => (
        <circle key={vx} cx={vx} cy="15" r="1.4" fill="#FFE49C" opacity="0.85" />
      ))}
      <path d="M -23 20 L 23 20 L 20 24 L -20 24 Z" fill="#BA855E" />

      {/* Curved hexagonal glass chamber with warm tint & specular sheen */}
      <path
        d="M -20 24 L 20 24 L 15 66 L -15 66 Z"
        fill="rgba(255, 236, 178, 0.26)"
        stroke="#D49A6A"
        strokeWidth="2.4"
      />
      <line x1="-13" y1="27" x2="-10" y2="61" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" opacity="0.34" />
      {/* Delicate arched lattice mullions */}
      <path
        d="M -8 66 L -9 34 Q 0 25 9 34 L 8 66"
        fill="none"
        stroke="#E6C9A8"
        strokeWidth="1.5"
        opacity="0.82"
      />
      <line x1="0" y1="24" x2="0" y2="66" stroke="#BA855E" strokeWidth="1.2" opacity="0.55" />

      {/* Multi-layered living flame inside lantern */}
      <circle cx="0" cy="46" r={12.5 * flicker} fill={glowColor} opacity="0.65" />
      <path
        d={`M 0 ${(25 - flicker * 4).toFixed(1)} C ${(10 * flicker).toFixed(1)} 38, ${(9 * flicker).toFixed(1)} 53, 0 58 C ${(-9 * flicker).toFixed(1)} 53, ${(-10 * flicker).toFixed(1)} 38, 0 ${(25 - flicker * 4).toFixed(1)} Z`}
        fill="#FFB94E"
        opacity="0.92"
      />
      <path
        d={`M 0 ${(31 - flicker * 3).toFixed(1)} C ${(6.5 * flicker).toFixed(1)} 41, ${(5.5 * flicker).toFixed(1)} 51, 0 55 C ${(-5.5 * flicker).toFixed(1)} 51, ${(-6.5 * flicker).toFixed(1)} 41, 0 ${(31 - flicker * 3).toFixed(1)} Z`}
        fill="#FFFDF5"
      />

      {/* Sculpted finial base */}
      <path d="M -16 66 L 16 66 L 10 73 L -10 73 Z" fill="#241811" stroke="#BA855E" strokeWidth="1.8" />
      <path d="M -5 73 L 5 73 L 0 82 Z" fill="#D49A6A" />
    </g>
  );
};

/* 2. SHATTERING CHAINS (انكسار القيود والأثقال) */
export interface ShatteringChainsProps {
  from: Vec2;
  to: Vec2;
  links?: number;
  breakProgress?: number;
  tensionShake?: number;
  timeSec?: number;
  frame?: number;
}

export const ShatteringChains: React.FC<ShatteringChainsProps> = ({
  from,
  to,
  links = 9,
  breakProgress = 0,
  tensionShake = 0,
  timeSec,
  frame = 0,
}) => {
  if (breakProgress >= 0.98) return null;
  const f60 = timeSec !== undefined ? timeSec * 60 : frame;

  const isBroken = breakProgress > 0.22;
  const burst = isBroken ? (breakProgress - 0.22) / 0.78 : 0;
  const heat = Math.min(1, breakProgress / 0.22);

  const dx = to.x - from.x;
  const dy = to.y - from.y;
  const baseAngle = (Math.atan2(dy, dx) * 180) / Math.PI;

  return (
    <g>
      {Array.from({ length: links }).map((_, i) => {
        const t = (i + 0.5) / links;
        const jitterX = !isBroken ? Math.sin(f60 * 2.8 + i * 1.9) * tensionShake * 3.5 : 0;
        const jitterY = !isBroken ? Math.cos(f60 * 3.1 + i * 1.4) * tensionShake * 3.5 : 0;

        const scatterAng = ((i * 137.5) % 360) * (Math.PI / 180);
        const scatterDist = burst * (110 + (i % 4) * 75);
        const gravityDrop = burst * burst * 160;

        const lx = from.x + dx * t + jitterX + Math.cos(scatterAng) * scatterDist;
        const ly = from.y + dy * t + jitterY + Math.sin(scatterAng) * scatterDist + gravityDrop;
        const rot = baseAngle + (i % 2 === 0 ? 14 : -14) + burst * (i % 2 === 0 ? 190 : -210);

        return (
          <g
            key={i}
            transform={`translate(${lx.toFixed(1)}, ${ly.toFixed(1)}) rotate(${rot.toFixed(1)})`}
            opacity={1 - burst * 0.92}
          >
            <rect
              x="-15"
              y="-7"
              width="30"
              height="14"
              rx="7"
              fill="rgba(18, 16, 22, 0.55)"
              stroke={heat > 0.55 ? '#FFE49C' : '#7E788C'}
              strokeWidth="4.8"
            />
            {heat > 0.15 && (
              <rect
                x="-15"
                y="-7"
                width="30"
                height="14"
                rx="7"
                fill="none"
                stroke="#FFE49C"
                strokeWidth="2.2"
                opacity={heat}
              />
            )}
          </g>
        );
      })}
    </g>
  );
};

/* 3. SPROUTING TREE OF LIGHT (الشجرة النورانية المثمرة — جذع وأغصان وأوراق عضوية بدل الدوائر الهندسية) */
export interface SproutingTreeOfLightProps {
  x: number;
  groundY: number;
  growth: number;
  scale?: number;
  leafColor?: string;
  secondaryLeafColor?: string;
  trunkColor?: string;
  timeSec?: number;
  frame?: number;
}

export const SproutingTreeOfLight: React.FC<SproutingTreeOfLightProps> = ({
  x,
  groundY,
  growth,
  scale = 1,
  leafColor = '#FFE49C',
  secondaryLeafColor = '#7CC7AC',
  trunkColor = '#6E4427',
  timeSec,
  frame = 0,
}) => {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');
  const f60 = timeSec !== undefined ? timeSec * 60 : frame;
  const g = Math.max(0, Math.min(1, growth));
  if (g <= 0.005) return null;

  const trunkP = Math.min(1, g / 0.4);
  const branchP = Math.max(0, Math.min(1, (g - 0.18) / 0.38));
  const bloomP = Math.max(0, Math.min(1, (g - 0.28) / 0.48));
  const sway = Math.sin(f60 * 0.036) * 6 * g;

  const branches = [
    { sx: -3, sy: -155, cx: -48, cy: -185, ex: -124, ey: -268, w: 7.5 },
    { sx: 3, sy: -162, cx: 52, cy: -192, ex: 128, ey: -276, w: 7.5 },
    { sx: -2, sy: -198, cx: -32, cy: -255, ex: -82, ey: -348, w: 6.0 },
    { sx: 2, sy: -202, cx: 34, cy: -260, ex: 86, ey: -355, w: 6.0 },
    { sx: 0, sy: -215, cx: -6, cy: -305, ex: 4, ey: -396, w: 5.5 },
    { sx: -45, sy: -208, cx: -86, cy: -218, ex: -142, ey: -222, w: 4.2 },
    { sx: 48, sy: -214, cx: 88, cy: -224, ex: 146, ey: -228, w: 4.2 },
  ];

  // Organic botanical foliage clusters + pointed olive/sidr leaf silhouettes
  const foliageClusters = [
    { bx: -128, by: -272, rx: 42, ry: 28, rot: -18 },
    { bx: 132, by: -280, rx: 42, ry: 28, rot: 18 },
    { bx: -84, by: -352, rx: 48, ry: 32, rot: -12 },
    { bx: 88, by: -358, rx: 48, ry: 32, rot: 12 },
    { bx: 2, by: -402, rx: 58, ry: 38, rot: 0 },
    { bx: -42, by: -318, rx: 44, ry: 30, rot: -8 },
    { bx: 46, by: -322, rx: 44, ry: 30, rot: 8 },
    { bx: -138, by: -224, rx: 32, ry: 22, rot: -24 },
    { bx: 142, by: -230, rx: 32, ry: 22, rot: 24 },
  ];

  return (
    <g transform={`translate(${x}, ${groundY}) scale(${scale})`}>
      <defs>
        <radialGradient id={`tree-canopy-${uid}`} cx="50%" cy="45%" r="55%">
          <stop offset="0%" stopColor="#FFFDF4" stopOpacity="0.48" />
          <stop offset="50%" stopColor={leafColor} stopOpacity="0.24" />
          <stop offset="100%" stopColor={secondaryLeafColor} stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Root earth glow & organic flaring tree roots */}
      <ellipse cx="0" cy="2" rx={42 + g * 58} ry={8 + g * 7} fill={leafColor} opacity={0.22} />
      <path
        d={`M -26 4 Q -14 -4 -11 ${-22 * trunkP} Q -5 ${-118 * trunkP} ${sway * 0.7} ${-228 * trunkP} Q ${5 + sway * 0.4} ${-118 * trunkP} 11 ${-22 * trunkP} Q 14 -4 26 4 Z`}
        fill={trunkColor}
      />

      {/* Tapered organic branches */}
      {branchP > 0.02 &&
        branches.map((b, idx) => {
          const sx = b.sx * trunkP + sway * 0.45;
          const sy = b.sy * trunkP;
          const ex = sx + (b.ex - b.sx) * branchP + sway * 0.65;
          const ey = sy + (b.ey - b.sy) * branchP;
          return (
            <path
              key={idx}
              d={`M ${sx.toFixed(1)} ${sy.toFixed(1)} Q ${(b.cx + sway * 0.8).toFixed(1)} ${b.cy.toFixed(1)} ${ex.toFixed(1)} ${ey.toFixed(1)}`}
              fill="none"
              stroke={trunkColor}
              strokeWidth={b.w}
              strokeLinecap="round"
            />
          );
        })}

      {/* Soft unified canopy atmospheric glow */}
      {bloomP > 0.05 && (
        <ellipse
          cx={sway}
          cy={-315}
          rx={195 * bloomP}
          ry={135 * bloomP}
          fill={`url(#tree-canopy-${uid})`}
        />
      )}

      {/* Botanical leaf clusters + delicate luminous blossoms */}
      {bloomP > 0.02 &&
        foliageClusters.map((cl, idx) => {
          const pulse = 0.94 + 0.06 * Math.sin(f60 * 0.07 + idx * 1.1);
          const col = idx % 2 === 0 ? secondaryLeafColor : leafColor;
          const accentCol = idx % 2 === 0 ? leafColor : '#FFFDF5';
          const cx = cl.bx + sway * (1 + (idx % 3) * 0.15);
          const cy = cl.by;
          return (
            <g
              key={idx}
              transform={`translate(${cx.toFixed(1)}, ${cy.toFixed(1)}) rotate(${cl.rot + sway * 0.35}) scale(${(bloomP * pulse).toFixed(3)})`}
            >
              {/* Layered organic botanical foliage cluster + softly glowing blossoms */}
              <ellipse cx="0" cy="0" rx={cl.rx * 0.92} ry={cl.ry * 0.85} fill={col} opacity="0.28" />
              {[
                { ox: -18, oy: 2, s: 1.05, r: -42 },
                { ox: -8, oy: -8, s: 1.15, r: -18 },
                { ox: 4, oy: -10, s: 1.18, r: 8 },
                { ox: 16, oy: -2, s: 1.08, r: 34 },
                { ox: -2, oy: 6, s: 0.95, r: -6 },
                { ox: 10, oy: 7, s: 0.92, r: 22 },
              ].map((lf, lIdx) => (
                <path
                  key={lIdx}
                  d="M 0 -16 C 9 -6, 9 6, 0 14 C -9 6, -9 -6, 0 -16 Z"
                  transform={`translate(${lf.ox}, ${lf.oy}) rotate(${lf.r}) scale(${lf.s})`}
                  fill={lIdx % 2 === 0 ? col : accentCol}
                  opacity={lIdx % 2 === 0 ? 0.86 : 0.78}
                />
              ))}
              <circle cx="0" cy="-3" r="5.5" fill="#FFFDF5" opacity="0.92" />
            </g>
          );
        })}
    </g>
  );
};

/* 4. CELESTIAL HOURGLASS (ميزان الوقت والعمر — زجاج مصقول وحبات رمل متساقطة) */
export interface CelestialHourglassProps {
  x: number;
  y: number;
  scale?: number;
  sandProgress: number;
  glowColor?: string;
  timeSec?: number;
  frame?: number;
}

export const CelestialHourglass: React.FC<CelestialHourglassProps> = ({
  x,
  y,
  scale = 1,
  sandProgress,
  glowColor = '#FFE49C',
  timeSec,
  frame = 0,
}) => {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');
  const f60 = timeSec !== undefined ? timeSec * 60 : frame;
  const p = Math.max(0, Math.min(1, sandProgress));
  const topLevel = (1 - p) * 95;
  const botLevel = p * 95;

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      <defs>
        <radialGradient id={`hg-halo-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={glowColor} stopOpacity="0.32" />
          <stop offset="100%" stopColor={glowColor} stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`hg-brass-${uid}`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#7A4F2C" />
          <stop offset="48%" stopColor="#F0CB8B" />
          <stop offset="100%" stopColor="#7A4F2C" />
        </linearGradient>
      </defs>

      <circle cx="0" cy="0" r="172" fill={`url(#hg-halo-${uid})`} />

      {/* Ornate turned brass endcaps & side pillars */}
      <rect x="-88" y="-144" width="176" height="15" rx="7" fill={`url(#hg-brass-${uid})`} stroke="#FFE49C" strokeWidth="2" />
      <rect x="-88" y="129" width="176" height="15" rx="7" fill={`url(#hg-brass-${uid})`} stroke="#FFE49C" strokeWidth="2" />
      <rect x="-73" y="-129" width="7" height="258" rx="3" fill={`url(#hg-brass-${uid})`} />
      <rect x="66" y="-129" width="7" height="258" rx="3" fill={`url(#hg-brass-${uid})`} />
      <circle cx="-69.5" cy="0" r="6" fill="#FFE49C" />
      <circle cx="69.5" cy="0" r="6" fill="#FFE49C" />

      {/* Sculpted curved crystal chambers */}
      <path
        d="M -60 -128 C -60 -42, -10 -12, -5 0 C -10 12, -60 42, -60 128 L 60 128 C 60 42, 10 12, 5 0 C 10 -12, 60 -42, 60 -128 Z"
        fill="rgba(255, 248, 232, 0.10)"
        stroke="rgba(255, 228, 156, 0.72)"
        strokeWidth="3"
      />
      {/* Specular curved glass highlight reflections */}
      <path d="M -46 -112 C -46 -52, -22 -24, -14 -12" fill="none" stroke="#FFFFFF" strokeWidth="3.2" strokeLinecap="round" opacity="0.34" />
      <path d="M -46 112 C -46 52, -22 24, -14 12" fill="none" stroke="#FFFFFF" strokeWidth="3.2" strokeLinecap="round" opacity="0.28" />

      {/* Top curved funnel sand volume */}
      {topLevel > 3 && (
        <path
          d={`M ${(-52 * (topLevel / 95)).toFixed(1)} ${(-18 - topLevel).toFixed(1)} Q 0 ${(-12 - topLevel * 0.85).toFixed(1)} ${(52 * (topLevel / 95)).toFixed(1)} ${(-18 - topLevel).toFixed(1)} L 4 -4 L -4 -4 Z`}
          fill={glowColor}
          opacity="0.90"
        />
      )}

      {/* Flowing fine sand stream + sparkling individual tumbling grains */}
      {p < 0.98 && (
        <g>
          <line
            x1="0"
            y1="-2"
            x2="0"
            y2={126 - botLevel * 0.75}
            stroke="#FFFDF2"
            strokeWidth="3"
            strokeDasharray="6 5"
            strokeDashoffset={-f60 * 3.5}
          />
          {[0, 1, 2, 3, 4].map((gIdx) => {
            const gp = ((f60 * 0.045 + gIdx * 0.2) % 1);
            const gy = 4 + gp * Math.max(20, 118 - botLevel * 0.75);
            const gx = Math.sin(gIdx * 2.4 + gp * 12) * 2.5;
            return <circle key={gIdx} cx={gx} cy={gy} r="2.1" fill="#FFFDF4" opacity={0.92} />;
          })}
        </g>
      )}

      {/* Bottom accumulating conical sand mound */}
      {botLevel > 2 && (
        <path
          d={`M -55 127 C -30 ${(127 - botLevel * 0.35).toFixed(1)}, -12 ${(127 - botLevel * 1.05).toFixed(1)}, 0 ${(127 - botLevel * 1.15).toFixed(1)} C 12 ${(127 - botLevel * 1.05).toFixed(1)}, 30 ${(127 - botLevel * 0.35).toFixed(1)}, 55 127 Z`}
          fill={glowColor}
          opacity="0.94"
        />
      )}
    </g>
  );
};

/* 5. MONUMENTAL PORTAL GATE (أبواب الفرج والنور — ألواح محفورة ومطارق نحاسية) */
export interface MonumentalPortalGateProps {
  x: number;
  bottomY: number;
  width?: number;
  height?: number;
  openProgress: number;
  lightColor?: string;
}

export const MonumentalPortalGate: React.FC<MonumentalPortalGateProps> = ({
  x,
  bottomY,
  width = 360,
  height = 580,
  openProgress,
  lightColor = '#FFE49C',
}) => {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');
  const p = Math.max(0, Math.min(1, openProgress));
  const halfW = width / 2;
  const leafWidth = halfW * (1 - p * 0.78);

  return (
    <g transform={`translate(${x}, ${bottomY})`}>
      <defs>
        <radialGradient id={`pg-rad-${uid}`} cx="50%" cy="55%" r="60%">
          <stop offset="0%" stopColor="#FFFDF5" stopOpacity={0.95} />
          <stop offset="55%" stopColor={lightColor} stopOpacity={0.72} />
          <stop offset="100%" stopColor={lightColor} stopOpacity="0.1" />
        </radialGradient>
      </defs>

      {/* Luminous gateway interior */}
      <path
        d={`M ${-halfW} 0 L ${-halfW} ${-height * 0.68} Q 0 ${-height * 1.04} ${halfW} ${-height * 0.68} L ${halfW} 0 Z`}
        fill={`url(#pg-rad-${uid})`}
        opacity={0.28 + p * 0.72}
      />
      {p > 0.04 && (
        <polygon
          points={`${-halfW * p},0 ${halfW * p},0 ${halfW * (1.5 + p)},220 ${-halfW * (1.5 + p)},220`}
          fill={lightColor}
          opacity={0.34 * p}
        />
      )}

      {/* Left carved door leaf + recessed geometric panel + brass ring knocker */}
      <path
        d={`M ${-halfW} 0 L ${-halfW} ${-height * 0.68} Q ${-halfW + leafWidth * 0.5} ${-height * 0.94} ${-halfW + leafWidth} ${-height * 0.86} L ${-halfW + leafWidth} 0 Z`}
        fill="#1E1612"
        stroke="#BA855E"
        strokeWidth="3.5"
      />
      {leafWidth > 42 && (
        <g opacity="0.65">
          <rect
            x={-halfW + leafWidth * 0.18}
            y={-height * 0.56}
            width={leafWidth * 0.64}
            height={height * 0.44}
            rx="6"
            fill="none"
            stroke="#BA855E"
            strokeWidth="2"
          />
          <circle cx={-halfW + leafWidth * 0.76} cy={-height * 0.36} r={Math.min(11, leafWidth * 0.1)} fill="none" stroke="#FFE49C" strokeWidth="2.4" />
        </g>
      )}

      {/* Right carved door leaf + recessed geometric panel + brass ring knocker */}
      <path
        d={`M ${halfW} 0 L ${halfW} ${-height * 0.68} Q ${halfW - leafWidth * 0.5} ${-height * 0.94} ${halfW - leafWidth} ${-height * 0.86} L ${halfW - leafWidth} 0 Z`}
        fill="#1E1612"
        stroke="#BA855E"
        strokeWidth="3.5"
      />
      {leafWidth > 42 && (
        <g opacity="0.65">
          <rect
            x={halfW - leafWidth * 0.82}
            y={-height * 0.56}
            width={leafWidth * 0.64}
            height={height * 0.44}
            rx="6"
            fill="none"
            stroke="#BA855E"
            strokeWidth="2"
          />
          <circle cx={halfW - leafWidth * 0.76} cy={-height * 0.36} r={Math.min(11, leafWidth * 0.1)} fill="none" stroke="#FFE49C" strokeWidth="2.4" />
        </g>
      )}

      {/* Sculpted outer archway frame */}
      <path
        d={`M ${-halfW - 14} 0 L ${-halfW - 14} ${-height * 0.69} Q 0 ${-height * 1.08} ${halfW + 14} ${-height * 0.69} L ${halfW + 14} 0`}
        fill="none"
        stroke="#E6C9A8"
        strokeWidth="9"
      />
      <path
        d={`M ${-halfW - 22} 0 L ${-halfW - 22} ${-height * 0.70} Q 0 ${-height * 1.11} ${halfW + 22} ${-height * 0.70} L ${halfW + 22} 0`}
        fill="none"
        stroke="#BA855E"
        strokeWidth="2.5"
        opacity="0.7"
      />

      {p < 0.25 && (
        <line
          x1="0"
          y1={-height * 0.85}
          x2="0"
          y2="0"
          stroke="#FFFDF2"
          strokeWidth={3 + p * 12}
          opacity={1 - p * 3}
        />
      )}
    </g>
  );
};

/* 6. HEART LIGHT CORE (إشراق القلب النابض بالحياة — مدعوم بـ LivingPulsingHeart v7.0!) */
export interface HeartLightCoreProps {
  x: number;
  y: number;
  scale?: number;
  awakening: number;
  timeSec?: number;
  frame?: number;
}

export const HeartLightCore: React.FC<HeartLightCoreProps> = ({
  x,
  y,
  scale = 1,
  awakening,
  timeSec,
  frame = 0,
}) => {
  const a = Math.max(0, Math.min(1, awakening));
  const state = a < 0.25 ? 'wounded' : a < 0.62 ? 'healing' : a < 0.86 ? 'alive' : 'illuminated';
  return (
    <LivingPulsingHeart
      x={x}
      y={y}
      scale={scale * 0.56}
      state={state}
      vitality={a}
      timeSec={timeSec}
      frame={frame}
    />
  );
};

/* 7. FLOCK OF BIRDS (طيور السكينة والتوكل والحرية — جسم وذيل وأجنحة مجسّمة) */
export interface FlockOfBirdsProps {
  originX: number;
  originY: number;
  count?: number;
  progress: number;
  direction?: 1 | -1;
  color?: string;
  timeSec?: number;
  frame?: number;
}

export const FlockOfBirds: React.FC<FlockOfBirdsProps> = ({
  originX,
  originY,
  count = 9,
  progress,
  direction = 1,
  color = '#FFF8E8',
  timeSec,
  frame = 0,
}) => {
  if (progress <= 0.01 || progress >= 1.15) return null;
  const f60 = timeSec !== undefined ? timeSec * 60 : frame;

  return (
    <g>
      {Array.from({ length: count }).map((_, i) => {
        const lag = i * 0.045;
        const p = Math.max(0, progress - lag);
        if (p <= 0) return null;

        const bx = originX + direction * (p * 720 + (i % 3) * 42 - i * 18);
        const by = originY - p * 540 + (i % 4) * 34 - Math.sin(p * 4 + i) * 22;
        const flap = Math.sin(f60 * 0.3 + i * 1.3);
        const wingLift = flap * 16;
        const wingMid = -6 + flap * 7;
        const sz = 0.72 + (i % 3) * 0.22;

        return (
          <g
            key={i}
            transform={`translate(${bx.toFixed(1)}, ${by.toFixed(1)}) scale(${(direction * sz).toFixed(3)}, ${sz.toFixed(3)})`}
            opacity={Math.min(1, p * 4) * Math.max(0, 1.1 - p)}
          >
            {/* Sculpted bird torso & forked tail */}
            <path d="M -14 2 Q 0 -3 12 0 Q 2 4 -10 4 L -18 7 L -13 2 Z" fill={color} />
            {/* Far articulated wing */}
            <path
              d={`M -1 -1 Q -8 ${(wingMid - 6).toFixed(1)} -20 ${(wingLift - 10).toFixed(1)} Q -10 ${(wingMid + 1).toFixed(1)} 3 0 Z`}
              fill={color}
              opacity="0.72"
            />
            {/* Near articulated sweeping wing */}
            <path
              d={`M -3 0 Q 2 ${(wingMid - 4).toFixed(1)} 16 ${(wingLift - 14).toFixed(1)} Q 8 ${(wingMid + 3).toFixed(1)} -2 3 Z`}
              fill={color}
            />
          </g>
        );
      })}
    </g>
  );
};

/* 8. SANCTUARY RIDA PILLAR (عمود النور وموضع الرضا الحامي من نيران وغضب الدنيا) */
export interface SanctuaryRidaPillarProps {
  x: number;
  groundY: number;
  width?: number;
  /** `0..1` activation of descending heavenly pillar & sanctuary floor seal */
  intensity: number;
  /** `0..1` outer storm/fire deflection ripples when worldly chaos hits the sanctuary boundary */
  shieldPulse?: number;
  accentColor?: string;
  timeSec?: number;
  frame?: number;
}

export const SanctuaryRidaPillar: React.FC<SanctuaryRidaPillarProps> = ({
  x,
  groundY,
  width = 310,
  intensity,
  shieldPulse = 0,
  accentColor = '#FFE49C',
  timeSec,
  frame = 0,
}) => {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');
  const f60 = timeSec !== undefined ? timeSec * 60 : frame;
  const p = Math.max(0, Math.min(1, intensity));
  if (p <= 0.01) return null;

  const halfW = (width * (0.72 + p * 0.28)) / 2;

  return (
    <g>
      <defs>
        <linearGradient id={`rida-beam-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={accentColor} stopOpacity={0.38 * p} />
          <stop offset="68%" stopColor={accentColor} stopOpacity={0.22 * p} />
          <stop offset="100%" stopColor="#FFFDF5" stopOpacity={0.48 * p} />
        </linearGradient>
        <radialGradient id={`rida-floor-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFFDF5" stopOpacity={0.62 * p} />
          <stop offset="55%" stopColor={accentColor} stopOpacity={0.28 * p} />
          <stop offset="100%" stopColor={accentColor} stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Descending vertical cathedral beam */}
      <polygon
        points={`${x - halfW * 0.62},-120 ${x + halfW * 0.62},-120 ${x + halfW * 1.18},${groundY} ${x - halfW * 1.18},${groundY}`}
        fill={`url(#rida-beam-${uid})`}
      />

      {/* Glowing sanctuary circle ("موضع رضاه") on the floor */}
      <ellipse cx={x} cy={groundY} rx={halfW * 1.45} ry={34} fill={`url(#rida-floor-${uid})`} />
      <ellipse
        cx={x}
        cy={groundY}
        rx={halfW * 1.18}
        ry={24}
        fill="none"
        stroke={accentColor}
        strokeWidth="2.6"
        strokeDasharray="18 10"
        strokeDashoffset={-f60 * 0.9}
        opacity={0.78 * p}
      />

      {/* Protective dome boundary when outer chaos/fire/anger strikes */}
      {shieldPulse > 0.02 && (
        <path
          d={`M ${x - halfW * 1.25} ${groundY} C ${x - halfW * 1.35} ${groundY - 460}, ${x + halfW * 1.35} ${groundY - 460}, ${x + halfW * 1.25} ${groundY}`}
          fill="none"
          stroke="#FFFDF5"
          strokeWidth={2.5 + shieldPulse * 3.5}
          opacity={0.25 + shieldPulse * 0.55}
        />
      )}
    </g>
  );
};

/* 9. WORLDLY ILLUSIONS DISSOLVING INTO DUST ("وكل الذي فوق التراب تراب") */
export interface WorldlyIllusionsToDustProps {
  centerX: number;
  groundY: number;
  /** `0` = solid gilded worldly monuments/crowns/treasures, `0..1` = cracking & blowing away into fine sand! */
  dissolveProgress: number;
  windDirection?: 1 | -1;
  timeSec?: number;
  frame?: number;
}

export const WorldlyIllusionsToDust: React.FC<WorldlyIllusionsToDustProps> = ({
  centerX,
  groundY,
  dissolveProgress,
  windDirection = 1,
  timeSec,
  frame = 0,
}) => {
  const f60 = timeSec !== undefined ? timeSec * 60 : frame;
  const d = Math.max(0, Math.min(1, dissolveProgress));
  const solidOpacity = Math.max(0, 1 - d * 1.45);
  const dustPhase = Math.max(0, (d - 0.12) / 0.88);

  const artifacts = [
    // Left ornate worldly palace tower silhouette
    {
      ox: -305,
      oy: 0,
      path: 'M -38 0 L -34 -145 L -44 -145 L -44 -168 L -24 -168 L -24 -152 L -8 -152 L -8 -188 L 8 -188 L 8 -152 L 24 -152 L 24 -168 L 44 -168 L 44 -145 L 34 -145 L 38 0 Z',
    },
    // Left-mid ornate royal crown silhouette
    {
      ox: -155,
      oy: 0,
      path: 'M -46 0 L -56 -64 L -26 -34 L 0 -78 L 26 -34 L 56 -64 L 46 0 Z',
    },
    // Right-mid treasure goblet & stacked ingots silhouette
    {
      ox: 165,
      oy: 0,
      path: 'M -48 0 L -42 -22 L 42 -22 L 48 0 Z M -22 -22 L -8 -56 C -34 -66, -38 -108, -28 -118 L 28 -118 C 38 -108, 34 -66, 8 -56 L 22 -22 Z',
    },
    // Far right jagged monument / obelisk of pride
    {
      ox: 315,
      oy: 0,
      path: 'M -36 0 L -22 -205 L 0 -238 L 22 -205 L 36 0 Z',
    },
  ];

  return (
    <g>
      {/* Cracking gilded worldly forms */}
      {solidOpacity > 0.01 &&
        artifacts.map((art, idx) => {
          const crumbleDrop = d * d * (36 + idx * 10);
          const tilt = d * (idx % 2 === 0 ? -9 : 9);
          return (
            <g
              key={idx}
              transform={`translate(${centerX + art.ox + windDirection * d * 28}, ${groundY + art.oy + crumbleDrop}) rotate(${tilt})`}
              opacity={solidOpacity}
            >
              <path
                d={art.path}
                fill="#3D2B1C"
                stroke="#C89658"
                strokeWidth="2.5"
              />
              {d > 0.05 && (
                <polyline
                  points="-12,-95 6,-62 -8,-34 10,-6"
                  fill="none"
                  stroke="#FFE49C"
                  strokeWidth="2.2"
                  opacity={Math.min(1, d * 2.5)}
                />
              )}
            </g>
          );
        })}

      {/* Hundreds of golden-earth sand & dust grains blowing across the desert wind! */}
      {dustPhase > 0.01 &&
        Array.from({ length: 64 }).map((_, i) => {
          const srcArt = artifacts[i % artifacts.length];
          const seed = (i * 73.1) % 1;
          const localP = Math.max(0, Math.min(1, (dustPhase - seed * 0.35) / 0.65));
          if (localP <= 0 || localP >= 0.99) return null;

          const startX = centerX + srcArt.ox + ((i % 7) - 3) * 14;
          const startY = groundY - 20 - (i % 9) * 18;
          const driftX = windDirection * (localP * localP * (280 + (i % 5) * 95));
          const waveY =
            Math.sin(localP * 5 + i + f60 * 0.04) * 24 + localP * (32 - (i % 4) * 12);

          return (
            <circle
              key={`dust-${i}`}
              cx={startX + driftX}
              cy={startY + waveY}
              r={2.2 + (i % 4) * 1.4}
              fill={i % 3 === 0 ? '#E6C9A8' : '#B88958'}
              opacity={(1 - localP) * 0.85}
            />
          );
        })}
    </g>
  );
};
