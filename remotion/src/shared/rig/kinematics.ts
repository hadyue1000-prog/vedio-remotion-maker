import type { V3Joints, V3Pose, Vec2 } from './types';

export const SEG = {
  torso: 87,
  neck: 13.5,
  headR: 21.5,
  upperArm: 47,
  foreArm: 44,
  thigh: 60,
  shin: 58,
  foot: 22,
} as const;

const DEG = Math.PI / 180;

export function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

export function smoothStep(t: number): number {
  const c = clamp(t, 0, 1);
  return c * c * (3 - 2 * c);
}

export function v3Lerp(a: number, b: number, t: number): number {
  const c = Math.max(0, Math.min(1, t));
  return a + (b - a) * c;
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

/**
 * Pure translation offset for `V3Joints` — avoids recomputing all trigonometry twice
 * when auto-grounding a silhouette onto `groundY`!
 */
export function offsetV3Joints(j: V3Joints, dx: number, dy: number): V3Joints {
  if (Math.abs(dx) < 1e-6 && Math.abs(dy) < 1e-6) return j;
  const mv = (p: Vec2): Vec2 => ({ x: p.x + dx, y: p.y + dy });
  return {
    ...j,
    pelvis: mv(j.pelvis),
    midSpine: mv(j.midSpine),
    chest: mv(j.chest),
    shoulder: mv(j.shoulder),
    lShoulderJoint: mv(j.lShoulderJoint),
    rShoulderJoint: mv(j.rShoulderJoint),
    neck: mv(j.neck),
    head: mv(j.head),
    lElbow: mv(j.lElbow),
    lHand: mv(j.lHand),
    rElbow: mv(j.rElbow),
    rHand: mv(j.rHand),
    lHipJoint: mv(j.lHipJoint),
    lKnee: mv(j.lKnee),
    lAnkle: mv(j.lAnkle),
    lFoot: mv(j.lFoot),
    rHipJoint: mv(j.rHipJoint),
    rKnee: mv(j.rKnee),
    rAnkle: mv(j.rAnkle),
    rFoot: mv(j.rFoot),
    lowestY: j.lowestY + dy,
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
  // Subtle forward anatomical head seat so profile jaw projects naturally ahead of neck column
  const headX = neckX + Math.sin(headAng) * (SEG.headR * 0.92) + Math.cos(headAng) * 1.4;
  const headY = neckY - Math.cos(headAng) * (SEG.headR * 0.92);

  const calcArm = (sx: number, sy: number, shDeg: number, rawElDeg: number) => {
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
    const kneeDeg = clamp(rawKneeDeg, -148, 2);
    const a1 = hipDeg * DEG;
    const kx = hx0 + Math.sin(a1) * SEG.thigh;
    const ky = Math.cos(a1) * SEG.thigh;
    const shinDeg = hipDeg + kneeDeg;
    const a2 = shinDeg * DEG;
    const ax = kx + Math.sin(a2) * SEG.shin;
    const ay = ky + Math.cos(a2) * SEG.shin;

    let footDeg: number;
    if (shinDeg < -68) {
      footDeg = -105;
    } else if (Math.abs(shinDeg) <= 18) {
      footDeg = shinDeg * 0.18;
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

/**
 * Curved anatomical limb segment using quadratic Bézier muscle contours
 */
export function sculptedLimbPath(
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

/** Curved tailored Arabic Thobe upper sleeve over shoulder & elbow */
export function drapedSleevePath(shoulder: Vec2, elbow: Vec2, scale: number, facing: 1 | -1): string {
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

/** Full-length tailored Arabic Thobe forearm sleeve tapering cleanly down to wrist cuff */
export function thobeForearmSleevePath(
  elbow: Vec2,
  wrist: Vec2,
  scale: number,
  facing: 1 | -1
): {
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

  const cuffX = wrist.x - ux * (3.2 * scale);
  const cuffY = wrist.y - uy * (3.2 * scale);

  const rElbTop = 7.4 * scale;
  const rElbBot = 8.4 * scale;
  const rCuff = 5.6 * scale;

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

/** Sculpted chest, ribcage, and waist silhouette (legacy non-Thobe mode) */
export function sculptedTorsoPath(
  pelvis: Vec2,
  mid: Vec2,
  shoulder: Vec2,
  scale: number,
  facing: 1 | -1
): string {
  const dx = shoulder.x - pelvis.x;
  const dy = shoulder.y - pelvis.y;
  const len = Math.hypot(dx, dy) || 1;
  const nx = (-dy / len) * facing;
  const ny = (dx / len) * facing;

  const wPelvisF = 12.5 * scale;
  const wPelvisB = 12.0 * scale;
  const wWaistF = 11.8 * scale;
  const wWaistB = 11.2 * scale;
  const wChestF = 18.2 * scale;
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

/** Short dignified natural walk cycle calibrated to raised steady Arabic Thobe */
export function buildV3WalkPose(phase: number, weary = false): V3Pose {
  const s = Math.sin(phase);
  const c = Math.cos(phase);
  const cKnee = Math.cos(phase + 0.35);
  const swingL = Math.pow(0.5 + 0.5 * cKnee, 2.2);
  const swingR = Math.pow(0.5 - 0.5 * cKnee, 2.2);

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

/** Simple hex color darkener for harmonizing rear hair cap / ambient shading without hard black */
export function darkenHex(hex: string, factor = 0.42): string {
  const clean = hex.trim();
  const m = clean.match(/^#([0-9a-fA-F]{6})$/);
  if (!m) return '#2B241E';
  const n = parseInt(m[1], 16);
  const r = Math.max(10, Math.round(((n >> 16) & 255) * factor));
  const g = Math.max(9, Math.round(((n >> 8) & 255) * factor));
  const b = Math.max(8, Math.round((n & 255) * factor));
  return `#${((1 << 24) | (r << 16) | (g << 8) | b).toString(16).slice(1)}`;
}
