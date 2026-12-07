import React, { useId } from 'react';
import {
  FluidCharacter,
  FluidCharacterState,
  Vec2,
  clampVal,
  lerpVal,
  smootherStep,
  solveFluidCharacter,
} from './FluidCharacterRig';

/**
 * Sabeel v7.1 Coupled Janazah Procession & Micro-Animation Engine
 *
 * v7.1 Upgrades:
 * - True volumetric radialGradient halos on the swinging brass lantern, ground light pool & shroud aura (ZERO hard disks!).
 * - Refined shoulder rest & natural forward pole grip (+40*scale) so elbows angle organically and sculpted heads rise
 *   clearly proud beside the carved wooden bier!
 * - Added gently swaying prayer beads (`مسبحة`) carried in Trailing Mourner #2's hands.
 */

export interface ProcessionTelemetry {
  bierMid: Vec2;
  bierTiltDeg: number;
  heroState: FluidCharacterState;
  rearNearState: FluidCharacterState;
  frontPoleRest: Vec2;
  rearPoleRest: Vec2;
}

export function computeProcessionTelemetry(opts: {
  centerX: number;
  groundY: number;
  scale: number;
  facing: -1 | 1;
  walkDistancePx: number;
  strideCycleDist?: number;
  gaitAmp?: number;
  heroHeadTilt?: number;
  rearHeadTilt?: number;
  heroHeartHandBlend?: number;
  frame: number;
}): ProcessionTelemetry {
  const {
    centerX,
    groundY,
    scale,
    facing,
    walkDistancePx,
    strideCycleDist = 114,
    gaitAmp = 1,
    heroHeadTilt = 3,
    rearHeadTilt = 9,
    heroHeartHandBlend = 0,
    frame,
  } = opts;

  const bearerHalfSpan = 132 * scale;
  const frontX = centerX + facing * bearerHalfSpan;
  const rearX = centerX - facing * bearerHalfSpan;
  const baseCycle = walkDistancePx / (strideCycleDist * scale);

  const frontPass1 = solveFluidCharacter({
    x: frontX,
    groundY,
    scale,
    facing,
    cycle: baseCycle,
    strideCycleDist,
    gaitAmp,
    carryLoad: 0.65,
    headTiltOffset: heroHeadTilt,
    nearArmSwing: 0,
    farArmSwing: 0.35 * (1 - heroHeartHandBlend),
    frame,
  });

  const rearPass1 = solveFluidCharacter({
    x: rearX,
    groundY,
    scale: scale * 0.99,
    facing,
    cycle: baseCycle + 0.24,
    strideCycleDist,
    gaitAmp,
    carryLoad: 0.68,
    headTiltOffset: rearHeadTilt,
    nearArmSwing: 0,
    farArmSwing: 0.32,
    frame,
  });

  const frontPoleRest = frontPass1.shoulderRestPad;
  const rearPoleRest = rearPass1.shoulderRestPad;

  const leftSh = facing === -1 ? frontPoleRest : rearPoleRest;
  const rightSh = facing === -1 ? rearPoleRest : frontPoleRest;
  const bierMid: Vec2 = {
    x: (leftSh.x + rightSh.x) * 0.5,
    y: (leftSh.y + rightSh.y) * 0.5,
  };
  const bierTiltDeg = Math.atan2(rightSh.y - leftSh.y, rightSh.x - leftSh.x) * (180 / Math.PI);

  const poleDx = frontPoleRest.x - rearPoleRest.x;
  const poleDy = frontPoleRest.y - rearPoleRest.y;
  const poleLen = Math.hypot(poleDx, poleDy) || 1;
  const poleUx = poleDx / poleLen;
  const poleUy = poleDy / poleLen;

  // Comfortable, strong, natural forward grip along the wooden carrying timber (+41*scale ahead of shoulder)
  const frontGripTarget: Vec2 = {
    x: frontPoleRest.x + poleUx * 41 * scale,
    y: frontPoleRest.y + poleUy * 41 * scale + 1.5 * scale,
  };
  const rearGripTarget: Vec2 = {
    x: rearPoleRest.x + poleUx * 41 * scale,
    y: rearPoleRest.y + poleUy * 41 * scale + 1.5 * scale,
  };

  const heroFarLocalTarget: Vec2 | undefined =
    heroHeartHandBlend > 0.02
      ? {
          x: lerpVal(6, 17, smootherStep(heroHeartHandBlend)),
          y: lerpVal(74, 24, smootherStep(heroHeartHandBlend)),
        }
      : undefined;

  const heroState = solveFluidCharacter({
    x: frontX,
    groundY,
    scale,
    facing,
    cycle: baseCycle,
    strideCycleDist,
    gaitAmp,
    carryLoad: 0.65,
    headTiltOffset: heroHeadTilt,
    nearArmSwing: 0,
    farArmSwing: 0.35 * (1 - heroHeartHandBlend),
    nearHandWorldTarget: frontGripTarget,
    nearHandGesture: 'gripPole',
    nearWristRotOverride: bierTiltDeg * facing,
    farHandLocalTarget: heroFarLocalTarget,
    farHandGesture: heroHeartHandBlend > 0.45 ? 'heartRest' : 'relaxed',
    frame,
  });

  const rearNearState = solveFluidCharacter({
    x: rearX,
    groundY,
    scale: scale * 0.99,
    facing,
    cycle: baseCycle + 0.24,
    strideCycleDist,
    gaitAmp,
    carryLoad: 0.68,
    headTiltOffset: rearHeadTilt,
    nearArmSwing: 0,
    farArmSwing: 0.32,
    nearHandWorldTarget: rearGripTarget,
    nearHandGesture: 'gripPole',
    nearWristRotOverride: bierTiltDeg * facing,
    frame,
  });

  return {
    bierMid,
    bierTiltDeg,
    heroState,
    rearNearState,
    frontPoleRest,
    rearPoleRest,
  };
}

export const CarvedJanazahBier: React.FC<{
  mid: Vec2;
  tiltDeg: number;
  scale: number;
  facing: -1 | 1;
  cycle: number;
  gaitAmp: number;
  frame: number;
  shroudMoonGlow?: number;
  silhouetteMode?: boolean;
  silhouetteColor?: string;
}> = ({
  mid,
  tiltDeg,
  scale,
  facing,
  cycle,
  gaitAmp,
  frame,
  shroudMoonGlow = 0.5,
  silhouetteMode = false,
  silhouetteColor = '#120E0C',
}) => {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');
  const s = scale;

  const poleHalf = 200 * s;
  const boxHalf = 120 * s;
  const railH = 40 * s;

  const walkBeat = cycle * Math.PI * 2;
  const swayAmp = 5.5 + gaitAmp * 7.5;
  const clothRipple = Math.sin(frame * 0.11) * (2.6 + gaitAmp * 2.2) * s;

  const woodMain = silhouetteMode ? silhouetteColor : `url(#jz-wood-${uid})`;
  const woodDark = silhouetteMode ? silhouetteColor : '#1E1510';
  const woodHighlight = silhouetteMode ? silhouetteColor : '#C69666';
  const clothFill = silhouetteMode ? silhouetteColor : `url(#jz-cloth-${uid})`;
  const shroudFill = silhouetteMode ? silhouetteColor : `url(#jz-shroud-${uid})`;

  const headDir = facing;
  const tasselAnchors = [-86, -44, 0, 44, 86];

  return (
    <g transform={`translate(${mid.x.toFixed(1)}, ${mid.y.toFixed(1)}) rotate(${tiltDeg.toFixed(2)})`}>
      {!silhouetteMode && (
        <defs>
          <linearGradient id={`jz-wood-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#634530" />
            <stop offset="44%" stopColor="#372419" />
            <stop offset="100%" stopColor="#1B120C" />
          </linearGradient>
          <linearGradient id={`jz-shroud-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#F0EDE6" />
            <stop offset="56%" stopColor="#C9C4BA" />
            <stop offset="100%" stopColor="#8E8980" />
          </linearGradient>
          <linearGradient id={`jz-cloth-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#2B3736" />
            <stop offset="56%" stopColor="#1D2728" />
            <stop offset="100%" stopColor="#12181A" />
          </linearGradient>
          <radialGradient id={`jz-shroud-aura-${uid}`} cx="50%" cy="55%" r="50%">
            <stop offset="0%" stopColor="#D6E6FA" stopOpacity={0.22 * shroudMoonGlow} />
            <stop offset="60%" stopColor="#9AB6D8" stopOpacity={0.07 * shroudMoonGlow} />
            <stop offset="100%" stopColor="#9AB6D8" stopOpacity="0" />
          </radialGradient>
        </defs>
      )}

      {/* 1. FAR CARRYING POLE */}
      <g opacity={silhouetteMode ? 0.85 : 0.72}>
        <rect
          x={-poleHalf + 8 * s}
          y={-20 * s}
          width={poleHalf * 2 - 16 * s}
          height={9 * s}
          rx={4.5 * s}
          fill={woodDark}
        />
      </g>

      {/* 2. PEACEFUL FACELESS SHROUDED FORM (الكفن) WITH SOFT VOLUMETRIC MOONLIGHT */}
      <g>
        {!silhouetteMode && shroudMoonGlow > 0.05 && (
          <ellipse cx={0} cy={-44 * s} rx={148 * s} ry={58 * s} fill={`url(#jz-shroud-aura-${uid})`} />
        )}
        <g transform={`scale(${headDir}, 1)`}>
          <path
            d={[
              `M ${(-102 * s).toFixed(1)} ${(-14 * s).toFixed(1)}`,
              `C ${(-104 * s).toFixed(1)} ${(-32 * s).toFixed(1)}, ${(-84 * s).toFixed(1)} ${(-40 * s).toFixed(1)}, ${(-56 * s).toFixed(1)} ${(-38 * s).toFixed(1)}`,
              `C ${(-24 * s).toFixed(1)} ${(-40 * s).toFixed(1)}, ${(10 * s).toFixed(1)} ${(-52 * s).toFixed(1)}, ${(44 * s).toFixed(1)} ${(-51 * s).toFixed(1)}`,
              `C ${(62 * s).toFixed(1)} ${(-51 * s).toFixed(1)}, ${(74 * s).toFixed(1)} ${(-60 * s).toFixed(1)}, ${(90 * s).toFixed(1)} ${(-58 * s).toFixed(1)}`,
              `C ${(104 * s).toFixed(1)} ${(-56 * s).toFixed(1)}, ${(110 * s).toFixed(1)} ${(-38 * s).toFixed(1)}, ${(104 * s).toFixed(1)} ${(-14 * s).toFixed(1)}`,
              'Z',
            ].join(' ')}
            fill={shroudFill}
          />
          {!silhouetteMode && (
            <>
              <path
                d={`M ${(-94 * s).toFixed(1)} ${(-30 * s).toFixed(1)} C ${(-68 * s).toFixed(1)} ${(-39 * s).toFixed(1)}, ${(12 * s).toFixed(1)} ${(-52 * s).toFixed(1)}, ${(44 * s).toFixed(1)} ${(-51 * s).toFixed(1)} C ${(62 * s).toFixed(1)} ${(-51 * s).toFixed(1)}, ${(74 * s).toFixed(1)} ${(-60 * s).toFixed(1)}, ${(90 * s).toFixed(1)} ${(-57 * s).toFixed(1)}`}
                fill="none"
                stroke="#F7FAFF"
                strokeOpacity={0.55 + shroudMoonGlow * 0.25}
                strokeWidth={2.4 * s}
                strokeLinecap="round"
              />
              {[-64, -12, 46].map((bx, bi) => (
                <path
                  key={bi}
                  d={`M ${(bx * s).toFixed(1)} ${(-46 * s).toFixed(1)} Q ${((bx - 4) * s).toFixed(1)} ${(-30 * s).toFixed(1)} ${((bx + 2) * s).toFixed(1)} ${(-16 * s).toFixed(1)}`}
                  fill="none"
                  stroke="rgba(75, 72, 68, 0.34)"
                  strokeWidth={2.1 * s}
                  strokeLinecap="round"
                />
              ))}
            </>
          )}
        </g>
      </g>

      {/* 3. DRAPED FUNERAL CLOTH WITH PURE GEOMETRIC TRIM & 5 SWINGING PENDULUM TASSELS */}
      <g>
        <path
          d={[
            `M ${(-96 * s).toFixed(1)} ${(-36 * s).toFixed(1)}`,
            `Q 0 ${(-50 * s).toFixed(1)} ${(96 * s).toFixed(1)} ${(-36 * s).toFixed(1)}`,
            `L ${(98 * s).toFixed(1)} ${(15 * s + clothRipple * 0.6).toFixed(1)}`,
            `Q ${(48 * s).toFixed(1)} ${(24 * s - clothRipple).toFixed(1)} 0 ${(17 * s + clothRipple * 0.7).toFixed(1)}`,
            `Q ${(-48 * s).toFixed(1)} ${(24 * s + clothRipple).toFixed(1)} ${(-98 * s).toFixed(1)} ${(15 * s - clothRipple * 0.6).toFixed(1)}`,
            'Z',
          ].join(' ')}
          fill={clothFill}
        />

        {!silhouetteMode && (
          <g>
            <path
              d={`M ${(-94 * s).toFixed(1)} ${(9 * s - clothRipple * 0.5).toFixed(1)} Q ${(-48 * s).toFixed(1)} ${(17 * s + clothRipple).toFixed(1)} 0 ${(11 * s + clothRipple * 0.6).toFixed(1)} Q ${(48 * s).toFixed(1)} ${(17 * s - clothRipple).toFixed(1)} ${(94 * s).toFixed(1)} ${(9 * s + clothRipple * 0.5).toFixed(1)}`}
              fill="none"
              stroke="#D2A368"
              strokeOpacity={0.68}
              strokeWidth={2.2 * s}
              strokeLinecap="round"
            />
            {[-64, -32, 0, 32, 64].map((dx, i) => (
              <polygon
                key={i}
                points={`${dx * s},${-13 * s} ${(dx + 6) * s},${-7 * s} ${dx * s},${-1 * s} ${(dx - 6) * s},${-7 * s}`}
                fill="none"
                stroke="#D8AC70"
                strokeOpacity={0.36}
                strokeWidth={1.4 * s}
              />
            ))}
          </g>
        )}

        {tasselAnchors.map((tx, idx) => {
          const anchorY = 16 * s + (idx % 2 === 0 ? clothRipple * 0.4 : -clothRipple * 0.5);
          const swingDeg =
            -tiltDeg * 2.1 +
            Math.sin(walkBeat * 2 - idx * 0.42) * swayAmp +
            Math.sin(frame * 0.08 + idx * 1.1) * 2.8;
          const tasselLen = 20 * s;
          return (
            <g
              key={idx}
              transform={`translate(${(tx * s).toFixed(1)}, ${anchorY.toFixed(1)}) rotate(${swingDeg.toFixed(1)})`}
            >
              <line
                x1={0}
                y1={0}
                x2={0}
                y2={tasselLen * 0.55}
                stroke={silhouetteMode ? silhouetteColor : '#D2A368'}
                strokeWidth={1.8 * s}
                strokeLinecap="round"
              />
              <path
                d={`M 0 ${(tasselLen * 0.48).toFixed(1)} L ${(-3.8 * s).toFixed(1)} ${tasselLen.toFixed(1)} Q 0 ${(tasselLen + 2.5 * s).toFixed(1)} ${(3.8 * s).toFixed(1)} ${tasselLen.toFixed(1)} Z`}
                fill={silhouetteMode ? silhouetteColor : '#BD8C52'}
              />
            </g>
          );
        })}
      </g>

      {/* 4. CARVED WOODEN BIER LATTICE RAILINGS & HEAD/FOOT POSTS */}
      <g>
        <rect x={-boxHalf} y={-railH - 2 * s} width={boxHalf * 2} height={6.5 * s} rx={3 * s} fill={woodMain} />
        {!silhouetteMode && (
          <line
            x1={-boxHalf + 4 * s}
            y1={-railH - 0.5 * s}
            x2={boxHalf - 4 * s}
            y2={-railH - 0.5 * s}
            stroke={woodHighlight}
            strokeOpacity={0.5}
            strokeWidth={1.4 * s}
          />
        )}

        {[-94, -70, -47, -23.5, 0, 23.5, 47, 70, 94].map((sx, idx) => (
          <rect
            key={idx}
            x={(sx - 2.6) * s}
            y={-railH + 2 * s}
            width={5.2 * s}
            height={railH - 6 * s}
            rx={1.5 * s}
            fill={woodMain}
            opacity={0.94}
          />
        ))}

        {[-boxHalf, boxHalf - 9 * s].map((px, pi) => (
          <g key={pi}>
            <rect x={px} y={-railH - 14 * s} width={9 * s} height={railH + 18 * s} rx={2.5 * s} fill={woodMain} />
            <circle cx={px + 4.5 * s} cy={-railH - 17 * s} r={5.4 * s} fill={woodMain} />
            {!silhouetteMode && (
              <circle cx={px + 4.5 * s} cy={-railH - 17 * s} r={2.2 * s} fill={woodHighlight} opacity={0.55} />
            )}
          </g>
        ))}
      </g>

      {/* 5. NEAR FOREGROUND WOODEN CARRYING POLE */}
      <g>
        {!silhouetteMode && (
          <rect
            x={-poleHalf + 8 * s}
            y={3 * s}
            width={poleHalf * 2 - 16 * s}
            height={6 * s}
            rx={3 * s}
            fill="rgba(0, 0, 0, 0.45)"
          />
        )}
        <rect x={-poleHalf} y={-7.0 * s} width={poleHalf * 2} height={13.0 * s} rx={6.5 * s} fill={woodMain} />
        <circle cx={-poleHalf + 3 * s} cy={-0.5 * s} r={7.2 * s} fill={woodMain} />
        <circle cx={poleHalf - 3 * s} cy={-0.5 * s} r={7.2 * s} fill={woodMain} />
        {!silhouetteMode && (
          <>
            <line
              x1={-poleHalf + 10 * s}
              y1={-4.8 * s}
              x2={poleHalf - 10 * s}
              y2={-4.8 * s}
              stroke={woodHighlight}
              strokeOpacity={0.64}
              strokeWidth={1.9 * s}
              strokeLinecap="round"
            />
            {[-132, 132].map((bx, bi) => (
              <rect
                key={bi}
                x={(bx - 4) * s}
                y={-7.4 * s}
                width={8 * s}
                height={13.8 * s}
                rx={1.5 * s}
                fill="#966A3E"
                opacity={0.78}
              />
            ))}
          </>
        )}
      </g>
    </g>
  );
};

export const FootstepDustWisps: React.FC<{
  ankles: { pos: Vec2; toeOff: number; seed: number }[];
  groundY: number;
  facing: -1 | 1;
  scale: number;
  color?: string;
}> = ({ ankles, groundY, facing, scale, color = 'rgba(218, 198, 174, 0.34)' }) => {
  const dirBack = -facing;
  return (
    <g>
      {ankles.map((a, idx) => {
        if (a.toeOff <= 0.12) return null;
        return [0, 1, 2].map((p) => {
          const drift = (1 - a.toeOff) * (18 + p * 14) * scale;
          const lift = (1 - a.toeOff * 0.55) * (7 + p * 8) * scale;
          const r = (4.5 + p * 3.4) * scale * (0.65 + (1 - a.toeOff) * 0.55);
          const cx = a.pos.x + dirBack * (10 * scale + drift + p * 8 * scale);
          const cy = groundY - lift - p * 3 * scale;
          const op = clampVal(a.toeOff * (0.62 - p * 0.14), 0, 0.55);
          return <circle key={`${idx}-${p}`} cx={cx} cy={cy} r={r} fill={color} opacity={op} />;
        });
      })}
    </g>
  );
};

export const LivingBreathMist: React.FC<{
  head: Vec2;
  facing: -1 | 1;
  scale: number;
  frame: number;
  intensity?: number;
}> = ({ head, facing, scale, frame, intensity = 1 }) => {
  if (intensity <= 0.05) return null;
  const breathU = (frame % 138) / 138;
  if (breathU < 0.18 || breathU > 0.78) return null;
  const p = (breathU - 0.18) / 0.6;
  const fade = Math.sin(p * Math.PI) * 0.44 * intensity;

  const startX = head.x + facing * 17 * scale;
  const startY = head.y + 7 * scale;

  return (
    <g opacity={fade}>
      {[0, 1, 2].map((i) => {
        const t = clampVal(p - i * 0.12, 0, 1);
        if (t <= 0) return null;
        const cx = startX + facing * (t * 48 + i * 9) * scale;
        const cy = startY - t * (36 + i * 10) * scale + Math.sin(t * 6 + i) * 4 * scale;
        const r = (5 + t * 14 + i * 3) * scale;
        return (
          <circle
            key={i}
            cx={cx}
            cy={cy}
            r={r}
            fill="#FFF3DC"
            opacity={(1 - t) * (0.55 - i * 0.12)}
          />
        );
      })}
    </g>
  );
};

export const GroundStoneTrack: React.FC<{
  groundY: number;
  walkDistancePx: number;
  facing: -1 | 1;
  tint?: string;
  highlight?: string;
  opacity?: number;
}> = ({
  groundY,
  walkDistancePx,
  facing,
  tint = 'rgba(20, 15, 12, 0.55)',
  highlight = 'rgba(224, 192, 152, 0.22)',
  opacity = 1,
}) => {
  const span = 1440;
  const shift = -facing * walkDistancePx;

  return (
    <g opacity={opacity}>
      <line x1={-120} y1={groundY + 2} x2={1200} y2={groundY + 2} stroke={highlight} strokeWidth={2} />
      <rect x={-120} y={groundY + 2} width={1320} height={460} fill={tint} opacity={0.42} />

      {Array.from({ length: 18 }).map((_, i) => {
        const rawX = i * 80 + shift;
        const x = (((rawX % span) + span) % span) - 180;
        const w = 36 + (i % 4) * 14;
        const yOff = (i % 3) * 18 + 8;
        return (
          <g key={i}>
            <ellipse
              cx={x}
              cy={groundY + yOff}
              rx={w * 0.5}
              ry={3.2 + (i % 2) * 1.4}
              fill="rgba(0, 0, 0, 0.32)"
            />
            <line
              x1={x - w * 0.42}
              y1={groundY + yOff - 1.5}
              x2={x + w * 0.42}
              y2={groundY + yOff - 1.5}
              stroke={highlight}
              strokeWidth={1.6}
              strokeLinecap="round"
              opacity={0.7 - (i % 3) * 0.16}
            />
          </g>
        );
      })}
    </g>
  );
};

export interface JanazahProcessionProps {
  centerX: number;
  groundY: number;
  scale: number;
  facing?: -1 | 1;
  walkDistancePx: number;
  strideCycleDist?: number;
  gaitAmp?: number;
  heroHeadTilt?: number;
  rearHeadTilt?: number;
  heroHeartGlow?: number;
  heroHeartHandBlend?: number;
  showBreathMist?: boolean;
  showTrailingMourners?: boolean;
  shroudMoonGlow?: number;
  silhouetteMode?: boolean;
  silhouetteColor?: string;
  opacity?: number;
  frame: number;
}

export const JanazahProcessionRig: React.FC<JanazahProcessionProps> = ({
  centerX,
  groundY,
  scale,
  facing = -1,
  walkDistancePx,
  strideCycleDist = 114,
  gaitAmp = 1,
  heroHeadTilt = 3,
  rearHeadTilt = 9,
  heroHeartGlow = 0.25,
  heroHeartHandBlend = 0,
  showBreathMist = true,
  showTrailingMourners = true,
  shroudMoonGlow = 0.5,
  silhouetteMode = false,
  silhouetteColor = '#120E0C',
  opacity = 1,
  frame,
}) => {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');

  if (opacity <= 0.01) return null;

  const telemetry = computeProcessionTelemetry({
    centerX,
    groundY,
    scale,
    facing,
    walkDistancePx,
    strideCycleDist,
    gaitAmp,
    heroHeadTilt,
    rearHeadTilt,
    heroHeartHandBlend,
    frame,
  });

  const { bierMid, bierTiltDeg, heroState, rearNearState } = telemetry;
  const baseCycle = walkDistancePx / (strideCycleDist * scale);
  const bearerHalfSpan = 132 * scale;

  const farScale = scale * 0.9;
  const farGroundY = groundY - 22 * scale;
  const farCycle = walkDistancePx / (strideCycleDist * farScale);

  const frontFarX = centerX + facing * (bearerHalfSpan - 14 * scale);
  const rearFarX = centerX - facing * (bearerHalfSpan + 14 * scale);

  const frontFarState = solveFluidCharacter({
    x: frontFarX,
    groundY: farGroundY,
    scale: farScale,
    facing,
    cycle: farCycle + 0.51,
    strideCycleDist,
    gaitAmp,
    carryLoad: 0.66,
    headTiltOffset: 8,
    nearHandLocalTarget: { x: 32, y: -10 },
    nearHandGesture: 'gripPole',
    farArmSwing: 0.28,
    frame,
  });

  const rearFarState = solveFluidCharacter({
    x: rearFarX,
    groundY: farGroundY,
    scale: farScale,
    facing,
    cycle: farCycle + 0.75,
    strideCycleDist,
    gaitAmp,
    carryLoad: 0.7,
    headTiltOffset: 11,
    nearHandLocalTarget: { x: 32, y: -10 },
    nearHandGesture: 'gripPole',
    farArmSwing: 0.28,
    frame,
  });

  const mourner1X = centerX - facing * (284 * scale);
  const mourner1Scale = scale * 0.95;
  const mourner1Cycle = walkDistancePx / (strideCycleDist * mourner1Scale) + 0.38;
  const mourner1State = showTrailingMourners
    ? solveFluidCharacter({
        x: mourner1X,
        groundY: groundY - 6 * scale,
        scale: mourner1Scale,
        facing,
        cycle: mourner1Cycle,
        strideCycleDist,
        gaitAmp,
        carryLoad: 0.15,
        torsoLeanOffset: 4,
        headTiltOffset: 13,
        nearHandLocalTarget: { x: 46, y: 26 },
        nearHandGesture: 'holdLantern',
        farArmSwing: 0.45,
        frame,
      })
    : null;

  const mourner2X = centerX - facing * (394 * scale);
  const mourner2Scale = scale * 0.87;
  const mourner2Cycle = walkDistancePx / (strideCycleDist * mourner2Scale) + 0.12;
  const mourner2State = showTrailingMourners
    ? solveFluidCharacter({
        x: mourner2X,
        groundY: groundY - 18 * scale,
        scale: mourner2Scale,
        facing,
        cycle: mourner2Cycle,
        strideCycleDist,
        gaitAmp,
        carryLoad: 0.1,
        torsoLeanOffset: 6,
        headTiltOffset: 15,
        nearHandLocalTarget: { x: 24, y: 40 },
        farHandLocalTarget: { x: 22, y: 42 },
        nearHandGesture: 'heartRest',
        farHandGesture: 'relaxed',
        frame,
      })
    : null;

  const lanternSwingDeg =
    Math.sin(mourner1Cycle * Math.PI * 2 - 0.7) * (12 * gaitAmp) + Math.sin(frame * 0.09) * 2.5;
  const lanternFlicker = 0.88 + 0.12 * Math.sin(frame * 0.37) * Math.cos(frame * 0.23);
  const beadsSwingDeg = Math.sin(mourner2Cycle * Math.PI * 2 - 0.5) * (9 * gaitAmp);

  const farBodyColor = silhouetteMode ? silhouetteColor : '#5E534B';
  const farBackColor = silhouetteMode ? silhouetteColor : '#3E3631';
  const rearNearColor = silhouetteMode ? silhouetteColor : '#C7B8A8';
  const rearNearBack = silhouetteMode ? silhouetteColor : '#7E7166';
  const heroColor = silhouetteMode ? silhouetteColor : '#FFF6E8';
  const heroBack = silhouetteMode ? silhouetteColor : '#B8A28C';

  return (
    <g opacity={opacity}>
      {!silhouetteMode && (
        <defs>
          <radialGradient id={`jp-lantern-halo-${uid}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFE8A8" stopOpacity={0.48 * lanternFlicker} />
            <stop offset="42%" stopColor="#E6A955" stopOpacity={0.2 * lanternFlicker} />
            <stop offset="100%" stopColor="#E6A955" stopOpacity="0" />
          </radialGradient>
          <radialGradient id={`jp-lantern-ground-${uid}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFD284" stopOpacity={0.34 * lanternFlicker} />
            <stop offset="60%" stopColor="#C98A42" stopOpacity={0.12 * lanternFlicker} />
            <stop offset="100%" stopColor="#C98A42" stopOpacity="0" />
          </radialGradient>
        </defs>
      )}

      {/* === LAYER 1: FAR DEPTH PALLBEARERS & TRAILING MOURNER #2 WITH SWAYING PRAYER BEADS === */}
      {mourner2State && (
        <g>
          <FluidCharacter
            state={mourner2State}
            color={silhouetteMode ? silhouetteColor : '#786B60'}
            backColor={silhouetteMode ? silhouetteColor : '#4F463F'}
            rimHighlight={silhouetteMode ? silhouetteColor : '#C8B092'}
            showTailoredTunic
            showCloak={!silhouetteMode}
            cloakColor="#2C241E"
            showShadow={!silhouetteMode}
            opacity={silhouetteMode ? 0.72 : 0.84}
            frame={frame}
          />
          {!silhouetteMode && (
            <g
              transform={`translate(${mourner2State.nearHand.x.toFixed(1)}, ${mourner2State.nearHand.y.toFixed(1)}) rotate(${beadsSwingDeg.toFixed(1)})`}
              opacity={0.78}
            >
              <path
                d={`M -3 0 Q -6 ${(16 * scale).toFixed(1)} 0 ${(24 * scale).toFixed(1)} Q 6 ${(16 * scale).toFixed(1)} 3 0`}
                fill="none"
                stroke="#C9A272"
                strokeWidth={1.6 * scale}
                strokeDasharray={`${2.2 * scale} ${2.2 * scale}`}
              />
            </g>
          )}
        </g>
      )}

      <FluidCharacter
        state={rearFarState}
        color={farBodyColor}
        backColor={farBackColor}
        rimHighlight={silhouetteMode ? silhouetteColor : '#9E8C7A'}
        showTailoredTunic
        showShadow={!silhouetteMode}
        opacity={silhouetteMode ? 0.78 : 0.86}
        frame={frame}
      />
      <FluidCharacter
        state={frontFarState}
        color={farBodyColor}
        backColor={farBackColor}
        rimHighlight={silhouetteMode ? silhouetteColor : '#A89480'}
        showTailoredTunic
        showShadow={!silhouetteMode}
        opacity={silhouetteMode ? 0.78 : 0.88}
        frame={frame}
      />

      {/* === LAYER 2: NEAR PALLBEARERS CORE BODIES === */}
      <FluidCharacter
        state={rearNearState}
        color={rearNearColor}
        backColor={rearNearBack}
        rimHighlight={silhouetteMode ? silhouetteColor : '#EFE0CE'}
        showTailoredTunic
        showCloak={!silhouetteMode}
        cloakColor="#382C23"
        showShadow={!silhouetteMode}
        renderPart="bodyBehindPole"
        frame={frame}
      />

      <FluidCharacter
        state={heroState}
        color={heroColor}
        backColor={heroBack}
        glowColor="#FFE49C"
        rimHighlight={silhouetteMode ? silhouetteColor : '#FFFFFF'}
        showTailoredTunic
        showScarf={!silhouetteMode}
        scarfColor="#D69250"
        scarfLength={96}
        scarfWind={0.9}
        showCloak={!silhouetteMode}
        cloakColor="#3B271B"
        innerHeartGlow={silhouetteMode ? 0 : heroHeartGlow}
        showShadow={!silhouetteMode}
        renderPart="bodyBehindPole"
        frame={frame}
      />

      {/* === LAYER 3: CARVED WOODEN JANAZAH BIER, SHROUD, DRAPED CLOTH & 5 PENDULUM TASSELS === */}
      <CarvedJanazahBier
        mid={bierMid}
        tiltDeg={bierTiltDeg}
        scale={scale}
        facing={facing}
        cycle={baseCycle}
        gaitAmp={gaitAmp}
        frame={frame}
        shroudMoonGlow={shroudMoonGlow}
        silhouetteMode={silhouetteMode}
        silhouetteColor={silhouetteColor}
      />

      {/* === LAYER 4: NEAR PALLBEARERS GRIPPING FOREGROUND ARMS & FINGERS WRAPPING OVER WOODEN POLE! === */}
      <FluidCharacter
        state={rearNearState}
        color={rearNearColor}
        backColor={rearNearBack}
        rimHighlight={silhouetteMode ? silhouetteColor : '#EFE0CE'}
        showTailoredTunic
        renderPart="nearArmOverPole"
        frame={frame}
      />
      <FluidCharacter
        state={heroState}
        color={heroColor}
        backColor={heroBack}
        rimHighlight={silhouetteMode ? silhouetteColor : '#FFFFFF'}
        showTailoredTunic
        renderPart="nearArmOverPole"
        frame={frame}
      />

      {/* === LAYER 5: TRAILING MOURNER #1 WITH PHYSICALLY SWINGING VOLUMETRIC BRASS LANTERN === */}
      {mourner1State && (
        <g>
          {!silhouetteMode && (
            <ellipse
              cx={mourner1State.nearHand.x}
              cy={groundY + 6 * scale}
              rx={132 * scale * lanternFlicker}
              ry={28 * scale}
              fill={`url(#jp-lantern-ground-${uid})`}
            />
          )}

          <FluidCharacter
            state={mourner1State}
            color={silhouetteMode ? silhouetteColor : '#B3A18F'}
            backColor={silhouetteMode ? silhouetteColor : '#6E6157'}
            rimHighlight={silhouetteMode ? silhouetteColor : '#F7DCAC'}
            showTailoredTunic
            showCloak={!silhouetteMode}
            cloakColor="#31261E"
            showShadow={!silhouetteMode}
            frame={frame}
          />

          <g
            transform={`translate(${mourner1State.nearHand.x.toFixed(1)}, ${(mourner1State.nearHand.y + 4 * scale).toFixed(1)}) rotate(${lanternSwingDeg.toFixed(1)})`}
          >
            {!silhouetteMode && (
              <circle
                cx={0}
                cy={26 * scale}
                r={86 * scale * lanternFlicker}
                fill={`url(#jp-lantern-halo-${uid})`}
              />
            )}
            <line
              x1={0}
              y1={0}
              x2={0}
              y2={14 * scale}
              stroke={silhouetteMode ? silhouetteColor : '#C99860'}
              strokeWidth={2 * scale}
            />
            <path
              d={`M ${(-9 * scale).toFixed(1)} ${(16 * scale).toFixed(1)} Q 0 ${(9 * scale).toFixed(1)} ${(9 * scale).toFixed(1)} ${(16 * scale).toFixed(1)} Z`}
              fill={silhouetteMode ? silhouetteColor : '#3A281A'}
            />
            <polygon
              points={`${-8 * scale},${16 * scale} ${8 * scale},${16 * scale} ${6.5 * scale},${36 * scale} ${-6.5 * scale},${36 * scale}`}
              fill={silhouetteMode ? silhouetteColor : '#FFE5A3'}
              fillOpacity={silhouetteMode ? 1 : 0.9 * lanternFlicker}
              stroke={silhouetteMode ? silhouetteColor : '#4A3422'}
              strokeWidth={2 * scale}
            />
            {!silhouetteMode && (
              <>
                <ellipse
                  cx={0}
                  cy={26 * scale}
                  rx={3.2 * scale}
                  ry={5.8 * scale * lanternFlicker}
                  fill="#FFFDF5"
                />
                <line
                  x1={0}
                  y1={16 * scale}
                  x2={0}
                  y2={36 * scale}
                  stroke="#4A3422"
                  strokeWidth={1.6 * scale}
                />
              </>
            )}
            <path
              d={`M ${(-8 * scale).toFixed(1)} ${(36 * scale).toFixed(1)} L ${(8 * scale).toFixed(1)} ${(36 * scale).toFixed(1)} L 0 ${(43 * scale).toFixed(1)} Z`}
              fill={silhouetteMode ? silhouetteColor : '#3A281A'}
            />
          </g>
        </g>
      )}

      {/* === LAYER 6: TACTILE PER-FOOTSTEP DUST WISPS & HERO LIVING BREATH MIST === */}
      {!silhouetteMode && (
        <>
          <FootstepDustWisps
            ankles={[
              { pos: heroState.nearAnkle, toeOff: heroState.nearToeOff, seed: 1 },
              { pos: heroState.farAnkle, toeOff: heroState.farToeOff, seed: 2 },
              { pos: rearNearState.nearAnkle, toeOff: rearNearState.nearToeOff, seed: 3 },
              { pos: rearNearState.farAnkle, toeOff: rearNearState.farToeOff, seed: 4 },
            ]}
            groundY={groundY}
            facing={facing}
            scale={scale}
          />
          {showBreathMist && (
            <LivingBreathMist
              head={heroState.head}
              facing={facing}
              scale={scale}
              frame={frame}
              intensity={0.95}
            />
          )}
        </>
      )}
    </g>
  );
};
