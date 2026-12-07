import React, { useId } from 'react';

/**
 * Bespoke Sabeel Studio v7.1 Character — Modest Arab Wife Silhouette (أم أحمد)
 * 100% Faceless Aniconic Sculpted Character:
 * - Flowing full-length modest Abaya (عباءة متدفقة) with woven volumetric drapery folds
 * - Gracefully draped Hijab / Shayla (حجاب عربي محتشم) framing cranium & shoulders
 * - Zero facial features (no eyes, nose, mouth), zero <feGaussianBlur>
 * - Expressive standing, walking, shrugging, "Aha!" idea, seated-expectant & comic-freeze poses
 */

export type WifeHandGesture = 'relaxed' | 'openUp' | 'pointIdea' | 'cuppedWarm' | 'frozenPalms';

export interface WifePose {
  torsoLean: number; // deg (+ forward in facing direction)
  headTilt: number; // deg (+ down, - up)
  lShoulder: number; // deg from straight down (+ forward)
  lElbow: number; // deg forward bend
  rShoulder: number;
  rElbow: number;
  /** 0 = standing graceful full-length abaya, 1 = seated/kneeling folded gracefully on floor */
  kneel: number;
  /** Subtle shoulder lift for puzzled shrug / startled freeze */
  shoulderLift?: number;
  /** Subtle horizontal walk sway */
  walkPhase?: number;
  lHand?: WifeHandGesture;
  rHand?: WifeHandGesture;
}

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

function lerp(a: number, b: number, t: number): number {
  const c = clamp(t, 0, 1);
  return a + (b - a) * c;
}

function smooth(t: number): number {
  const c = clamp(t, 0, 1);
  return c * c * (3 - 2 * c);
}

export function lerpWifePose(a: WifePose, b: WifePose, t: number): WifePose {
  const c = clamp(t, 0, 1);
  const s = smooth(c);
  const f = smooth(clamp((c - 0.04) / 0.96, 0, 1));
  return {
    torsoLean: lerp(a.torsoLean, b.torsoLean, s),
    headTilt: lerp(a.headTilt, b.headTilt, f),
    lShoulder: lerp(a.lShoulder, b.lShoulder, s),
    lElbow: lerp(a.lElbow, b.lElbow, f),
    rShoulder: lerp(a.rShoulder, b.rShoulder, s),
    rElbow: lerp(a.rElbow, b.rElbow, f),
    kneel: lerp(a.kneel, b.kneel, s),
    shoulderLift: lerp(a.shoulderLift ?? 0, b.shoulderLift ?? 0, s),
    walkPhase: lerp(a.walkPhase ?? 0, b.walkPhase ?? 0, s),
    lHand: c < 0.5 ? (a.lHand ?? 'relaxed') : (b.lHand ?? 'relaxed'),
    rHand: c < 0.5 ? (a.rHand ?? 'relaxed') : (b.rHand ?? 'relaxed'),
  };
}

export const WIFE_POSES = {
  /** Graceful attentive standing, hands folded gently in front */
  listeningStanding: {
    torsoLean: 3,
    headTilt: -2,
    lShoulder: 10,
    lElbow: 54,
    rShoulder: 18,
    rElbow: 64,
    kneel: 0,
    shoulderLift: 0,
    lHand: 'relaxed',
    rHand: 'relaxed',
  } satisfies WifePose,

  /** Warm smiling nod of agreement with welcoming gesture */
  warmAgreement: {
    torsoLean: 7,
    headTilt: 8,
    lShoulder: 18,
    lElbow: 62,
    rShoulder: 36,
    rElbow: 54,
    kneel: 0,
    shoulderLift: 0,
    lHand: 'relaxed',
    rHand: 'cuppedWarm',
  } satisfies WifePose,

  /** Inquisitive slight lean back with curious head tilt */
  curiousTilt: {
    torsoLean: -4,
    headTilt: -10,
    lShoulder: 8,
    lElbow: 46,
    rShoulder: 28,
    rElbow: 92,
    kneel: 0,
    shoulderLift: 2,
    lHand: 'relaxed',
    rHand: 'relaxed',
  } satisfies WifePose,

  /** Expressive bewildered "طب أنا عملت إيه؟!" open-palm shrug */
  puzzledShrug: {
    torsoLean: 5,
    headTilt: -10,
    lShoulder: 28,
    lElbow: 74,
    rShoulder: 60,
    rElbow: 68,
    kneel: 0,
    shoulderLift: 7,
    lHand: 'openUp',
    rHand: 'openUp',
  } satisfies WifePose,

  /** Bright "Aha! I've got a clever plan!" spark pose */
  ahaSpark: {
    torsoLean: 8,
    headTilt: -12,
    lShoulder: 16,
    lElbow: 58,
    rShoulder: 54,
    rElbow: 76,
    kneel: 0,
    shoulderLift: 2,
    lHand: 'relaxed',
    rHand: 'pointIdea',
  } satisfies WifePose,

  /** Seated/kneeling gracefully on rug to his left, leaning eagerly forward in happy anticipation */
  seatedExpectant: {
    torsoLean: 14,
    headTilt: -6,
    lShoulder: 22,
    lElbow: 68,
    rShoulder: 34,
    rElbow: 72,
    kneel: 1,
    shoulderLift: 0,
    lHand: 'cuppedWarm',
    rHand: 'cuppedWarm',
  } satisfies WifePose,

  /** Seated warm joy ("وعليكم السلام يا حبيبي!") leaning in with open welcoming palms */
  seatedDelight: {
    torsoLean: 18,
    headTilt: -12,
    lShoulder: 42,
    lElbow: 62,
    rShoulder: 58,
    rElbow: 56,
    kneel: 1,
    shoulderLift: 2,
    lHand: 'cuppedWarm',
    rHand: 'openUp',
  } satisfies WifePose,

  /** Priceless comedic freeze-recoil when hit with "مساء الخير يا أم أحمد!" */
  frozenShock: {
    torsoLean: -11,
    headTilt: -6,
    lShoulder: 18,
    lElbow: 96,
    rShoulder: 46,
    rElbow: 84,
    kneel: 1,
    shoulderLift: 8,
    lHand: 'frozenPalms',
    rHand: 'frozenPalms',
  } satisfies WifePose,
};

export function buildWifeStepPose(phase: number): WifePose {
  const s = Math.sin(phase);
  return {
    torsoLean: 8 + Math.abs(s) * 2.5,
    headTilt: 4 + Math.cos(phase) * 2,
    lShoulder: 12 - s * 14,
    lElbow: 46 + (0.5 + 0.5 * s) * 14,
    rShoulder: 22 + s * 16,
    rElbow: 52 + (0.5 - 0.5 * s) * 14,
    kneel: 0,
    shoulderLift: 0,
    walkPhase: s,
    lHand: 'relaxed',
    rHand: 'relaxed',
  };
}

export interface ModestWifeSilhouetteProps {
  pose: WifePose;
  x: number;
  groundY: number;
  /** Matched to husband `scale ~ 2.0`; wife renders ~94% natural height proportion */
  scale?: number;
  facing?: 1 | -1;
  abayaColor?: string;
  abayaShadow?: string;
  hijabColor?: string;
  hijabShadow?: string;
  rimHighlight?: string;
  glowColor?: string;
  glowStrength?: number;
  tremor?: number;
  timeSec?: number;
  opacity?: number;
}

const DEG = Math.PI / 180;

export const ModestWifeSilhouette: React.FC<ModestWifeSilhouetteProps> = ({
  pose,
  x,
  groundY,
  scale = 1.96,
  facing = 1,
  abayaColor = '#5B343E',
  abayaShadow = '#2D171E',
  hijabColor = '#E6D2C3',
  hijabShadow = '#B89A88',
  rimHighlight = '#F7DFD0',
  glowColor = '#FFE49C',
  glowStrength = 0.22,
  tremor = 0,
  timeSec = 0,
  opacity = 1,
}) => {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');

  const breath = Math.sin(timeSec * 2.5 + 0.8) * 1.4;
  const microShakeX = tremor > 0.01 ? Math.sin(timeSec * 44) * 2.4 * tremor : 0;
  const microShakeY = tremor > 0.01 ? Math.cos(timeSec * 37) * 1.4 * tremor : 0;

  // Height geometry in local units (ground is y = 0; upward is negative y)
  // Standing height ~ 236u; Seated/kneeling height ~ 158u (aligned nicely with husband's tashahhudKneel!)
  const k = clamp(pose.kneel, 0, 1);
  const pelvisY = lerp(-118, -42, k);
  const torsoLen = 78;
  const leanRad = pose.torsoLean * DEG;
  const shLift = pose.shoulderLift ?? 0;

  const shX = Math.sin(leanRad) * torsoLen;
  const shY = pelvisY - Math.cos(leanRad) * torsoLen - shLift + breath * 0.45;

  const neckLen = 11.5;
  const headR = 19.5;
  const headDeg = pose.torsoLean + pose.headTilt;
  const headRad = headDeg * DEG;
  const neckX = shX + Math.sin(headRad) * neckLen;
  const neckY = shY - Math.cos(headRad) * neckLen;
  const headX = neckX + Math.sin(headRad) * (headR * 0.88);
  const headY = neckY - Math.cos(headRad) * (headR * 0.88);

  const upperArm = 41;
  const foreArm = 39;

  const calcArm = (sx: number, sy: number, shDeg: number, elDeg: number) => {
    const a1 = shDeg * DEG;
    const ex = sx + Math.sin(a1) * upperArm;
    const ey = sy + Math.cos(a1) * upperArm;
    const fDeg = shDeg + elDeg;
    const a2 = fDeg * DEG;
    const hx = ex + Math.sin(a2) * foreArm;
    const hy = ey + Math.cos(a2) * foreArm;
    return { sx, sy, ex, ey, hx, hy, fDeg };
  };

  const lArm = calcArm(shX - 5, shY + 5, pose.lShoulder, pose.lElbow);
  const rArm = calcArm(shX + 4, shY + 4, pose.rShoulder, pose.rElbow);

  const hemSwing = (pose.walkPhase ?? 0) * 10 * (1 - k);
  const drapeFlow = Math.sin(timeSec * 1.9) * 2.8;

  // Flowing Abaya skirt contour (seamless one-piece modest drape from shoulders to floor/folded rug hem)
  const abayaPath =
    k < 0.5
      ? // Standing graceful A-line Abaya flowing cleanly to floor (y = 0)
        [
          `M ${(shX - 18).toFixed(1)} ${(shY + 4).toFixed(1)}`,
          `C ${(shX - 24).toFixed(1)} ${(pelvisY - 22).toFixed(1)}, ${(-36 - hemSwing * 0.4).toFixed(1)} -56, ${(-44 - hemSwing + drapeFlow * 0.4).toFixed(1)} -2`,
          `Q ${(hemSwing * 0.3).toFixed(1)} 4 ${(40 + hemSwing + drapeFlow * 0.3).toFixed(1)} -2`,
          `C ${(30 + hemSwing * 0.4).toFixed(1)} -54, ${(shX + 20).toFixed(1)} ${(pelvisY - 20).toFixed(1)}, ${(shX + 16).toFixed(1)} ${(shY + 5).toFixed(1)}`,
          `Q ${shX.toFixed(1)} ${(shY - 2).toFixed(1)} ${(shX - 18).toFixed(1)} ${(shY + 4).toFixed(1)} Z`,
        ].join(' ')
      : // Seated / kneeling modestly on folded legs with soft draped hem pooled on the floor
        [
          `M ${(shX - 18).toFixed(1)} ${(shY + 4).toFixed(1)}`,
          `C ${(shX - 28).toFixed(1)} ${(pelvisY - 12).toFixed(1)}, -56 -28, -54 -2`,
          `Q 6 6 58 -2`,
          `C 60 -24, 42 -42, ${(shX + 24).toFixed(1)} ${(pelvisY - 14).toFixed(1)}`,
          `C ${(shX + 22).toFixed(1)} ${(pelvisY - 36).toFixed(1)}, ${(shX + 18).toFixed(1)} ${(shY + 12).toFixed(1)}, ${(shX + 15).toFixed(1)} ${(shY + 4).toFixed(1)}`,
          `Q ${shX.toFixed(1)} ${(shY - 2).toFixed(1)} ${(shX - 18).toFixed(1)} ${(shY + 4).toFixed(1)} Z`,
        ].join(' ');

  // Perpendicular-normal sculpted sleeve segment (100% pinch-free & twist-free at EVERY elbow angle!)
  const taperedTube = (x1: number, y1: number, x2: number, y2: number, r1: number, r2: number): string => {
    const dx = x2 - x1;
    const dy = y2 - y1;
    const len = Math.max(0.001, Math.hypot(dx, dy));
    const nx = -dy / len;
    const ny = dx / len;
    return [
      `M ${(x1 + nx * r1).toFixed(1)} ${(y1 + ny * r1).toFixed(1)}`,
      `L ${(x2 + nx * r2).toFixed(1)} ${(y2 + ny * r2).toFixed(1)}`,
      `L ${(x2 - nx * r2).toFixed(1)} ${(y2 - ny * r2).toFixed(1)}`,
      `L ${(x1 - nx * r1).toFixed(1)} ${(y1 - ny * r1).toFixed(1)} Z`,
    ].join(' ');
  };

  // Draped flowing modest Abaya sleeve (guaranteed full volume, zero kinks at any arm pose!)
  const renderSleeveAndHand = (
    arm: { sx: number; sy: number; ex: number; ey: number; hx: number; hy: number; fDeg: number },
    gesture: WifeHandGesture = 'relaxed',
    isBack: boolean
  ) => {
    const sleeveFill = isBack ? abayaShadow : `url(#wf-abaya-${uid})`;
    const handFill = isBack ? '#9C7B6B' : '#C9A996';
    const cuffFill = isBack ? '#806458' : '#E2C4B2';
    const handRot = 90 - arm.fDeg;

    let handD =
      'M -2 -3 C 3 -4.5, 7 -5, 9.5 -3.5 C 12 -2, 15.5 -0.2, 16.5 1.8 C 16.5 3.4, 12.5 4.2, 7.5 3.6 C 3.5 3.6, 0 3.2, -2 2.4 Z';
    if (gesture === 'openUp') {
      handD =
        'M -2 -3.2 C 3 -6, 8 -8.2, 11 -7.6 C 12.2 -6.8, 10 -4, 7.2 -2.8 C 12 -3.4, 17 -4.6, 19.2 -3.6 C 20 -2.2, 17.5 0.5, 13.5 1.4 C 16.8 2, 17.5 3.8, 13 4.2 C 7.5 4.5, 2 3.8, -2 2.6 Z';
    } else if (gesture === 'pointIdea') {
      handD =
        'M -2 -3.2 C 3 -5, 7 -6, 9 -5 L 18 -10.5 C 19.5 -10.6, 20.2 -9, 18.6 -7.6 L 11 -2.4 C 14 -1, 14.5 2.4, 10.5 3.8 C 6 4.6, 1 3.8, -2 2.6 Z';
    } else if (gesture === 'cuppedWarm') {
      handD =
        'M -2 -3.4 C 3 -5, 8 -6.6, 11.5 -6 C 14.8 -5.4, 18.5 -6.2, 19.4 -4.5 C 19.8 -2.2, 16.2 1.8, 11 3.4 C 6 4.4, 1 3.6, -2 2.8 Z';
    } else if (gesture === 'frozenPalms') {
      handD =
        'M -2 -3.4 C 2.5 -6.4, 7 -10, 9.5 -9.6 L 17.5 -6.5 C 19 -5.8, 18.4 -3.6, 13.5 -2 L 19.2 -1.2 C 20.2 -0.2, 19.4 1.6, 13.4 1.6 L 16.5 4.4 C 16.6 5.6, 14.8 6.4, 9 4.4 C 4 4, 0 3.4, -2 2.6 Z';
    }

    return (
      <g>
        {/* Seamless rounded shoulder cap + upper sleeve + smooth elbow joint + tapered forearm sleeve */}
        <circle cx={arm.sx} cy={arm.sy} r="10.2" fill={sleeveFill} />
        <path d={taperedTube(arm.sx, arm.sy, arm.ex, arm.ey, 10.2, 8.2)} fill={sleeveFill} />
        <circle cx={arm.ex} cy={arm.ey} r="8.2" fill={sleeveFill} />
        <path d={taperedTube(arm.ex, arm.ey, arm.hx, arm.hy, 8.2, 5.8)} fill={sleeveFill} />
        {/* Delicate embroidered sleeve cuff */}
        <circle cx={arm.hx} cy={arm.hy} r="5.2" fill={cuffFill} opacity={isBack ? 0.65 : 0.9} />
        {/* Expressive sculpted hand */}
        <g transform={`translate(${arm.hx.toFixed(1)}, ${arm.hy.toFixed(1)}) rotate(${handRot.toFixed(1)}) scale(0.88)`}>
          <path d={handD} fill={handFill} />
        </g>
      </g>
    );
  };

  return (
    <g
      transform={`translate(${(x + microShakeX).toFixed(1)}, ${(groundY + microShakeY).toFixed(1)}) scale(${(facing * scale).toFixed(3)}, ${scale.toFixed(3)})`}
      opacity={opacity}
    >
      <defs>
        <linearGradient id={`wf-abaya-${uid}`} x1="15%" y1="0%" x2="88%" y2="100%">
          <stop offset="0%" stopColor={abayaColor} />
          <stop offset="68%" stopColor={abayaShadow} />
          <stop offset="100%" stopColor="#1A0D12" />
        </linearGradient>
        <linearGradient id={`wf-hijab-${uid}`} x1="20%" y1="0%" x2="85%" y2="100%">
          <stop offset="0%" stopColor={hijabColor} />
          <stop offset="65%" stopColor={hijabShadow} />
          <stop offset="100%" stopColor="#8E7263" />
        </linearGradient>
        <radialGradient id={`wf-aura-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={glowColor} stopOpacity={glowStrength} />
          <stop offset="100%" stopColor={glowColor} stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Soft ambient volumetric aura */}
      {glowStrength > 0.02 && (
        <ellipse cx={shX} cy={pelvisY - 22} rx="88" ry="110" fill={`url(#wf-aura-${uid})`} />
      )}

      {/* Grounded floor contact shadow */}
      <ellipse cx={k > 0.5 ? 4 : 0} cy="2" rx={k > 0.5 ? 64 : 48} ry="9" fill="#090605" opacity="0.46" />

      {/* Back sleeve & arm */}
      {renderSleeveAndHand(lArm, pose.lHand, true)}

      {/* Main flowing modest Abaya garment */}
      <path d={abayaPath} fill={`url(#wf-abaya-${uid})`} />

      {/* Woven vertical drapery folds along the Abaya */}
      {k < 0.5 ? (
        <g opacity="0.16" fill="none" stroke={rimHighlight} strokeLinecap="round">
          <path
            d={`M ${(shX - 5).toFixed(1)} ${(shY + 30).toFixed(1)} Q -10 -70 ${(-16 - hemSwing * 0.4).toFixed(1)} -10`}
            strokeWidth="1.6"
          />
          <path
            d={`M ${(shX + 7).toFixed(1)} ${(shY + 32).toFixed(1)} Q 14 -68 ${(18 + hemSwing * 0.4).toFixed(1)} -10`}
            strokeWidth="1.4"
          />
        </g>
      ) : (
        <g opacity="0.16" fill="none" stroke={rimHighlight} strokeLinecap="round">
          <path d={`M ${(shX - 4).toFixed(1)} ${(shY + 30).toFixed(1)} Q -18 -26 -30 -5`} strokeWidth="1.6" />
          <path d={`M ${(shX + 9).toFixed(1)} ${(shY + 28).toFixed(1)} Q 28 -22 36 -5`} strokeWidth="1.4" />
        </g>
      )}

      {/* Front edge rim highlight hugging the EXACT Abaya contour (never detaches on recoil!) */}
      <path
        d={
          k < 0.5
            ? `M ${(shX + 16).toFixed(1)} ${(shY + 6).toFixed(1)} C ${(shX + 20).toFixed(1)} ${(pelvisY - 20).toFixed(1)}, ${(30 + hemSwing * 0.4).toFixed(1)} -54, ${(39 + hemSwing + drapeFlow * 0.3).toFixed(1)} -3`
            : `M ${(shX + 15).toFixed(1)} ${(shY + 6).toFixed(1)} C ${(shX + 18).toFixed(1)} ${(shY + 12).toFixed(1)}, ${(shX + 22).toFixed(1)} ${(pelvisY - 36).toFixed(1)}, ${(shX + 24).toFixed(1)} ${(pelvisY - 14).toFixed(1)} C 42 -42, 60 -24, 57 -3`
        }
        fill="none"
        stroke={rimHighlight}
        strokeOpacity="0.42"
        strokeWidth="2.0"
        strokeLinecap="round"
      />

      {/* Sculpted Aniconic Head + Draped Hijab / Shayla (ZERO facial features!) */}
      <g transform={`translate(${headX.toFixed(1)}, ${headY.toFixed(1)}) rotate(${headDeg.toFixed(1)})`}>
        {/* Soft draped Hijab chest/shoulder cape (shayla fall over chest & back — modest & graceful) */}
        <path
          d={`M -16 -12 C -26 4, -29 28, -22 48 Q -4 56 14 44 C 20 30, 17 16, 12 8 C 18 -2, 16 -18, 2 -23 C -10 -25, -18 -20, -16 -12 Z`}
          fill={`url(#wf-hijab-${uid})`}
        />
        {/* Inner smooth aniconic blank face oval (ZERO eyes, ZERO nose, ZERO mouth) */}
        <path
          d="M 4 -14 C 13 -13, 18 -6, 17 3 C 16 11, 10 17, 3 17 C -4 16, -7 9, -6 0 C -5 -9, -2 -14, 4 -14 Z"
          fill="#C9A996"
        />
        {/* Outer hijab crown & soft folded wrap around brow and chin */}
        <path
          d="M 5 -22 C 15 -20, 19 -13, 17 -8 C 12 -13, 3 -14, -2 -8 C -7 -1, -6 12, 3 17 C 8 18, 12 16, 14 14 C 11 23, -1 27, -11 22 C -22 15, -24 -4, -15 -16 C -10 -22, -2 -23, 5 -22 Z"
          fill={`url(#wf-hijab-${uid})`}
        />
        {/* Delicate silk fold highlight on hijab crown & chest drape */}
        <path
          d="M 4 -20 C 13 -18, 17 -12, 15 -8"
          fill="none"
          stroke="#FFF5EE"
          strokeOpacity="0.62"
          strokeWidth="1.9"
          strokeLinecap="round"
        />
        <path
          d="M -14 14 Q -4 34 8 42"
          fill="none"
          stroke="#FFF5EE"
          strokeOpacity="0.32"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </g>

      {/* Foreground expressive sleeve & hand */}
      {renderSleeveAndHand(rArm, pose.rHand, false)}
    </g>
  );
};
