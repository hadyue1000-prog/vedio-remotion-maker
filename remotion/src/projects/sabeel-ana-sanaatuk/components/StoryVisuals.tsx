import React, { useId } from 'react';
import { Easing } from 'remotion';
import { PropGroundShadow, computeBallisticArc, computeGravityDrop } from '../../../shared';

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
 * 1. GROUNDING FADE
 * ============================================================================ */

export const SubtleBottomGroundingFade: React.FC<{
  floorY?: number;
  topColor?: string;
  bottomColor?: string;
  opacity?: number;
}> = ({
  floorY = 1536,
  topColor = '#120E0B',
  bottomColor = '#060505',
  opacity = 0.84,
}) => {
  const id = `sbg-${uidClean(useId())}`;
  return (
    <g pointerEvents="none">
      <defs>
        <linearGradient id={id} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={topColor} stopOpacity={0} />
          <stop offset="28%" stopColor={topColor} stopOpacity={opacity * 0.55} />
          <stop offset="68%" stopColor={bottomColor} stopOpacity={opacity * 0.9} />
          <stop offset="100%" stopColor={bottomColor} stopOpacity={0.98} />
        </linearGradient>
      </defs>
      <rect x={-200} y={floorY - 14} width={1480} height={1920 - floorY + 240} fill={`url(#${id})`} />
    </g>
  );
};

/* ============================================================================
 * 2. SCENE 1: HEAVY DARK GUILT STONE WEIGHT & CREEPING DESIRE SMOKE TENDRIL
 * ============================================================================ */

export const BurdenStoneWeight: React.FC<{
  x: number;
  y: number;
  opacity: number;
  scale?: number;
}> = ({ x, y, opacity, scale = 1 }) => {
  const op = clamp(opacity, 0, 1);
  if (op <= 0.02) return null;
  return (
    <g transform={`translate(${x.toFixed(1)}, ${y.toFixed(1)}) scale(${scale})`} opacity={op} pointerEvents="none">
      <polygon
        points="-42,14 -52,-22 -18,-54 34,-44 50,-6 24,24"
        fill="#141620"
        stroke="#4B5773"
        strokeWidth={2.4}
        strokeLinejoin="round"
      />
      <polygon points="-18,-54 34,-44 10,-6 -42,14" fill="#1F2433" opacity={0.75} />
      <polyline points="-12,-34 6,-12 -4,14" fill="none" stroke="#8C3B44" strokeWidth={2} opacity={0.65} />
    </g>
  );
};

export const DesireSmokeTendril: React.FC<{
  fromX: number;
  fromY: number;
  toX: number;
  toY: number;
  progress: number;
  timeSec: number;
}> = ({ fromX, fromY, toX, toY, progress, timeSec }) => {
  const uid = uidClean(useId());
  const p = clamp(progress, 0, 1);
  if (p <= 0.02) return null;

  const curX = fromX + (toX - fromX) * p;
  const curY = fromY + (toY - fromY) * p;
  const wave1 = Math.sin(timeSec * 5.6) * 28;
  const wave2 = Math.cos(timeSec * 4.2) * 22;

  return (
    <g pointerEvents="none" opacity={Math.min(1, p * 1.4)}>
      <defs>
        <linearGradient id={`dst-${uid}`} x1="0%" y1="50%" x2="100%" y2="50%">
          <stop offset="0%" stopColor="#6495ED" stopOpacity={0.05} />
          <stop offset="52%" stopColor="#8C3B58" stopOpacity={0.62} />
          <stop offset="100%" stopColor="#FF6B63" stopOpacity={0.85} />
        </linearGradient>
      </defs>
      <path
        d={`M ${fromX} ${fromY} C ${(fromX + curX) * 0.35} ${(fromY + wave1).toFixed(1)}, ${(fromX + curX) * 0.72} ${(curY - wave2).toFixed(1)}, ${curX.toFixed(1)} ${curY.toFixed(1)}`}
        fill="none"
        stroke={`url(#dst-${uid})`}
        strokeWidth={14}
        strokeLinecap="round"
        opacity={0.45}
      />
      <path
        d={`M ${fromX} ${fromY + 12} C ${(fromX + curX) * 0.4} ${(fromY - wave2).toFixed(1)}, ${(fromX + curX) * 0.68} ${(curY + wave1).toFixed(1)}, ${curX.toFixed(1)} ${curY.toFixed(1)}`}
        fill="none"
        stroke="#FF7B73"
        strokeWidth={3.5}
        strokeLinecap="round"
        opacity={0.82}
      />
      {/* Glowing ember head of the creeping impulse */}
      <circle cx={curX} cy={curY} r={18} fill="#FF6B63" opacity={0.28} />
      <circle cx={curX} cy={curY} r={6} fill="#FFD6C8" opacity={0.9} />
    </g>
  );
};

/* ============================================================================
 * 3. SCENE 2: SACRED BOUNDARY THRESHOLD («ولا أتعدى حدودك»)
 * Carved stone marker plinth + vertical veil of warm golden light marking Allah's sacred limits!
 * ============================================================================ */

export const SacredBoundaryThreshold: React.FC<{
  x: number;
  floorY: number;
  intensity: number;
  timeSec: number;
  rms?: number;
}> = ({ x, floorY, intensity, timeSec, rms = 0 }) => {
  const uid = uidClean(useId());
  const p = clamp(intensity, 0, 1);
  if (p <= 0.02) return null;
  const breath = 0.88 + 0.12 * Math.sin(timeSec * 2.6) + rms * 0.16;

  return (
    <g pointerEvents="none" opacity={p}>
      <defs>
        <linearGradient id={`sbt-col-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FFFDF5" stopOpacity={0} />
          <stop offset="22%" stopColor="#FFE8A8" stopOpacity={0.34 * breath} />
          <stop offset="82%" stopColor="#FFE29A" stopOpacity={0.58 * breath} />
          <stop offset="100%" stopColor="#FFFDF5" stopOpacity={0.82 * breath} />
        </linearGradient>
        <radialGradient id={`sbt-base-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFFDF4" stopOpacity={0.76 * breath} />
          <stop offset="52%" stopColor="#FFE09C" stopOpacity={0.32} />
          <stop offset="100%" stopColor="#FFE09C" stopOpacity={0} />
        </radialGradient>
      </defs>

      {/* Tall vertical shimmering veil of pure golden light marking the sacred boundary */}
      <rect x={x - 32} y={320} width={64} height={floorY - 320} fill={`url(#sbt-col-${uid})`} />
      <line
        x1={x}
        y1={360}
        x2={x}
        y2={floorY}
        stroke="#FFFDF4"
        strokeWidth={3.5}
        opacity={0.78 * breath}
      />

      {/* Glowing carved threshold floor medallion & stepped marker stones */}
      <ellipse cx={x} cy={floorY + 2} rx={96} ry={18} fill={`url(#sbt-base-${uid})`} />
      <rect
        x={x - 24}
        y={floorY - 42}
        width={48}
        height={42}
        rx={4}
        fill="#4A3422"
        stroke="#FFE4A4"
        strokeWidth={2.2}
      />
      <polygon
        points={`${x},${floorY - 76} ${x + 18},${floorY - 46} ${x},${floorY - 18} ${x - 18},${floorY - 46}`}
        fill="#6E4E32"
        stroke="#FFF2C6"
        strokeWidth={2}
      />
      <circle cx={x} cy={floorY - 46} r={5.5} fill="#FFFDF4" />
    </g>
  );
};

/* ============================================================================
 * 4. SCENE 3: OBSIDIAN TEMPTATION DARTS («وشيطانٌ») + HAWA WIND VORTEX («وهوى»)
 * ============================================================================ */

export const ObsidianTemptationDarts: React.FC<{
  localSec: number;
  startSec: number;
  targetX: number;
  floorY: number;
}> = ({ localSec, startSec, targetX, floorY }) => {
  const darts = [
    { sy: 860, ly: floorY - 300, delay: 0.0, arc: 48, lx: targetX - 78 },
    { sy: 1020, ly: floorY - 190, delay: 0.14, arc: 34, lx: targetX - 96 },
    { sy: 740, ly: floorY - 380, delay: 0.26, arc: 62, lx: targetX - 64 },
  ];

  return (
    <g pointerEvents="none">
      {darts.map((d, idx) => {
        const flight = computeBallisticArc({
          localSec,
          startSec: startSec + d.delay,
          flightDurationSec: 0.56,
          startX: 110,
          startY: d.sy,
          landX: d.lx,
          groundY: floorY - 12,
          arcHeightPx: d.arc,
          bounces: 1,
          restitution: 0.28,
          spinDegPerSec: 120,
          initialRotationDeg: 18,
          restRotationDeg: 58,
        });
        if (!flight.isActive) return null;
        const fade = clamp(1 - (localSec - (startSec + 1.85)) / 0.55, 0, 1);
        return (
          <g
            key={idx}
            transform={`translate(${flight.x.toFixed(1)}, ${flight.y.toFixed(1)}) rotate(${flight.rotationDeg.toFixed(1)})`}
            opacity={fade * 0.92}
          >
            {/* Dark obsidian dart shaft + crimson ember tip */}
            <line x1={-46} y1={0} x2={16} y2={0} stroke="#282330" strokeWidth={4.5} strokeLinecap="round" />
            <polygon points="28,0 10,-9 14,0 10,9" fill="#FF6B63" stroke="#FFD0C4" strokeWidth={1.2} />
            <path d="M -46 0 L -60 -9 M -46 0 L -60 9" stroke="#7A2430" strokeWidth={2.4} strokeLinecap="round" />
          </g>
        );
      })}
    </g>
  );
};

export const HawaWindVortex: React.FC<{
  cx: number;
  cy: number;
  intensity: number;
  timeSec: number;
}> = ({ cx, cy, intensity, timeSec }) => {
  const op = clamp(intensity, 0, 1);
  if (op <= 0.02) return null;

  return (
    <g pointerEvents="none" opacity={op}>
      {[0, 1, 2, 3, 4].map((i) => {
        const ry = 36 + i * 16;
        const rx = 185 + i * 38;
        const y = cy - 160 + i * 82 + Math.sin(timeSec * 5 + i) * 12;
        const dashOffset = -timeSec * (260 + i * 48) * (i % 2 === 0 ? 1 : -1);
        return (
          <ellipse
            key={i}
            cx={cx}
            cy={y}
            rx={rx}
            ry={ry}
            fill="none"
            stroke={i % 2 === 0 ? '#A6BAE0' : '#E87A88'}
            strokeWidth={4.4 - i * 0.35}
            strokeDasharray="115 72 48 92"
            strokeDashoffset={dashOffset}
            strokeLinecap="round"
            opacity={0.62 + (i % 2) * 0.2}
          />
        );
      })}
    </g>
  );
};

/* ============================================================================
 * 5. SCENE 4: HAMMERED IRON BITTER CHALICE («وها قد كرعتُ مُرَّها يا سيدي»)
 * Held briefly near chest, then hurled to the stone floor with real ballistic bounce + dark spill!
 * ============================================================================ */

export const BitterChaliceProp: React.FC<{
  localSec: number;
  throwStartSec: number;
  handX: number;
  handY: number;
  landX: number;
  floorY: number;
}> = ({ localSec, throwStartSec, handX, handY, landX, floorY }) => {
  const arc = computeBallisticArc({
    localSec,
    startSec: throwStartSec,
    flightDurationSec: 0.46,
    startX: handX,
    startY: handY,
    landX,
    groundY: floorY - 12,
    arcHeightPx: 42,
    bounces: 2,
    restitution: 0.34,
    bounceDriftPx: -46,
    spinDegPerSec: -280,
    initialRotationDeg: -14,
    restRotationDeg: -96,
  });

  const cx = arc.isActive ? arc.x : handX;
  const cy = arc.isActive ? arc.y : handY;
  const rot = arc.isActive ? arc.rotationDeg : -14 + Math.sin(localSec * 14) * 3;

  // Bitter dark droplets splashing away upon impact
  const drops = [
    { ox: -18, dx: -56, delay: 0.0, r: 5.5 },
    { ox: 8, dx: 42, delay: 0.03, r: 4.5 },
    { ox: -4, dx: -28, delay: 0.06, r: 4.0 },
    { ox: 18, dx: 64, delay: 0.08, r: 5.0 },
  ];

  const impactT = arc.impactSec;
  const spillProgress = smoothStep(localSec, impactT, impactT + 0.55);

  return (
    <g pointerEvents="none">
      {/* Dark bitter shadow spill expanding on the cold stone floor after impact */}
      {spillProgress > 0.02 && (
        <g opacity={spillProgress * 0.86}>
          <ellipse cx={landX - 38} cy={floorY + 4} rx={24 + spillProgress * 96} ry={7 + spillProgress * 11} fill="#14070B" />
          <ellipse cx={landX - 42} cy={floorY + 3} rx={16 + spillProgress * 64} ry={4 + spillProgress * 6} fill="#5C1622" opacity={0.62} />
        </g>
      )}

      {/* Grounded contact shadow once chalice strikes floor */}
      {arc.hasImpacted && <PropGroundShadow cx={cx} cy={floorY + 3} rx={42} ry={8} opacity={0.58} />}

      {/* Hammered dark iron bitter goblet */}
      <g
        transform={`translate(${cx.toFixed(1)}, ${cy.toFixed(1)}) rotate(${rot.toFixed(1)}) scale(${arc.scaleX.toFixed(3)}, ${arc.scaleY.toFixed(3)})`}
      >
        <path
          d="M -22 -42 L 22 -42 C 25 -14, 12 -4, 5 2 L 5 26 L 20 33 L -20 33 L -5 26 L -5 2 C -12 -4, -25 -14, -22 -42 Z"
          fill="#26252E"
          stroke="#7E7C8F"
          strokeWidth={2.4}
          strokeLinejoin="round"
        />
        <ellipse cx={0} cy={-42} rx={22} ry={6} fill="#3B0C16" stroke="#9C8F96" strokeWidth={1.8} />
        {/* Faint dark bitter vapor rising before thrown */}
        {!arc.isActive && (
          <path
            d={`M -6 -52 Q ${Math.sin(localSec * 6) * 8} -74 4 -94`}
            fill="none"
            stroke="#9C4B5A"
            strokeWidth={3}
            strokeLinecap="round"
            opacity={0.52}
          />
        )}
      </g>

      {/* Splashing dark bitter droplets */}
      {drops.map((d, idx) => {
        const drop = computeGravityDrop({
          localSec,
          startSec: impactT + d.delay,
          durationSec: 0.36,
          x: landX + d.ox,
          driftX: d.dx,
          startY: floorY - 58,
          groundY: floorY + 2,
          bounces: 1,
          restitution: 0.25,
        });
        if (!drop.isActive) return null;
        const fade = clamp(1 - (localSec - (impactT + 0.9)) / 0.5, 0, 1);
        return <circle key={idx} cx={drop.x} cy={drop.y - d.r} r={d.r} fill="#6E1D2C" opacity={fade * 0.86} />;
      })}
    </g>
  );
};

/* ============================================================================
 * 6. SCENE 6: KINTSUGI CLAY VESSEL («وإنما أنا صنعتُك يا سيدي»)
 * Sculpted earthen terracotta amphora resting on potter's plinth; golden Kintsugi
 * seams trace & fuse every crack into luminous restoration!
 * ============================================================================ */

export const KintsugiClayVessel: React.FC<{
  x: number;
  floorY: number;
  healProgress: number;
  timeSec: number;
}> = ({ x, floorY, healProgress, timeSec }) => {
  const uid = uidClean(useId());
  const h = clamp(healProgress, 0, 1);

  const plinthH = 148;
  const plinthTopY = floorY - plinthH;
  const vesselCy = plinthTopY - 128;

  // 4 organic clay fracture seams that mend with molten gold via `strokeDashoffset`!
  const seams = [
    { d: 'M -46 -64 L -18 -24 L -32 16 L -8 58 L -16 106', len: 195 },
    { d: 'M 48 -58 L 22 -14 L 36 28 L 12 68 L 20 108', len: 190 },
    { d: 'M -18 -24 L 22 -14', len: 44 },
    { d: 'M -32 16 L 12 68', len: 72 },
  ];

  return (
    <g pointerEvents="none">
      {/* Carved Travertine Potter's Plinth anchored directly onto `floorY` */}
      <PropGroundShadow cx={x} cy={floorY + 3} rx={122} ry={14} opacity={0.6} />
      <rect x={x - 84} y={plinthTopY + 20} width={168} height={plinthH - 34} fill="#3E2C1E" stroke="#9C7856" strokeWidth={2} />
      <rect x={x - 102} y={plinthTopY} width={204} height={22} rx={4} fill="#5C4430" stroke="#E6C9A8" strokeWidth={2} />
      <rect x={x - 94} y={floorY - 16} width={188} height={16} rx={3} fill="#4B3625" />

      {/* Sculpted Clay Amphora resting flush on `plinthTopY` */}
      <PropGroundShadow cx={x} cy={plinthTopY + 2} rx={68} ry={10} opacity={0.54} />

      <g transform={`translate(${x}, ${vesselCy})`}>
        <defs>
          <radialGradient id={`kint-clay-${uid}`} cx="38%" cy="34%" r="68%">
            <stop offset="0%" stopColor="#C48F65" />
            <stop offset="48%" stopColor="#8A5738" />
            <stop offset="88%" stopColor="#4A2B1A" />
            <stop offset="100%" stopColor="#2A170E" />
          </radialGradient>
          <radialGradient id={`kint-glow-${uid}`} cx="50%" cy="46%" r="54%">
            <stop offset="0%" stopColor="#FFFDF2" stopOpacity={0.62 * h} />
            <stop offset="48%" stopColor="#FFE08A" stopOpacity={0.32 * h} />
            <stop offset="100%" stopColor="#FFE08A" stopOpacity={0} />
          </radialGradient>
        </defs>

        {/* Warm healing halo expanding as Kintsugi gold completes */}
        {h > 0.04 && <circle cx={0} cy={10} r={195} fill={`url(#kint-glow-${uid})`} />}

        {/* Hand-thrown curved terracotta vessel silhouette */}
        <path
          d="M -46 -112 C -46 -94, -36 -82, -52 -56 C -84 -10, -88 54, -52 106 L -40 126 L 40 126 L 52 106 C 88 54, 84 -10, 52 -56 C 36 -82, 46 -94, 46 -112 Z"
          fill={`url(#kint-clay-${uid})`}
          stroke="#D4A67A"
          strokeWidth={2.6}
        />
        {/* Sculpted vessel rim lip */}
        <ellipse cx={0} cy={-112} rx={48} ry={11} fill="#3B2214" stroke="#E6C9A8" strokeWidth={2.4} />
        {/* Soft specular vertical sheen on matte earthen shoulder */}
        <path
          d="M -52 -32 C -68 12, -66 56, -42 94"
          fill="none"
          stroke="#FFF2DC"
          strokeWidth={5}
          strokeLinecap="round"
          opacity={0.22}
        />

        {/* Dark clay fractures -> mended progressively by luminous molten gold Kintsugi veins! */}
        {seams.map((s, idx) => {
          const segProgress = clamp((h - idx * 0.12) / 0.65, 0, 1);
          return (
            <g key={idx} fill="none" strokeLinecap="round" strokeLinejoin="round">
              {/* Underlying dark fracture line */}
              <path d={s.d} stroke="#170E09" strokeWidth={5.2} opacity={0.92} />
              {/* Molten golden Kintsugi healing seam tracing smoothly along the fracture */}
              {segProgress > 0.01 && (
                <>
                  <path
                    d={s.d}
                    stroke="#FFE08A"
                    strokeWidth={7.5}
                    strokeDasharray={s.len}
                    strokeDashoffset={s.len * (1 - segProgress)}
                    opacity={0.44}
                  />
                  <path
                    d={s.d}
                    stroke="#FFFDF4"
                    strokeWidth={3.4}
                    strokeDasharray={s.len}
                    strokeDashoffset={s.len * (1 - segProgress)}
                    opacity={0.95}
                  />
                </>
              )}
            </g>
          );
        })}

        {/* Rising delicate golden restoration sparks */}
        {h > 0.12 &&
          [0, 1, 2, 3, 4, 5].map((i) => {
            const u = (timeSec * 0.65 + i * 0.17) % 1;
            const sx = (i - 2.5) * 28 + Math.sin(timeSec * 3 + i * 1.9) * 14;
            const sy = -95 - u * 135;
            return (
              <circle
                key={i}
                cx={sx}
                cy={sy}
                r={3.2 * (1 - u * 0.5)}
                fill="#FFF8DF"
                opacity={Math.sin(u * Math.PI) * h * 0.9}
              />
            );
          })}
      </g>
    </g>
  );
};
