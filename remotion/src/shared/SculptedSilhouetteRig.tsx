import React, { useId } from 'react';
import {
  MOOD_LIGHTING_PRESETS,
  THOBE_PALETTES,
  type ThobePreset,
  type VocalMoodLighting,
} from './brandTheme';

/**
 * Sabeel v8.0 Minimalist Cinematic — Authentic Arabic Thobe Character & Biomechanical Acting Engine
 *
 * Major v8.0 Studio Upgrades:
 * 1. Soft Scene-Lit Ground Shadow (`SoftGroundShadow`): Radial Gradient + Gaussian Blur tinted by scene mood
 *    (eliminates hard black circles under feet forever!).
 * 2. Spatial Logic Multi-Angle Views (`viewAngle`: `'side' | 'threeQuarter' | 'front'`) + Clear Head Turn (`headYaw: -1..+1`):
 *    - `'front'` renders symmetrical shoulders, centered collar/placket, hands resting on both thighs in Tashahhud,
 *      and unmistakable smooth left/right head turning (`headYaw`).
 *    - `'threeQuarter'` provides clear 3/4 depth with smooth head turning.
 *    - `'side'` preserves 100% pixel compatibility with archived v5/v6/v7 projects + supports head turns.
 * 3. Pose Discipline (42 biomechanically verified poses) + True 3.5%–4.8% Walk Cycle Vertical Bobbing.
 * 4. Authentic Full-Length Tailored Arabic Thobe (ZERO Superman cape, 100% faceless aniconic).
 */

export type HeadwearStyle = 'none' | 'taqiyah' | 'ghutra';
export type GarmentMode = 'thobe' | 'legacy';
export type CharacterViewAngle = 'side' | 'threeQuarter' | 'front' | 'back';

export type HandGesture =
  | 'relaxed'
  | 'duaCup'
  | 'openSpread'
  | 'heartRest'
  | 'fist'
  | 'floorFlat';

export interface V3Pose {
  torsoLean: number;
  spineCurve: number;
  headTilt: number;
  lShoulder: number;
  lElbow: number;
  rShoulder: number;
  rElbow: number;
  lHip: number;
  lKnee: number;
  rHip: number;
  rKnee: number;
  /** Vertical pelvis lowering in local units for kneeling/sitting/prostrating postures */
  pelvisDrop?: number;
  /** Expressive articulated hand silhouettes */
  lHandGesture?: HandGesture;
  rHandGesture?: HandGesture;
  /** Optional subtle wrist pitch offset in degrees */
  lWristPitch?: number;
  rWristPitch?: number;
  /** v8.0 Clear horizontal head turn (`-1` = full look LEFT, `0` = straight ahead, `+1` = full look RIGHT) */
  headYaw?: number;
}

export interface Vec2 {
  x: number;
  y: number;
}

export interface V3Joints {
  pelvis: Vec2;
  midSpine: Vec2;
  chest: Vec2;
  shoulder: Vec2;
  lShoulderJoint: Vec2;
  rShoulderJoint: Vec2;
  neck: Vec2;
  head: Vec2;
  headAngleDeg: number;
  lElbow: Vec2;
  lHand: Vec2;
  lForearmDeg: number;
  rElbow: Vec2;
  rHand: Vec2;
  rForearmDeg: number;
  lHipJoint: Vec2;
  lKnee: Vec2;
  lAnkle: Vec2;
  lFoot: Vec2;
  lShinDeg: number;
  lFootDeg: number;
  rHipJoint: Vec2;
  rKnee: Vec2;
  rAnkle: Vec2;
  rFoot: Vec2;
  rShinDeg: number;
  rFootDeg: number;
  lowestY: number;
}

const SEG = {
  torso: 87,
  neck: 13.5,
  headR: 21.5,
  upperArm: 47,
  foreArm: 44,
  thigh: 60,
  shin: 58,
  foot: 22,
};

const DEG = Math.PI / 180;

export function v3Lerp(a: number, b: number, t: number): number {
  const c = Math.max(0, Math.min(1, t));
  return a + (b - a) * c;
}

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

function smoothStep(t: number): number {
  const c = clamp(t, 0, 1);
  return c * c * (3 - 2 * c);
}

/**
 * Biomechanical pose interpolation with subtle spine-to-extremity follow-through
 * so torso leads slightly ahead of forearms & head, avoiding stiff robotic tweening.
 */
export function lerpV3Pose(a: V3Pose, b: V3Pose, t: number): V3Pose {
  const c = clamp(t, 0, 1);
  const coreT = smoothStep(clamp(c * 1.06, 0, 1));
  const limbT = smoothStep(c);
  const followT = smoothStep(clamp((c - 0.04) / 0.96, 0, 1));

  // Subtle weight-shift dip during major level changes (standing <-> kneeling/sujood)
  const dropA = a.pelvisDrop ?? 0;
  const dropB = b.pelvisDrop ?? 0;
  const anticipationDip = Math.abs(dropB - dropA) > 20 ? Math.sin(c * Math.PI) * 3.5 : 0;

  return {
    torsoLean: v3Lerp(a.torsoLean, b.torsoLean, coreT),
    spineCurve: v3Lerp(a.spineCurve, b.spineCurve, coreT),
    headTilt: v3Lerp(a.headTilt, b.headTilt, followT),
    lShoulder: v3Lerp(a.lShoulder, b.lShoulder, limbT),
    lElbow: v3Lerp(a.lElbow, b.lElbow, followT),
    rShoulder: v3Lerp(a.rShoulder, b.rShoulder, limbT),
    rElbow: v3Lerp(a.rElbow, b.rElbow, followT),
    lHip: v3Lerp(a.lHip, b.lHip, coreT),
    lKnee: v3Lerp(a.lKnee, b.lKnee, limbT),
    rHip: v3Lerp(a.rHip, b.rHip, coreT),
    rKnee: v3Lerp(a.rKnee, b.rKnee, limbT),
    pelvisDrop: v3Lerp(dropA, dropB, coreT) + anticipationDip,
    lHandGesture: c < 0.5 ? (a.lHandGesture ?? 'relaxed') : (b.lHandGesture ?? 'relaxed'),
    rHandGesture: c < 0.5 ? (a.rHandGesture ?? 'relaxed') : (b.rHandGesture ?? 'relaxed'),
    lWristPitch: v3Lerp(a.lWristPitch ?? 0, b.lWristPitch ?? 0, followT),
    rWristPitch: v3Lerp(a.rWristPitch ?? 0, b.rWristPitch ?? 0, followT),
    headYaw: v3Lerp(a.headYaw ?? 0, b.headYaw ?? 0, followT),
  };
}

export function computeV3Joints(
  pose: V3Pose,
  x: number,
  y: number,
  scale = 1,
  facing: 1 | -1 = 1
): V3Joints {
  const pDrop = pose.pelvisDrop ?? 0;
  const toW = (lx: number, ly: number): Vec2 => ({
    x: x + lx * scale * facing,
    y: y + (ly + pDrop) * scale,
  });

  const leanR = pose.torsoLean * DEG;
  const shX = Math.sin(leanR) * SEG.torso;
  const shY = -Math.cos(leanR) * SEG.torso;

  // 3/4-perspective anatomical shoulder & hip breadth separation
  // Collapses hip separation smoothly when bending forward so rear hip NEVER protrudes past modest garment!
  const uprightFactor = Math.max(0, Math.cos(leanR));
  const shoulderBreadth = Math.max(0.25, Math.abs(Math.cos(leanR)));
  const lShLocalX = shX - 5.5 * shoulderBreadth;
  const lShLocalY = shY + 1.5;
  const rShLocalX = shX + 3.5 * shoulderBreadth;
  const rShLocalY = shY + 1.0;

  const lHipLocalX = -2.4 * uprightFactor;
  const rHipLocalX = 2.4 * uprightFactor;

  const perpX = -Math.cos(leanR);
  const perpY = -Math.sin(leanR);
  const midX = shX * 0.5 + perpX * pose.spineCurve;
  const midY = shY * 0.5 + perpY * pose.spineCurve;
  const chestX = shX * 0.72 + perpX * (pose.spineCurve * 0.45) + 3.5 * Math.cos(leanR);
  const chestY = shY * 0.72 + perpY * (pose.spineCurve * 0.45);

  const headWorldDeg = pose.torsoLean + pose.headTilt;
  const headAng = headWorldDeg * DEG;
  const neckX = shX + Math.sin(headAng) * SEG.neck;
  const neckY = shY - Math.cos(headAng) * SEG.neck;
  const headX = neckX + Math.sin(headAng) * (SEG.headR * 0.92);
  const headY = neckY - Math.cos(headAng) * (SEG.headR * 0.92);

  const calcArm = (sx: number, sy: number, shDeg: number, rawElDeg: number) => {
    // Enforce human elbow constraint: allow bilateral negative bend only when arm reaches backward (< -40 deg)
    const elDeg = shDeg < -40 ? clamp(rawElDeg, -95, 148) : clamp(rawElDeg, -2, 150);
    const a1 = shDeg * DEG;
    const ex = sx + Math.sin(a1) * SEG.upperArm;
    const ey = sy + Math.cos(a1) * SEG.upperArm;
    const forearmDeg = shDeg + elDeg;
    const a2 = forearmDeg * DEG;
    const hx = ex + Math.sin(a2) * SEG.foreArm;
    const hy = ey + Math.cos(a2) * SEG.foreArm;
    return {
      elbow: toW(ex, ey),
      hand: toW(hx, hy),
      forearmDeg,
      maxY: Math.max(ey, hy + 4),
    };
  };

  const calcLeg = (hx0: number, hipDeg: number, rawKneeDeg: number) => {
    // Human knee strictly flexes backward (<= 2 deg)
    const kneeDeg = clamp(rawKneeDeg, -148, 2);
    const a1 = hipDeg * DEG;
    const kx = hx0 + Math.sin(a1) * SEG.thigh;
    const ky = Math.cos(a1) * SEG.thigh;
    const shinDeg = hipDeg + kneeDeg;
    const a2 = shinDeg * DEG;
    const ax = kx + Math.sin(a2) * SEG.shin;
    const ay = ky + Math.cos(a2) * SEG.shin;

    // Smart biomechanical foot solver:
    // - Kneeling / Sujood (shin folded horizontally back `shinDeg < -68`): toes tuck downward onto floor
    // - Stance / Walk / Sit: foot plants level on floor during stance and rolls naturally in stride
    let footDeg: number;
    if (shinDeg < -68) {
      footDeg = -105; // Instep/toes tucked gently downward from horizontal shin
    } else if (Math.abs(shinDeg) <= 18) {
      footDeg = shinDeg * 0.18; // Flat grounded sole!
    } else {
      footDeg = clamp(shinDeg * 0.52, -48, 28);
    }

    const fRad = footDeg * DEG;
    const fx = ax + Math.cos(fRad) * (SEG.foot * 0.78);
    const fy = ay + Math.sin(fRad) * (SEG.foot * 0.78) + 5.5;
    const soleY = Math.max(ky + 6, ay + 6, fy + 2);

    return {
      knee: toW(kx, ky),
      ankle: toW(ax, ay),
      foot: toW(fx, fy),
      shinDeg,
      footDeg,
      maxY: soleY,
    };
  };

  const lArm = calcArm(lShLocalX, lShLocalY, pose.lShoulder, pose.lElbow);
  const rArm = calcArm(rShLocalX, rShLocalY, pose.rShoulder, pose.rElbow);
  const lLeg = calcLeg(lHipLocalX, pose.lHip, pose.lKnee);
  const rLeg = calcLeg(rHipLocalX, pose.rHip, pose.rKnee);

  const lowestLocalY =
    pDrop +
    Math.max(
      lLeg.maxY,
      rLeg.maxY,
      headY + SEG.headR * 0.76,
      pose.torsoLean > 85 ? Math.max(lArm.maxY, rArm.maxY) : -999
    );

  return {
    pelvis: toW(0, 0),
    midSpine: toW(midX, midY),
    chest: toW(chestX, chestY),
    shoulder: toW(shX, shY),
    lShoulderJoint: toW(lShLocalX, lShLocalY),
    rShoulderJoint: toW(rShLocalX, rShLocalY),
    neck: toW(neckX, neckY),
    head: toW(headX, headY),
    headAngleDeg: headWorldDeg,
    lElbow: lArm.elbow,
    lHand: lArm.hand,
    lForearmDeg: lArm.forearmDeg,
    rElbow: rArm.elbow,
    rHand: rArm.hand,
    rForearmDeg: rArm.forearmDeg,
    lHipJoint: toW(lHipLocalX, 0),
    lKnee: lLeg.knee,
    lAnkle: lLeg.ankle,
    lFoot: lLeg.foot,
    lShinDeg: lLeg.shinDeg,
    lFootDeg: lLeg.footDeg,
    rHipJoint: toW(rHipLocalX, 0),
    rKnee: rLeg.knee,
    rAnkle: rLeg.ankle,
    rFoot: rLeg.foot,
    rShinDeg: rLeg.shinDeg,
    rFootDeg: rLeg.footDeg,
    lowestY: y + lowestLocalY * scale,
  };
}

/* ============================================================================
 * SCULPTED ORGANIC ANATOMY & ARTICULATED HAND GEOMETRY GENERATORS
 * ============================================================================ */

/**
 * Curved anatomical limb segment using quadratic/cubic Bézier muscle contours
 * (bicep/forearm/thigh/calf swell) with rounded caps — replaces straight stickman trapezoids!
 */
function sculptedLimbPath(
  a: Vec2,
  b: Vec2,
  rStart: number,
  rMidFront: number,
  rMidBack: number,
  rEnd: number,
  facing: 1 | -1
): string {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const len = Math.hypot(dx, dy) || 1;
  // Normal pointing toward "front" side of limb
  const nx = (-dy / len) * facing;
  const ny = (dx / len) * facing;

  const p1x = a.x + nx * rStart;
  const p1y = a.y + ny * rStart;
  const p2x = b.x + nx * rEnd;
  const p2y = b.y + ny * rEnd;
  const p3x = b.x - nx * rEnd;
  const p3y = b.y - ny * rEnd;
  const p4x = a.x - nx * rStart;
  const p4y = a.y - ny * rStart;

  const midT = 0.44;
  const mx = a.x + dx * midT;
  const my = a.y + dy * midT;
  const cFrontX = mx + nx * rMidFront;
  const cFrontY = my + ny * rMidFront;
  const cBackX = mx - nx * rMidBack;
  const cBackY = my - ny * rMidBack;

  const tipX = b.x + (dx / len) * (rEnd * 0.65);
  const tipY = b.y + (dy / len) * (rEnd * 0.65);
  const rootX = a.x - (dx / len) * (rStart * 0.65);
  const rootY = a.y - (dy / len) * (rStart * 0.65);

  return [
    `M ${p1x.toFixed(1)} ${p1y.toFixed(1)}`,
    `Q ${cFrontX.toFixed(1)} ${cFrontY.toFixed(1)} ${p2x.toFixed(1)} ${p2y.toFixed(1)}`,
    `Q ${tipX.toFixed(1)} ${tipY.toFixed(1)} ${p3x.toFixed(1)} ${p3y.toFixed(1)}`,
    `Q ${cBackX.toFixed(1)} ${cBackY.toFixed(1)} ${p4x.toFixed(1)} ${p4y.toFixed(1)}`,
    `Q ${rootX.toFixed(1)} ${rootY.toFixed(1)} ${p1x.toFixed(1)} ${p1y.toFixed(1)}`,
    'Z',
  ].join(' ');
}

/**
 * Curved tailored Arabic Thobe upper sleeve over shoulder & elbow
 */
function drapedSleevePath(shoulder: Vec2, elbow: Vec2, scale: number, facing: 1 | -1): string {
  const dx = elbow.x - shoulder.x;
  const dy = elbow.y - shoulder.y;
  const len = Math.hypot(dx, dy) || 1;
  const nx = (-dy / len) * facing;
  const ny = (dx / len) * facing;

  const rTop = 10.6 * scale;
  const rEndTop = 7.4 * scale;
  const rEndBot = 8.4 * scale;

  const sTopX = shoulder.x + nx * rTop;
  const sTopY = shoulder.y + ny * rTop;
  const eTopX = elbow.x + nx * rEndTop;
  const eTopY = elbow.y + ny * rEndTop;
  const eBotX = elbow.x - nx * rEndBot;
  const eBotY = elbow.y - ny * rEndBot + 1.8 * scale;
  const sBotX = shoulder.x - nx * (rTop * 0.94);
  const sBotY = shoulder.y - ny * (rTop * 0.94) + 2.2 * scale;

  const midX = shoulder.x + (elbow.x - shoulder.x) * 0.52;
  const midY = shoulder.y + (elbow.y - shoulder.y) * 0.52;
  const ctrlTopX = midX + nx * (9.4 * scale);
  const ctrlTopY = midY + ny * (9.4 * scale);
  const ctrlBotX = midX - nx * (11.0 * scale);
  const ctrlBotY = midY - ny * (11.0 * scale) + 2.8 * scale;
  const tipX = elbow.x + (dx / len) * (4.6 * scale);
  const tipY = elbow.y + (dy / len) * (4.6 * scale);

  return [
    `M ${sTopX.toFixed(1)} ${sTopY.toFixed(1)}`,
    `Q ${ctrlTopX.toFixed(1)} ${ctrlTopY.toFixed(1)} ${eTopX.toFixed(1)} ${eTopY.toFixed(1)}`,
    `Q ${tipX.toFixed(1)} ${tipY.toFixed(1)} ${eBotX.toFixed(1)} ${eBotY.toFixed(1)}`,
    `Q ${ctrlBotX.toFixed(1)} ${ctrlBotY.toFixed(1)} ${sBotX.toFixed(1)} ${sBotY.toFixed(1)}`,
    'Z',
  ].join(' ');
}

/**
 * Full-length tailored Arabic Thobe forearm sleeve tapering cleanly down to a crisp wrist cuff (كم الثوب الكامل)
 */
function thobeForearmSleevePath(elbow: Vec2, wrist: Vec2, scale: number, facing: 1 | -1): {
  sleeveD: string;
  cuffLine: { x1: number; y1: number; x2: number; y2: number };
} {
  const dx = wrist.x - elbow.x;
  const dy = wrist.y - elbow.y;
  const len = Math.hypot(dx, dy) || 1;
  const ux = dx / len;
  const uy = dy / len;
  const nx = (-dy / len) * facing;
  const ny = (dx / len) * facing;

  // Sleeve stops ~3.5px before wrist so articulated hand emerges cleanly from the cuff
  const cuffX = wrist.x - ux * (3.2 * scale);
  const cuffY = wrist.y - uy * (3.2 * scale);

  const rElbTop = 7.4 * scale;
  const rElbBot = 8.4 * scale;
  const rCuff = 5.8 * scale;

  const p1x = elbow.x + nx * rElbTop;
  const p1y = elbow.y + ny * rElbTop;
  const p2x = cuffX + nx * rCuff;
  const p2y = cuffY + ny * rCuff;
  const p3x = cuffX - nx * rCuff;
  const p3y = cuffY - ny * rCuff;
  const p4x = elbow.x - nx * rElbBot;
  const p4y = elbow.y - ny * rElbBot;

  const midX = (elbow.x + cuffX) * 0.5;
  const midY = (elbow.y + cuffY) * 0.5;
  const cTopX = midX + nx * (7.0 * scale);
  const cTopY = midY + ny * (7.0 * scale);
  const cBotX = midX - nx * (8.2 * scale);
  const cBotY = midY - ny * (8.2 * scale) + 1.4 * scale;

  const sleeveD = [
    `M ${p1x.toFixed(1)} ${p1y.toFixed(1)}`,
    `Q ${cTopX.toFixed(1)} ${cTopY.toFixed(1)} ${p2x.toFixed(1)} ${p2y.toFixed(1)}`,
    `L ${p3x.toFixed(1)} ${p3y.toFixed(1)}`,
    `Q ${cBotX.toFixed(1)} ${cBotY.toFixed(1)} ${p4x.toFixed(1)} ${p4y.toFixed(1)}`,
    'Z',
  ].join(' ');

  return {
    sleeveD,
    cuffLine: {
      x1: p2x - ux * (2.6 * scale),
      y1: p2y - uy * (2.6 * scale),
      x2: p3x - ux * (2.6 * scale),
      y2: p3y - uy * (2.6 * scale),
    },
  };
}

/**
 * Sculpted chest, ribcage, and waist silhouette
 */
function sculptedTorsoPath(
  pelvis: Vec2,
  mid: Vec2,
  shoulder: Vec2,
  scale: number,
  facing: 1 | -1
): string {
  const dx = shoulder.x - pelvis.x;
  const dy = shoulder.y - pelvis.y;
  const len = Math.hypot(dx, dy) || 1;
  // Normal pointing toward front chest (`facing`)
  const nx = (-dy / len) * facing;
  const ny = (dx / len) * facing;

  const wPelvisF = 12.5 * scale;
  const wPelvisB = 12.0 * scale;
  const wWaistF = 11.8 * scale;
  const wWaistB = 11.2 * scale;
  const wChestF = 18.2 * scale; // Noble ribcage breadth
  const wBackB = 15.6 * scale;

  const pF = `${(pelvis.x + nx * wPelvisF).toFixed(1)},${(pelvis.y + ny * wPelvisF).toFixed(1)}`;
  const mF = `${(mid.x + nx * wWaistF).toFixed(1)},${(mid.y + ny * wWaistF).toFixed(1)}`;
  const cX = pelvis.x + dx * 0.78 + nx * wChestF;
  const cY = pelvis.y + dy * 0.78 + ny * wChestF;
  const sF = `${(shoulder.x + nx * (14.5 * scale)).toFixed(1)},${(shoulder.y + ny * (14.5 * scale)).toFixed(1)}`;
  const sB = `${(shoulder.x - nx * wBackB).toFixed(1)},${(shoulder.y - ny * wBackB).toFixed(1)}`;
  const mB = `${(mid.x - nx * wWaistB).toFixed(1)},${(mid.y - ny * wWaistB).toFixed(1)}`;
  const pB = `${(pelvis.x - nx * wPelvisB).toFixed(1)},${(pelvis.y - ny * wPelvisB).toFixed(1)}`;

  return `M ${pF} C ${mF}, ${cX.toFixed(1)},${cY.toFixed(1)}, ${sF} Q ${(shoulder.x + (dx / len) * 6 * scale).toFixed(1)},${(shoulder.y + (dy / len) * 6 * scale).toFixed(1)} ${sB} Q ${mB} ${pB} Z`;
}

/**
 * 100% Faceless Aniconic Noble Human Head Profile (Cranium + Smooth Blank Face Plane + Jawline)
 * Strictly ZERO eyes, ZERO nose bridge protrusion, ZERO mouth, ZERO ears.
 */
const SculptedAniconicHead: React.FC<{
  head: Vec2;
  neck: Vec2;
  shoulder: Vec2;
  headAngleDeg: number;
  headYaw?: number;
  viewAngle?: CharacterViewAngle;
  scale: number;
  facing: 1 | -1;
  fill: string;
  backFill?: string;
  rimHighlight: string;
  showRim: boolean;
  headwear?: HeadwearStyle;
  collarAccent?: string;
}> = ({
  head,
  neck,
  shoulder,
  headAngleDeg,
  headYaw = 0,
  viewAngle = 'side',
  scale,
  facing,
  fill,
  backFill,
  rimHighlight,
  showRim,
  headwear = 'none',
  collarAccent = '#F6F1EA',
}) => {
  const r = SEG.headR * scale;
  const yaw = clamp(headYaw, -1, 1);

  // FRONT & CLEAR YAW HEAD RENDERER: smoothly morphs from symmetrical front oval (yaw=0)
  // to crisp unmistakably turned 3/4-profile cranium + jawline facing LEFT (yaw=-1) or RIGHT (yaw=+1)!
  if (viewAngle === 'front' || Math.abs(yaw) > 0.04) {
    const isFrontBase = viewAngle === 'front';
    // Effective directional look vector (-1 = screen left, 0 = straight ahead, +1 = screen right)
    const effectiveYaw = isFrontBase ? yaw : clamp(facing * 0.72 + yaw * 0.95, -1, 1);
    const turnDir: 1 | -1 = effectiveYaw >= 0 ? 1 : -1;
    const turnMag = Math.abs(effectiveYaw); // 0 = dead-on front, 1 = clear profile turn
    const rotDeg = isFrontBase ? headAngleDeg * 0.35 * turnDir : headAngleDeg * facing;

    // Jawline shifts unmistakably toward `turnDir` as `turnMag` increases (crystal-clear head turn!)
    const frontShift = turnMag * r * 0.36;
    const craniumW = r * (0.86 + turnMag * 0.16);
    const chinOffsetX = turnMag * r * 0.46;
    const backOcciputX = -craniumW - turnMag * r * 0.16;
    const foreheadX = craniumW * 0.94 + frontShift * 0.52;
    const cheekX = craniumW * 0.88 + frontShift * 0.82;

    const headPath = [
      `M ${(frontShift * 0.12).toFixed(1)} ${(-r * 1.08).toFixed(1)}`,
      // Crown -> turned forehead/temple -> smooth blank aniconic face plane -> distinct turned chin
      `C ${(foreheadX * 0.8).toFixed(1)} ${(-r * 1.06).toFixed(1)}, ${(foreheadX * 1.02).toFixed(1)} ${(-r * 0.42).toFixed(1)}, ${cheekX.toFixed(1)} ${(r * 0.14).toFixed(1)}`,
      `C ${(cheekX * 0.92).toFixed(1)} ${(r * 0.64).toFixed(1)}, ${(chinOffsetX + r * 0.32).toFixed(1)} ${(r * 1.04).toFixed(1)}, ${chinOffsetX.toFixed(1)} ${(r * 1.08).toFixed(1)}`,
      // Distinct turned jawline -> occiput -> back cranium -> crown
      `C ${(chinOffsetX - r * 0.56).toFixed(1)} ${(r * 1.02).toFixed(1)}, ${(backOcciputX * 0.88).toFixed(1)} ${(r * 0.66).toFixed(1)}, ${backOcciputX.toFixed(1)} ${(r * 0.06).toFixed(1)}`,
      `C ${(backOcciputX * 1.06).toFixed(1)} ${(-r * 0.56).toFixed(1)}, ${(backOcciputX * 0.68).toFixed(1)} ${(-r * 1.06).toFixed(1)}, ${(frontShift * 0.12).toFixed(1)} ${(-r * 1.08).toFixed(1)}`,
      'Z',
    ].join(' ');

    return (
      <g>
        {/* Solid continuous neck connecting skull cleanly into shoulders (zero detached head gap!) */}
        <path
          d={sculptedLimbPath(
            shoulder,
            { x: head.x - turnDir * turnMag * 2.2 * scale, y: head.y + 4.5 * scale },
            (isFrontBase ? 10.6 : 9.4) * scale,
            (isFrontBase ? 8.8 : 7.6) * scale,
            (isFrontBase ? 8.8 : 8.4) * scale,
            7.4 * scale,
            turnDir
          )}
          fill={fill}
        />
        <path
          d={sculptedLimbPath(neck, head, 7.6 * scale, 7.2 * scale, 7.4 * scale, 6.8 * scale, turnDir)}
          fill={fill}
        />

        <g
          transform={`translate(${head.x.toFixed(1)}, ${head.y.toFixed(1)}) rotate(${rotDeg.toFixed(1)}) scale(${turnDir}, 1)`}
        >
          <path d={headPath} fill={fill} />

          {/* Subtle opposite-cheek depth shadow on rear side of turned head to emphasize turn direction */}
          {showRim && turnMag > 0.15 && (
            <path
              d={`M ${(backOcciputX * 0.08).toFixed(1)} ${(-r * 1.02).toFixed(1)} C ${(backOcciputX * 0.72).toFixed(1)} ${(-r * 0.96).toFixed(1)}, ${(backOcciputX * 1.04).toFixed(1)} ${(-r * 0.35).toFixed(1)}, ${(backOcciputX * 0.96).toFixed(1)} ${(r * 0.25).toFixed(1)} C ${(backOcciputX * 0.86).toFixed(1)} ${(r * 0.72).toFixed(1)}, ${(backOcciputX * 0.26).toFixed(1)} ${(r * 0.98).toFixed(1)}, ${(backOcciputX * 0.02).toFixed(1)} ${(r * 1.0).toFixed(1)} C ${(backOcciputX * 0.38).toFixed(1)} ${(r * 0.52).toFixed(1)}, ${(backOcciputX * 0.45).toFixed(1)} ${(-r * 0.45).toFixed(1)}, ${(backOcciputX * 0.08).toFixed(1)} ${(-r * 1.02).toFixed(1)} Z`}
              fill={backFill ?? '#000000'}
              opacity={0.42 * turnMag}
            />
          )}

          {/* Optional Taqiyah rotating smoothly with headYaw */}
          {headwear === 'taqiyah' && (
            <path
              d={`M ${(backOcciputX * 0.96).toFixed(1)} ${(-r * 0.24).toFixed(1)} C ${(backOcciputX * 0.98).toFixed(1)} ${(-r * 1.18).toFixed(1)}, ${(foreheadX * 0.82).toFixed(1)} ${(-r * 1.18).toFixed(1)}, ${(foreheadX * 0.88).toFixed(1)} ${(-r * 0.3).toFixed(1)} Q ${(frontShift * 0.25).toFixed(1)} ${(-r * 0.08).toFixed(1)} ${(backOcciputX * 0.96).toFixed(1)} ${(-r * 0.24).toFixed(1)} Z`}
              fill={collarAccent}
              fillOpacity={0.95}
              stroke={rimHighlight}
              strokeOpacity={0.45}
              strokeWidth={1.2 * scale}
            />
          )}

          {/* Optional Ghutra & Iqal rotating cleanly with headYaw */}
          {headwear === 'ghutra' && (
            <g>
              <path
                d={`M ${(backOcciputX * 0.2).toFixed(1)} ${(-r * 1.14).toFixed(1)} C ${(foreheadX * 0.82).toFixed(1)} ${(-r * 1.12).toFixed(1)}, ${(foreheadX * 1.05).toFixed(1)} ${(-r * 0.62).toFixed(1)}, ${(foreheadX * 0.92).toFixed(1)} ${(-r * 0.26).toFixed(1)} Q ${(frontShift * 0.4).toFixed(1)} ${(-r * 0.44).toFixed(1)} ${(backOcciputX * 0.1).toFixed(1)} ${(r * 0.14).toFixed(1)} Q ${(backOcciputX * 0.16).toFixed(1)} ${(r * 1.1).toFixed(1)} ${(r * 0.25 * (1 - turnMag * 0.4)).toFixed(1)} ${(r * 1.68).toFixed(1)} L ${(backOcciputX * 1.15).toFixed(1)} ${(r * 1.68).toFixed(1)} C ${(backOcciputX * 1.26).toFixed(1)} ${(r * 0.82).toFixed(1)}, ${(backOcciputX * 1.24).toFixed(1)} ${(-r * 0.55).toFixed(1)}, ${(backOcciputX * 0.72).toFixed(1)} ${(-r * 1.04).toFixed(1)} Z`}
                fill={collarAccent}
                fillOpacity={0.95}
              />
              <path
                d={`M ${(backOcciputX * 0.98).toFixed(1)} ${(-r * 0.52).toFixed(1)} Q ${(frontShift * 0.2).toFixed(1)} ${(-r * 0.72).toFixed(1)} ${(foreheadX * 0.92).toFixed(1)} ${(-r * 0.54).toFixed(1)}`}
                fill="none"
                stroke="#121010"
                strokeWidth={4.2 * scale}
                strokeLinecap="round"
              />
              <path
                d={`M ${(backOcciputX * 0.94).toFixed(1)} ${(-r * 0.36).toFixed(1)} Q ${(frontShift * 0.2).toFixed(1)} ${(-r * 0.54).toFixed(1)} ${(foreheadX * 0.88).toFixed(1)} ${(-r * 0.38).toFixed(1)}`}
                fill="none"
                stroke="#1C1919"
                strokeWidth={3.2 * scale}
                strokeLinecap="round"
              />
            </g>
          )}

          {/* Directional rim highlight tracking the turned forehead & cheek plane! */}
          {showRim && (
            <path
              d={
                turnMag > 0.18
                  ? `M ${(frontShift * 0.05).toFixed(1)} ${(-r * 0.98).toFixed(1)} C ${(foreheadX * 0.72).toFixed(1)} ${(-r * 0.96).toFixed(1)}, ${(foreheadX * 0.96).toFixed(1)} ${(-r * 0.4).toFixed(1)}, ${(cheekX * 0.9).toFixed(1)} ${(r * 0.34).toFixed(1)}`
                  : `M ${(-craniumW * 0.62).toFixed(1)} ${(-r * 0.88).toFixed(1)} Q 0 ${(-r * 1.06).toFixed(1)} ${(craniumW * 0.62).toFixed(1)} ${(-r * 0.88).toFixed(1)}`
              }
              fill="none"
              stroke={rimHighlight}
              strokeOpacity={0.48 + turnMag * 0.2}
              strokeWidth={2.4 * scale}
              strokeLinecap="round"
            />
          )}
        </g>
      </g>
    );
  }

  const rotDeg = headAngleDeg * facing;

  return (
    <g>
      {/* Muscular neck & trapezius bridge from shoulder to skull base */}
      <path
        d={sculptedLimbPath(
          shoulder,
          { x: head.x - facing * 2.5 * scale, y: head.y + 4 * scale },
          9.4 * scale,
          7.6 * scale,
          8.4 * scale,
          6.8 * scale,
          facing
        )}
        fill={fill}
      />
      <path
        d={sculptedLimbPath(neck, head, 7.2 * scale, 6.8 * scale, 7.2 * scale, 6.5 * scale, facing)}
        fill={fill}
      />

      {/* Sculpted 3/4 Cranium & Smooth Blank Aniconic Jaw Silhouette */}
      <g transform={`translate(${head.x.toFixed(1)}, ${head.y.toFixed(1)}) rotate(${rotDeg.toFixed(1)}) scale(${facing}, 1)`}>
        <path
          d={[
            `M 0 ${(-r * 1.06).toFixed(1)}`,
            // Crown -> smooth aniconic forehead & cheek -> gentle rounded chin (ZERO facial features!)
            `C ${(r * 0.68).toFixed(1)} ${(-r * 1.04).toFixed(1)}, ${(r * 0.96).toFixed(1)} ${(-r * 0.48).toFixed(1)}, ${(r * 0.88).toFixed(1)} ${(r * 0.18).toFixed(1)}`,
            `C ${(r * 0.82).toFixed(1)} ${(r * 0.68).toFixed(1)}, ${(r * 0.46).toFixed(1)} ${(r * 1.04).toFixed(1)}, ${(r * 0.12).toFixed(1)} ${(r * 1.06).toFixed(1)}`,
            // Jawline -> occiput -> back cranium -> crown
            `C ${(-r * 0.36).toFixed(1)} ${(r * 1.04).toFixed(1)}, ${(-r * 0.88).toFixed(1)} ${(r * 0.72).toFixed(1)}, ${(-r * 0.98).toFixed(1)} ${(r * 0.12).toFixed(1)}`,
            `C ${(-r * 1.06).toFixed(1)} ${(-r * 0.56).toFixed(1)}, ${(-r * 0.64).toFixed(1)} ${(-r * 1.06).toFixed(1)}, 0 ${(-r * 1.06).toFixed(1)}`,
            'Z',
          ].join(' ')}
          fill={fill}
        />

        {/* Optional dignified Taqiyah (طاقية عربية أنيقة) */}
        {headwear === 'taqiyah' && (
          <path
            d={`M ${(-r * 0.94).toFixed(1)} ${(-r * 0.24).toFixed(1)} C ${(-r * 0.95).toFixed(1)} ${(-r * 1.18).toFixed(1)}, ${(r * 0.76).toFixed(1)} ${(-r * 1.18).toFixed(1)}, ${(r * 0.82).toFixed(1)} ${(-r * 0.32).toFixed(1)} Q ${(-r * 0.06).toFixed(1)} ${(-r * 0.08).toFixed(1)} ${(-r * 0.94).toFixed(1)} ${(-r * 0.24).toFixed(1)} Z`}
            fill={collarAccent}
            fillOpacity={0.94}
            stroke={rimHighlight}
            strokeOpacity={0.45}
            strokeWidth={1.2 * scale}
          />
        )}

        {/* Optional dignified Ghutra & Iqal (غترة وعقال مرتب على الرأس والكتف بلا تطاير خارق) */}
        {headwear === 'ghutra' && (
          <g>
            {/* Clean draped ghutra cloth framing the back & sides of head onto shoulder */}
            <path
              d={`M ${(-r * 0.15).toFixed(1)} ${(-r * 1.14).toFixed(1)} C ${(r * 0.72).toFixed(1)} ${(-r * 1.12).toFixed(1)}, ${(r * 0.98).toFixed(1)} ${(-r * 0.65).toFixed(1)}, ${(r * 0.86).toFixed(1)} ${(-r * 0.28).toFixed(1)} Q ${(r * 0.25).toFixed(1)} ${(-r * 0.48).toFixed(1)} ${(-r * 0.05).toFixed(1)} ${(r * 0.12).toFixed(1)} Q ${(-r * 0.12).toFixed(1)} ${(r * 1.12).toFixed(1)} ${(r * 0.28).toFixed(1)} ${(r * 1.72).toFixed(1)} L ${(-r * 1.12).toFixed(1)} ${(r * 1.72).toFixed(1)} C ${(-r * 1.24).toFixed(1)} ${(r * 0.85).toFixed(1)}, ${(-r * 1.22).toFixed(1)} ${(-r * 0.55).toFixed(1)}, ${(-r * 0.72).toFixed(1)} ${(-r * 1.04).toFixed(1)} Z`}
              fill={collarAccent}
              fillOpacity={0.95}
            />
            {/* Double-band black Iqal (عقال) */}
            <path
              d={`M ${(-r * 0.96).toFixed(1)} ${(-r * 0.52).toFixed(1)} Q ${(r * 0.02).toFixed(1)} ${(-r * 0.72).toFixed(1)} ${(r * 0.86).toFixed(1)} ${(-r * 0.56).toFixed(1)}`}
              fill="none"
              stroke="#121010"
              strokeWidth={4.2 * scale}
              strokeLinecap="round"
            />
            <path
              d={`M ${(-r * 0.92).toFixed(1)} ${(-r * 0.36).toFixed(1)} Q ${(r * 0.02).toFixed(1)} ${(-r * 0.54).toFixed(1)} ${(r * 0.84).toFixed(1)} ${(-r * 0.4).toFixed(1)}`}
              fill="none"
              stroke="#1C1919"
              strokeWidth={3.2 * scale}
              strokeLinecap="round"
            />
          </g>
        )}

        {/* Delicate edge-hugging rim highlight along forehead & crown */}
        {showRim && (
          <path
            d={`M ${(-r * 0.18).toFixed(1)} ${(-r * 0.98).toFixed(1)} C ${(r * 0.54).toFixed(1)} ${(-r * 0.96).toFixed(1)}, ${(r * 0.86).toFixed(1)} ${(-r * 0.42).toFixed(1)}, ${(r * 0.78).toFixed(1)} ${(r * 0.24).toFixed(1)}`}
            fill="none"
            stroke={rimHighlight}
            strokeOpacity={0.55}
            strokeWidth={2.4 * scale}
            strokeLinecap="round"
          />
        )}
      </g>
    </g>
  );
};

/**
 * Articulated Expressive Hand Silhouette (Palm + Thumb + Tapered Fingers)
 * Eliminates amputated round circle-hands!
 */
const ExpressiveHand: React.FC<{
  wrist: Vec2;
  forearmDeg: number;
  wristPitch?: number;
  gesture?: HandGesture;
  scale: number;
  facing: 1 | -1;
  fill: string;
}> = ({ wrist, forearmDeg, wristPitch = 0, gesture = 'relaxed', scale, facing, fill }) => {
  // Forearm direction in local coordinates: (sin(a), cos(a)). Angle from +X axis = 90 - forearmDeg
  let localRot = 90 - (forearmDeg + wristPitch);
  if (gesture === 'floorFlat') {
    localRot = -2; // Palm & fingers planted horizontally along ground
  } else if (gesture === 'duaCup') {
    localRot -= 18; // Cupped upward toward sky in humble Du'a
  }

  const s = scale * 0.96;

  let pathD: string;
  switch (gesture) {
    case 'duaCup':
      // Cupped supplication palm with upward thumb & curved fingers yearning to heaven
      pathD =
        'M -2 -3.8 C 3 -5.2, 6.5 -7.5, 9.5 -7.2 C 10.5 -6.8, 9.2 -4.2, 6.2 -3.2 ' +
        'C 11.5 -3.6, 16.5 -5.8, 19.2 -7.4 C 20.6 -6.8, 19.8 -3.6, 15.8 -1.2 ' +
        'C 18.2 -1.6, 19.8 -2.8, 20.5 -2.2 C 20.8 -0.4, 16.4 2.8, 10.2 3.8 ' +
        'C 5.2 4.4, 0.8 4.0, -2 3.2 Z';
      break;
    case 'openSpread':
      // Expressive fanned fingers + distinct thumb (awe, confrontation, shielding)
      pathD =
        'M -2 -3.6 C 2.5 -5.8, 6.2 -9.5, 8.8 -9.8 C 10.0 -9.2, 8.6 -5.5, 5.8 -3.5 ' +
        'L 17.5 -6.2 C 18.8 -5.8, 18.5 -4.0, 13.5 -2.2 ' +
        'L 19.8 -2.4 C 21.0 -1.8, 20.6 0.0, 14.2 0.4 ' +
        'L 18.8 1.8 C 19.6 2.6, 18.8 4.0, 12.8 2.8 ' +
        'L 15.6 5.0 C 16.0 6.0, 14.5 6.8, 8.5 4.6 C 3.8 4.2, 0.2 3.8, -2 3.2 Z';
      break;
    case 'heartRest':
      // Softly curved gentle hand resting warmly over the heart
      pathD =
        'M -2 -3.5 C 3 -5.0, 7.2 -6.2, 9.2 -5.4 C 9.8 -4.4, 7.6 -2.8, 5.5 -2.4 ' +
        'C 11.5 -2.4, 16.8 -1.2, 18.4 0.8 C 18.8 2.6, 14.2 4.4, 8.6 4.4 ' +
        'C 4.0 4.4, 0.5 3.8, -2 3.0 Z';
      break;
    case 'fist':
      // Firmly closed hand of resolve
      pathD =
        'M -2 -4.2 C 3.5 -5.2, 8.8 -4.8, 10.6 -2.2 C 11.4 0.8, 10.2 4.2, 6.4 4.8 ' +
        'C 2.6 5.0, -0.5 4.0, -2 3.2 Z';
      break;
    case 'floorFlat':
      // Flat palm & fingers resting gracefully on prayer ground (Sujood)
      pathD =
        'M -3 -3.4 C 2 -3.8, 11.5 -2.8, 18.8 -1.2 C 20.2 -0.6, 20.0 1.6, 17.4 2.0 ' +
        'L 4.5 2.4 C 0.5 2.4, -2 2.0, -3 1.2 Z';
      break;
    case 'relaxed':
    default:
      // Natural relaxed palm + thumb + softly curved fingers
      pathD =
        'M -2 -3.6 C 2.5 -5.0, 6.8 -6.4, 9.0 -5.6 C 9.8 -4.6, 7.8 -2.8, 5.4 -2.4 ' +
        'C 11.2 -2.2, 15.8 -0.4, 17.6 2.2 C 18.0 3.8, 15.2 4.8, 11.4 3.8 ' +
        'C 7.4 4.4, 2.5 4.0, -2 3.2 Z';
      break;
  }

  return (
    <g
      transform={`translate(${wrist.x.toFixed(1)}, ${wrist.y.toFixed(1)}) scale(${facing}, 1) rotate(${localRot.toFixed(1)}) scale(${s.toFixed(3)})`}
    >
      <path d={pathD} fill={fill} />
    </g>
  );
};

/**
 * Sculpted Anatomical Foot / Sandal (Heel + Arch + Instep + Toe Box)
 */
const SculptedFoot: React.FC<{
  ankle: Vec2;
  footDeg: number;
  scale: number;
  facing: 1 | -1;
  fill: string;
}> = ({ ankle, footDeg, scale, facing, fill }) => {
  return (
    <g
      transform={`translate(${ankle.x.toFixed(1)}, ${ankle.y.toFixed(1)}) scale(${facing}, 1) rotate(${footDeg.toFixed(1)}) scale(${scale.toFixed(3)})`}
    >
      <path
        d="M -5.8 -2.2 C -6.8 1.8, -6.2 5.8, -2.5 6.2 L 7.5 5.8 C 12.5 6.2, 18.5 6.2, 21.5 5.2 C 22.8 4.2, 22.2 1.8, 18.8 0.5 C 13.2 -1.2, 6.8 -2.8, 2.2 -3.8 Z"
        fill={fill}
      />
    </g>
  );
};

/* ============================================================================
 * v6.0 UNIVERSAL EXPRESSIVE POSE LIBRARY (26 BIOMECHANICALLY VERIFIED POSES)
 * ============================================================================ */

export const V3_POSES = {
  /** 1. Dignified tranquil standing */
  idle: {
    torsoLean: 2,
    spineCurve: 3,
    headTilt: 2,
    lShoulder: -8,
    lElbow: 18,
    rShoulder: 8,
    rElbow: 16,
    lHip: -6,
    lKnee: -3,
    rHip: 8,
    rKnee: -3,
    pelvisDrop: 0,
    lHandGesture: 'relaxed',
    rHandGesture: 'relaxed',
  } satisfies V3Pose,

  /** 2. Humble standing Du'a & Dhikr — cupped palms raised warmly before chest/face */
  dhikrPalms: {
    torsoLean: 5,
    spineCurve: 5,
    headTilt: -8,
    lShoulder: 34,
    lElbow: 86,
    rShoulder: 42,
    rElbow: 84,
    lHip: -5,
    lKnee: -3,
    rHip: 7,
    rKnee: -3,
    pelvisDrop: 0,
    lHandGesture: 'duaCup',
    rHandGesture: 'duaCup',
  } satisfies V3Pose,

  /** 3. Heroic forward sprint at light-speed */
  warpDash: {
    torsoLean: 32,
    spineCurve: 3,
    headTilt: -20,
    lShoulder: -46,
    lElbow: 58,
    rShoulder: 56,
    rElbow: 54,
    lHip: -40,
    lKnee: -34,
    rHip: 46,
    rKnee: -52,
    pelvisDrop: 4,
    lHandGesture: 'fist',
    rHandGesture: 'fist',
  } satisfies V3Pose,

  /** 4. Exhausted slow trudge under heavy worldly fatigue */
  heavyTrudge: {
    torsoLean: 22,
    spineCurve: 14,
    headTilt: 20,
    lShoulder: 10,
    lElbow: 14,
    rShoulder: 16,
    rElbow: 16,
    lHip: -13,
    lKnee: -16,
    rHip: 16,
    rKnee: -20,
    pelvisDrop: 5,
    lHandGesture: 'relaxed',
    rHandGesture: 'relaxed',
  } satisfies V3Pose,

  /** 5. Trapped between closing walls, pressing palms outward */
  trappedPush: {
    torsoLean: 3,
    spineCurve: 6,
    headTilt: 10,
    lShoulder: -58,
    lElbow: -34,
    rShoulder: 64,
    rElbow: 34,
    lHip: -15,
    lKnee: -16,
    rHip: 17,
    rKnee: -15,
    pelvisDrop: 4,
    lHandGesture: 'openSpread',
    rHandGesture: 'openSpread',
  } satisfies V3Pose,

  /** 6. Explosive breakthrough leap into dawn */
  breakthroughLeap: {
    torsoLean: 24,
    spineCurve: -5,
    headTilt: -18,
    lShoulder: -38,
    lElbow: 28,
    rShoulder: 132,
    rElbow: 20,
    lHip: -36,
    lKnee: -24,
    rHip: 54,
    rKnee: -64,
    pelvisDrop: 0,
    lHandGesture: 'openSpread',
    rHandGesture: 'openSpread',
  } satisfies V3Pose,

  /** 7. Kneeling low under heavy grief/remorse — hands folded humbly toward bowed face (NO rabbit ears!) */
  burdenedKneel: {
    torsoLean: 42,
    spineCurve: 16,
    headTilt: 26,
    lShoulder: 22,
    lElbow: 106,
    rShoulder: 28,
    rElbow: 110,
    lHip: 34,
    lKnee: -124,
    rHip: 28,
    rKnee: -118,
    pelvisDrop: 36,
    lHandGesture: 'heartRest',
    rHandGesture: 'heartRest',
  } satisfies V3Pose,

  /** 8. Serene open-armed ascension / spiritual relief */
  radiantRelease: {
    torsoLean: -8,
    spineCurve: -5,
    headTilt: -18,
    lShoulder: 112,
    lElbow: 28,
    rShoulder: 126,
    rElbow: 24,
    lHip: -9,
    lKnee: -3,
    rHip: 11,
    rKnee: -3,
    pelvisDrop: 0,
    lHandGesture: 'openSpread',
    rHandGesture: 'openSpread',
  } satisfies V3Pose,

  /** 9. Looking upward in serene awe */
  aweLookUp: {
    torsoLean: -4,
    spineCurve: 0,
    headTilt: -22,
    lShoulder: 14,
    lElbow: 52,
    rShoulder: 22,
    rElbow: 48,
    lHip: -6,
    lKnee: -3,
    rHip: 8,
    rKnee: -3,
    pelvisDrop: 0,
    lHandGesture: 'openSpread',
    rHandGesture: 'openSpread',
  } satisfies V3Pose,

  /** 10. True Grounded Modest Sujood (low humble arch, forehead/palms/knees/shins grounded, zero rear peak) */
  prostrationSujood: {
    torsoLean: 101,
    spineCurve: 18,
    headTilt: 13,
    lShoulder: -46,
    lElbow: 134,
    rShoulder: -40,
    rElbow: 128,
    lHip: 45,
    lKnee: -135,
    rHip: 42,
    rKnee: -132,
    pelvisDrop: 21,
    lHandGesture: 'floorFlat',
    rHandGesture: 'floorFlat',
  } satisfies V3Pose,

  /** 11. Dignified kneeling contemplation seated on folded shins (eliminates floating mid-air squat!) */
  seatedContemplation: {
    torsoLean: 6,
    spineCurve: 6,
    headTilt: -4,
    lShoulder: 20,
    lElbow: 64,
    rShoulder: 28,
    rElbow: 68,
    lHip: 36,
    lKnee: -126,
    rHip: 30,
    rKnee: -120,
    pelvisDrop: 38,
    lHandGesture: 'relaxed',
    rHandGesture: 'openSpread',
  } satisfies V3Pose,

  /** 12. Yearning upward with right hand stretched toward heavenly light */
  reachingUp: {
    torsoLean: -5,
    spineCurve: -4,
    headTilt: -26,
    lShoulder: 14,
    lElbow: 58,
    rShoulder: 158,
    rElbow: 14,
    lHip: -8,
    lKnee: -4,
    rHip: 12,
    rKnee: -4,
    pelvisDrop: 0,
    lHandGesture: 'heartRest',
    rHandGesture: 'openSpread',
  } satisfies V3Pose,

  /** 13. Holding out a guiding lantern (`rHand` extended forward at chest height) */
  lanternBearer: {
    torsoLean: 8,
    spineCurve: 4,
    headTilt: -4,
    lShoulder: -10,
    lElbow: 24,
    rShoulder: 74,
    rElbow: 22,
    lHip: -12,
    lKnee: -6,
    rHip: 15,
    rKnee: -8,
    pelvisDrop: 1,
    lHandGesture: 'fist',
    rHandGesture: 'fist',
  } satisfies V3Pose,

  /** 14. Grounded one-knee crouch nurturing/digging in the earth */
  plantingSeed: {
    torsoLean: 36,
    spineCurve: 12,
    headTilt: 18,
    lShoulder: 44,
    lElbow: 32,
    rShoulder: 54,
    rElbow: 28,
    lHip: 18,
    lKnee: -108,
    rHip: 68,
    rKnee: -82,
    pelvisDrop: 24,
    lHandGesture: 'openSpread',
    rHandGesture: 'openSpread',
  } satisfies V3Pose,

  /** 15. Climbing steeply upward (spiritual ascent) */
  climbingAscent: {
    torsoLean: 26,
    spineCurve: 5,
    headTilt: -18,
    lShoulder: 136,
    lElbow: 24,
    rShoulder: 40,
    rElbow: 56,
    lHip: 56,
    lKnee: -66,
    rHip: -20,
    rKnee: -16,
    pelvisDrop: 2,
    lHandGesture: 'fist',
    rHandGesture: 'fist',
  } satisfies V3Pose,

  /** 16. Bracing firmly against a fierce storm of trials */
  shieldingStorm: {
    torsoLean: 20,
    spineCurve: 10,
    headTilt: 14,
    lShoulder: 48,
    lElbow: 88,
    rShoulder: 72,
    rElbow: 84,
    lHip: -22,
    lKnee: -14,
    rHip: 26,
    rKnee: -20,
    pelvisDrop: 4,
    lHandGesture: 'openSpread',
    rHandGesture: 'openSpread',
  } satisfies V3Pose,

  /** 17. Hand resting warmly over the heart in sincerity */
  heartTouch: {
    torsoLean: 4,
    spineCurve: 5,
    headTilt: 8,
    lShoulder: 14,
    lElbow: 58,
    rShoulder: 32,
    rElbow: 108,
    lHip: -5,
    lKnee: -3,
    rHip: 7,
    rKnee: -3,
    pelvisDrop: 0,
    lHandGesture: 'relaxed',
    rHandGesture: 'heartRest',
  } satisfies V3Pose,

  /** 18. Wrists weighed down forward in chains before liberation */
  chainedSlump: {
    torsoLean: 26,
    spineCurve: 16,
    headTilt: 26,
    lShoulder: 26,
    lElbow: 16,
    rShoulder: 32,
    rElbow: 14,
    lHip: -10,
    lKnee: -18,
    rHip: 14,
    rKnee: -22,
    pelvisDrop: 5,
    lHandGesture: 'fist',
    rHandGesture: 'fist',
  } satisfies V3Pose,

  /* === NEW v6.0 HIGH-EXPRESSION WORSHIP & EMOTIONAL ACTING POSES === */

  /** 19. Reverent Qiyam in Salah — hands folded closely over chest, head bowed toward place of Sujood */
  qiyamPrayer: {
    torsoLean: 3,
    spineCurve: 4,
    headTilt: 16,
    lShoulder: -4,
    lElbow: 114,
    rShoulder: 0,
    rElbow: 120,
    lHip: -3,
    lKnee: -2,
    rHip: 4,
    rKnee: -2,
    pelvisDrop: 0,
    lHandGesture: 'heartRest',
    rHandGesture: 'heartRest',
  } satisfies V3Pose,

  /** 20. Reverent Ruku' (bowing in Salah) — back bowed with dignity, hands resting directly on knees */
  rukooBow: {
    torsoLean: 72,
    spineCurve: 6,
    headTilt: -8,
    lShoulder: -8,
    lElbow: 14,
    rShoulder: -4,
    rElbow: 12,
    lHip: -6,
    lKnee: -4,
    rHip: 2,
    rKnee: -4,
    pelvisDrop: 2,
    lHandGesture: 'heartRest',
    rHandGesture: 'heartRest',
  } satisfies V3Pose,

  /** 21. Calm Tashahhud / Jalsah seated quietly on folded shins with BOTH palms resting naturally ON THE THIGHS */
  tashahhudKneel: {
    torsoLean: 9,
    spineCurve: 5,
    headTilt: 14,
    lShoulder: 4,
    lElbow: 14,
    rShoulder: 8,
    rElbow: 16,
    lHip: 48,
    lKnee: -138,
    rHip: 44,
    rKnee: -134,
    pelvisDrop: 38,
    lHandGesture: 'floorFlat',
    rHandGesture: 'floorFlat',
    headYaw: 0,
  } satisfies V3Pose,

  /** 22. Intimate kneeling Du'a & tearful plea ("بس تحبني بس!") — cupped palms raised toward sky */
  humbleDuaKneel: {
    torsoLean: 8,
    spineCurve: 6,
    headTilt: -16,
    lShoulder: 42,
    lElbow: 88,
    rShoulder: 50,
    rElbow: 86,
    lHip: 35,
    lKnee: -125,
    rHip: 29,
    rKnee: -119,
    pelvisDrop: 38,
    lHandGesture: 'duaCup',
    rHandGesture: 'duaCup',
  } satisfies V3Pose,

  /** 23. Deep emotional yearning ("إذا صح منك الود") — both hands cradling the heart */
  sincereYearning: {
    torsoLean: 7,
    spineCurve: 8,
    headTilt: 12,
    lShoulder: 26,
    lElbow: 104,
    rShoulder: 34,
    rElbow: 112,
    lHip: -4,
    lKnee: -3,
    rHip: 6,
    rKnee: -3,
    pelvisDrop: 0,
    lHandGesture: 'heartRest',
    rHandGesture: 'heartRest',
  } satisfies V3Pose,

  /** 24. Unshakable tranquil Rida ("وقفت في موضع رضاه") — tall, serene, chest open to descending light */
  sereneRida: {
    torsoLean: -2,
    spineCurve: -2,
    headTilt: -14,
    lShoulder: 12,
    lElbow: 42,
    rShoulder: 18,
    rElbow: 46,
    lHip: -6,
    lKnee: -2,
    rHip: 8,
    rKnee: -2,
    pelvisDrop: 0,
    lHandGesture: 'openSpread',
    rHandGesture: 'openSpread',
  } satisfies V3Pose,

  /** 25. Antagonistic angry crowd figure ("والأنام غضاب") — aggressive lean & pointing arm */
  accusingAnger: {
    torsoLean: 24,
    spineCurve: 8,
    headTilt: -10,
    lShoulder: -24,
    lElbow: 46,
    rShoulder: 88,
    rElbow: 12,
    lHip: -18,
    lKnee: -12,
    rHip: 28,
    rKnee: -22,
    pelvisDrop: 4,
    lHandGesture: 'fist',
    rHandGesture: 'openSpread',
  } satisfies V3Pose,

  /** 26. Kneeling weeping contrition — hands raised softly before bowed face */
  weepingContrition: {
    torsoLean: 28,
    spineCurve: 14,
    headTilt: 24,
    lShoulder: 32,
    lElbow: 114,
    rShoulder: 38,
    rElbow: 118,
    lHip: 35,
    lKnee: -125,
    rHip: 29,
    rKnee: -119,
    pelvisDrop: 38,
    lHandGesture: 'duaCup',
    rHandGesture: 'duaCup',
  } satisfies V3Pose,

  /* === NEW v7.0 CONTEMPORARY EVERYDAY REAL-LIFE POSES (محاكاة واقعنا اليوم) === */

  /** 27. Standing slightly hunched scrolling a glowing smartphone */
  phoneScrollStand: {
    torsoLean: 10,
    spineCurve: 8,
    headTilt: 26,
    lShoulder: 22,
    lElbow: 74,
    rShoulder: 32,
    rElbow: 86,
    lHip: -5,
    lKnee: -4,
    rHip: 7,
    rKnee: -4,
    pelvisDrop: 0,
    lHandGesture: 'relaxed',
    rHandGesture: 'heartRest',
  } satisfies V3Pose,

  /** 28. Sitting on bed edge / couch late at night scrolling smartphone */
  phoneScrollSit: {
    torsoLean: 18,
    spineCurve: 12,
    headTilt: 28,
    lShoulder: 28,
    lElbow: 76,
    rShoulder: 36,
    rElbow: 82,
    lHip: 80,
    lKnee: -84,
    rHip: 74,
    rKnee: -78,
    pelvisDrop: 32,
    lHandGesture: 'relaxed',
    rHandGesture: 'heartRest',
  } satisfies V3Pose,

  /** 29. Natural upright sitting on modern chair / bench / majlis seat */
  seatedChair: {
    torsoLean: 4,
    spineCurve: 4,
    headTilt: 2,
    lShoulder: 16,
    lElbow: 56,
    rShoulder: 22,
    rElbow: 58,
    lHip: 84,
    lKnee: -86,
    rHip: 78,
    rKnee: -80,
    pelvisDrop: 32,
    lHandGesture: 'relaxed',
    rHandGesture: 'relaxed',
  } satisfies V3Pose,

  /** 30. Seated at modern office desk typing on laptop */
  deskWork: {
    torsoLean: 15,
    spineCurve: 9,
    headTilt: 18,
    lShoulder: 38,
    lElbow: 64,
    rShoulder: 44,
    rElbow: 62,
    lHip: 84,
    lKnee: -86,
    rHip: 78,
    rKnee: -82,
    pelvisDrop: 32,
    lHandGesture: 'floorFlat',
    rHandGesture: 'floorFlat',
  } satisfies V3Pose,

  /** 31. Seated driving car in traffic/night rain gripping steering wheel */
  drivingCar: {
    torsoLean: -4,
    spineCurve: 4,
    headTilt: 4,
    lShoulder: 58,
    lElbow: 36,
    rShoulder: 64,
    rElbow: 34,
    lHip: 76,
    lKnee: -64,
    rHip: 70,
    rKnee: -58,
    pelvisDrop: 34,
    lHandGesture: 'fist',
    rHandGesture: 'fist',
  } satisfies V3Pose,

  /** 32. Seated burnout / anxiety / grief — elbows resting low, head buried in palms */
  headInHands: {
    torsoLean: 38,
    spineCurve: 18,
    headTilt: 28,
    lShoulder: 46,
    lElbow: 112,
    rShoulder: 52,
    rElbow: 116,
    lHip: 82,
    lKnee: -84,
    rHip: 76,
    rKnee: -78,
    pelvisDrop: 32,
    lHandGesture: 'duaCup',
    rHandGesture: 'duaCup',
  } satisfies V3Pose,

  /** 33. Holding an open Mushaf / book reverently in front of chest */
  holdingBook: {
    torsoLean: 6,
    spineCurve: 5,
    headTilt: 22,
    lShoulder: 28,
    lElbow: 82,
    rShoulder: 36,
    rElbow: 80,
    lHip: -5,
    lKnee: -3,
    rHip: 7,
    rKnee: -3,
    pelvisDrop: 0,
    lHandGesture: 'duaCup',
    rHandGesture: 'duaCup',
  } satisfies V3Pose,

  /** 34. Warmly reaching forward giving charity / offering help */
  givingCharity: {
    torsoLean: 12,
    spineCurve: 6,
    headTilt: 8,
    lShoulder: -4,
    lElbow: 26,
    rShoulder: 76,
    rElbow: 18,
    lHip: -8,
    lKnee: -4,
    rHip: 12,
    rKnee: -6,
    pelvisDrop: 1,
    lHandGesture: 'relaxed',
    rHandGesture: 'openSpread',
  } satisfies V3Pose,

  /** 35. Standing before a closed wooden door knocking gently */
  doorKnock: {
    torsoLean: 7,
    spineCurve: 4,
    headTilt: -4,
    lShoulder: -6,
    lElbow: 22,
    rShoulder: 54,
    rElbow: 74,
    lHip: -7,
    lKnee: -4,
    rHip: 9,
    rKnee: -4,
    pelvisDrop: 0,
    lHandGesture: 'relaxed',
    rHandGesture: 'fist',
  } satisfies V3Pose,

  /** 36. Walking distractedly while staring down at phone in hand */
  walkingWithPhone: {
    torsoLean: 13,
    spineCurve: 10,
    headTilt: 28,
    lShoulder: -14,
    lElbow: 20,
    rShoulder: 34,
    rElbow: 84,
    lHip: -20,
    lKnee: -14,
    rHip: 22,
    rKnee: -22,
    pelvisDrop: 2,
    lHandGesture: 'relaxed',
    rHandGesture: 'heartRest',
  } satisfies V3Pose,

  /* === NEW v8.0 SPATIAL DIRECTION & CLEAR HEAD-TURN POSES (Pose Discipline + Front/3-4 Views) === */

  /** 37. Natural upright standing with clear head turn to SCREEN RIGHT */
  headTurnRight: {
    torsoLean: 2,
    spineCurve: 3,
    headTilt: 2,
    headYaw: 0.92,
    lShoulder: -6,
    lElbow: 14,
    rShoulder: 6,
    rElbow: 14,
    lHip: -5,
    lKnee: -3,
    rHip: 6,
    rKnee: -3,
    pelvisDrop: 0,
    lHandGesture: 'relaxed',
    rHandGesture: 'relaxed',
  } satisfies V3Pose,

  /** 38. Natural upright standing with clear head turn to SCREEN LEFT */
  headTurnLeft: {
    torsoLean: 2,
    spineCurve: 3,
    headTilt: 2,
    headYaw: -0.92,
    lShoulder: -6,
    lElbow: 14,
    rShoulder: 6,
    rElbow: 14,
    lHip: -5,
    lKnee: -3,
    rHip: 6,
    rKnee: -3,
    pelvisDrop: 0,
    lHandGesture: 'relaxed',
    rHandGesture: 'relaxed',
  } satisfies V3Pose,

  /** 39. Tashahhud sitting with hands resting on thighs + clear Tasleem head turn RIGHT */
  tashahhudTurnRight: {
    torsoLean: 8,
    spineCurve: 5,
    headTilt: 6,
    headYaw: 0.96,
    lShoulder: 4,
    lElbow: 14,
    rShoulder: 8,
    rElbow: 16,
    lHip: 48,
    lKnee: -138,
    rHip: 44,
    rKnee: -134,
    pelvisDrop: 38,
    lHandGesture: 'floorFlat',
    rHandGesture: 'floorFlat',
  } satisfies V3Pose,

  /** 40. Tashahhud sitting with hands resting on thighs + clear head turn LEFT */
  tashahhudTurnLeft: {
    torsoLean: 8,
    spineCurve: 5,
    headTilt: 6,
    headYaw: -0.96,
    lShoulder: 4,
    lElbow: 14,
    rShoulder: 8,
    rElbow: 16,
    lHip: 48,
    lKnee: -138,
    rHip: 44,
    rKnee: -134,
    pelvisDrop: 38,
    lHandGesture: 'floorFlat',
    rHandGesture: 'floorFlat',
  } satisfies V3Pose,

  /** 41. Clean front-facing dignified standing (use with `viewAngle="front"` or `"threeQuarter"`) */
  frontStanding: {
    torsoLean: 0,
    spineCurve: 0,
    headTilt: 0,
    headYaw: 0,
    lShoulder: -4,
    lElbow: 12,
    rShoulder: 4,
    rElbow: 12,
    lHip: -4,
    lKnee: -2,
    rHip: 4,
    rKnee: -2,
    pelvisDrop: 0,
    lHandGesture: 'relaxed',
    rHandGesture: 'relaxed',
  } satisfies V3Pose,

  /** 42. Front-facing humble Du'a with both cupped palms raised symmetrically before chest */
  frontDua: {
    torsoLean: 2,
    spineCurve: 2,
    headTilt: -8,
    headYaw: 0,
    lShoulder: 42,
    lElbow: 88,
    rShoulder: 42,
    rElbow: 88,
    lHip: -4,
    lKnee: -2,
    rHip: 4,
    rKnee: -2,
    pelvisDrop: 0,
    lHandGesture: 'duaCup',
    rHandGesture: 'duaCup',
  } satisfies V3Pose,

  /* === NEW v9.0 TWO-CHARACTER INTERACTION & VISUAL PARABLE ACTING POSES (43–50) === */

  /** 43. Comforting hand resting gently on a companion's shoulder (مواساة ودعم أخوي) */
  comfortHandOnShoulder: {
    torsoLean: 6,
    spineCurve: 4,
    headTilt: 8,
    lShoulder: -4,
    lElbow: 24,
    rShoulder: 66,
    rElbow: 26,
    lHip: -5,
    lKnee: -3,
    rHip: 8,
    rKnee: -4,
    pelvisDrop: 0,
    lHandGesture: 'relaxed',
    rHandGesture: 'heartRest',
  } satisfies V3Pose,

  /** 44. Dignified arm raised guiding/pointing toward a distant parable or horizon (الإشارة والتوجيه) */
  pointingHorizon: {
    torsoLean: 4,
    spineCurve: 2,
    headTilt: -10,
    lShoulder: -6,
    lElbow: 22,
    rShoulder: 108,
    rElbow: 14,
    lHip: -7,
    lKnee: -3,
    rHip: 10,
    rKnee: -4,
    pelvisDrop: 0,
    lHandGesture: 'relaxed',
    rHandGesture: 'openSpread',
  } satisfies V3Pose,

  /** 45. Attentive listening in two-character dialogue (الإنصات والحوار المتبادل) */
  dialogueListen: {
    torsoLean: 5,
    spineCurve: 5,
    headTilt: 6,
    lShoulder: 8,
    lElbow: 48,
    rShoulder: 16,
    rElbow: 64,
    lHip: -5,
    lKnee: -3,
    rHip: 6,
    rKnee: -3,
    pelvisDrop: 0,
    lHandGesture: 'relaxed',
    rHandGesture: 'heartRest',
  } satisfies V3Pose,

  /** 46. Warm expressive storytelling / explaining a parable to a companion (الشرح وضرب المثل) */
  dialogueExplain: {
    torsoLean: 7,
    spineCurve: 4,
    headTilt: -3,
    lShoulder: 28,
    lElbow: 72,
    rShoulder: 56,
    rElbow: 54,
    lHip: -6,
    lKnee: -3,
    rHip: 9,
    rKnee: -4,
    pelvisDrop: 0,
    lHandGesture: 'openSpread',
    rHandGesture: 'openSpread',
  } satisfies V3Pose,

  /** 47. Bowed under an invisible/symbolic heavy worldly burden over shoulders (حمل ثِقل الدنيا أو الذنب) */
  carryingHeavyBurden: {
    torsoLean: 32,
    spineCurve: 16,
    headTilt: 22,
    lShoulder: 18,
    lElbow: 118,
    rShoulder: 24,
    rElbow: 122,
    lHip: -10,
    lKnee: -22,
    rHip: 14,
    rKnee: -26,
    pelvisDrop: 8,
    lHandGesture: 'fist',
    rHandGesture: 'fist',
  } satisfies V3Pose,

  /** 48. Straightening tall in sudden relief as a heavy burden falls away (إلقاء العبء والانشراح) */
  dropBurdenRelief: {
    torsoLean: -5,
    spineCurve: -4,
    headTilt: -14,
    lShoulder: -16,
    lElbow: 18,
    rShoulder: 24,
    rElbow: 22,
    lHip: -6,
    lKnee: -2,
    rHip: 8,
    rKnee: -2,
    pelvisDrop: 0,
    lHandGesture: 'openSpread',
    rHandGesture: 'openSpread',
  } satisfies V3Pose,

  /** 49. Quiet self-accountability gazing toward a mirror / reflection (محاسبة النفس والمرآة) */
  mirrorReflectionGaze: {
    torsoLean: 4,
    spineCurve: 4,
    headTilt: 4,
    lShoulder: -4,
    lElbow: 28,
    rShoulder: 52,
    rElbow: 62,
    lHip: -5,
    lKnee: -3,
    rHip: 7,
    rKnee: -3,
    pelvisDrop: 0,
    lHandGesture: 'relaxed',
    rHandGesture: 'openSpread',
  } satisfies V3Pose,

  /** 50. Protective noble stance stepping forward to shelter another figure (الستر والحماية) */
  protectiveEmbraceStand: {
    torsoLean: 10,
    spineCurve: 4,
    headTilt: -4,
    lShoulder: -22,
    lElbow: 40,
    rShoulder: 78,
    rElbow: 36,
    lHip: -14,
    lKnee: -10,
    rHip: 16,
    rKnee: -12,
    pelvisDrop: 2,
    lHandGesture: 'openSpread',
    rHandGesture: 'openSpread',
  } satisfies V3Pose,
};

/**
 * Smooth biomechanical human walk cycle (v8.1 Short Dignified Natural Steps):
 * - Short, realistic modest stride (`15.5°` normal / `12.5°` weary) tailored cleanly under a raised steady Arabic Thobe.
 * - Phase-accurate knee flexion: front leg lands straight at heel-strike while trailing leg lifts softly during passing swing.
 * - Opposite arm/leg counter-swing with elbows naturally held at hip height + genuine ~3.4% vertical body bobbing.
 */
export function buildV3WalkPose(phase: number, weary = false): V3Pose {
  const s = Math.sin(phase);
  const c = Math.cos(phase);
  // Biomechanically phase-shifted smooth knee flexion (peaks near mid-swing passing, straight at heel-strike!)
  const cKnee = Math.cos(phase + 0.35);
  const swingL = Math.pow(0.5 + 0.5 * cKnee, 2.2);
  const swingR = Math.pow(0.5 - 0.5 * cKnee, 2.2);

  // Short dignified stride angles — keeps knees inside steady Thobe while clearly animating crisp lower-leg steps
  const stride = weary ? 12.5 : 15.5;
  const kneeSwing = weary ? 12 : 16;
  const armSwing = weary ? 11 : 17;
  const hipBob = (1 - Math.abs(s)) * (weary ? 2.6 : 2.2);

  return {
    torsoLean: weary ? 16 + Math.abs(s) * 1.8 : 4.5 + Math.abs(s) * 1.4,
    spineCurve: weary ? 11 : 3.5,
    headTilt: weary ? 17 + c * 1.8 : -1.5 + c * 1.6,
    lShoulder: -s * armSwing + (weary ? 10 : 4),
    lElbow: 24 + (0.5 - 0.5 * s) * 14,
    rShoulder: s * armSwing + (weary ? 10 : 4),
    rElbow: 24 + (0.5 + 0.5 * s) * 14,
    lHip: s * stride,
    lKnee: -3.5 - swingL * kneeSwing,
    rHip: -s * stride,
    rKnee: -3.5 - swingR * kneeSwing,
    pelvisDrop: (weary ? 3 : 0) + hipBob,
    lHandGesture: 'relaxed',
    rHandGesture: 'relaxed',
  };
}

export function buildV3SprintPose(phase: number): V3Pose {
  const s = Math.sin(phase);
  const c = Math.cos(phase);
  const swingL = Math.pow(0.5 + 0.5 * c, 1.5);
  const swingR = Math.pow(0.5 - 0.5 * c, 1.5);

  return {
    torsoLean: 28 + Math.abs(s) * 4,
    spineCurve: 3,
    headTilt: -18 + c * 2.5,
    lShoulder: -s * 52 + 8,
    lElbow: 56 + (0.5 - 0.5 * s) * 28,
    rShoulder: s * 52 + 8,
    rElbow: 56 + (0.5 + 0.5 * s) * 28,
    lHip: s * 44,
    lKnee: -12 - swingL * 62,
    rHip: -s * 44,
    rKnee: -12 - swingR * 62,
    pelvisDrop: 3 + (1 - Math.abs(s)) * 4,
    lHandGesture: 'fist',
    rHandGesture: 'fist',
  };
}

/* ============================================================================
 * v8.0 SOFT SCENE-LIT GROUND SHADOW (Soft Radial Gradient + Gaussian Blur — ZERO Hard Black Circles!)
 * ============================================================================ */

export interface SoftGroundShadowProps {
  cx: number;
  cy: number;
  rx: number;
  ry: number;
  /** Optional scene vocal mood preset to auto-tint & calibrate shadow lighting */
  moodPreset?: VocalMoodLighting;
  /** Optional explicit shadow color tint (overrides mood preset tint) */
  shadowColor?: string;
  /** Overall shadow opacity intensity `0..1` (affected by scene lighting intensity) */
  intensity?: number;
  /** Optional horizontal directional light offset in px (shifts soft penumbra away from key light) */
  lightOffsetX?: number;
  /** Enable true SVG Gaussian Blur feathering with wide unclipped bounds (default `true`) */
  useGaussianBlur?: boolean;
}

export const SoftGroundShadow: React.FC<SoftGroundShadowProps> = ({
  cx,
  cy,
  rx,
  ry,
  moodPreset,
  shadowColor,
  intensity,
  lightOffsetX = 0,
  useGaussianBlur = false,
}) => {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');
  const mood = moodPreset ? MOOD_LIGHTING_PRESETS[moodPreset] : undefined;
  const resolvedColor = shadowColor ?? mood?.shadowColor ?? '#120D0A';
  const resolvedIntensity = clamp(intensity ?? mood?.shadowIntensity ?? 0.54, 0.05, 0.92);

  const gradPenumbraId = `sgs-pen-${uid}`;
  const gradCoreId = `sgs-core-${uid}`;
  const blurFilterId = `sgs-blur-${uid}`;

  return (
    <g pointerEvents="none">
      <defs>
        {/* v9.0 Fast 6-stop smooth feathered radial gradient — visually velvety soft with ZERO SVG filter CPU cost! */}
        <radialGradient id={gradPenumbraId} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={resolvedColor} stopOpacity={resolvedIntensity * 0.68} />
          <stop offset="28%" stopColor={resolvedColor} stopOpacity={resolvedIntensity * 0.48} />
          <stop offset="52%" stopColor={resolvedColor} stopOpacity={resolvedIntensity * 0.24} />
          <stop offset="74%" stopColor={resolvedColor} stopOpacity={resolvedIntensity * 0.09} />
          <stop offset="90%" stopColor={resolvedColor} stopOpacity={resolvedIntensity * 0.02} />
          <stop offset="100%" stopColor={resolvedColor} stopOpacity="0" />
        </radialGradient>
        <radialGradient id={gradCoreId} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={resolvedColor} stopOpacity={resolvedIntensity * 0.86} />
          <stop offset="42%" stopColor={resolvedColor} stopOpacity={resolvedIntensity * 0.44} />
          <stop offset="76%" stopColor={resolvedColor} stopOpacity={resolvedIntensity * 0.12} />
          <stop offset="100%" stopColor={resolvedColor} stopOpacity="0" />
        </radialGradient>
        {useGaussianBlur && (
          <filter
            id={blurFilterId}
            x="-60%"
            y="-140%"
            width="220%"
            height="380%"
            colorInterpolationFilters="sRGB"
          >
            <feGaussianBlur stdDeviation="4.5" />
          </filter>
        )}
      </defs>

      {/* Outer feathered ambient penumbra (zero hard edge!) */}
      <ellipse
        cx={cx + lightOffsetX * 1.15}
        cy={cy + 2}
        rx={rx * 1.54}
        ry={ry * 1.82}
        fill={`url(#${gradPenumbraId})`}
        filter={useGaussianBlur ? `url(#${blurFilterId})` : undefined}
      />

      {/* Inner grounded contact occlusion beneath soles/knees */}
      <ellipse
        cx={cx + lightOffsetX * 0.35}
        cy={cy}
        rx={rx * 0.94}
        ry={ry * 0.88}
        fill={`url(#${gradCoreId})`}
      />
    </g>
  );
};

/* ============================================================================
 * v8.0 AUTHENTIC ARABIC THOBE CHARACTER RENDERER (ZERO SUPERMAN CAPE!)
 * ============================================================================ */

export interface SculptedSilhouetteProps {
  pose: V3Pose;
  x: number;
  y: number;
  /** Optional floor Y coordinate: when provided, automatically locks lowest foot/knee/forehead contact onto `groundY`! */
  groundY?: number;
  /** Optional vertical lift above `groundY` (for jumps/ascension when `groundY` is used) */
  airLift?: number;
  scale?: number;
  facing?: 1 | -1;
  /** v9.0 Spatial camera angle (`'side'` default | `'threeQuarter'` | `'front'` | `'back'`) for side + 2.5D depth storytelling */
  viewAngle?: CharacterViewAngle;
  /** v9.0 Walk cycle phase (radians) for 2.5D front/back depth walking (`computeDepthWalk`) */
  depthWalkPhase?: number;
  /** v9.0 Blend `0..1` for 2.5D front/back stepping animation (`0` = standing, `1` = full depth walk) */
  depthWalkBlend?: number;
  /** v8.0 Clear horizontal head turn override (`-1` = look LEFT, `0` = straight, `+1` = look RIGHT); falls back to `pose.headYaw` */
  headYaw?: number;
  /** Curated Arabic Thobe lighting preset (`ivory` | `sand` | `midnight` | `charcoal` | `slate`) */
  thobePreset?: ThobePreset;
  /** Optional vocal mood preset to auto-harmonize soft ground shadow tint & intensity */
  moodPreset?: VocalMoodLighting;
  /** Optional explicit ground shadow color tint (replaces hard black circle!) */
  shadowColor?: string;
  /** Optional ground shadow intensity `0..1` */
  shadowIntensity?: number;
  /** Optional directional light shadow shift in px */
  lightOffsetX?: number;
  /** Optional modest headwear (`none` | `taqiyah` | `ghutra`) — default `none` */
  headwear?: HeadwearStyle;
  /** v7.0 canonical outfit mode: `thobe` (default, removes Superman cape & ribbon completely) */
  garmentMode?: GarmentMode;
  /** Full-length tailored Arabic Thobe with stand collar & cuffed sleeves (default `true`) */
  showThobe?: boolean;
  /**
   * Hem lift in local units (v8.1 canonical default `34` = raised mid-calf Sunnah length
   * clearly revealing sculpted moving legs & ankles beneath the steady Thobe; pass `0` for full ankle drape).
   */
  thobeHemLift?: number;
  /**
   * Locks the Thobe skirt steadily to the torso/pelvis (ZERO ankle stretching, ZERO hem sway)
   * so the garment stays completely steady while the legs swing and stride visibly underneath! (v8.1 default `true`).
   */
  steadyThobe?: boolean;
  /** Optional subtle accent color for Thobe collar, placket & cuff rim */
  collarAccent?: string;
  color?: string;
  backColor?: string;
  glowColor?: string;
  rimHighlight?: string;
  opacity?: number;
  showShadow?: boolean;
  shadowY?: number;
  showReflection?: boolean;
  reflectionOpacity?: number;
  /** @deprecated Removed in v7.0 (`garmentMode="thobe"` suppresses flying Superman ribbon) */
  showScarf?: boolean;
  /** @deprecated Legacy scarf color */
  scarfColor?: string;
  /** @deprecated Legacy scarf length */
  scarfLength?: number;
  /** Gentle ambient breeze for subtle hem movement (`0..2`) */
  scarfWind?: number;
  /** @deprecated Removed in v7.0 (`garmentMode="thobe"` removes Superman cape completely) */
  showCloak?: boolean;
  /** @deprecated Legacy cloak color */
  cloakColor?: string;
  /** Alias for `showThobe` (kept for backwards compatibility; default `true`) */
  showTunic?: boolean;
  /** Subtle organic chest & head breathing life (default `true`) */
  enableBreathing?: boolean;
  /** Emotional micro-tremble intensity `0..1` (for weeping, awe, fear, or intense Du'a) */
  tremor?: number;
  /** Soft built-in luminous Qalb glow radiating inside the chest `0..1` */
  innerHeartGlow?: number;
  /** v7.0 Native FPS-independent time in seconds (pass `localSec` directly at 30fps!) */
  timeSec?: number;
  /** Legacy 60fps-baseline frame counter (used only if `timeSec` is omitted) */
  frame?: number;
}

const SilhouetteBodyPaths: React.FC<{
  j: V3Joints;
  pose: V3Pose;
  scale: number;
  facing: 1 | -1;
  viewAngle: CharacterViewAngle;
  headYaw: number;
  color: string;
  backColor: string;
  foldShadow: string;
  collarAccent: string;
  glowColor: string;
  rimHighlight: string;
  headwear: HeadwearStyle;
  showThobe: boolean;
  thobeHemLift: number;
  steadyThobe: boolean;
  breeze: number;
  innerHeartGlow: number;
  gradPrefix: string;
  tSec: number;
  isReflection?: boolean;
}> = ({
  j,
  pose,
  scale,
  facing,
  viewAngle,
  headYaw,
  color,
  backColor,
  foldShadow,
  collarAccent,
  glowColor,
  rimHighlight,
  headwear,
  showThobe,
  thobeHemLift,
  steadyThobe,
  breeze,
  innerHeartGlow,
  gradPrefix,
  tSec,
  isReflection = false,
}) => {
  const headR = SEG.headR * scale;
  const dirBack = -facing;
  const hemLift = Math.max(0, thobeHemLift);
  const showExposedMovingLegs = showThobe && (hemLift >= 6 || steadyThobe);

  // Spine unit axis & anatomical back/front normals
  const spineDx = j.shoulder.x - j.pelvis.x;
  const spineDy = j.shoulder.y - j.pelvis.y;
  const spineLen = Math.hypot(spineDx, spineDy) || 1;
  const spineUx = spineDx / spineLen;
  const spineUy = spineDy / spineLen;
  // Back normal: standing points horizontally behind (-facing, 0); Ruku'/Sujood points UP over back (0, -1)
  const backNx = (spineDy / spineLen) * facing;
  const backNy = (-spineDx / spineLen) * facing;
  const frontNx = -backNx;
  const frontNy = -backNy;

  // Detect posture category so the full-length Arabic Thobe drapes naturally in EVERY pose!
  const isDeepBowOrSujood = pose.torsoLean > 58;
  const isSeatedChair =
    !isDeepBowOrSujood &&
    (pose.pelvisDrop ?? 0) >= 20 &&
    Math.max(pose.lHip, pose.rHip) >= 58 &&
    Math.min(pose.lKnee, pose.rKnee) > -106;
  const isKneelingFloor =
    !isDeepBowOrSujood &&
    !isSeatedChair &&
    (pose.pelvisDrop ?? 0) >= 20 &&
    Math.min(pose.lKnee, pose.rKnee) <= -106;

  // Gentle organic fabric sway at the lower ankle hem (zero sway when `steadyThobe` is active!)
  const hemSway = steadyThobe
    ? 0
    : Math.sin(tSec * 2.8 + breeze * 0.4) * (2.2 + Math.min(1.5, breeze) * 1.4) * scale;

  // Key limb bounds for ankle-length or raised steady Thobe tailoring
  const frontAnkleX =
    facing === 1 ? Math.max(j.lAnkle.x, j.rAnkle.x) : Math.min(j.lAnkle.x, j.rAnkle.x);
  const rearAnkleX =
    facing === 1 ? Math.min(j.lAnkle.x, j.rAnkle.x) : Math.max(j.lAnkle.x, j.rAnkle.x);
  const frontKneeX =
    facing === 1 ? Math.max(j.lKnee.x, j.rKnee.x) : Math.min(j.lKnee.x, j.rKnee.x);
  const rearKneeX =
    facing === 1 ? Math.min(j.lKnee.x, j.rKnee.x) : Math.max(j.lKnee.x, j.rKnee.x);

  const ankleHemY = steadyThobe
    ? Math.min(j.lowestY - (10 + hemLift) * scale, j.pelvis.y + (108 - hemLift) * scale)
    : Math.min(
        j.lowestY - (8.5 + hemLift) * scale,
        Math.max(j.lAnkle.y, j.rAnkle.y) - (1.5 + hemLift) * scale
      );
  const rearAnkleY = Math.min(j.lowestY - 4.5 * scale, Math.max(j.lAnkle.y, j.rAnkle.y) + 1.5 * scale);
  const frontKneeY = Math.min(j.lowestY - 4.5 * scale, Math.max(j.lKnee.y, j.rKnee.y) + 2 * scale);

  // Full-length SINGLE-PIECE UNIFIED Arabic Thobe path (shoulder/collar -> chest -> waist -> hem)
  // When `steadyThobe` is true, the hem stays strictly locked to pelvis X so the robe never stretches with ankles!
  const frontHemX = steadyThobe
    ? j.pelvis.x + facing * 22.5 * scale
    : frontAnkleX + facing * 13.5 * scale + hemSway * 0.35;
  const backHemX = steadyThobe
    ? j.pelvis.x + dirBack * 23.5 * scale
    : rearAnkleX + dirBack * 17.5 * scale + dirBack * Math.abs(hemSway);
  const midHemX = (frontHemX + backHemX) * 0.5;
  const hemMinX = Math.min(frontHemX, backHemX);
  const hemMaxX = Math.max(frontHemX, backHemX);

  // Exposed lower-leg origin tucked cleanly UP inside the steady Thobe hem at true knee height (ZERO seam/clipping!)
  const computeExposedLegOrigin = (knee: Vec2, ankle: Vec2): Vec2 => {
    const legTopY = Math.min(ankleHemY - 14 * scale, ankle.y - 16 * scale);
    const dy = ankle.y - knee.y;
    const tTop = Math.abs(dy) > 1 ? clamp((legTopY - knee.y) / dy, 0, 0.55) : 0;
    const rawTopX = knee.x + (ankle.x - knee.x) * tTop;
    const clampedTopX = clamp(rawTopX, hemMinX + 5.5 * scale, hemMaxX - 5.5 * scale);
    return { x: clampedTopX, y: legTopY };
  };
  const lExposedTop = computeExposedLegOrigin(j.lKnee, j.lAnkle);
  const rExposedTop = computeExposedLegOrigin(j.rKnee, j.rAnkle);

  // Leg/sirwal palette: ensures moving legs stay crisp & readable on BOTH light and dark Thobes (no perimeter stroke loop!)
  const isVeryDarkThobe =
    foldShadow.toLowerCase() === '#0a0c12' ||
    foldShadow.toLowerCase() === '#0e0c0b' ||
    foldShadow.toLowerCase() === '#161b22';
  const exposedFarLegFill = isVeryDarkThobe ? '#222A38' : foldShadow;
  const exposedNearLegFill = isVeryDarkThobe ? '#38455A' : backColor;

  const shFrontX = j.shoulder.x + frontNx * 14.8 * scale;
  const shFrontY = j.shoulder.y + frontNy * 14.8 * scale;
  const shBackX = j.shoulder.x + backNx * 15.6 * scale;
  const shBackY = j.shoulder.y + backNy * 15.6 * scale;
  const shCapX = j.shoulder.x + spineUx * 6.5 * scale;
  const shCapY = j.shoulder.y + spineUy * 6.5 * scale;
  const chestFrontX = j.pelvis.x + spineDx * 0.74 + frontNx * 17.4 * scale;
  const chestFrontY = j.pelvis.y + spineDy * 0.74 + frontNy * 17.4 * scale;
  const midBackX = j.midSpine.x + backNx * 15.2 * scale;
  const midBackY = j.midSpine.y + backNy * 15.2 * scale;

  let thobeDrapePath: string;
  if (isDeepBowOrSujood) {
    // Modest continuous full-back-to-ankle Arabic Thobe drape in Ruku' & Sujood
    thobeDrapePath = [
      `M ${(j.shoulder.x + backNx * 16 * scale).toFixed(1)} ${(j.shoulder.y + backNy * 16 * scale).toFixed(1)}`,
      `C ${(j.midSpine.x + backNx * 21.5 * scale).toFixed(1)} ${(j.midSpine.y + backNy * 21.5 * scale).toFixed(1)}, ${(j.pelvis.x + backNx * 16.5 * scale + dirBack * 15 * scale).toFixed(1)} ${(j.pelvis.y + backNy * 15.5 * scale).toFixed(1)}, ${(rearAnkleX + dirBack * 14 * scale).toFixed(1)} ${rearAnkleY.toFixed(1)}`,
      `L ${(frontKneeX + facing * 11 * scale).toFixed(1)} ${frontKneeY.toFixed(1)}`,
      `Q ${j.chest.x.toFixed(1)} ${(j.chest.y + 11 * scale).toFixed(1)} ${(j.shoulder.x - backNx * 8 * scale).toFixed(1)} ${(j.shoulder.y - backNy * 8 * scale).toFixed(1)}`,
      'Z',
    ].join(' ');
  } else if (isSeatedChair) {
    // Unified single-piece seated Arabic Thobe: shoulder -> chest -> lap -> over knees -> ankles -> seat back -> shoulder
    const kneeTopY = Math.min(j.lKnee.y, j.rKnee.y) - 10 * scale;
    const seatBackX = j.pelvis.x + dirBack * 17.5 * scale;
    const seatBackY = j.pelvis.y + 12 * scale;
    const hemSeatedFrontX = frontAnkleX + facing * 13.5 * scale;
    const hemSeatedBackX = rearAnkleX + dirBack * 14.5 * scale;
    const hemSeatedY = Math.min(
      j.lowestY - (7.5 + hemLift * 0.58) * scale,
      Math.max(j.lAnkle.y, j.rAnkle.y) - (1 + hemLift * 0.58) * scale
    );

    thobeDrapePath = [
      `M ${shFrontX.toFixed(1)} ${shFrontY.toFixed(1)}`,
      `Q ${chestFrontX.toFixed(1)} ${chestFrontY.toFixed(1)} ${(j.midSpine.x + frontNx * 13.5 * scale).toFixed(1)} ${(j.midSpine.y + frontNy * 13.5 * scale).toFixed(1)}`,
      `Q ${(j.pelvis.x + facing * 22 * scale).toFixed(1)} ${(j.pelvis.y - 6 * scale).toFixed(1)} ${(frontKneeX + facing * 12 * scale).toFixed(1)} ${kneeTopY.toFixed(1)}`,
      `Q ${(frontKneeX + facing * 16.5 * scale).toFixed(1)} ${(frontKneeY + 8 * scale).toFixed(1)} ${hemSeatedFrontX.toFixed(1)} ${hemSeatedY.toFixed(1)}`,
      `Q ${((hemSeatedFrontX + hemSeatedBackX) * 0.5).toFixed(1)} ${(hemSeatedY + 5 * scale).toFixed(1)} ${hemSeatedBackX.toFixed(1)} ${hemSeatedY.toFixed(1)}`,
      `L ${(rearKneeX + dirBack * 10 * scale).toFixed(1)} ${(frontKneeY + 6 * scale).toFixed(1)}`,
      `Q ${seatBackX.toFixed(1)} ${(seatBackY + 10 * scale).toFixed(1)} ${seatBackX.toFixed(1)} ${seatBackY.toFixed(1)}`,
      `Q ${midBackX.toFixed(1)} ${midBackY.toFixed(1)} ${shBackX.toFixed(1)} ${shBackY.toFixed(1)}`,
      `Q ${shCapX.toFixed(1)} ${shCapY.toFixed(1)} ${shFrontX.toFixed(1)} ${shFrontY.toFixed(1)}`,
      'Z',
    ].join(' ');
  } else if (isKneelingFloor) {
    // Unified single-piece kneeling / Tashahhud / Du'a Arabic Thobe from shoulder cleanly down to prayer floor
    const kneelFrontX = frontKneeX + facing * 14.5 * scale;
    const kneelBackX = rearAnkleX + dirBack * 15.5 * scale;
    const kneelFloorY = j.lowestY - 5 * scale;

    thobeDrapePath = [
      `M ${shFrontX.toFixed(1)} ${shFrontY.toFixed(1)}`,
      `Q ${chestFrontX.toFixed(1)} ${chestFrontY.toFixed(1)} ${(j.midSpine.x + frontNx * 13.5 * scale).toFixed(1)} ${(j.midSpine.y + frontNy * 13.5 * scale).toFixed(1)}`,
      `Q ${(j.pelvis.x + facing * 21 * scale).toFixed(1)} ${(j.pelvis.y + 8 * scale).toFixed(1)} ${kneelFrontX.toFixed(1)} ${kneelFloorY.toFixed(1)}`,
      `Q ${((kneelFrontX + kneelBackX) * 0.5).toFixed(1)} ${(kneelFloorY + 4 * scale).toFixed(1)} ${kneelBackX.toFixed(1)} ${kneelFloorY.toFixed(1)}`,
      `Q ${(j.pelvis.x + dirBack * 20.5 * scale).toFixed(1)} ${(j.pelvis.y + 12 * scale).toFixed(1)} ${midBackX.toFixed(1)} ${midBackY.toFixed(1)}`,
      `Q ${(j.shoulder.x + backNx * 16 * scale).toFixed(1)} ${(j.shoulder.y + backNy * 16 * scale + 12 * scale).toFixed(1)} ${shBackX.toFixed(1)} ${shBackY.toFixed(1)}`,
      `Q ${shCapX.toFixed(1)} ${shCapY.toFixed(1)} ${shFrontX.toFixed(1)} ${shFrontY.toFixed(1)}`,
      'Z',
    ].join(' ');
  } else {
    // Unified single-piece standing / walking tailored full-length Arabic Thobe (collar to ankles, ZERO inner seams!)
    const hipCtrlF = { x: j.pelvis.x + facing * 17 * scale, y: j.pelvis.y + 16 * scale };
    const hipCtrlB = { x: j.pelvis.x + dirBack * 18.5 * scale, y: j.pelvis.y + 14 * scale };

    thobeDrapePath = [
      `M ${shFrontX.toFixed(1)} ${shFrontY.toFixed(1)}`,
      `C ${chestFrontX.toFixed(1)} ${chestFrontY.toFixed(1)}, ${hipCtrlF.x.toFixed(1)} ${hipCtrlF.y.toFixed(1)}, ${frontHemX.toFixed(1)} ${ankleHemY.toFixed(1)}`,
      `Q ${midHemX.toFixed(1)} ${(ankleHemY + 6.5 * scale).toFixed(1)} ${backHemX.toFixed(1)} ${(ankleHemY - 1.5 * scale).toFixed(1)}`,
      `C ${hipCtrlB.x.toFixed(1)} ${hipCtrlB.y.toFixed(1)}, ${midBackX.toFixed(1)} ${midBackY.toFixed(1)}, ${shBackX.toFixed(1)} ${shBackY.toFixed(1)}`,
      `Q ${shCapX.toFixed(1)} ${shCapY.toFixed(1)} ${shFrontX.toFixed(1)} ${shFrontY.toFixed(1)}`,
      'Z',
    ].join(' ');
  }

  // Tailored full-length forearm sleeves + wrist cuffs
  const lForearmSleeve = thobeForearmSleevePath(j.lElbow, j.lHand, scale * 0.94, facing);
  const rForearmSleeve = thobeForearmSleevePath(j.rElbow, j.rHand, scale, facing);

  // Arabic Thobe Mandarin Stand Collar (ياقة الثوب الواقفة) & Chest Placket (جبزور الثوب)
  const collarBaseX = j.shoulder.x + spineUx * 3.5 * scale;
  const collarBaseY = j.shoulder.y + spineUy * 3.5 * scale;
  const collarTopX = j.shoulder.x + spineUx * 11.5 * scale;
  const collarTopY = j.shoulder.y + spineUy * 11.5 * scale;
  const collarW = 10.5 * scale;
  const collarPath = [
    `M ${(collarBaseX - frontNx * collarW).toFixed(1)} ${(collarBaseY - frontNy * collarW).toFixed(1)}`,
    `L ${(collarTopX - frontNx * (collarW * 0.88)).toFixed(1)} ${(collarTopY - frontNy * (collarW * 0.88)).toFixed(1)}`,
    `Q ${(collarTopX + frontNx * (collarW * 0.2)).toFixed(1)} ${(collarTopY + frontNy * (collarW * 0.2) + 2.5 * scale).toFixed(1)} ${(collarTopX + frontNx * (collarW * 0.92)).toFixed(1)} ${(collarTopY + frontNy * (collarW * 0.92)).toFixed(1)}`,
    `L ${(collarBaseX + frontNx * (collarW * 1.05)).toFixed(1)} ${(collarBaseY + frontNy * (collarW * 1.05)).toFixed(1)}`,
    `Q ${(collarBaseX + frontNx * (collarW * 0.1)).toFixed(1)} ${(collarBaseY + frontNy * (collarW * 0.1) + 4.5 * scale).toFixed(1)} ${(collarBaseX - frontNx * collarW).toFixed(1)} ${(collarBaseY - frontNy * collarW).toFixed(1)}`,
    'Z',
  ].join(' ');

  // Vertical chest placket line descending cleanly down upper chest
  const placketTopX = collarBaseX + frontNx * (9.2 * scale);
  const placketTopY = collarBaseY + frontNy * (9.2 * scale);
  const placketBotX = j.pelvis.x + spineUx * (SEG.torso * 0.56 * scale) + frontNx * (14.2 * scale);
  const placketBotY = j.pelvis.y + spineUy * (SEG.torso * 0.56 * scale) + frontNy * (14.2 * scale);

  const bodyGradId = `${gradPrefix}-body`;
  const heartGradId = `${gradPrefix}-heart`;
  const bodyFill = isReflection ? color : `url(#${bodyGradId})`;

  return (
    <g>
      {!isReflection && (
        <defs>
          <linearGradient
            id={bodyGradId}
            gradientUnits="userSpaceOnUse"
            x1={j.pelvis.x - facing * 42 * scale}
            y1={j.shoulder.y}
            x2={j.pelvis.x + facing * 42 * scale}
            y2={j.pelvis.y + 90 * scale}
          >
            <stop offset="0%" stopColor={backColor} />
            <stop offset="48%" stopColor={color} />
            <stop offset="100%" stopColor={color} />
          </linearGradient>
          {innerHeartGlow > 0.02 && (
            <radialGradient id={heartGradId} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FFFDF5" stopOpacity={0.92 * innerHeartGlow} />
              <stop offset="38%" stopColor={glowColor} stopOpacity={0.55 * innerHeartGlow} />
              <stop offset="100%" stopColor={glowColor} stopOpacity="0" />
            </radialGradient>
          )}
        </defs>
      )}

      {/* Subtle atmospheric rim glow ONLY in legacy non-Thobe mode (ZERO inner body outline poking behind the Thobe!) */}
      {!isReflection && !showThobe && (
        <g opacity={0.14}>
          <circle cx={j.head.x} cy={j.head.y} r={headR * 1.42} fill={glowColor} />
          <path
            d={`M ${j.pelvis.x} ${j.pelvis.y} Q ${j.midSpine.x} ${j.midSpine.y} ${j.shoulder.x} ${j.shoulder.y}`}
            fill="none"
            stroke={glowColor}
            strokeWidth={36 * scale}
            strokeLinecap="round"
          />
        </g>
      )}

      {/* 1. FAR (LEFT) FOOT, LEG (exposed when Thobe hem is raised!) & FULL-SLEEVE FAR ARM */}
      <g>
        {!showThobe && (
          <>
            <path
              d={sculptedLimbPath(
                j.lHipJoint,
                j.lKnee,
                10.8 * scale,
                9.8 * scale,
                9.0 * scale,
                6.8 * scale,
                facing
              )}
              fill={backColor}
            />
            <path
              d={sculptedLimbPath(
                j.lKnee,
                j.lAnkle,
                6.8 * scale,
                6.2 * scale,
                7.4 * scale,
                4.6 * scale,
                facing
              )}
              fill={backColor}
            />
          </>
        )}
        {showExposedMovingLegs && !isDeepBowOrSujood && !isKneelingFloor && (
          <path
            d={sculptedLimbPath(
              isSeatedChair ? j.lKnee : lExposedTop,
              j.lAnkle,
              7.0 * scale,
              6.2 * scale,
              7.4 * scale,
              4.6 * scale,
              facing
            )}
            fill={exposedFarLegFill}
          />
        )}
        <SculptedFoot
          ankle={j.lAnkle}
          footDeg={j.lFootDeg}
          scale={scale * 0.96}
          facing={facing}
          fill={showExposedMovingLegs ? exposedFarLegFill : backColor}
        />

        {/* Far upper sleeve + full cuffed forearm sleeve + articulated left hand */}
        <path
          d={
            showThobe
              ? drapedSleevePath(j.lShoulderJoint, j.lElbow, scale * 0.94, facing)
              : sculptedLimbPath(
                  j.lShoulderJoint,
                  j.lElbow,
                  8.6 * scale,
                  7.4 * scale,
                  7.2 * scale,
                  5.6 * scale,
                  facing
                )
          }
          fill={backColor}
        />
        <path
          d={
            showThobe
              ? lForearmSleeve.sleeveD
              : sculptedLimbPath(
                  j.lElbow,
                  j.lHand,
                  5.8 * scale,
                  5.5 * scale,
                  5.2 * scale,
                  4.0 * scale,
                  facing
                )
          }
          fill={backColor}
        />
        {/* Seamless elbow fabric bridge when wearing full-length Thobe sleeve */}
        {showThobe && <circle cx={j.lElbow.x} cy={j.lElbow.y} r={7.4 * scale} fill={backColor} />}
        <ExpressiveHand
          wrist={j.lHand}
          forearmDeg={j.lForearmDeg}
          wristPitch={pose.lWristPitch}
          gesture={pose.lHandGesture}
          scale={scale * 0.95}
          facing={facing}
          fill={backColor}
        />
      </g>

      {/* 2. NEAR (RIGHT) FOOT, EXPOSED LEG + FULL-LENGTH/RAISED TAILORED ARABIC THOBE + TORSO + COLLAR + HEAD */}
      <g>
        {!showThobe && (
          <>
            <path
              d={sculptedLimbPath(
                j.rHipJoint,
                j.rKnee,
                11.4 * scale,
                10.4 * scale,
                9.4 * scale,
                7.2 * scale,
                facing
              )}
              fill={bodyFill}
            />
            <path
              d={sculptedLimbPath(
                j.rKnee,
                j.rAnkle,
                7.2 * scale,
                6.5 * scale,
                7.8 * scale,
                4.8 * scale,
                facing
              )}
              fill={bodyFill}
            />
          </>
        )}
        {showExposedMovingLegs && !isDeepBowOrSujood && !isKneelingFloor && (
          <path
            d={sculptedLimbPath(
              isSeatedChair ? j.rKnee : rExposedTop,
              j.rAnkle,
              7.4 * scale,
              6.5 * scale,
              7.8 * scale,
              4.8 * scale,
              facing
            )}
            fill={exposedNearLegFill}
          />
        )}
        <SculptedFoot
          ankle={j.rAnkle}
          footDeg={j.rFootDeg}
          scale={scale}
          facing={facing}
          fill={showExposedMovingLegs ? exposedNearLegFill : backColor}
        />

        {/* Full-Length Tailored Arabic Thobe Robe (Ankle-Length, Volumetric Woven Folds) */}
        {showThobe && (
          <g>
            {/* Subtle inner shadow lining inside bottom hem for 3D depth */}
            {!isReflection && !isDeepBowOrSujood && !isSeatedChair && !isKneelingFloor && (
              <ellipse
                cx={midHemX}
                cy={ankleHemY + 2 * scale}
                rx={Math.max(14 * scale, Math.abs(frontHemX - backHemX) * 0.45)}
                ry={4.2 * scale}
                fill={foldShadow}
                opacity={0.78}
              />
            )}

            <path d={thobeDrapePath} fill={bodyFill} />

            {/* Sculpted back-drape shadow in deep bow/Sujood */}
            {!isReflection && isDeepBowOrSujood && (
              <path
                d={`M ${(j.shoulder.x + backNx * 16 * scale).toFixed(1)} ${(j.shoulder.y + backNy * 16 * scale).toFixed(1)} C ${(j.midSpine.x + backNx * 21.5 * scale).toFixed(1)} ${(j.midSpine.y + backNy * 21.5 * scale).toFixed(1)}, ${(j.pelvis.x + backNx * 16.5 * scale + dirBack * 15 * scale).toFixed(1)} ${(j.pelvis.y + backNy * 15.5 * scale).toFixed(1)}, ${(rearAnkleX + dirBack * 14 * scale).toFixed(1)} ${rearAnkleY.toFixed(1)} L ${(rearAnkleX + facing * 18 * scale).toFixed(1)} ${rearAnkleY.toFixed(1)} Q ${j.pelvis.x.toFixed(1)} ${(j.pelvis.y + 6 * scale).toFixed(1)} ${j.midSpine.x.toFixed(1)} ${j.midSpine.y.toFixed(1)} Z`}
                fill={foldShadow}
                opacity={0.48}
              />
            )}

            {/* Volumetric woven cotton vertical fold creases (standing/walking) */}
            {!isReflection && !isDeepBowOrSujood && !isSeatedChair && !isKneelingFloor && (
              <>
                <path
                  d={`M ${(j.pelvis.x + dirBack * 4 * scale).toFixed(1)} ${(j.pelvis.y + 6 * scale).toFixed(1)} Q ${(j.pelvis.x + dirBack * 7 * scale).toFixed(1)} ${(j.pelvis.y + (ankleHemY - j.pelvis.y) * 0.54).toFixed(1)} ${(midHemX + dirBack * 6 * scale).toFixed(1)} ${(ankleHemY - 2 * scale).toFixed(1)}`}
                  fill="none"
                  stroke={foldShadow}
                  strokeOpacity={0.34}
                  strokeWidth={2.4 * scale}
                  strokeLinecap="round"
                />
                <path
                  d={`M ${(j.pelvis.x + facing * 6.5 * scale).toFixed(1)} ${(j.pelvis.y + 5 * scale).toFixed(1)} Q ${(j.pelvis.x + facing * 9 * scale).toFixed(1)} ${(j.pelvis.y + (ankleHemY - j.pelvis.y) * 0.56).toFixed(1)} ${(frontHemX - facing * 8 * scale).toFixed(1)} ${(ankleHemY - 3 * scale).toFixed(1)}`}
                  fill="none"
                  stroke={rimHighlight}
                  strokeOpacity={0.28}
                  strokeWidth={1.8 * scale}
                  strokeLinecap="round"
                />
                {/* Crisp subtle stitched bottom Thobe hem line */}
                <path
                  d={`M ${(frontHemX - facing * 2 * scale).toFixed(1)} ${(ankleHemY - 3.2 * scale).toFixed(1)} Q ${midHemX.toFixed(1)} ${(ankleHemY + 3.2 * scale).toFixed(1)} ${(backHemX - dirBack * 2 * scale).toFixed(1)} ${(ankleHemY - 4.2 * scale).toFixed(1)}`}
                  fill="none"
                  stroke={collarAccent}
                  strokeOpacity={0.24}
                  strokeWidth={1.3 * scale}
                  strokeLinecap="round"
                />
              </>
            )}

            {/* Seated lap-to-shin fabric fold crease */}
            {!isReflection && isSeatedChair && (
              <path
                d={`M ${(j.pelvis.x + facing * 10 * scale).toFixed(1)} ${(j.pelvis.y + 2 * scale).toFixed(1)} Q ${(frontKneeX + facing * 2 * scale).toFixed(1)} ${(frontKneeY - 2 * scale).toFixed(1)} ${(frontAnkleX + facing * 2 * scale).toFixed(1)} ${(ankleHemY - 4 * scale).toFixed(1)}`}
                fill="none"
                stroke={foldShadow}
                strokeOpacity={0.32}
                strokeWidth={2.2 * scale}
                strokeLinecap="round"
              />
            )}
          </g>
        )}

        {/* Inner sculpted pelvis & torso are COMPLETELY HIDDEN when wearing the unified full-length Arabic Thobe! */}
        {!showThobe && !isDeepBowOrSujood && (
          <circle cx={j.pelvis.x} cy={j.pelvis.y} r={11.5 * scale} fill={bodyFill} />
        )}
        {!showThobe && (
          <path
            d={sculptedTorsoPath(j.pelvis, j.midSpine, j.shoulder, scale, facing)}
            fill={bodyFill}
          />
        )}

        {/* Rim-light contour: chest front when upright, smooth coherent back arch when in Ruku'/Sujood */}
        {!isReflection && !isDeepBowOrSujood && (
          <path
            d={`M ${(j.shoulder.x + facing * 14 * scale).toFixed(1)} ${(j.shoulder.y + 4 * scale).toFixed(1)} Q ${(j.chest.x + facing * 13 * scale).toFixed(1)} ${j.chest.y.toFixed(1)} ${(j.midSpine.x + facing * 11 * scale).toFixed(1)} ${j.midSpine.y.toFixed(1)}`}
            fill="none"
            stroke={rimHighlight}
            strokeOpacity={0.36}
            strokeWidth={2.0 * scale}
            strokeLinecap="round"
          />
        )}
        {!isReflection && isDeepBowOrSujood && (
          <path
            d={`M ${(j.pelvis.x + backNx * 13.8 * scale).toFixed(1)} ${(j.pelvis.y + backNy * 13.2 * scale).toFixed(1)} Q ${(j.midSpine.x + backNx * 16.5 * scale).toFixed(1)} ${(j.midSpine.y + backNy * 16.5 * scale).toFixed(1)} ${(j.shoulder.x + backNx * 13.5 * scale).toFixed(1)} ${(j.shoulder.y + backNy * 13.5 * scale).toFixed(1)}`}
            fill="none"
            stroke={rimHighlight}
            strokeOpacity={0.26}
            strokeWidth={1.8 * scale}
            strokeLinecap="round"
          />
        )}

        {/* Smooth trapezius/shoulder-to-neck bridge in Sujood so head stays seamlessly connected to coherent back */}
        {isDeepBowOrSujood && (
          <circle
            cx={(j.shoulder.x + j.neck.x) * 0.5}
            cy={(j.shoulder.y + j.neck.y) * 0.5}
            r={12.5 * scale}
            fill={bodyFill}
          />
        )}

        {/* 100% Faceless Aniconic Noble Human Head & Neck (+ clear headYaw turn & Taqiyah / Ghutra) */}
        <SculptedAniconicHead
          head={j.head}
          neck={j.neck}
          shoulder={j.shoulder}
          headAngleDeg={j.headAngleDeg}
          headYaw={headYaw}
          viewAngle={viewAngle}
          scale={scale}
          facing={facing}
          fill={bodyFill}
          backFill={foldShadow}
          rimHighlight={rimHighlight}
          showRim={!isReflection}
          headwear={headwear}
          collarAccent={collarAccent}
        />

        {/* Authentic Arabic Thobe Stand Collar (ياقة الثوب) & Front Chest Placket (جبزور) */}
        {showThobe && !isReflection && !isDeepBowOrSujood && (
          <g>
            <path
              d={collarPath}
              fill={color}
              stroke={collarAccent}
              strokeOpacity={0.58}
              strokeWidth={1.6 * scale}
              strokeLinejoin="round"
            />
            {/* Tailored vertical chest placket seam */}
            <line
              x1={placketTopX.toFixed(1)}
              y1={placketTopY.toFixed(1)}
              x2={placketBotX.toFixed(1)}
              y2={placketBotY.toFixed(1)}
              stroke={collarAccent}
              strokeOpacity={0.48}
              strokeWidth={2.0 * scale}
              strokeLinecap="round"
            />
            {/* Subtle twin mother-of-pearl placket buttons */}
            {[0.24, 0.56].map((bt, idx) => (
              <circle
                key={`btn-${idx}`}
                cx={placketTopX + (placketBotX - placketTopX) * bt}
                cy={placketTopY + (placketBotY - placketTopY) * bt}
                r={1.45 * scale}
                fill={collarAccent}
                opacity={0.72}
              />
            ))}
          </g>
        )}
      </g>

      {/* Optional built-in organic Qalb glow radiating softly from inside the chest */}
      {!isReflection && innerHeartGlow > 0.02 && (
        <circle
          cx={j.chest.x}
          cy={j.chest.y}
          r={42 * scale * (0.92 + 0.08 * Math.sin(tSec * 7.2))}
          fill={`url(#${heartGradId})`}
        />
      )}

      {/* 3. NEAR (RIGHT) FULL-LENGTH TAILORED THOBE SLEEVE + CUFF + ARTICULATED RIGHT HAND */}
      <g>
        <path
          d={
            showThobe
              ? drapedSleevePath(j.rShoulderJoint, j.rElbow, scale, facing)
              : sculptedLimbPath(
                  j.rShoulderJoint,
                  j.rElbow,
                  9.2 * scale,
                  8.0 * scale,
                  7.6 * scale,
                  5.8 * scale,
                  facing
                )
          }
          fill={bodyFill}
        />
        {!isReflection && showThobe && !isDeepBowOrSujood && (
          <path
            d={`M ${(j.rShoulderJoint.x + facing * 7 * scale).toFixed(1)} ${j.rShoulderJoint.y.toFixed(1)} L ${j.rElbow.x.toFixed(1)} ${(j.rElbow.y - 4 * scale).toFixed(1)}`}
            fill="none"
            stroke={rimHighlight}
            strokeOpacity={0.28}
            strokeWidth={1.6 * scale}
            strokeLinecap="round"
          />
        )}
        <path
          d={
            showThobe
              ? rForearmSleeve.sleeveD
              : sculptedLimbPath(
                  j.rElbow,
                  j.rHand,
                  6.0 * scale,
                  5.8 * scale,
                  5.4 * scale,
                  4.2 * scale,
                  facing
                )
          }
          fill={bodyFill}
        />
        {/* Seamless elbow fabric bridge when wearing full-length Thobe sleeve */}
        {showThobe && <circle cx={j.rElbow.x} cy={j.rElbow.y} r={7.6 * scale} fill={bodyFill} />}
        {/* Crisp tailored Thobe wrist cuff trim */}
        {showThobe && !isReflection && (
          <line
            x1={rForearmSleeve.cuffLine.x1.toFixed(1)}
            y1={rForearmSleeve.cuffLine.y1.toFixed(1)}
            x2={rForearmSleeve.cuffLine.x2.toFixed(1)}
            y2={rForearmSleeve.cuffLine.y2.toFixed(1)}
            stroke={collarAccent}
            strokeOpacity={0.52}
            strokeWidth={1.8 * scale}
            strokeLinecap="round"
          />
        )}
        <ExpressiveHand
          wrist={j.rHand}
          forearmDeg={j.rForearmDeg}
          wristPitch={pose.rWristPitch}
          gesture={pose.rHandGesture}
          scale={scale}
          facing={facing}
          fill={color}
        />
      </g>
    </g>
  );
};

/* ============================================================================
 * v8.0 FRONT VIEW ARABIC THOBE RENDERER (Spatial Left/Right Storytelling + Clear Head Turn!)
 * Supports Standing, Seated Chair, Tashahhud (hands visibly on BOTH thighs!), Raised Du'a,
 * Left/Right arm gestures, and unmistakable smooth `headYaw` (-1 = screen left, +1 = screen right).
 * ============================================================================ */

const FrontViewThobeBody: React.FC<{
  cx: number;
  floorY: number;
  pose: V3Pose;
  headYaw: number;
  isBackView?: boolean;
  depthWalkPhase?: number;
  depthWalkBlend?: number;
  scale: number;
  color: string;
  backColor: string;
  foldShadow: string;
  collarAccent: string;
  glowColor: string;
  rimHighlight: string;
  headwear: HeadwearStyle;
  thobeHemLift: number;
  steadyThobe: boolean;
  breeze: number;
  innerHeartGlow: number;
  gradPrefix: string;
  tSec: number;
  isReflection?: boolean;
}> = ({
  cx,
  floorY,
  pose,
  headYaw,
  isBackView = false,
  depthWalkPhase = 0,
  depthWalkBlend = 0,
  scale,
  color,
  backColor,
  foldShadow,
  collarAccent,
  glowColor,
  rimHighlight,
  headwear,
  thobeHemLift,
  steadyThobe,
  breeze,
  innerHeartGlow,
  gradPrefix,
  tSec,
  isReflection = false,
}) => {
  const isKneeling =
    (pose.pelvisDrop ?? 0) >= 20 && Math.min(pose.lKnee, pose.rKnee) <= -106;
  const isSeated =
    !isKneeling && (pose.pelvisDrop ?? 0) >= 20 && Math.max(pose.lHip, pose.rHip) >= 58;
  const isDua =
    pose.lHandGesture === 'duaCup' &&
    pose.rHandGesture === 'duaCup' &&
    pose.lShoulder >= 24 &&
    pose.rShoulder >= 24;

  const hemLift = Math.max(0, thobeHemLift);
  const showExposedLegsFront = hemLift >= 6 || steadyThobe;
  const walkAmt = !isKneeling && !isSeated ? clamp(depthWalkBlend, 0, 1) : 0;
  const stepSin = Math.sin(depthWalkPhase);
  const stepCos = Math.cos(depthWalkPhase);
  // Alternating left/right foot lift during 2.5D depth walk (0..1)
  const lFootLift = walkAmt * Math.pow(0.5 + 0.5 * stepSin, 1.5);
  const rFootLift = walkAmt * Math.pow(0.5 - 0.5 * stepSin, 1.5);
  // Subtle natural horizontal weight shift over the planted stance foot
  const hipSwayX = -stepSin * 2.4 * scale * walkAmt;
  const walkBobY = -(0.5 - 0.5 * Math.cos(depthWalkPhase * 2)) * 3.8 * scale * walkAmt;

  const breatheY = Math.sin(tSec * 3.9) * 1.4 * scale;
  const hemSway = steadyThobe
    ? 0
    : Math.sin(tSec * 2.6 + breeze * 0.4) * (1.8 + Math.min(1.5, breeze)) * scale;

  const bodyCx = cx + hipSwayX;
  // Vertical stature geometry anchored directly to `floorY` (ZERO floating!)
  const pelvisY =
    (isKneeling
      ? floorY - 56 * scale
      : isSeated
        ? floorY - 82 * scale
        : floorY - 118 * scale) + walkBobY;
  const shoulderY = pelvisY - SEG.torso * scale + breatheY;
  const neckY = shoulderY - SEG.neck * scale;
  const headY = neckY - SEG.headR * 0.92 * scale;
  const shHalfW = 26 * scale;
  const waistHalfW = 22 * scale;
  const hemHalfW = isKneeling ? 42 * scale : isSeated ? 36 * scale : 30 * scale;
  const hemY = floorY - (isKneeling ? 5 : 9 + hemLift * 0.72) * scale + walkBobY * 0.65;

  const lSh: Vec2 = { x: bodyCx - shHalfW, y: shoulderY + 3 * scale };
  const rSh: Vec2 = { x: bodyCx + shHalfW, y: shoulderY + 3 * scale };

  // Arm & hand kinematics in clean Front / Back View (with gentle foreshortened arm swing during 2.5D walk!)
  const computeFrontArm = (side: -1 | 1, shDeg: number, elDeg: number) => {
    const sh = side === -1 ? lSh : rSh;
    if (isDua) {
      // Symmetrical humble Du'a cupped palms raised in front of chest
      const elbow: Vec2 = { x: bodyCx + side * 34 * scale, y: shoulderY + 42 * scale };
      const hand: Vec2 = { x: bodyCx + side * 14 * scale, y: shoulderY + 12 * scale };
      return { elbow, hand, forearmDeg: side === 1 ? 155 : 25 };
    }
    if (isKneeling && shDeg < 34) {
      // Tashahhud: elbows relaxed at sides, BOTH palms resting unmistakably ON LEFT & RIGHT THIGHS!
      const elbow: Vec2 = { x: bodyCx + side * 35 * scale, y: shoulderY + 46 * scale };
      const hand: Vec2 = { x: bodyCx + side * 24 * scale, y: pelvisY + 26 * scale };
      return { elbow, hand, forearmDeg: side === 1 ? -14 : 14 };
    }
    // Natural standing / waving / gesturing / 2.5D opposite arm counter-swing
    const walkArmSwing = walkAmt * (side === -1 ? -stepSin : stepSin) * 10 * scale;
    const lift = clamp((shDeg - 10) / 85, -0.15, 1.15);
    const outSpread = (11 + Math.max(0, lift) * 28 + walkAmt * 2.5) * scale;
    const elbow: Vec2 = {
      x: sh.x + side * outSpread,
      y: sh.y + (45 - lift * 38) * scale - walkArmSwing * 0.45,
    };
    const forearmLift = clamp((elDeg - 15) / 95, 0, 1);
    const hand: Vec2 = {
      x: elbow.x + side * (lift > 0.45 ? 24 : 5 - forearmLift * 14) * scale,
      y: elbow.y + (40 - lift * 44 - forearmLift * 28) * scale - walkArmSwing * 0.85,
    };
    const ang = (Math.atan2(hand.x - elbow.x, hand.y - elbow.y) * 180) / Math.PI;
    return { elbow, hand, forearmDeg: ang };
  };

  const lArm = computeFrontArm(-1, pose.lShoulder, pose.lElbow);
  const rArm = computeFrontArm(1, pose.rShoulder, pose.rElbow);

  const lForearm = thobeForearmSleevePath(lArm.elbow, lArm.hand, scale * 0.96, -1);
  const rForearm = thobeForearmSleevePath(rArm.elbow, rArm.hand, scale * 0.96, 1);

  const bodyGradId = `${gradPrefix}-front-body`;
  const heartGradId = `${gradPrefix}-front-heart`;
  const bodyFill = isReflection ? color : `url(#${bodyGradId})`;

  const isVeryDarkThobe =
    foldShadow.toLowerCase() === '#0a0c12' ||
    foldShadow.toLowerCase() === '#0e0c0b' ||
    foldShadow.toLowerCase() === '#161b22';
  const leftLegFill = isVeryDarkThobe ? '#222A38' : foldShadow;
  const rightLegFill = isVeryDarkThobe ? '#38455A' : backColor;

  const thobePath = isKneeling
    ? [
        `M ${(bodyCx - shHalfW).toFixed(1)} ${(shoulderY + 4 * scale).toFixed(1)}`,
        `Q ${bodyCx.toFixed(1)} ${(shoulderY - 6 * scale).toFixed(1)} ${(bodyCx + shHalfW).toFixed(1)} ${(shoulderY + 4 * scale).toFixed(1)}`,
        `C ${(bodyCx + waistHalfW + 3 * scale).toFixed(1)} ${(shoulderY + (pelvisY - shoulderY) * 0.54).toFixed(1)}, ${(bodyCx + hemHalfW * 1.04).toFixed(1)} ${(pelvisY + 12 * scale).toFixed(1)}, ${(bodyCx + hemHalfW).toFixed(1)} ${hemY.toFixed(1)}`,
        `Q ${bodyCx.toFixed(1)} ${(hemY + 6 * scale).toFixed(1)} ${(bodyCx - hemHalfW).toFixed(1)} ${hemY.toFixed(1)}`,
        `C ${(bodyCx - hemHalfW * 1.04).toFixed(1)} ${(pelvisY + 12 * scale).toFixed(1)}, ${(bodyCx - waistHalfW - 3 * scale).toFixed(1)} ${(shoulderY + (pelvisY - shoulderY) * 0.54).toFixed(1)}, ${(bodyCx - shHalfW).toFixed(1)} ${(shoulderY + 4 * scale).toFixed(1)}`,
        'Z',
      ].join(' ')
    : [
        `M ${(bodyCx - shHalfW).toFixed(1)} ${(shoulderY + 4 * scale).toFixed(1)}`,
        `Q ${bodyCx.toFixed(1)} ${(shoulderY - 6 * scale).toFixed(1)} ${(bodyCx + shHalfW).toFixed(1)} ${(shoulderY + 4 * scale).toFixed(1)}`,
        `C ${(bodyCx + waistHalfW).toFixed(1)} ${(shoulderY + (pelvisY - shoulderY) * 0.55).toFixed(1)}, ${(bodyCx + hemHalfW * 0.92).toFixed(1)} ${(pelvisY + 26 * scale).toFixed(1)}, ${(bodyCx + hemHalfW + hemSway * 0.35).toFixed(1)} ${hemY.toFixed(1)}`,
        `Q ${(bodyCx + hemSway * 0.2).toFixed(1)} ${(hemY + 6 * scale).toFixed(1)} ${(bodyCx - hemHalfW + hemSway * 0.35).toFixed(1)} ${hemY.toFixed(1)}`,
        `C ${(bodyCx - hemHalfW * 0.92).toFixed(1)} ${(pelvisY + 26 * scale).toFixed(1)}, ${(bodyCx - waistHalfW).toFixed(1)} ${(shoulderY + (pelvisY - shoulderY) * 0.55).toFixed(1)}, ${(bodyCx - shHalfW).toFixed(1)} ${(shoulderY + 4 * scale).toFixed(1)}`,
        'Z',
      ].join(' ');

  // 2.5D Depth-walk vertical stepping leg offsets (alternating left/right lift + depth scale!)
  const lLiftPx = lFootLift * 14 * scale;
  const rLiftPx = rFootLift * 14 * scale;
  const lFootRx = (10.2 + (isBackView ? -lFootLift * 1.4 : lFootLift * 1.8)) * scale;
  const rFootRx = (10.2 + (isBackView ? -rFootLift * 1.4 : rFootLift * 1.8)) * scale;
  const lFootRy = (4.8 + lFootLift * (isBackView ? 2.6 : 1.4)) * scale;
  const rFootRy = (4.8 + rFootLift * (isBackView ? 2.6 : 1.4)) * scale;
  const lFootColor = stepCos >= 0 ? leftLegFill : rightLegFill;
  const rFootColor = stepCos >= 0 ? rightLegFill : leftLegFill;

  return (
    <g>
      {!isReflection && (
        <defs>
          <linearGradient
            id={bodyGradId}
            gradientUnits="userSpaceOnUse"
            x1={bodyCx - shHalfW * 1.4}
            y1={shoulderY}
            x2={bodyCx + shHalfW * 1.4}
            y2={floorY}
          >
            <stop offset="0%" stopColor={backColor} />
            <stop offset="32%" stopColor={isBackView ? backColor : color} />
            <stop offset="68%" stopColor={color} />
            <stop offset="100%" stopColor={backColor} />
          </linearGradient>
          {innerHeartGlow > 0.02 && !isBackView && (
            <radialGradient id={heartGradId} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FFFDF5" stopOpacity={0.9 * innerHeartGlow} />
              <stop offset="40%" stopColor={glowColor} stopOpacity={0.5 * innerHeartGlow} />
              <stop offset="100%" stopColor={glowColor} stopOpacity="0" />
            </radialGradient>
          )}
        </defs>
      )}

      {/* Grounded / Stepping feet & exposed lower legs peeking cleanly under raised steady hem */}
      {!isKneeling && (
        <g>
          {showExposedLegsFront && (
            <>
              <rect
                x={(bodyCx - 17.5 * scale).toFixed(1)}
                y={(hemY - 10 * scale).toFixed(1)}
                width={(11.0 * scale).toFixed(1)}
                height={Math.max(8 * scale, floorY - hemY + 6 * scale - lLiftPx).toFixed(1)}
                rx={(4.8 * scale).toFixed(1)}
                fill={walkAmt > 0.05 ? lFootColor : leftLegFill}
              />
              <rect
                x={(bodyCx + 6.5 * scale).toFixed(1)}
                y={(hemY - 10 * scale).toFixed(1)}
                width={(11.0 * scale).toFixed(1)}
                height={Math.max(8 * scale, floorY - hemY + 6 * scale - rLiftPx).toFixed(1)}
                rx={(4.8 * scale).toFixed(1)}
                fill={walkAmt > 0.05 ? rFootColor : rightLegFill}
              />
            </>
          )}
          <ellipse
            cx={bodyCx - 12 * scale}
            cy={floorY - 3 * scale - lLiftPx}
            rx={lFootRx}
            ry={lFootRy}
            fill={showExposedLegsFront ? (walkAmt > 0.05 ? lFootColor : leftLegFill) : backColor}
          />
          <ellipse
            cx={bodyCx + 12 * scale}
            cy={floorY - 3 * scale - rLiftPx}
            rx={rFootRx}
            ry={rFootRy}
            fill={showExposedLegsFront ? (walkAmt > 0.05 ? rFootColor : rightLegFill) : backColor}
          />
          {!isReflection && showExposedLegsFront && (
            <ellipse
              cx={bodyCx}
              cy={hemY + 2.5 * scale}
              rx={hemHalfW * 0.88}
              ry={4.2 * scale}
              fill={foldShadow}
              opacity={0.72}
            />
          )}
        </g>
      )}

      {/* Full-length / Raised tailored symmetrical Arabic Thobe */}
      <path d={thobePath} fill={bodyFill} />

      {/* Sculpted knee/thigh contours when sitting in Front Tashahhud so hands clearly rest ON THE THIGHS! */}
      {!isReflection && isKneeling && !isBackView && (
        <g>
          <path
            d={`M ${(bodyCx - 34 * scale).toFixed(1)} ${(pelvisY + 12 * scale).toFixed(1)} Q ${(bodyCx - 20 * scale).toFixed(1)} ${(pelvisY + 4 * scale).toFixed(1)} ${(bodyCx - 4 * scale).toFixed(1)} ${(pelvisY + 18 * scale).toFixed(1)} L ${(bodyCx - 4 * scale).toFixed(1)} ${(hemY - 2 * scale).toFixed(1)}`}
            fill="none"
            stroke={foldShadow}
            strokeOpacity={0.34}
            strokeWidth={2.2 * scale}
            strokeLinecap="round"
          />
          <path
            d={`M ${(bodyCx + 34 * scale).toFixed(1)} ${(pelvisY + 12 * scale).toFixed(1)} Q ${(bodyCx + 20 * scale).toFixed(1)} ${(pelvisY + 4 * scale).toFixed(1)} ${(bodyCx + 4 * scale).toFixed(1)} ${(pelvisY + 18 * scale).toFixed(1)} L ${(bodyCx + 4 * scale).toFixed(1)} ${(hemY - 2 * scale).toFixed(1)}`}
            fill="none"
            stroke={foldShadow}
            strokeOpacity={0.34}
            strokeWidth={2.2 * scale}
            strokeLinecap="round"
          />
        </g>
      )}

      {/* Vertical woven Thobe folds */}
      {!isReflection && !isKneeling && (
        <g>
          <path
            d={`M ${(bodyCx - 10 * scale).toFixed(1)} ${(pelvisY + 6 * scale).toFixed(1)} Q ${(bodyCx - 13 * scale).toFixed(1)} ${(pelvisY + (hemY - pelvisY) * 0.52).toFixed(1)} ${(bodyCx - 15 * scale + hemSway * 0.25).toFixed(1)} ${(hemY - 3 * scale).toFixed(1)}`}
            fill="none"
            stroke={foldShadow}
            strokeOpacity={0.3}
            strokeWidth={2.2 * scale}
            strokeLinecap="round"
          />
          <path
            d={`M ${(bodyCx + 10 * scale).toFixed(1)} ${(pelvisY + 6 * scale).toFixed(1)} Q ${(bodyCx + 13 * scale).toFixed(1)} ${(pelvisY + (hemY - pelvisY) * 0.52).toFixed(1)} ${(bodyCx + 15 * scale + hemSway * 0.25).toFixed(1)} ${(hemY - 3 * scale).toFixed(1)}`}
            fill="none"
            stroke={rimHighlight}
            strokeOpacity={0.24}
            strokeWidth={1.7 * scale}
            strokeLinecap="round"
          />
        </g>
      )}

      {/* Centered Arabic Thobe Mandarin Stand Collar (Front shows chest placket; Back shows clean rear yoke seam!) */}
      {!isReflection && (
        <g>
          <path
            d={`M ${(bodyCx - 11.5 * scale).toFixed(1)} ${(shoulderY - 2 * scale).toFixed(1)} L ${(bodyCx - 10 * scale).toFixed(1)} ${(shoulderY - 11 * scale).toFixed(1)} Q ${bodyCx.toFixed(1)} ${(shoulderY - (isBackView ? 12 : 7) * scale).toFixed(1)} ${(bodyCx + 10 * scale).toFixed(1)} ${(shoulderY - 11 * scale).toFixed(1)} L ${(bodyCx + 11.5 * scale).toFixed(1)} ${(shoulderY - 2 * scale).toFixed(1)} Q ${bodyCx.toFixed(1)} ${(shoulderY + (isBackView ? 1 : 4) * scale).toFixed(1)} ${(bodyCx - 11.5 * scale).toFixed(1)} ${(shoulderY - 2 * scale).toFixed(1)} Z`}
            fill={color}
            stroke={collarAccent}
            strokeOpacity={0.54}
            strokeWidth={1.6 * scale}
            strokeLinejoin="round"
          />
          {!isBackView ? (
            <>
              <line
                x1={bodyCx.toFixed(1)}
                y1={(shoulderY + 2 * scale).toFixed(1)}
                x2={bodyCx.toFixed(1)}
                y2={(shoulderY + 38 * scale).toFixed(1)}
                stroke={collarAccent}
                strokeOpacity={0.5}
                strokeWidth={2.2 * scale}
                strokeLinecap="round"
              />
              {[14, 28].map((dy, idx) => (
                <circle
                  key={idx}
                  cx={bodyCx}
                  cy={shoulderY + dy * scale}
                  r={1.5 * scale}
                  fill={collarAccent}
                  opacity={0.75}
                />
              ))}
            </>
          ) : (
            /* Clean minimalist horizontal rear shoulder yoke seam for Back View */
            <path
              d={`M ${(bodyCx - shHalfW * 0.85).toFixed(1)} ${(shoulderY + 14 * scale).toFixed(1)} Q ${bodyCx.toFixed(1)} ${(shoulderY + 17 * scale).toFixed(1)} ${(bodyCx + shHalfW * 0.85).toFixed(1)} ${(shoulderY + 14 * scale).toFixed(1)}`}
              fill="none"
              stroke={foldShadow}
              strokeOpacity={0.38}
              strokeWidth={1.5 * scale}
              strokeLinecap="round"
            />
          )}
        </g>
      )}

      {/* Optional inner Qalb glow (Front View only) */}
      {!isReflection && !isBackView && innerHeartGlow > 0.02 && (
        <circle
          cx={bodyCx}
          cy={shoulderY + 30 * scale}
          r={40 * scale * (0.92 + 0.08 * Math.sin(tSec * 7.2))}
          fill={`url(#${heartGradId})`}
        />
      )}

      {/* Head with crystal-clear smooth `headYaw` turning LEFT (-1) <-> STRAIGHT (0) <-> RIGHT (+1)! */}
      <SculptedAniconicHead
        head={{ x: bodyCx, y: headY }}
        neck={{ x: bodyCx, y: neckY }}
        shoulder={{ x: bodyCx, y: shoulderY }}
        headAngleDeg={pose.headTilt}
        headYaw={headYaw}
        viewAngle="front"
        scale={scale}
        facing={headYaw < 0 ? -1 : 1}
        fill={bodyFill}
        backFill={foldShadow}
        rimHighlight={rimHighlight}
        showRim={!isReflection}
        headwear={headwear}
        collarAccent={collarAccent}
      />

      {/* LEFT & RIGHT FULL-LENGTH TAILORED THOBE SLEEVES + CRISP ARTICULATED HANDS ON THIGHS / DU'A */}
      <g>
        {/* Smooth naturally sloped shoulder caps (no boxy shoulder-pad bumps!) */}
        <circle cx={lSh.x + 2 * scale} cy={lSh.y + 6 * scale} r={8.0 * scale} fill={bodyFill} />
        <circle cx={rSh.x - 2 * scale} cy={rSh.y + 6 * scale} r={8.0 * scale} fill={bodyFill} />

        {/* Left upper + forearm sleeve with subtle inner tailoring seam for crisp silhouette separation */}
        <path
          d={sculptedLimbPath({ x: lSh.x + 1.5 * scale, y: lSh.y + 6 * scale }, lArm.elbow, 8.2 * scale, 8.0 * scale, 8.2 * scale, 7.2 * scale, -1)}
          fill={bodyFill}
          stroke={isReflection ? 'none' : foldShadow}
          strokeOpacity={0.34}
          strokeWidth={1.3 * scale}
        />
        <path
          d={lForearm.sleeveD}
          fill={bodyFill}
          stroke={isReflection ? 'none' : foldShadow}
          strokeOpacity={0.36}
          strokeWidth={1.3 * scale}
        />
        <circle cx={lArm.elbow.x} cy={lArm.elbow.y} r={7.2 * scale} fill={bodyFill} />
        {!isReflection && (
          <line
            x1={lForearm.cuffLine.x1.toFixed(1)}
            y1={lForearm.cuffLine.y1.toFixed(1)}
            x2={lForearm.cuffLine.x2.toFixed(1)}
            y2={lForearm.cuffLine.y2.toFixed(1)}
            stroke={foldShadow}
            strokeOpacity={0.55}
            strokeWidth={1.8 * scale}
            strokeLinecap="round"
          />
        )}
        <g stroke={isReflection ? 'none' : foldShadow} strokeOpacity={0.55} strokeWidth={1.15}>
          <ExpressiveHand
            wrist={lArm.hand}
            forearmDeg={lArm.forearmDeg}
            gesture={pose.lHandGesture}
            scale={scale * 0.96}
            facing={isKneeling || isDua ? 1 : -1}
            fill={isKneeling ? backColor : color}
          />
        </g>

        {/* Right upper + forearm sleeve with subtle inner tailoring seam */}
        <path
          d={sculptedLimbPath({ x: rSh.x - 1.5 * scale, y: rSh.y + 6 * scale }, rArm.elbow, 8.2 * scale, 8.0 * scale, 8.2 * scale, 7.2 * scale, 1)}
          fill={bodyFill}
          stroke={isReflection ? 'none' : foldShadow}
          strokeOpacity={0.34}
          strokeWidth={1.3 * scale}
        />
        <path
          d={rForearm.sleeveD}
          fill={bodyFill}
          stroke={isReflection ? 'none' : foldShadow}
          strokeOpacity={0.36}
          strokeWidth={1.3 * scale}
        />
        <circle cx={rArm.elbow.x} cy={rArm.elbow.y} r={7.2 * scale} fill={bodyFill} />
        {!isReflection && (
          <line
            x1={rForearm.cuffLine.x1.toFixed(1)}
            y1={rForearm.cuffLine.y1.toFixed(1)}
            x2={rForearm.cuffLine.x2.toFixed(1)}
            y2={rForearm.cuffLine.y2.toFixed(1)}
            stroke={foldShadow}
            strokeOpacity={0.55}
            strokeWidth={1.8 * scale}
            strokeLinecap="round"
          />
        )}
        <g stroke={isReflection ? 'none' : foldShadow} strokeOpacity={0.55} strokeWidth={1.15}>
          <ExpressiveHand
            wrist={rArm.hand}
            forearmDeg={rArm.forearmDeg}
            gesture={pose.rHandGesture}
            scale={scale * 0.96}
            facing={isKneeling || isDua ? -1 : 1}
            fill={isKneeling ? backColor : color}
          />
        </g>
      </g>
    </g>
  );
};

export const SculptedSilhouette: React.FC<SculptedSilhouetteProps> = ({
  pose,
  x,
  y,
  groundY,
  airLift = 0,
  scale = 1,
  facing = 1,
  viewAngle = 'side',
  depthWalkPhase = 0,
  depthWalkBlend = 0,
  headYaw,
  thobePreset,
  moodPreset,
  shadowColor,
  shadowIntensity,
  lightOffsetX = 0,
  headwear = 'none',
  garmentMode = 'thobe',
  showThobe,
  thobeHemLift = 34,
  steadyThobe = true,
  collarAccent,
  color,
  backColor,
  glowColor,
  rimHighlight,
  opacity = 1,
  showShadow = true,
  shadowY,
  showReflection = true,
  reflectionOpacity = 0.2,
  scarfWind = 0.4,
  showTunic = true,
  enableBreathing = true,
  tremor = 0,
  innerHeartGlow = 0,
  timeSec,
  frame = 0,
}) => {
  const rawUid = useId();
  const gradPrefix = `sbl-${rawUid.replace(/[^a-zA-Z0-9]/g, '')}`;

  if (opacity <= 0.01) return null;

  // Native real-time seconds (works natively at 30fps, 60fps, or any FPS!)
  const tSec = timeSec !== undefined ? timeSec : frame / 60;

  // Resolve curated Thobe palette if `thobePreset` is selected, otherwise harmonize caller colors cleanly
  const presetColors = thobePreset ? THOBE_PALETTES[thobePreset] : undefined;
  const resolvedColor = color ?? presetColors?.color ?? '#F2ECE1';
  const resolvedBackColor = backColor ?? presetColors?.backColor ?? '#B9AA98';
  const resolvedFoldShadow = presetColors?.foldShadow ?? resolvedBackColor;
  const resolvedGlowColor = glowColor ?? presetColors?.glowColor ?? '#FFE08A';
  const resolvedRimHighlight = rimHighlight ?? presetColors?.rimHighlight ?? '#FFFFFF';
  const resolvedCollarAccent = collarAccent ?? presetColors?.collarAccent ?? resolvedRimHighlight;
  const resolvedShowThobe = showThobe ?? (garmentMode === 'thobe' ? true : showTunic);
  const resolvedHeadYaw = clamp(headYaw ?? pose.headYaw ?? 0, -1, 1);

  const breathCycle = enableBreathing ? Math.sin(tSec * 3.9) : 0;
  const trembleWave = tremor > 0.01 ? Math.sin(tSec * 28.0) * tremor : 0;

  const livedPose: V3Pose =
    enableBreathing || tremor > 0.01
      ? {
          ...pose,
          torsoLean: pose.torsoLean + breathCycle * 0.55 + trembleWave * 0.8,
          headTilt: pose.headTilt - breathCycle * 0.8 + trembleWave * 1.4,
          rShoulder: pose.rShoulder + breathCycle * 0.95 + trembleWave * 1.8,
          lShoulder: pose.lShoulder - breathCycle * 0.7 - trembleWave * 1.5,
          rElbow: pose.rElbow + trembleWave * 1.6,
          lElbow: pose.lElbow + trembleWave * 1.4,
          headYaw: resolvedHeadYaw,
        }
      : { ...pose, headYaw: resolvedHeadYaw };

  // Auto-grounding solver when `groundY` is specified: pins lowest foot/knee/forehead cleanly onto `groundY - airLift`!
  let resolvedY = y;
  if (groundY !== undefined) {
    const probe = computeV3Joints(livedPose, x, 0, scale, facing);
    resolvedY = groundY - airLift * scale - probe.lowestY;
  }

  const j = computeV3Joints(livedPose, x + trembleWave * 1.6 * scale, resolvedY, scale, facing);
  const floorPlaneY = shadowY ?? groundY ?? j.lowestY + 3 * scale;
  const airH = Math.max(0, floorPlaneY - j.lowestY);
  const shadowScale = Math.max(0.32, 1 - airH / (260 * scale));

  const isFrontOrBack = viewAngle === 'front' || viewAngle === 'back';

  // Wider contact shadow during prostration/kneeling vs standing
  const shadowWidthFactor =
    isFrontOrBack ? 1.14 : livedPose.torsoLean > 70 ? 1.45 : 1.0;
  const shadowCenterX =
    isFrontOrBack
      ? x + trembleWave * 1.6 * scale
      : livedPose.torsoLean > 70
        ? j.pelvis.x + (j.head.x - j.pelvis.x) * 0.48
        : j.pelvis.x;

  const renderBody = (isReflection: boolean) =>
    isFrontOrBack ? (
      <FrontViewThobeBody
        cx={x + trembleWave * 1.6 * scale}
        floorY={(groundY ?? floorPlaneY) - airLift * scale}
        pose={livedPose}
        headYaw={resolvedHeadYaw}
        isBackView={viewAngle === 'back'}
        depthWalkPhase={depthWalkPhase}
        depthWalkBlend={depthWalkBlend}
        scale={scale}
        color={resolvedColor}
        backColor={resolvedBackColor}
        foldShadow={resolvedFoldShadow}
        collarAccent={resolvedCollarAccent}
        glowColor={resolvedGlowColor}
        rimHighlight={resolvedRimHighlight}
        headwear={headwear}
        thobeHemLift={thobeHemLift}
        steadyThobe={steadyThobe}
        breeze={scarfWind}
        innerHeartGlow={isReflection ? 0 : innerHeartGlow}
        gradPrefix={isReflection ? `${gradPrefix}-ref` : gradPrefix}
        tSec={tSec}
        isReflection={isReflection}
      />
    ) : (
      <SilhouetteBodyPaths
        j={j}
        pose={livedPose}
        scale={scale}
        facing={facing}
        viewAngle={viewAngle}
        headYaw={resolvedHeadYaw}
        color={resolvedColor}
        backColor={resolvedBackColor}
        foldShadow={resolvedFoldShadow}
        collarAccent={resolvedCollarAccent}
        glowColor={resolvedGlowColor}
        rimHighlight={resolvedRimHighlight}
        headwear={headwear}
        showThobe={resolvedShowThobe}
        thobeHemLift={thobeHemLift}
        steadyThobe={steadyThobe}
        breeze={scarfWind}
        innerHeartGlow={isReflection ? 0 : innerHeartGlow}
        gradPrefix={isReflection ? `${gradPrefix}-ref` : gradPrefix}
        tSec={tSec}
        isReflection={isReflection}
      />
    );

  return (
    <g opacity={opacity}>
      {showReflection && (
        <g
          transform={`translate(0, ${floorPlaneY}) scale(1, -0.42) translate(0, ${-floorPlaneY})`}
          opacity={reflectionOpacity * shadowScale}
        >
          {renderBody(true)}
        </g>
      )}

      {showShadow && (
        <SoftGroundShadow
          cx={shadowCenterX}
          cy={floorPlaneY}
          rx={62 * scale * shadowScale * shadowWidthFactor}
          ry={12 * scale * shadowScale}
          moodPreset={moodPreset}
          shadowColor={shadowColor}
          intensity={shadowIntensity}
          lightOffsetX={lightOffsetX}
        />
      )}

      {renderBody(false)}
    </g>
  );
};
