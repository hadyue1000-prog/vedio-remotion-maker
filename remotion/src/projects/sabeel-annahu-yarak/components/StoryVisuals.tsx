import React, { useId } from 'react';
import {
  SoftGroundShadow,
  VISUAL_STYLE_TOKENS,
  computeBallisticArc,
  computeGravityDrop,
} from '../../../shared';

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

const STROKE = VISUAL_STYLE_TOKENS.strokeWidth.base; // 2.4px Flat Minimal Luminous
const THIN = VISUAL_STYLE_TOKENS.strokeWidth.thin; // 1.8px

/**
 * 1. CelestialWitnessBeam (All Scenes — Abstract Sacred Geometric Zenith Light)
 * Strictly reverent Islamic minimalism: ZERO literal eyes or anthropomorphism.
 * Communicates Allah's all-encompassing Knowledge & Sight («أنه يراك») through
 * pure concentric astrolabe radiance rings, fine radial sun-rays, and a volumetric
 * zero-blur vertical light pillar descending effortlessly to the ground pool.
 */
export const CelestialWitnessBeam: React.FC<{
  cx: number;
  topY?: number;
  groundY: number;
  topWidth?: number;
  bottomWidth?: number;
  intensity: number; // 0..1
  tint?: 'gold' | 'crimsonGold' | 'starkWhite';
  showAstrolabe?: boolean;
  astrolabeY?: number;
  astrolabeRadius?: number;
  rms?: number;
  timeSec: number;
}> = ({
  cx,
  topY = 0,
  groundY,
  topWidth = 170,
  bottomWidth = 460,
  intensity,
  tint = 'gold',
  showAstrolabe = true,
  astrolabeY = 395,
  astrolabeRadius = 152,
  rms = 0,
  timeSec,
}) => {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');
  const k = clamp(intensity, 0, 1);
  if (k <= 0.015) return null;

  const coreColor =
    tint === 'starkWhite' ? '#FFFDF7' : tint === 'crimsonGold' ? '#FFE2B8' : '#FFF4D4';
  const midColor =
    tint === 'starkWhite' ? '#FFE8B0' : tint === 'crimsonGold' ? '#FF9A7A' : '#FFD982';
  const ringColor =
    tint === 'crimsonGold' ? '#FFC49C' : '#FFE49C';

  const pulse = 1 + Math.sin(timeSec * 2.4) * 0.03 + rms * 0.06;
  const hwTop = (topWidth * 0.5) * pulse;
  const hwBot = (bottomWidth * 0.5) * (0.98 + rms * 0.04);

  return (
    <g opacity={k} style={{ pointerEvents: 'none' }}>
      <defs>
        <linearGradient id={`cwb-shaft-${uid}`} x1="50%" y1="0%" x2="50%" y2="100%">
          <stop offset="0%" stopColor={coreColor} stopOpacity="0.44" />
          <stop offset="32%" stopColor={midColor} stopOpacity="0.24" />
          <stop offset="76%" stopColor={midColor} stopOpacity="0.11" />
          <stop offset="100%" stopColor={coreColor} stopOpacity="0.02" />
        </linearGradient>
        <linearGradient id={`cwb-core-${uid}`} x1="50%" y1="0%" x2="50%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.42" />
          <stop offset="50%" stopColor={coreColor} stopOpacity="0.16" />
          <stop offset="100%" stopColor={midColor} stopOpacity="0" />
        </linearGradient>
        <radialGradient id={`cwb-pool-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={coreColor} stopOpacity="0.34" />
          <stop offset="48%" stopColor={midColor} stopOpacity="0.14" />
          <stop offset="100%" stopColor={midColor} stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`cwb-crown-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.52" />
          <stop offset="35%" stopColor={midColor} stopOpacity="0.22" />
          <stop offset="75%" stopColor={midColor} stopOpacity="0.06" />
          <stop offset="100%" stopColor={midColor} stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Outer volumetric zenith cone (zero CSS/SVG blur!) */}
      <polygon
        points={`${(cx - hwTop * 1.45).toFixed(1)},${topY} ${(cx + hwTop * 1.45).toFixed(1)},${topY} ${(cx + hwBot * 1.24).toFixed(1)},${groundY + 24} ${(cx - hwBot * 1.24).toFixed(1)},${groundY + 24}`}
        fill={`url(#cwb-shaft-${uid})`}
        opacity="0.55"
      />
      {/* Main architectural light shaft */}
      <polygon
        points={`${(cx - hwTop).toFixed(1)},${topY} ${(cx + hwTop).toFixed(1)},${topY} ${(cx + hwBot).toFixed(1)},${groundY + 14} ${(cx - hwBot).toFixed(1)},${groundY + 14}`}
        fill={`url(#cwb-shaft-${uid})`}
      />
      {/* Crisp inner luminous pillar */}
      <polygon
        points={`${(cx - hwTop * 0.42).toFixed(1)},${topY} ${(cx + hwTop * 0.42).toFixed(1)},${topY} ${(cx + hwBot * 0.36).toFixed(1)},${groundY + 6} ${(cx - hwBot * 0.36).toFixed(1)},${groundY + 6}`}
        fill={`url(#cwb-core-${uid})`}
      />

      {/* Fine minimalist luminous ray filaments */}
      {[-0.65, -0.28, 0.28, 0.65].map((f, i) => (
        <line
          key={i}
          x1={(cx + hwTop * f).toFixed(1)}
          y1={topY}
          x2={(cx + hwBot * f * 0.94).toFixed(1)}
          y2={groundY}
          stroke={coreColor}
          strokeWidth={i === 1 || i === 2 ? 1.5 : 1.1}
          strokeOpacity={0.22 + 0.08 * Math.sin(timeSec * 2.2 + i * 1.4)}
          strokeDasharray={i % 2 === 0 ? '26 18' : '40 24'}
          strokeDashoffset={-timeSec * (18 + i * 5)}
        />
      ))}

      {/* Luminous ellipse pool where the zenith shaft meets the floor */}
      <ellipse
        cx={cx}
        cy={groundY + 4}
        rx={hwBot * 0.95}
        ry={28}
        fill={`url(#cwb-pool-${uid})`}
      />
      <ellipse
        cx={cx}
        cy={groundY + 4}
        rx={hwBot * 0.62}
        ry={16}
        fill="none"
        stroke={ringColor}
        strokeWidth="1.6"
        strokeOpacity="0.42"
      />

      {/* Sacred Geometric Concentric Astrolabe Canopy (100% abstract light geometry — NOT an eye!) */}
      {showAstrolabe && (
        <g transform={`translate(${cx}, ${astrolabeY})`}>
          <circle cx="0" cy="0" r={astrolabeRadius * 1.55} fill={`url(#cwb-crown-${uid})`} />

          {/* Outer slow-rotating geometric dashed halo */}
          <circle
            cx="0"
            cy="0"
            r={astrolabeRadius}
            fill="none"
            stroke={ringColor}
            strokeWidth={THIN}
            strokeOpacity="0.56"
            strokeDasharray="16 12"
            strokeDashoffset={-timeSec * 20}
          />
          {/* Middle precision ring */}
          <circle
            cx="0"
            cy="0"
            r={astrolabeRadius * 0.72}
            fill="none"
            stroke={coreColor}
            strokeWidth={STROKE * 0.85}
            strokeOpacity="0.68"
          />
          {/* Counter-rotating 8-point subtle Islamic star-lattice arcs (pure minimalist lines) */}
          <g transform={`rotate(${(timeSec * 6).toFixed(2)})`} opacity="0.42">
            <rect
              x={-astrolabeRadius * 0.36}
              y={-astrolabeRadius * 0.36}
              width={astrolabeRadius * 0.72}
              height={astrolabeRadius * 0.72}
              fill="none"
              stroke={ringColor}
              strokeWidth="1.5"
            />
            <rect
              x={-astrolabeRadius * 0.36}
              y={-astrolabeRadius * 0.36}
              width={astrolabeRadius * 0.72}
              height={astrolabeRadius * 0.72}
              fill="none"
              stroke={ringColor}
              strokeWidth="1.5"
              transform="rotate(45)"
            />
          </g>
          {/* Radiant 12 compass tick lines around crown */}
          {Array.from({ length: 12 }).map((_, i) => {
            const ang = (i * Math.PI * 2) / 12 + timeSec * 0.08;
            const r1 = astrolabeRadius * 0.78;
            const r2 = astrolabeRadius * (i % 3 === 0 ? 1.12 : 0.94);
            return (
              <line
                key={i}
                x1={(Math.cos(ang) * r1).toFixed(1)}
                y1={(Math.sin(ang) * r1).toFixed(1)}
                x2={(Math.cos(ang) * r2).toFixed(1)}
                y2={(Math.sin(ang) * r2).toFixed(1)}
                stroke={coreColor}
                strokeWidth={i % 3 === 0 ? 1.8 : 1.1}
                strokeOpacity={i % 3 === 0 ? 0.65 : 0.35}
                strokeLinecap="round"
              />
            );
          })}
          {/* Pure luminous source star-dot */}
          <circle cx="0" cy="0" r={astrolabeRadius * 0.14 * pulse} fill="#FFFFFF" opacity="0.92" />
          <circle cx="0" cy="0" r={astrolabeRadius * 0.28 * pulse} fill="none" stroke="#FFF9E6" strokeWidth="1.6" opacity="0.6" />
        </g>
      )}
    </g>
  );
};

/**
 * 2. AudacityWeightDrop (Scene 1 — «لقد اجترأتَ على أمرٍ عظيم»)
 * Real `computeGravityDrop` physics: a small tempting crimson ember expands into
 * a heavy faceted dark-obsidian monument weight and slams onto the stone floor
 * with two damped bounces, radial crimson-gold fracture ripples & dust puff!
 */
export const AudacityWeightDrop: React.FC<{
  x: number;
  hoverY: number;
  groundY: number;
  emberReveal: number; // 0..1 while floating before drop
  dropStartSec: number;
  localSec: number;
}> = ({ x, hoverY, groundY, emberReveal, dropStartSec, localSec }) => {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');
  if (emberReveal <= 0.02 && localSec < dropStartSec) return null;

  const isDropping = localSec >= dropStartSec;
  const drop = computeGravityDrop({
    localSec,
    startSec: dropStartSec,
    durationSec: 0.4,
    x,
    driftX: 0,
    startY: hoverY,
    groundY: groundY - 46,
    bounces: 2,
    restitution: 0.28,
    initialRotationDeg: -8,
    restRotationDeg: 0,
  });

  // Smooth rapid expansion from deceptive small spark -> crushing heavy weight as it plunges!
  const growT = isDropping ? clamp((localSec - dropStartSec) / 0.26, 0, 1) : 0;
  const bobY = !isDropping ? Math.sin(localSec * 4.2) * 8 : 0;
  const curY = isDropping ? drop.y : hoverY + bobY;
  const radiusScale = 0.42 + growT * 0.72;

  const impactRel = localSec - drop.impactSec;
  const rippleProgress = impactRel > 0 ? clamp(impactRel / 1.15, 0, 1) : 0;
  const secondRipple = impactRel > 0.14 ? clamp((impactRel - 0.14) / 1.25, 0, 1) : 0;

  return (
    <g>
      <defs>
        <radialGradient id={`awd-glow-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FF6B63" stopOpacity="0.46" />
          <stop offset="55%" stopColor="#991B1B" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#991B1B" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`awd-stone-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#3B2023" />
          <stop offset="52%" stopColor="#1B0E11" />
          <stop offset="100%" stopColor="#0D0708" />
        </linearGradient>
      </defs>

      {/* Expanding crimson-gold shockwave fractures across the sanctuary floor on impact */}
      {impactRel > 0 && (
        <g>
          <ellipse
            cx={x}
            cy={groundY + 2}
            rx={48 + rippleProgress * 235}
            ry={11 + rippleProgress * 32}
            fill="none"
            stroke="#FF6B63"
            strokeWidth={(3.2 * (1 - rippleProgress)).toFixed(2)}
            opacity={(1 - rippleProgress) * 0.85}
          />
          {secondRipple > 0 && (
            <ellipse
              cx={x}
              cy={groundY + 2}
              rx={32 + secondRipple * 170}
              ry={8 + secondRipple * 22}
              fill="none"
              stroke="#FFE08A"
              strokeWidth={(2.0 * (1 - secondRipple)).toFixed(2)}
              opacity={(1 - secondRipple) * 0.58}
            />
          )}
          {/* Crisp radial stone floor cracks persisting quietly after landing */}
          <g opacity={clamp(impactRel / 0.12, 0, 0.72)} stroke="#FF857D" strokeWidth="1.6" strokeLinecap="round">
            <path d={`M ${x - 36} ${groundY + 3} L ${x - 74} ${groundY + 9} L ${x - 98} ${groundY + 4}`} fill="none" />
            <path d={`M ${x + 34} ${groundY + 2} L ${x + 68} ${groundY + 11} L ${x + 102} ${groundY + 7}`} fill="none" />
            <path d={`M ${x - 10} ${groundY + 8} L ${x - 24} ${groundY + 21}`} fill="none" />
            <path d={`M ${x + 14} ${groundY + 7} L ${x + 30} ${groundY + 19}`} fill="none" />
          </g>
        </g>
      )}

      {/* Ground shadow grows tighter and darker as the weight approaches the floor */}
      <SoftGroundShadow
        cx={x}
        cy={groundY + 5}
        rx={28 + growT * 46}
        ry={7 + growT * 8}
        moodPreset="awe"
        intensity={0.25 + (isDropping ? clamp(1 - (groundY - 46 - curY) / 360, 0.2, 0.75) : 0.18)}
      />

      {/* Deceptive floating crimson ember orb -> heavy fractured octagonal obsidian monolith! */}
      <g
        opacity={isDropping ? 1 : emberReveal}
        transform={`translate(${x.toFixed(1)}, ${curY.toFixed(1)}) rotate(${drop.rotationDeg.toFixed(1)}) scale(${(radiusScale * drop.scaleX).toFixed(3)}, ${(radiusScale * drop.scaleY).toFixed(3)})`}
      >
        <circle cx="0" cy="0" r={isDropping ? 96 : 112} fill={`url(#awd-glow-${uid})`} />

        {!isDropping ? (
          /* Deceptively small tempting crimson-gold floating ember before the drop */
          <g>
            <circle
              cx="0"
              cy="0"
              r={42 + Math.sin(localSec * 6) * 4}
              fill="#260D11"
              fillOpacity="0.82"
              stroke="#FF7B6B"
              strokeWidth={STROKE * 1.4}
            />
            <polygon
              points="0,-24 18,-6 12,20 -12,20 -18,-6"
              fill="#FF6B63"
              fillOpacity="0.34"
              stroke="#FFE2D8"
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
            <circle cx="0" cy="2" r="8" fill="#FFF0E8" opacity="0.9" />
          </g>
        ) : (
          /* Massive heavy forged octagonal obsidian monolith weight ("أمرٍ عظيم") */
          <g>
            <polygon
              points="-34,-44 34,-44 54,-14 52,32 30,44 -30,44 -52,32 -54,-14"
              fill={`url(#awd-stone-${uid})`}
              stroke="#FF7B6B"
              strokeWidth={STROKE}
              strokeLinejoin="round"
            />
            {/* Crisp chiseled stone bevel ridges */}
            <polyline
              points="-34,-44 -20,-18 20,-18 34,-44"
              fill="none"
              stroke="#FFB2A6"
              strokeWidth="1.6"
              strokeOpacity="0.45"
              strokeLinejoin="round"
            />
            <polyline
              points="-52,32 -26,18 26,18 52,32"
              fill="none"
              stroke="#FF857D"
              strokeWidth="1.4"
              strokeOpacity="0.36"
              strokeLinejoin="round"
            />
            <line x1="-20" y1="-18" x2="-26" y2="18" stroke="#FFE2D8" strokeWidth="1.2" strokeOpacity="0.28" />
            <line x1="20" y1="-18" x2="26" y2="18" stroke="#FFE2D8" strokeWidth="1.2" strokeOpacity="0.28" />
            {/* Glowing volcanic crimson fissure seam cracking straight down the monolith */}
            <path
              d="M 2 -32 L -10 -8 L 6 2 L -6 30 L 14 0 L -2 -10 Z"
              fill="#FF6B63"
              opacity={0.82 + Math.sin(localSec * 10) * 0.16}
            />
            <path
              d="M -2 -14 L -28 -2 M 8 4 L 32 10"
              fill="none"
              stroke="#FF9B8F"
              strokeWidth="1.8"
              strokeLinecap="round"
              opacity="0.72"
            />
          </g>
        )}
      </g>

      {/* Downward speed lines during impact plunge */}
      {isDropping && !drop.hasImpacted && (
        <g stroke="#FF9B8F" strokeWidth="1.8" strokeLinecap="round" opacity="0.55">
          <line x1={x - 36} y1={curY - 62} x2={x - 36} y2={curY - 148} />
          <line x1={x} y1={curY - 76} x2={x} y2={curY - 185} />
          <line x1={x + 36} y1={curY - 62} x2={x + 36} y2={curY - 148} />
        </g>
      )}
    </g>
  );
};

/**
 * 3. TranslucentRoofWireframe (Scene 2 — «عارف إن ربنا بيشوفك؟»)
 * Solid ceiling beam turns into crisp translucent architectural glass-wireframe
 * revealing that locked roofs and walls NEVER block Allah's knowledge & sight!
 */
export const TranslucentRoofWireframe: React.FC<{
  y: number;
  glassReveal: number; // 0 = solid opaque ceiling bar, 1 = transparent wireframe glass pierced by light
  timeSec: number;
}> = ({ y, glassReveal, timeSec }) => {
  const g = clamp(glassReveal, 0, 1);
  return (
    <g>
      {/* Solid dark ceiling header fading smoothly into translucent glass */}
      <rect
        x="0"
        y="0"
        width="1080"
        height={y}
        fill="#080D1A"
        opacity={(1 - g * 0.86).toFixed(3)}
      />
      {/* Architectural cornice beam */}
      <line
        x1="40"
        y1={y}
        x2="1040"
        y2={y}
        stroke={g > 0.2 ? '#FFE49C' : '#324260'}
        strokeWidth={STROKE}
        strokeDasharray={g > 0.2 ? '18 12' : undefined}
        strokeDashoffset={-timeSec * 14}
        opacity={0.55 + g * 0.35}
      />
      {/* Perspective skylight glass ribs appearing as the ceiling turns transparent */}
      {g > 0.05 && (
        <g opacity={g * 0.45} stroke="#B8D4F8" strokeWidth="1.4" strokeDasharray="8 10">
          <line x1="180" y1={y} x2="290" y2={y - 170} />
          <line x1="360" y1={y} x2="420" y2={y - 170} />
          <line x1="540" y1={y} x2="540" y2={y - 170} />
          <line x1="720" y1={y} x2="660" y2={y - 170} />
          <line x1="900" y1={y} x2="790" y2={y - 170} />
          <line x1="210" y1={y - 85} x2="870" y2={y - 85} />
        </g>
      )}
    </g>
  );
};

/**
 * 4. CalamityOverheadRing (Scene 2 — «يبقى أنت عملت مصيبة سودا!»)
 * Stark obsidian-crimson warning arc + shadow ripple marking the gravity of
 * belittling Allah's gaze while fully knowing He sees.
 */
export const CalamityOverheadRing: React.FC<{
  cx: number;
  cy: number;
  groundY: number;
  intensity: number; // 0..1
  timeSec: number;
}> = ({ cx, cy, groundY, intensity, timeSec }) => {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');
  const k = clamp(intensity, 0, 1);
  if (k <= 0.02) return null;

  const pulse = 1 + Math.sin(timeSec * 8.5) * 0.04;

  return (
    <g opacity={k}>
      <defs>
        <radialGradient id={`cor-aura-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#080305" stopOpacity="0.62" />
          <stop offset="60%" stopColor="#991B1B" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#991B1B" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Dark ink-shadow expanding underneath hero's feet ("مصيبة سودا") */}
      <ellipse
        cx={cx}
        cy={groundY + 6}
        rx={195 * (0.65 + k * 0.45)}
        ry={30 * (0.7 + k * 0.35)}
        fill="#050204"
        opacity={0.78 * k}
      />
      <ellipse
        cx={cx}
        cy={groundY + 6}
        rx={218 * pulse}
        ry={34 * pulse}
        fill="none"
        stroke="#FF6B63"
        strokeWidth="2.2"
        strokeDasharray="20 12"
        strokeDashoffset={timeSec * 42}
        opacity={0.72 * k}
      />

      {/* Heavy dark jagged warning halo hovering right above the tempted hero */}
      <g transform={`translate(${cx}, ${cy}) scale(${pulse.toFixed(3)})`}>
        <circle cx="0" cy="0" r="140" fill={`url(#cor-aura-${uid})`} />
        <path
          d="M -112 18 A 118 82 0 0 1 112 18"
          fill="none"
          stroke="#FF6B63"
          strokeWidth="3.0"
          strokeLinecap="round"
        />
        <path
          d="M -88 12 A 92 62 0 0 1 88 12"
          fill="none"
          stroke="#FFB8B0"
          strokeWidth="1.6"
          strokeDasharray="10 10"
        />
        {/* Crisp downward warning chevrons (ZERO letters/punctuation!) */}
        <polyline
          points="-18,-36 0,-18 18,-36"
          fill="none"
          stroke="#FF6B63"
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <polyline
          points="-12,-54 0,-42 12,-54"
          fill="none"
          stroke="#FFE0DD"
          strokeWidth="2.0"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="0.78"
        />
      </g>
    </g>
  );
};

/**
 * 5. IllusionBlindDomeAndSnap (Scene 3 — «ولئن كنتَ تظنُّ أنه لا يراك... فقد كفرت.»)
 * - 3 dark opaque shutter shells close over the hero's head as he walks forward in 2.5D depth,
 *   absurdly pretending to hide from the immense luminous heaven shining right above.
 * - A luminous golden vertical `FaithTetherCord` connects his heart to the zenith sky.
 * - At `snapSec` («فقد كفرت»), the cord SNAPS in two and the dark dome SHATTERS into
 *   6 ballistic obsidian-crimson shards bouncing realistically onto the basalt floor!
 */
export const IllusionBlindDomeAndSnap: React.FC<{
  cx: number;
  chestY: number;
  headY: number;
  topY?: number;
  groundY: number;
  closeProgress: number; // 0..1 shutter shells closing around hero
  tension: number; // 0..1 pre-snap vibration tension
  snapSec: number;
  localSec: number;
  layer?: 'back' | 'front' | 'both';
}> = ({
  cx,
  chestY,
  headY,
  topY = 395,
  groundY,
  closeProgress,
  tension,
  snapSec,
  localSec,
  layer = 'both',
}) => {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');
  const c = clamp(closeProgress, 0, 1);
  const t = clamp(tension, 0, 1);
  const snapped = localSec >= snapSec;
  const postSnap = Math.max(0, localSec - snapSec);

  const showBack = layer === 'back' || layer === 'both';
  const showFront = layer === 'front' || layer === 'both';

  const breakY = (topY + headY - 60) * 0.52;
  const vibX = !snapped && t > 0.05 ? Math.sin(localSec * 68) * (5.2 * t) : 0;
  const snapGap = snapped ? clamp(postSnap / 0.35, 0, 1) * 195 : 0;
  const cordFade = snapped ? Math.max(0, 1 - postSnap / 1.15) : 1;

  // 6 deterministic ballistic shards when the blind illusion dome shatters on "فقد كفرت"
  const shardSpecs = [
    { ox: -152, oy: -12, landDx: -325, arcH: 135, spin: -260, restRot: -145, pts: '-26,-16 22,-22 30,12 -14,22' },
    { ox: -96, oy: -102, landDx: -215, arcH: 195, spin: -195, restRot: 112, pts: '-22,-14 18,-18 24,16 -18,12' },
    { ox: -14, oy: -142, landDx: -78, arcH: 220, spin: 230, restRot: -88, pts: '-28,-10 28,-14 14,18 -18,14' },
    { ox: 22, oy: -136, landDx: 92, arcH: 205, spin: -210, restRot: 95, pts: '-20,-18 26,-10 18,16 -22,12' },
    { ox: 98, oy: -98, landDx: 220, arcH: 180, spin: 245, restRot: 160, pts: '-18,-20 24,-12 20,18 -24,10' },
    { ox: 152, oy: -10, landDx: 330, arcH: 125, spin: 280, restRot: -125, pts: '-24,-14 28,-18 18,20 -20,14' },
  ];

  // Generous wide dome sweep so head & tucked arms ALWAYS stay cleanly inside with zero clipping!
  const leftShellX = cx - 220 * (1 - c);
  const rightShellX = cx + 220 * (1 - c);
  const capLiftY = -175 * (1 - c);

  return (
    <g>
      {showBack && (
        <g>
          <defs>
            <radialGradient id={`ibd-backglow-${uid}`} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FF6B63" stopOpacity="0.4" />
              <stop offset="55%" stopColor="#8A1C24" stopOpacity="0.16" />
              <stop offset="100%" stopColor="#8A1C24" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Dramatic crimson silhouette-separation rim glow behind hero right when tether snaps! */}
          {snapped && (
            <ellipse
              cx={cx}
              cy={chestY + 35}
              rx={185}
              ry={275}
              fill={`url(#ibd-backglow-${uid})`}
              opacity={0.78 + Math.sin(localSec * 5) * 0.12}
            />
          )}

          {/* 1. Golden Vertical Faith Tether Cord (rendered BEHIND character so it NEVER bisects the face!) */}
          {!snapped ? (
            <g>
              <path
                d={`M ${cx} ${topY} Q ${(cx + vibX).toFixed(1)} ${breakY.toFixed(1)} ${cx} ${headY - 40}`}
                fill="none"
                stroke={t > 0.45 ? '#FF9A7A' : '#FFE49C'}
                strokeWidth={(3.0 - t * 0.7).toFixed(2)}
                strokeOpacity={0.82 - c * 0.16 + t * 0.2}
                strokeDasharray={t > 0.5 ? '14 6' : undefined}
              />
              {/* Soft crown node glow just above head */}
              <circle cx={cx} cy={headY - 40} r={10 + t * 6} fill={t > 0.45 ? '#FF857D' : '#FFE49C'} opacity="0.45" />
              {/* Subtle fracture sparks dancing at the break point under high tension */}
              {t > 0.25 && (
                <g transform={`translate(${(cx + vibX).toFixed(1)}, ${breakY.toFixed(1)})`} opacity={t}>
                  <circle cx="0" cy="0" r={12 + t * 16} fill="#FF6B63" opacity="0.34" />
                  <line x1="-22" y1="-9" x2="22" y2="9" stroke="#FFF4D2" strokeWidth="2.0" />
                  <line x1="16" y1="-14" x2="-16" y2="14" stroke="#FF6B63" strokeWidth="2.0" />
                </g>
              )}
            </g>
          ) : (
            <g opacity={cordFade}>
              {/* Upper snapped end recoiling upward */}
              <path
                d={`M ${cx} ${topY} Q ${(cx + Math.sin(postSnap * 24) * 20 * cordFade).toFixed(1)} ${(topY + (breakY - topY - snapGap) * 0.5).toFixed(1)} ${cx} ${Math.max(topY + 24, breakY - snapGap).toFixed(1)}`}
                fill="none"
                stroke="#FFE49C"
                strokeWidth="2.5"
              />
              {/* Lower snapped end whipping down behind shoulders */}
              <path
                d={`M ${cx} ${Math.min(headY - 32, breakY + snapGap * 0.82).toFixed(1)} Q ${(cx - Math.sin(postSnap * 22) * 22 * cordFade).toFixed(1)} ${(headY - 82).toFixed(1)} ${cx} ${headY - 26}`}
                fill="none"
                stroke="#FF6B63"
                strokeWidth="2.2"
              />
              {/* Crisp radial snap flash burst */}
              {postSnap < 0.6 && (
                <g transform={`translate(${cx}, ${breakY.toFixed(1)})`} opacity={1 - postSnap / 0.6}>
                  <circle cx="0" cy="0" r={24 + postSnap * 155} fill="none" stroke="#FF6B63" strokeWidth="3.0" />
                  <circle cx="0" cy="0" r={12 + postSnap * 92} fill="none" stroke="#FFF2CC" strokeWidth="2.0" />
                </g>
              )}
            </g>
          )}
        </g>
      )}

      {showFront && (
        <g>
          {/* 2. Intact Wide Dark Opaque Illusion Dome (clears head & tucked arms with generous framing!) */}
          {!snapped && c > 0.02 && (
            <g opacity={clamp(c * 1.35, 0, 0.94)}>
              {/* Left curved opaque shield wing */}
              <path
                d={`M ${(leftShellX - 188).toFixed(1)} ${(headY + 210).toFixed(1)} C ${(leftShellX - 196).toFixed(1)} ${(headY - 12).toFixed(1)}, ${(leftShellX - 128).toFixed(1)} ${(headY - 134).toFixed(1)}, ${(leftShellX - 8).toFixed(1)} ${(headY - 146).toFixed(1)} L ${(leftShellX - 8).toFixed(1)} ${(headY - 102).toFixed(1)} C ${(leftShellX - 102).toFixed(1)} ${(headY - 90).toFixed(1)}, ${(leftShellX - 148).toFixed(1)} ${(headY + 4).toFixed(1)}, ${(leftShellX - 146).toFixed(1)} ${(headY + 210).toFixed(1)} Z`}
                fill="#0A0B12"
                fillOpacity="0.9"
                stroke={t > 0.35 ? '#FF7B6B' : '#647696'}
                strokeWidth={STROKE}
                strokeLinejoin="round"
              />
              {/* Right curved opaque shield wing */}
              <path
                d={`M ${(rightShellX + 188).toFixed(1)} ${(headY + 210).toFixed(1)} C ${(rightShellX + 196).toFixed(1)} ${(headY - 12).toFixed(1)}, ${(rightShellX + 128).toFixed(1)} ${(headY - 134).toFixed(1)}, ${(rightShellX + 8).toFixed(1)} ${(headY - 146).toFixed(1)} L ${(rightShellX + 8).toFixed(1)} ${(headY - 102).toFixed(1)} C ${(rightShellX + 102).toFixed(1)} ${(headY - 90).toFixed(1)}, ${(rightShellX + 148).toFixed(1)} ${(headY + 4).toFixed(1)}, ${(rightShellX + 146).toFixed(1)} ${(headY + 210).toFixed(1)} Z`}
                fill="#0A0B12"
                fillOpacity="0.9"
                stroke={t > 0.35 ? '#FF7B6B' : '#647696'}
                strokeWidth={STROKE}
                strokeLinejoin="round"
              />
              {/* Top heavy keystone shutter cap hovering cleanly above head */}
              <path
                d={`M ${(cx - 118).toFixed(1)} ${(headY - 134 + capLiftY).toFixed(1)} Q ${cx} ${(headY - 190 + capLiftY).toFixed(1)} ${(cx + 118).toFixed(1)} ${(headY - 134 + capLiftY).toFixed(1)} L ${(cx + 96).toFixed(1)} ${(headY - 98 + capLiftY).toFixed(1)} Q ${cx} ${(headY - 136 + capLiftY).toFixed(1)} ${(cx - 96).toFixed(1)} ${(headY - 98 + capLiftY).toFixed(1)} Z`}
                fill="#07080D"
                stroke={t > 0.35 ? '#FF6B63' : '#8598B8'}
                strokeWidth={STROKE}
                strokeLinejoin="round"
              />
              {/* Pre-snap hairline fracture lines glowing crimson inside dome */}
              {t > 0.15 && (
                <g stroke="#FF6B63" strokeWidth="2.2" opacity={t} strokeLinecap="round">
                  <path d={`M ${cx} ${headY - 166} L ${cx - 14} ${headY - 132} L ${cx + 10} ${headY - 106}`} fill="none" />
                  <path d={`M ${cx - 82} ${headY - 116} L ${cx - 112} ${headY - 82}`} fill="none" />
                  <path d={`M ${cx + 84} ${headY - 114} L ${cx + 114} ${headY - 80}`} fill="none" />
                </g>
              )}
            </g>
          )}

          {/* 3. Real Ballistic Shattered Shards bouncing onto the basalt floor on "فقد كفرت!" */}
          {snapped && (
            <g>
              {shardSpecs.map((s, idx) => {
                const arc = computeBallisticArc({
                  localSec,
                  startSec: snapSec,
                  flightDurationSec: 0.56 + (idx % 3) * 0.08,
                  startX: cx + s.ox,
                  startY: headY + s.oy,
                  landX: cx + s.landDx,
                  groundY: groundY - 8 + (idx % 2) * 14,
                  arcHeightPx: s.arcH,
                  bounces: 2,
                  restitution: 0.34,
                  spinDegPerSec: s.spin,
                  initialRotationDeg: 0,
                  restRotationDeg: s.restRot,
                });
                return (
                  <g
                    key={idx}
                    transform={`translate(${arc.x.toFixed(1)}, ${arc.y.toFixed(1)}) rotate(${arc.rotationDeg.toFixed(1)}) scale(${arc.scaleX.toFixed(3)}, ${arc.scaleY.toFixed(3)})`}
                  >
                    <polygon
                      points={s.pts}
                      fill="#12090C"
                      stroke="#FF6B63"
                      strokeWidth="2.2"
                      strokeLinejoin="round"
                    />
                  </g>
                );
              })}

              {/* Stark crimson fracture ring expanding on the floor under the slumped figure */}
              <ellipse
                cx={cx}
                cy={groundY + 6}
                rx={118 + clamp(postSnap / 0.7, 0, 1) * 165}
                ry={18 + clamp(postSnap / 0.7, 0, 1) * 26}
                fill="none"
                stroke="#FF6B63"
                strokeWidth="2.4"
                opacity={0.78 - clamp(postSnap / 1.4, 0, 0.38)}
              />
            </g>
          )}
        </g>
      )}
    </g>
  );
};

/**
 * 6. DilemmaSplitArch (Scene 4 — Two-Verdict Minimalist Pure-Visual Summary Emblem, ZERO text!)
 * Left medallion: Radiant beam + tiny ember under heavy dark stone ("ظننت أنه يراك -> أمر عظيم")
 * Right medallion: Closed veil + snapped golden tether ("ظننت أنه لا يراك -> فقد كفرت") — highlighted crimson!
 */
export const DilemmaSplitArch: React.FC<{
  cx: number;
  cy: number;
  presence: number;
  highlightRight: number; // 0..1 intensifies as "يبقى ده كفر" lands
  timeSec: number;
}> = ({ cx, cy, presence, highlightRight, timeSec }) => {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');
  const p = clamp(presence, 0, 1);
  if (p <= 0.02) return null;

  const hr = clamp(highlightRight, 0, 1);
  const pulseR = 1 + Math.sin(timeSec * 6.5) * 0.04 * hr;

  return (
    <g opacity={p} transform={`translate(${cx}, ${cy})`}>
      <defs>
        <radialGradient id={`dsa-red-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FF5A52" stopOpacity={0.38 * (0.4 + hr * 0.6)} />
          <stop offset="100%" stopColor="#FF5A52" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`dsa-gold-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFE49C" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#FFE49C" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Connecting minimal balance crossbar (forking from one top zenith apex dot!) */}
      <circle cx="0" cy="-118" r="6" fill="#FFE49C" />
      <path
        d="M 0 -112 L -168 -48 M 0 -112 L 168 -48"
        fill="none"
        stroke="#E6C9A8"
        strokeWidth="1.8"
        strokeOpacity="0.5"
        strokeDasharray="10 8"
      />

      {/* LEFT MEDALLION (Muted reference: Light acknowledged + heavy audacity weight) */}
      <g transform="translate(-168, 12)" opacity={0.82 - hr * 0.34}>
        <circle cx="0" cy="0" r="88" fill={`url(#dsa-gold-${uid})`} />
        <circle cx="0" cy="0" r="62" fill="#17120E" fillOpacity="0.72" stroke="#E6C9A8" strokeWidth={THIN} />
        {/* Mini beam line from top to octagonal obsidian stone monolith */}
        <polygon points="-14,-44 14,-44 28,22 -28,22" fill="#FFE49C" opacity="0.2" />
        <polygon
          points="-13,-4 13,-4 22,6 20,22 11,28 -11,28 -20,22 -22,6"
          fill="#2A1618"
          stroke="#FF9B8F"
          strokeWidth="2.0"
          strokeLinejoin="round"
        />
        <circle cx="0" cy="-36" r="5" fill="#FFF4D2" />
      </g>

      {/* RIGHT MEDALLION (Active verdict: Blind veil + SNAPPED tether cord!) */}
      <g transform={`translate(168, 12) scale(${pulseR.toFixed(3)})`}>
        <circle cx="0" cy="0" r="118" fill={`url(#dsa-red-${uid})`} />
        <circle
          cx="0"
          cy="0"
          r="66"
          fill="#1B0A0C"
          fillOpacity="0.86"
          stroke="#FF6B63"
          strokeWidth={STROKE + hr * 0.8}
        />
        <circle
          cx="0"
          cy="0"
          r="80"
          fill="none"
          stroke="#FF9A8F"
          strokeWidth="1.5"
          strokeDasharray="12 10"
          strokeDashoffset={-timeSec * 38}
          opacity={0.45 + hr * 0.5}
        />
        {/* Snapped golden/red cord inside right medallion */}
        <line x1="0" y1="-42" x2="0" y2="-14" stroke="#FFE49C" strokeWidth="2.6" strokeLinecap="round" />
        <line x1="0" y1="16" x2="0" y2="42" stroke="#FF6B63" strokeWidth="2.6" strokeLinecap="round" />
        {/* Sharp diagonal break/slash across center gap */}
        <path d="M -22 -4 L -6 4 L 6 -4 L 22 4" fill="none" stroke="#FF6B63" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
        {/* Small crossed hollow dome arc */}
        <path d="M -26 22 A 26 18 0 0 1 26 22" fill="none" stroke="#FFB8B0" strokeWidth="1.8" opacity="0.72" />
      </g>
    </g>
  );
};

/**
 * 7. IllusionBoxDissolve (Scene 4 — «ربنا مش مطّلع عليّا، ما يعرفش عني حاجة»)
 * A flimsy dashed dark box surrounding the left speaker that overhead light passes
 * straight through — then crumbles into falling dust particles (`computeGravityDrop`)
 * right on «يبقى ده كفر»!
 */
export const IllusionBoxDissolve: React.FC<{
  cx: number;
  bottomY: number;
  dissolveSec: number;
  localSec: number;
}> = ({ cx, bottomY, dissolveSec, localSec }) => {
  const dissolved = localSec >= dissolveSec;
  const postD = Math.max(0, localSec - dissolveSec);
  const w = 310;
  const h = 585;
  const topY = bottomY - h;

  const boxFade = dissolved ? Math.max(0, 1 - postD / 0.35) : 1;

  const dustOffsets = [-138, -96, -54, -14, 24, 68, 112, -110, 8, 96];

  return (
    <g style={{ pointerEvents: 'none' }}>
      {/* Flimsy translucent box + subtle X-ray rays piercing straight through its roof */}
      {boxFade > 0.02 && (
        <g opacity={boxFade}>
          <rect
            x={cx - w / 2}
            y={topY}
            width={w}
            height={h}
            rx="12"
            fill="#070910"
            fillOpacity="0.46"
            stroke="#6C7C98"
            strokeWidth="2.2"
            strokeDasharray="16 10"
            strokeDashoffset={localSec * 22}
          />
          {/* Small false roof cap attempting (and failing!) to block the sky */}
          <line
            x1={cx - w / 2 - 14}
            y1={topY}
            x2={cx + w / 2 + 14}
            y2={topY}
            stroke="#94A4BF"
            strokeWidth="4.2"
            strokeLinecap="round"
          />
          {/* Golden rays piercing RIGHT THROUGH the false roof uninterrupted */}
          {[-58, 0, 58].map((dx, i) => (
            <line
              key={i}
              x1={cx + dx}
              y1={topY - 120}
              x2={cx + dx}
              y2={bottomY - 24}
              stroke="#FFE49C"
              strokeWidth="2.0"
              strokeOpacity="0.48"
              strokeDasharray="24 16"
              strokeDashoffset={-localSec * 44}
            />
          ))}
        </g>
      )}

      {/* Real gravity-falling ash/fragments when the illusion collapses on "يبقى ده كفر!" */}
      {dissolved && postD < 1.6 && (
        <g>
          {dustOffsets.map((dx, i) => {
            const startY = topY + (i % 4) * 95;
            const drop = computeGravityDrop({
              localSec,
              startSec: dissolveSec + (i % 3) * 0.04,
              durationSec: 0.55 + (i % 4) * 0.09,
              x: cx + dx,
              driftX: (i % 2 === 0 ? -1 : 1) * (18 + (i % 3) * 14),
              startY,
              groundY: bottomY - 4,
              bounces: 1,
              restitution: 0.25,
              initialRotationDeg: i * 32,
              restRotationDeg: i * 32 + 95,
            });
            const alpha = Math.max(0, 1 - postD / 1.35);
            return (
              <rect
                key={i}
                x="-9"
                y="-4"
                width="18"
                height="8"
                rx="2"
                fill={i % 3 === 0 ? '#FF7B6B' : '#7C8CA8'}
                opacity={alpha * 0.85}
                transform={`translate(${drop.x.toFixed(1)}, ${drop.y.toFixed(1)}) rotate(${drop.rotationDeg.toFixed(1)})`}
              />
            );
          })}
        </g>
      )}
    </g>
  );
};
