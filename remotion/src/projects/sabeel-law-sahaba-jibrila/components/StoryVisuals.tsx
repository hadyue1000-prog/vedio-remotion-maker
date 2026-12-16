import React, { useId } from 'react';
import { computeBallisticArc, computeGravityDrop } from '../../../shared';

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

function uidClean(raw: string): string {
  return raw.replace(/[^a-zA-Z0-9]/g, '');
}

/** Smooth C1 Hermite interpolation `0..1` */
export function smoothStep(value: number, edge0: number, edge1: number): number {
  const t = clamp((value - edge0) / Math.max(1e-5, edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

/** Quiet bottom grounding vignette anchored below the stage floor */
export const SubtleBottomGroundingFade: React.FC<{
  floorY?: number;
  color?: string;
}> = ({ floorY = 1522, color = '#09080A' }) => {
  const uid = uidClean(useId());
  return (
    <g pointerEvents="none">
      <defs>
        <linearGradient id={`sbgf-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={color} stopOpacity={0} />
          <stop offset="56%" stopColor={color} stopOpacity={0.54} />
          <stop offset="100%" stopColor={color} stopOpacity={0.95} />
        </linearGradient>
      </defs>
      <rect x={-260} y={floorY + 28} width={1600} height={1920 - floorY + 260} fill={`url(#sbgf-${uid})`} />
    </g>
  );
};

/* ============================================================================
 * 1. PURE CELESTIAL COMPANION LIGHT PILLAR (Scene 1 — 100% Aniconic & Reverent!)
 * Symbolizes walking alongside pure heavenly light («لو صاحب الإنسان جبريلا»)
 * WITHOUT any anthropomorphic angel/wings/face — pure serene vertical radiance!
 * ============================================================================ */

export const CelestialCompanionLight: React.FC<{
  x: number;
  floorY: number;
  timeSec: number;
  intensity?: number;
}> = ({ x, floorY, timeSec, intensity = 1 }) => {
  const uid = uidClean(useId());
  const p = clamp(intensity, 0, 1);
  if (p <= 0.01) return null;

  const breath = 0.92 + 0.08 * Math.sin(timeSec * 2.1);
  const topY = -60;

  return (
    <g pointerEvents="none" opacity={p}>
      <defs>
        <linearGradient id={`ccl-outer-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FFFDF6" stopOpacity={0} />
          <stop offset="22%" stopColor="#FFF5D4" stopOpacity={0.22 * breath} />
          <stop offset="68%" stopColor="#F5CA7A" stopOpacity={0.26 * breath} />
          <stop offset="94%" stopColor="#F5CA7A" stopOpacity={0.14 * breath} />
          <stop offset="100%" stopColor="#F5CA7A" stopOpacity={0} />
        </linearGradient>
        <linearGradient id={`ccl-core-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity={0} />
          <stop offset="28%" stopColor="#FFFDF5" stopOpacity={0.48 * breath} />
          <stop offset="76%" stopColor="#FFE7A6" stopOpacity={0.44 * breath} />
          <stop offset="95%" stopColor="#FFE7A6" stopOpacity={0.16 * breath} />
          <stop offset="100%" stopColor="#FFE7A6" stopOpacity={0} />
        </linearGradient>
        <radialGradient id={`ccl-pool-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFF9E6" stopOpacity={0.56 * breath} />
          <stop offset="52%" stopColor="#F2C26D" stopOpacity={0.24 * breath} />
          <stop offset="100%" stopColor="#F2C26D" stopOpacity={0} />
        </radialGradient>
        <linearGradient id={`ccl-hmask-${uid}`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity={0} />
          <stop offset="26%" stopColor="#FFFFFF" stopOpacity={0.82} />
          <stop offset="50%" stopColor="#FFFFFF" stopOpacity={1} />
          <stop offset="74%" stopColor="#FFFFFF" stopOpacity={0.82} />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity={0} />
        </linearGradient>
        <mask id={`ccl-mask-${uid}`}>
          <rect x={x - 150} y={topY - 40} width={300} height={floorY - topY + 120} fill={`url(#ccl-hmask-${uid})`} />
        </mask>
      </defs>

      {/* Luminous softly feathered celestial presence column */}
      <g mask={`url(#ccl-mask-${uid})`}>
        <rect
          x={x - 125}
          y={topY}
          width={250}
          height={floorY - topY}
          fill={`url(#ccl-outer-${uid})`}
        />
        <rect
          x={x - 48}
          y={topY + 40}
          width={96}
          height={floorY - topY - 40}
          fill={`url(#ccl-core-${uid})`}
        />
      </g>

      {/* Tranquil golden light pool gliding smoothly across the flagstones */}
      <ellipse cx={x} cy={floorY + 2} rx={138 * breath} ry={24} fill={`url(#ccl-pool-${uid})`} />

      {/* Ascending celestial light motes inside the pillar */}
      {[0, 1, 2, 3, 4, 5, 6].map((i) => {
        const life = (timeSec * 0.34 + i * 0.143) % 1;
        const mx = x + Math.sin(timeSec * 1.9 + i * 2.1) * 44;
        const my = floorY - 40 - life * 820;
        const alpha = Math.sin(life * Math.PI) * 0.82;
        const r = 2.6 + (i % 3) * 1.3;
        return (
          <path
            key={i}
            d={`M ${mx} ${my - r * 1.8} Q ${mx} ${my} ${mx + r * 1.8} ${my} Q ${mx} ${my} ${mx} ${my + r * 1.8} Q ${mx} ${my} ${mx - r * 1.8} ${my} Q ${mx} ${my} ${mx} ${my - r * 1.8} Z`}
            fill="#FFFDF2"
            opacity={alpha}
          />
        );
      })}
    </g>
  );
};

/* ============================================================================
 * 2. GOSSIP WHISPER STREAMS & RUMOR DARTS (Scene 1: «لم يخلص المرء من قال ومن قيلا»)
 * Curving dark obsidian-violet rumor-smoke wisps & ballistic thorn darts (ZERO text!)
 * ============================================================================ */

export const GossipWhisperStreams: React.FC<{
  fromX: number;
  targetX: number;
  floorY: number;
  localSec: number;
  startSec: number;
  intensity: number;
}> = ({ fromX, targetX, floorY, localSec, startSec, intensity }) => {
  const uid = uidClean(useId());
  const p = clamp(intensity, 0, 1);
  if (p <= 0.01) return null;

  const darts = [
    { delay: 0.0, startY: floorY - 305, arcH: 95, landOffset: 84, dur: 1.05, sz: 1.0 },
    { delay: 0.42, startY: floorY - 265, arcH: 135, landOffset: 110, dur: 1.15, sz: 0.92 },
    { delay: 0.92, startY: floorY - 335, arcH: 75, landOffset: 62, dur: 0.98, sz: 1.08 },
    { delay: 1.48, startY: floorY - 285, arcH: 120, landOffset: 98, dur: 1.12, sz: 0.96 },
    { delay: 2.05, startY: floorY - 315, arcH: 88, landOffset: 76, dur: 1.02, sz: 0.88 },
  ];

  return (
    <g pointerEvents="none" opacity={p}>
      <defs>
        <linearGradient id={`gws-wisp-${uid}`} x1="100%" y1="0%" x2="0%" y2="0%">
          <stop offset="0%" stopColor="#1B1929" stopOpacity={0.78} />
          <stop offset="55%" stopColor="#4A3857" stopOpacity={0.58} />
          <stop offset="100%" stopColor="#6D5178" stopOpacity={0} />
        </linearGradient>
      </defs>

      {/* Three curling dark gossip-smoke ribbons slithering RTL from right shadows toward the hero */}
      {[0, 1, 2].map((i) => {
        const wave = Math.sin(localSec * 4.4 + i * 1.9) * 26;
        const y0 = floorY - 260 - i * 48;
        const reach = smoothStep(localSec, startSec + i * 0.28, startSec + 1.15 + i * 0.28);
        const endX = fromX + (targetX + 55 - fromX) * reach;
        const midX = (fromX + endX) * 0.5;
        return (
          <path
            key={i}
            d={`M ${fromX} ${y0} C ${fromX - 95} ${y0 - 38 + wave}, ${midX + 50} ${y0 + 42 - wave}, ${endX.toFixed(1)} ${(y0 + wave * 0.45).toFixed(1)}`}
            fill="none"
            stroke={`url(#gws-wisp-${uid})`}
            strokeWidth={11 - i * 2}
            strokeLinecap="round"
            opacity={reach * 0.78}
          />
        );
      })}

      {/* Physical ballistic thorn-darts of "Qala wa Qila" arcing toward hero & glancing to the stone floor */}
      {darts.map((d, idx) => {
        const arc = computeBallisticArc({
          localSec,
          startSec: startSec + d.delay,
          flightDurationSec: d.dur,
          startX: fromX - 18,
          startY: d.startY,
          landX: targetX + d.landOffset,
          groundY: floorY - 8,
          arcHeightPx: d.arcH,
          bounces: 1,
          restitution: 0.28,
          spinDegPerSec: -145,
          initialRotationDeg: 18,
          restRotationDeg: -8,
        });
        if (!arc.isActive) return null;
        const fadeAfter = arc.isSettled
          ? 1 - smoothStep(localSec, arc.impactSec + 0.65, arc.impactSec + 1.45)
          : 1;
        if (fadeAfter <= 0.02) return null;

        return (
          <g
            key={idx}
            transform={`translate(${arc.x.toFixed(1)}, ${arc.y.toFixed(1)}) rotate(${arc.rotationDeg.toFixed(1)}) scale(${(d.sz * arc.scaleX).toFixed(3)}, ${(d.sz * arc.scaleY).toFixed(3)})`}
            opacity={fadeAfter * 0.92}
          >
            {/* Sleek matte-gouache dark thorn dart (ZERO text, purely expressive silhouette) */}
            <path
              d="M -28 0 L 8 -7 L 24 0 L 8 7 Z"
              fill="#1E1828"
              stroke="#9D7BA8"
              strokeWidth={1.6}
            />
            <path d="M 10 -5 L 26 -9 L 18 0 L 26 9 L 10 5 Z" fill="#4A3658" opacity={0.85} />
          </g>
        );
      })}
    </g>
  );
};

/* ============================================================================
 * 3. ORNATE FALSEHOOD RIBBONS & QURAN RECITATION LIGHT WAVES (Scene 2)
 * «قد قيل في الله أقوال مدبجة تتلى / إذا رتل القرآن ترتيلا»
 * Pure decorative dark baroque swirls (ZERO letters!) dissolving in Quranic light!
 * ============================================================================ */

export const OrnateFalsehoodRibbons: React.FC<{
  timeSec: number;
  appear: number;
  dissolve: number;
}> = ({ timeSec, appear, dissolve }) => {
  const uid = uidClean(useId());
  const vis = clamp(appear * (1 - dissolve), 0, 1);
  if (vis <= 0.01) return null;

  const drift = dissolve * 58;

  return (
    <g pointerEvents="none" opacity={vis}>
      <defs>
        <linearGradient id={`ofr-rib-${uid}`} x1="100%" y1="0%" x2="0%" y2="0%">
          <stop offset="0%" stopColor="#2A1724" stopOpacity={0} />
          <stop offset="28%" stopColor="#6E3548" stopOpacity={0.82} />
          <stop offset="68%" stopColor="#A66D52" stopOpacity={0.72} />
          <stop offset="100%" stopColor="#2A1724" stopOpacity={0} />
        </linearGradient>
      </defs>

      {[
        { y: 545, amp: 24, ph: 0.0, w: 12 },
        { y: 635, amp: 30, ph: 1.4, w: 9.5 },
        { y: 720, amp: 20, ph: 2.7, w: 8 },
      ].map((r, idx) => {
        const wv = Math.sin(timeSec * 2.4 + r.ph) * r.amp;
        const lift = -drift * (1 + idx * 0.2);
        return (
          <g key={idx} transform={`translate(0, ${lift.toFixed(1)})`}>
            {/* Ornate curved scroll band */}
            <path
              d={`M 830 ${r.y} C 720 ${r.y - 45 + wv}, 605 ${r.y + 42 - wv}, 510 ${r.y - 12 + wv * 0.5} C 410 ${r.y - 52 - wv * 0.6}, 315 ${r.y + 38 + wv}, 220 ${r.y + 8}`}
              fill="none"
              stroke={`url(#ofr-rib-${uid})`}
              strokeWidth={r.w}
              strokeLinecap="round"
              strokeDasharray={dissolve > 0.15 ? `${Math.max(12, 110 * (1 - dissolve))} ${22 + dissolve * 65}` : undefined}
            />
            {/* Delicate hollow gilded curl ornaments ("مدبّجة" — ZERO text!) */}
            <path
              d={`M 685 ${r.y - 8} C 662 ${r.y - 34 + wv * 0.4}, 632 ${r.y - 26 + wv * 0.4}, 642 ${r.y - 4}`}
              fill="none"
              stroke="#C99262"
              strokeWidth={2.2}
              opacity={0.62 * (1 - dissolve)}
            />
            <path
              d={`M 395 ${r.y - 4} C 370 ${r.y - 30 - wv * 0.4}, 344 ${r.y - 22 - wv * 0.4}, 356 ${r.y + 4}`}
              fill="none"
              stroke="#C99262"
              strokeWidth={2.2}
              opacity={0.58 * (1 - dissolve)}
            />
          </g>
        );
      })}
    </g>
  );
};

export const RecitationLightWaves: React.FC<{
  cx: number;
  cy: number;
  timeSec: number;
  intensity: number;
}> = ({ cx, cy, timeSec, intensity }) => {
  const p = clamp(intensity, 0, 1);
  if (p <= 0.01) return null;

  return (
    <g pointerEvents="none" opacity={p}>
      {[0, 1, 2, 3].map((i) => {
        const u = (timeSec * 0.55 + i * 0.25) % 1;
        const r = 68 + u * 310;
        const alpha = Math.sin(u * Math.PI) * (1 - u * 0.4) * 0.64;
        return (
          <path
            key={i}
            d={`M ${(cx - r * 0.88).toFixed(1)} ${(cy - r * 0.16).toFixed(1)} Q ${cx} ${(cy - r * 1.15).toFixed(1)} ${(cx + r * 0.88).toFixed(1)} ${(cy - r * 0.16).toFixed(1)}`}
            fill="none"
            stroke={i % 2 === 0 ? '#FFF3CC' : '#ECC273'}
            strokeWidth={Math.max(1.2, 3.6 * (1 - u * 0.65))}
            strokeLinecap="round"
            opacity={alpha}
          />
        );
      })}
    </g>
  );
};

/* ============================================================================
 * 4. SLANDER SHARDS VS. UNTOUCHABLE HEAVENS (Scene 3 — Real Ballistic + Gravity Physics!)
 * «قالوا بأن له ولدا وصاحبةً / جوراً عليه وبهتاناً وتضليلا»
 * Dark jagged slate-obsidian shards hurled skyward -> hit an invisible luminous ceiling
 * far below the pristine stars -> fracture & crash back to earth with real bounce!
 * ============================================================================ */

export const SlanderShardsVsHeavens: React.FC<{
  originX: number;
  floorY: number;
  localSec: number;
  shatterAtSec: number;
}> = ({ originX, floorY, localSec, shatterAtSec }) => {
  const uid = uidClean(useId());
  const barrierY = 745; // Well below the pristine upper starry heavens (`y = 180..620`)!
  const barrierFlash =
    smoothStep(localSec, shatterAtSec - 0.12, shatterAtSec + 0.15) *
    (1 - smoothStep(localSec, shatterAtSec + 0.35, shatterAtSec + 1.4));

  const shards = [
    { id: 0, startSec: 0.25, peakX: 345, peakY: 830, landX: 318, rot: -32, sz: 1.15 },
    { id: 1, startSec: 0.68, peakX: 435, peakY: 775, landX: 422, rot: 28, sz: 1.25 },
    { id: 2, startSec: 1.15, peakX: 525, peakY: 795, landX: 505, rot: -18, sz: 1.1 },
    { id: 3, startSec: 1.65, peakX: 388, peakY: 880, landX: 365, rot: 42, sz: 0.96 },
    { id: 4, startSec: 2.2, peakX: 485, peakY: 850, landX: 468, rot: -45, sz: 1.05 },
    { id: 5, startSec: 2.75, peakX: 575, peakY: 825, landX: 552, rot: 22, sz: 0.92 },
  ];

  const plumeFade = 1 - smoothStep(localSec, shatterAtSec + 0.15, shatterAtSec + 1.1);

  return (
    <g pointerEvents="none">
      <defs>
        <linearGradient id={`ssv-plume-${uid}`} x1="0%" y1="100%" x2="0%" y2="0%">
          <stop offset="0%" stopColor="#1B1626" stopOpacity={0.72} />
          <stop offset="60%" stopColor="#422B3B" stopOpacity={0.44} />
          <stop offset="100%" stopColor="#422B3B" stopOpacity={0} />
        </linearGradient>
        <linearGradient id={`ssv-veil-${uid}`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#FFE9B2" stopOpacity={0} />
          <stop offset="30%" stopColor="#FFF4D0" stopOpacity={0.65} />
          <stop offset="50%" stopColor="#FFFFFF" stopOpacity={0.92} />
          <stop offset="70%" stopColor="#FFF4D0" stopOpacity={0.65} />
          <stop offset="100%" stopColor="#FFE9B2" stopOpacity={0} />
        </linearGradient>
      </defs>

      {/* Rising dark ash plumes of falsehood stopping impotently far below the pure starlit heavens */}
      {plumeFade > 0.02 && (
        <g opacity={plumeFade * 0.85}>
          {[0, 1, 2].map((i) => {
            const rise = smoothStep(localSec, 0.2 + i * 0.45, 2.6 + i * 0.45);
            const sway = Math.sin(localSec * 2.8 + i * 1.6) * 24;
            const px = originX + 45 + i * 74;
            const top = floorY - 260 - rise * 430;
            return (
              <path
                key={i}
                d={`M ${px} ${floorY - 210} C ${px + sway} ${(floorY - 210 + top) * 0.52}, ${px - sway} ${top + 95}, ${(px + 34 + sway * 0.5).toFixed(1)} ${top.toFixed(1)}`}
                fill="none"
                stroke={`url(#ssv-plume-${uid})`}
                strokeWidth={28 - i * 4}
                strokeLinecap="round"
              />
            );
          })}
        </g>
      )}

      {/* Pure arched celestial light shimmer gracefully turning away earthly slander far below the stars */}
      {barrierFlash > 0.01 && (
        <g opacity={barrierFlash}>
          <path
            d={`M 165 ${barrierY + 34} Q 475 ${barrierY - 46} 790 ${barrierY + 34}`}
            fill="none"
            stroke={`url(#ssv-veil-${uid})`}
            strokeWidth={14}
            strokeLinecap="round"
            opacity={0.24}
          />
          <path
            d={`M 185 ${barrierY + 30} Q 475 ${barrierY - 44} 770 ${barrierY + 30}`}
            fill="none"
            stroke={`url(#ssv-veil-${uid})`}
            strokeWidth={3.2}
            strokeLinecap="round"
          />
          {[365, 475, 585].map((gx, i) => {
            const gy = barrierY - (i === 1 ? 8 : -2);
            const r = 11 * barrierFlash;
            return (
              <path
                key={i}
                d={`M ${gx} ${gy - r} Q ${gx} ${gy} ${gx + r} ${gy} Q ${gx} ${gy} ${gx} ${gy + r} Q ${gx} ${gy} ${gx - r} ${gy} Q ${gx} ${gy} ${gx} ${gy - r} Z`}
                fill="#FFFDF2"
                opacity={0.88}
              />
            );
          })}
        </g>
      )}

      {/* Physical Slate-Obsidian Slander Shards: launch up -> hover strained -> SHATTER & FALL with real gravity! */}
      {shards.map((s) => {
        if (localSec < s.startSec) return null;

        const isFalling = localSec >= shatterAtSec + s.id * 0.08;
        let x: number;
        let y: number;
        let rot: number;
        let sx = 1;
        let sy = 1;
        let opacity = 0.94;

        if (!isFalling) {
          // Rising upward on strained curve toward the sky, stalling impotently below `barrierY`
          const riseU = smoothStep(localSec, s.startSec, s.startSec + 1.45);
          const jitter = Math.sin(localSec * 8 + s.id * 2.1) * 5 * riseU;
          x = originX + (s.peakX - originX) * riseU + jitter;
          y = floorY - 280 + (s.peakY - (floorY - 280)) * riseU + Math.cos(localSec * 5 + s.id) * 4;
          rot = s.rot * riseU + Math.sin(localSec * 3.5 + s.id) * 6;
        } else {
          // Real gravity drop & damped bounce straight back onto the stone parapet floor!
          const drop = computeGravityDrop({
            localSec,
            startSec: shatterAtSec + s.id * 0.08,
            durationSec: 0.52 + (s.id % 3) * 0.06,
            x: s.peakX,
            driftX: s.landX - s.peakX,
            startY: s.peakY,
            groundY: floorY - 10,
            bounces: 2,
            restitution: 0.34,
            initialRotationDeg: s.rot,
            restRotationDeg: s.rot + (s.id % 2 === 0 ? 78 : -72),
          });
          x = drop.x;
          y = drop.y;
          rot = drop.rotationDeg;
          sx = drop.scaleX;
          sy = drop.scaleY;
          opacity = drop.isSettled
            ? 0.94 * (1 - smoothStep(localSec, drop.impactSec + 1.1, drop.impactSec + 2.2))
            : 0.94;
        }

        if (opacity <= 0.02) return null;

        return (
          <g
            key={s.id}
            transform={`translate(${x.toFixed(1)}, ${y.toFixed(1)}) rotate(${rot.toFixed(1)}) scale(${(s.sz * sx).toFixed(3)}, ${(s.sz * sy).toFixed(3)})`}
            opacity={opacity}
          >
            {/* Jagged dark slander stone shard */}
            <polygon
              points="-22,6 -8,-18 18,-10 24,10 2,18 -18,14"
              fill="#1C1A29"
              stroke={isFalling ? '#F29A63' : '#6A5B82'}
              strokeWidth={1.8}
            />
            <polygon points="-10,-12 8,-8 12,8 -6,10" fill="#322940" opacity={0.75} />
          </g>
        );
      })}
    </g>
  );
};

/* ============================================================================
 * 5. DISSOLVING WHISPER SPECKS INTO GOLDEN DAWN MOTES (Scenes 4 & 5)
 * Symbolizes shaking off the tiny weightless dust of people's talk!
 * ============================================================================ */

export const DissolvingWhisperSpecks: React.FC<{
  cx: number;
  cy: number;
  timeSec: number;
  releaseProgress: number;
}> = ({ cx, cy, timeSec, releaseProgress }) => {
  const p = clamp(releaseProgress, 0, 1);

  const specks = [
    { ox: -78, oy: -42, dx: -95, dy: -110, r: 5.5, ph: 0.1 },
    { ox: 72, oy: -64, dx: 110, dy: -135, r: 6.2, ph: 0.8 },
    { ox: -54, oy: 24, dx: -115, dy: -75, r: 4.8, ph: 1.5 },
    { ox: 88, oy: 12, dx: 128, dy: -82, r: 5.0, ph: 2.3 },
    { ox: 14, oy: -92, dx: 35, dy: -155, r: 4.5, ph: 3.1 },
    { ox: -28, oy: -75, dx: -52, dy: -140, r: 5.2, ph: 3.9 },
  ];

  return (
    <g pointerEvents="none">
      {specks.map((sp, i) => {
        const px = cx + sp.ox + sp.dx * p + Math.sin(timeSec * 2.8 + sp.ph) * 10;
        const py = cy + sp.oy + sp.dy * p + Math.cos(timeSec * 2.2 + sp.ph) * 6;
        const alpha = (1 - p * 0.92) * (0.68 + 0.25 * Math.sin(timeSec * 3.5 + sp.ph));
        if (alpha <= 0.02) return null;

        // Transitions seamlessly from dim slate whisper-dust into warm golden dawn sparkles!
        const isGold = p > 0.35;
        return (
          <circle
            key={i}
            cx={px}
            cy={py}
            r={sp.r * (1 - p * 0.45)}
            fill={isGold ? '#FFE8A6' : '#657087'}
            opacity={alpha}
          />
        );
      })}
    </g>
  );
};
