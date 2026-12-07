import React, { useId } from 'react';

/**
 * Sabeel v7.1 Seamless Biomechanical 2-Bone Analytical IK & Zero-Foot-Slide Character Engine
 *
 * v7.1 Studio Polish Upgrades:
 * - `gradientUnits="userSpaceOnUse"` volumetric character gradient + smooth anatomical joint caps at every
 *   knee, elbow, shoulder & ankle -> 100% seamless organic limbs with ZERO polygon joint creases!
 * - Tall, noble upright human gait height (`baseHipH = 131.6`): straight supportive stance leg during mid-stance
 *   vault, extended crisp heel-strike & toe-off legs, natural knee bend ONLY during swing clearance -> ZERO squatting!
 * - Exact 2-Bone Analytical Law-of-Cosines IK for both legs & arms + Zero-Slide world-locked foot planting.
 * - Split Z-order (`bodyBehindPole` / `nearArmOverPole`) for physical Janazah wooden pole carrying & gripping.
 * - Smooth 3D-feel turnaround pivot (`turnAxis: -1..+1`) preserving anatomical torso volume throughout the turn.
 * - 100% Faceless Aniconic Sculpted Anatomy (smooth noble cranium/jaw/neck — ZERO eyes/nose/mouth).
 */

export interface Vec2 {
  x: number;
  y: number;
}

export type FluidHandGesture =
  | 'relaxed'
  | 'gripPole'
  | 'heartRest'
  | 'openSpread'
  | 'duaCup'
  | 'fist'
  | 'holdLantern';

export const FLUID_SEG = {
  torso: 86,
  neck: 13.5,
  headR: 20.5,
  upperArm: 46,
  foreArm: 44,
  thigh: 62,
  shin: 60,
  ankleHeight: 11,
  footLen: 26,
} as const;

const DEG = Math.PI / 180;

export function clampVal(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

export function lerpVal(a: number, b: number, t: number): number {
  const c = clampVal(t, 0, 1);
  return a + (b - a) * c;
}

export function smootherStep(t: number): number {
  const c = clampVal(t, 0, 1);
  return c * c * c * (c * (c * 6 - 15) + 10);
}

/**
 * Analytical 2-Bone IK Solver in local facing-normalized coordinates (+x forward, +y down).
 * - bendSide = +1 -> joint bends in (+uy, -ux) direction (FORWARD for knees!)
 * - bendSide = -1 -> joint bends in (-uy, +ux) direction (BACKWARD/DOWNWARD for elbows!)
 */
export function solveTwoBoneIK(
  root: Vec2,
  target: Vec2,
  L1: number,
  L2: number,
  bendSide: 1 | -1
): { mid: Vec2; end: Vec2 } {
  const dx = target.x - root.x;
  const dy = target.y - root.y;
  const rawDist = Math.hypot(dx, dy) || 0.001;

  const minReach = Math.abs(L1 - L2) + 4;
  const maxHard = (L1 + L2) * 0.9975;
  const softStart = (L1 + L2) * 0.968;

  // Ultra-subtle soft cushion only in the final 3% of full reach -> tall straight stance legs with ZERO knee pop!
  let d = rawDist;
  if (d > softStart) {
    const excess = (d - softStart) / (L1 + L2 - softStart + 18);
    d = softStart + (maxHard - softStart) * (1 - Math.exp(-excess * 2.1));
  }
  d = clampVal(d, minReach, maxHard);

  const ux = dx / rawDist;
  const uy = dy / rawDist;

  const aProj = (L1 * L1 + d * d - L2 * L2) / (2 * d);
  const hSq = Math.max(0.01, L1 * L1 - aProj * aProj);
  const h = Math.sqrt(hSq);

  const px = bendSide === 1 ? uy : -uy;
  const py = bendSide === 1 ? -ux : ux;

  return {
    mid: {
      x: root.x + ux * aProj + px * h,
      y: root.y + uy * aProj + py * h,
    },
    end: {
      x: root.x + ux * d,
      y: root.y + uy * d,
    },
  };
}

interface FootSample {
  lx: number;
  ankleFromGround: number;
  footDeg: number;
  toeOffStrength: number;
  heelStrikeStrength: number;
}

function sampleFootCycle(
  rawU: number,
  strideCycleDist: number,
  swingLift: number,
  gaitAmp: number,
  idleOffsetX: number
): FootSample {
  const u = ((rawU % 1) + 1) % 1;
  const stanceFrac = 0.58;
  const stanceSpan = strideCycleDist * stanceFrac;
  const halfSpan = stanceSpan * 0.5;

  let walkLx = 0;
  let lift = 0;
  let footDeg = 0;
  let toeOffStrength = 0;
  let heelStrikeStrength = 0;

  if (u <= stanceFrac) {
    // Grounded Stance Phase: exact linear world-locked progression -> 0.0px foot sliding!
    const s = u / stanceFrac;
    walkLx = halfSpan - s * stanceSpan;

    if (u < 0.11) {
      const k = smootherStep(u / 0.11);
      footDeg = lerpVal(-16, 0, k);
      lift = 0;
      heelStrikeStrength = Math.sin(clampVal(u / 0.11, 0, 1) * Math.PI);
    } else if (u < 0.44) {
      footDeg = 0;
      lift = 0;
    } else {
      const k = smootherStep((u - 0.44) / (stanceFrac - 0.44));
      footDeg = lerpVal(0, 32, k);
      lift = Math.sin(footDeg * DEG) * 14.0;
      toeOffStrength = Math.sin(k * Math.PI);
    }
  } else {
    // Graceful Pendulum Swing Phase
    const s = (u - stanceFrac) / (1 - stanceFrac);
    walkLx = lerpVal(-halfSpan, halfSpan, smootherStep(s));

    const startLift = Math.sin(32 * DEG) * 14.0;
    const archLift = Math.pow(Math.sin(s * Math.PI), 1.15) * swingLift;
    const tailLift = startLift * Math.pow(1 - s, 2.2);
    lift = Math.max(archLift, tailLift);

    if (s < 0.42) {
      footDeg = lerpVal(32, 8, smootherStep(s / 0.42));
    } else {
      footDeg = lerpVal(8, -16, smootherStep((s - 0.42) / 0.58));
    }

    if (s < 0.22) {
      toeOffStrength = (1 - s / 0.22) * 0.5;
    }
  }

  return {
    lx: lerpVal(idleOffsetX, walkLx, gaitAmp),
    ankleFromGround: FLUID_SEG.ankleHeight + lift * gaitAmp,
    footDeg: footDeg * gaitAmp,
    toeOffStrength: toeOffStrength * gaitAmp,
    heelStrikeStrength: heelStrikeStrength * gaitAmp,
  };
}

export interface FluidGaitParams {
  x: number;
  groundY: number;
  scale: number;
  facing: 1 | -1;
  turnAxis?: number;
  cycle: number;
  strideCycleDist?: number;
  gaitAmp?: number;
  swingLift?: number;
  carryLoad?: number;
  torsoLeanOffset?: number;
  spineCurveOffset?: number;
  headTiltOffset?: number;
  nearArmSwing?: number;
  farArmSwing?: number;
  nearHandWorldTarget?: Vec2;
  nearHandLocalTarget?: Vec2;
  farHandWorldTarget?: Vec2;
  farHandLocalTarget?: Vec2;
  nearHandGesture?: FluidHandGesture;
  farHandGesture?: FluidHandGesture;
  nearWristRotOverride?: number;
  farWristRotOverride?: number;
  frame: number;
}

export interface FluidCharacterState {
  scale: number;
  facing: 1 | -1;
  projX: number;
  volumeScale: number;
  groundY: number;
  pelvis: Vec2;
  midSpine: Vec2;
  chest: Vec2;
  shoulder: Vec2;
  shoulderRestPad: Vec2;
  farShoulder: Vec2;
  nearShoulder: Vec2;
  neck: Vec2;
  head: Vec2;
  headAngleDeg: number;
  farElbow: Vec2;
  farHand: Vec2;
  farForearmDeg: number;
  nearElbow: Vec2;
  nearHand: Vec2;
  nearForearmDeg: number;
  farHip: Vec2;
  farKnee: Vec2;
  farAnkle: Vec2;
  farFootDeg: number;
  farToeOff: number;
  farHeelStrike: number;
  nearHip: Vec2;
  nearKnee: Vec2;
  nearAnkle: Vec2;
  nearFootDeg: number;
  nearToeOff: number;
  nearHeelStrike: number;
  nearHandGesture: FluidHandGesture;
  farHandGesture: FluidHandGesture;
  nearWristRotOverride?: number;
  farWristRotOverride?: number;
  torsoLeanDeg: number;
  strideSpeedNorm: number;
}

export function solveFluidCharacter(p: FluidGaitParams): FluidCharacterState {
  const {
    x,
    groundY,
    scale,
    facing,
    turnAxis,
    cycle,
    strideCycleDist = 114,
    gaitAmp = 1,
    swingLift = 22,
    carryLoad = 0,
    torsoLeanOffset = 0,
    spineCurveOffset = 0,
    headTiltOffset = 0,
    nearArmSwing = 1,
    farArmSwing = 1,
    nearHandWorldTarget,
    nearHandLocalTarget,
    farHandWorldTarget,
    farHandLocalTarget,
    nearHandGesture = 'relaxed',
    farHandGesture = 'relaxed',
    nearWristRotOverride,
    farWristRotOverride,
    frame,
  } = p;

  const projX = turnAxis !== undefined ? clampVal(turnAxis, -1, 1) : facing;
  const effFacing: 1 | -1 = projX >= 0 ? 1 : -1;
  const limbProj = projX;
  const volumeScale = 0.74 + 0.26 * Math.abs(projX);

  const u = ((cycle % 1) + 1) % 1;
  const phaseRad = u * Math.PI * 2;
  const breath = Math.sin(frame * 0.055);

  // TALL, NOBLE UPRIGHT HUMAN POSTURE & TRUE INVERTED-PENDULUM HIP ARC:
  // Full straight leg = 122 + 11 ankleHeight = 133.
  // Standing (`gaitAmp = 0`): hipH = 131.6 (tall, poised, gentle ~5° natural knee softness — ZERO crouching!).
  // Walking (`gaitAmp = 1`): vaults up to ~131.8 at mid-stance (straight supportive leg!) and dips cleanly
  // to ~127.0 at double-support contact (crisp extended front & rear stride legs!).
  const doubleStepWave = Math.sin((u - 0.14) * Math.PI * 4);
  const standHipH = 131.6 - carryLoad * 1.1;
  const walkMidHipH = 129.6 - carryLoad * 1.4;
  const hipBobAmp = (2.6 + carryLoad * 0.9) * gaitAmp;
  const hipHeightLocal = lerpVal(standHipH, walkMidHipH, gaitAmp) + doubleStepWave * hipBobAmp + breath * 0.45;

  const pelvisSurgeX = Math.cos((u - 0.14) * Math.PI * 4) * 1.5 * gaitAmp;

  const toWorld = (lx: number, lyFromPelvis: number): Vec2 => ({
    x: x + (lx * limbProj + pelvisSurgeX * effFacing) * scale,
    y: groundY - hipHeightLocal * scale + lyFromPelvis * scale,
  });

  const safeProj = Math.abs(limbProj) < 0.18 ? (limbProj >= 0 ? 0.18 : -0.18) : limbProj;
  const worldToLocalPelvis = (w: Vec2): Vec2 => ({
    x: (w.x - x) / (scale * safeProj) - (pelvisSurgeX * effFacing) / safeProj,
    y: (w.y - (groundY - hipHeightLocal * scale)) / scale,
  });

  // Dignified natural torso lean (tall when standing, slight purposeful lean when carrying/walking)
  const torsoLeanDeg =
    4.5 * gaitAmp +
    carryLoad * 6.2 +
    torsoLeanOffset +
    Math.sin((u - 0.22) * Math.PI * 4) * (1.25 * gaitAmp) +
    breath * 0.42;
  const leanR = torsoLeanDeg * DEG;
  const spineCurve = 3.2 + carryLoad * 3.2 + spineCurveOffset;

  const shLocalX = Math.sin(leanR) * FLUID_SEG.torso;
  const shLocalY = -Math.cos(leanR) * FLUID_SEG.torso;

  const perpX = -Math.cos(leanR);
  const perpY = -Math.sin(leanR);
  const midLocalX = shLocalX * 0.48 + perpX * spineCurve;
  const midLocalY = shLocalY * 0.48 + perpY * spineCurve;
  const chestLocalX = shLocalX * 0.72 + perpX * (spineCurve * 0.38) + 3.5 * Math.cos(leanR);
  const chestLocalY = shLocalY * 0.72 + perpY * (spineCurve * 0.38);

  const shBreadth = 0.35 + 0.65 * Math.abs(projX);
  const farShLocal: Vec2 = { x: shLocalX - 4.6 * shBreadth, y: shLocalY + 2.2 };
  const nearShLocal: Vec2 = { x: shLocalX + 3.2 * shBreadth, y: shLocalY + 1.4 };
  // Sculpted trapezius/shoulder pad where the wooden Janazah pole rests cleanly BELOW chin level!
  const shoulderPadLocal: Vec2 = { x: shLocalX - 1.5, y: shLocalY - 5.2 };

  // Smoothly stabilized head pitch (natural follow-through)
  const headPitch =
    -torsoLeanDeg * 0.38 +
    carryLoad * 5.0 +
    headTiltOffset +
    Math.sin((u - 0.30) * Math.PI * 4) * (1.2 * gaitAmp) -
    breath * 0.55;
  const headWorldDeg = torsoLeanDeg + headPitch;
  const headR = headWorldDeg * DEG;
  const neckLocal: Vec2 = {
    x: shLocalX + Math.sin(headR) * FLUID_SEG.neck,
    y: shLocalY - Math.cos(headR) * FLUID_SEG.neck,
  };
  const headLocal: Vec2 = {
    x: neckLocal.x + Math.sin(headR) * (FLUID_SEG.headR * 0.94),
    y: neckLocal.y - Math.cos(headR) * (FLUID_SEG.headR * 0.94),
  };

  // --- LEGS: TALL ZERO-SLIDE 2-BONE IK ---
  const farFootSample = sampleFootCycle(u + 0.5, strideCycleDist, swingLift, gaitAmp, -7.5);
  const nearFootSample = sampleFootCycle(u, strideCycleDist, swingLift, gaitAmp, 9.5);

  const farHipLocal: Vec2 = { x: -2.4, y: 0 };
  const nearHipLocal: Vec2 = { x: 2.4, y: 0 };

  const farAnkleTarget: Vec2 = {
    x: farFootSample.lx,
    y: hipHeightLocal - farFootSample.ankleFromGround,
  };
  const nearAnkleTarget: Vec2 = {
    x: nearFootSample.lx,
    y: hipHeightLocal - nearFootSample.ankleFromGround,
  };

  const farLegIK = solveTwoBoneIK(farHipLocal, farAnkleTarget, FLUID_SEG.thigh, FLUID_SEG.shin, 1);
  const nearLegIK = solveTwoBoneIK(nearHipLocal, nearAnkleTarget, FLUID_SEG.thigh, FLUID_SEG.shin, 1);

  // --- ARMS: COUNTER-SWING OR EXACT WORLD-SPACE IK ---
  const swingRad = phaseRad - 0.35;
  const armArcX = (25 + strideCycleDist * 0.14) * gaitAmp;
  const armDropY = 78;

  let farHandLocalTargetResolved: Vec2;
  if (farHandWorldTarget) {
    farHandLocalTargetResolved = worldToLocalPelvis(farHandWorldTarget);
  } else if (farHandLocalTarget) {
    farHandLocalTargetResolved = {
      x: farShLocal.x + farHandLocalTarget.x,
      y: farShLocal.y + farHandLocalTarget.y,
    };
  } else {
    const sFar = Math.cos(swingRad) * farArmSwing;
    const liftFar = Math.max(0, sFar) * 9 * gaitAmp + Math.abs(sFar) * 4 * gaitAmp;
    farHandLocalTargetResolved = {
      x: farShLocal.x + sFar * armArcX + 4,
      y: farShLocal.y + armDropY - liftFar,
    };
  }

  let nearHandLocalTargetResolved: Vec2;
  if (nearHandWorldTarget) {
    nearHandLocalTargetResolved = worldToLocalPelvis(nearHandWorldTarget);
  } else if (nearHandLocalTarget) {
    nearHandLocalTargetResolved = {
      x: nearShLocal.x + nearHandLocalTarget.x,
      y: nearShLocal.y + nearHandLocalTarget.y,
    };
  } else {
    const sNear = -Math.cos(swingRad) * nearArmSwing;
    const liftNear = Math.max(0, sNear) * 9 * gaitAmp + Math.abs(sNear) * 4 * gaitAmp;
    nearHandLocalTargetResolved = {
      x: nearShLocal.x + sNear * armArcX + 5,
      y: nearShLocal.y + armDropY - liftNear,
    };
  }

  const farArmIK = solveTwoBoneIK(
    farShLocal,
    farHandLocalTargetResolved,
    FLUID_SEG.upperArm,
    FLUID_SEG.foreArm,
    -1
  );
  const nearArmIK = solveTwoBoneIK(
    nearShLocal,
    nearHandLocalTargetResolved,
    FLUID_SEG.upperArm,
    FLUID_SEG.foreArm,
    -1
  );

  const farForearmDeg =
    Math.atan2(farArmIK.end.y - farArmIK.mid.y, farArmIK.end.x - farArmIK.mid.x) / DEG;
  const nearForearmDeg =
    Math.atan2(nearArmIK.end.y - nearArmIK.mid.y, nearArmIK.end.x - nearArmIK.mid.x) / DEG;

  return {
    scale,
    facing: effFacing,
    projX,
    volumeScale,
    groundY,
    pelvis: toWorld(0, 0),
    midSpine: toWorld(midLocalX, midLocalY),
    chest: toWorld(chestLocalX, chestLocalY),
    shoulder: toWorld(shLocalX, shLocalY),
    shoulderRestPad: toWorld(shoulderPadLocal.x, shoulderPadLocal.y),
    farShoulder: toWorld(farShLocal.x, farShLocal.y),
    nearShoulder: toWorld(nearShLocal.x, nearShLocal.y),
    neck: toWorld(neckLocal.x, neckLocal.y),
    head: toWorld(headLocal.x, headLocal.y),
    headAngleDeg: headWorldDeg,
    farElbow: toWorld(farArmIK.mid.x, farArmIK.mid.y),
    farHand: toWorld(farArmIK.end.x, farArmIK.end.y),
    farForearmDeg,
    nearElbow: toWorld(nearArmIK.mid.x, nearArmIK.mid.y),
    nearHand: toWorld(nearArmIK.end.x, nearArmIK.end.y),
    nearForearmDeg,
    farHip: toWorld(farHipLocal.x, farHipLocal.y),
    farKnee: toWorld(farLegIK.mid.x, farLegIK.mid.y),
    farAnkle: toWorld(farLegIK.end.x, farLegIK.end.y),
    farFootDeg: farFootSample.footDeg,
    farToeOff: farFootSample.toeOffStrength,
    farHeelStrike: farFootSample.heelStrikeStrength,
    nearHip: toWorld(nearHipLocal.x, nearHipLocal.y),
    nearKnee: toWorld(nearLegIK.mid.x, nearLegIK.mid.y),
    nearAnkle: toWorld(nearLegIK.end.x, nearLegIK.end.y),
    nearFootDeg: nearFootSample.footDeg,
    nearToeOff: nearFootSample.toeOffStrength,
    nearHeelStrike: nearFootSample.heelStrikeStrength,
    nearHandGesture,
    farHandGesture,
    nearWristRotOverride,
    farWristRotOverride,
    torsoLeanDeg,
    strideSpeedNorm: clampVal((strideCycleDist / 160) * gaitAmp, 0, 1.3),
  };
}

/* ============================================================================
 * SEAMLESS SCULPTED ORGANIC ANATOMY (ZERO JOINT CREASES, USER-SPACE GRADIENT!)
 * ============================================================================ */

function organicLimbPath(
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

  const mx = a.x + dx * 0.44;
  const my = a.y + dy * 0.44;
  const cFx = mx + nx * rMidFront;
  const cFy = my + ny * rMidFront;
  const cBx = mx - nx * rMidBack;
  const cBy = my - ny * rMidBack;

  const tipX = b.x + (dx / len) * (rEnd * 0.85);
  const tipY = b.y + (dy / len) * (rEnd * 0.85);
  const rootX = a.x - (dx / len) * (rStart * 0.85);
  const rootY = a.y - (dy / len) * (rStart * 0.85);

  return [
    `M ${p1x.toFixed(1)} ${p1y.toFixed(1)}`,
    `Q ${cFx.toFixed(1)} ${cFy.toFixed(1)} ${p2x.toFixed(1)} ${p2y.toFixed(1)}`,
    `Q ${tipX.toFixed(1)} ${tipY.toFixed(1)} ${p3x.toFixed(1)} ${p3y.toFixed(1)}`,
    `Q ${cBx.toFixed(1)} ${cBy.toFixed(1)} ${p4x.toFixed(1)} ${p4y.toFixed(1)}`,
    `Q ${rootX.toFixed(1)} ${rootY.toFixed(1)} ${p1x.toFixed(1)} ${p1y.toFixed(1)}`,
    'Z',
  ].join(' ');
}

function tailoredSleevePath(shoulder: Vec2, elbow: Vec2, scale: number, facing: 1 | -1): string {
  const dx = elbow.x - shoulder.x;
  const dy = elbow.y - shoulder.y;
  const len = Math.hypot(dx, dy) || 1;
  const nx = (-dy / len) * facing;
  const ny = (dx / len) * facing;

  const rTop = 10.6 * scale;
  const rEndTop = 6.2 * scale;
  const rEndBot = 8.2 * scale;

  const sTx = shoulder.x + nx * rTop;
  const sTy = shoulder.y + ny * rTop;
  const eTx = elbow.x + nx * rEndTop;
  const eTy = elbow.y + ny * rEndTop;
  const eBx = elbow.x - nx * rEndBot;
  const eBy = elbow.y - ny * rEndBot + 1.4 * scale;
  const sBx = shoulder.x - nx * (rTop * 0.92);
  const sBy = shoulder.y - ny * (rTop * 0.92) + 1.8 * scale;

  const midX = (shoulder.x + elbow.x) * 0.5;
  const midY = (shoulder.y + elbow.y) * 0.5;

  return [
    `M ${sTx.toFixed(1)} ${sTy.toFixed(1)}`,
    `Q ${(midX + nx * 9.0 * scale).toFixed(1)} ${(midY + ny * 9.0 * scale).toFixed(1)} ${eTx.toFixed(1)} ${eTy.toFixed(1)}`,
    `Q ${(elbow.x + (dx / len) * 6.0 * scale).toFixed(1)} ${(elbow.y + (dy / len) * 6.0 * scale).toFixed(1)} ${eBx.toFixed(1)} ${eBy.toFixed(1)}`,
    `Q ${(midX - nx * 10.4 * scale).toFixed(1)} ${(midY - ny * 10.4 * scale + 2.8 * scale).toFixed(1)} ${sBx.toFixed(1)} ${sBy.toFixed(1)}`,
    'Z',
  ].join(' ');
}

function sculptedTorsoBodyPath(
  pelvis: Vec2,
  mid: Vec2,
  shoulder: Vec2,
  scale: number,
  facing: 1 | -1,
  vol: number
): string {
  const dx = shoulder.x - pelvis.x;
  const dy = shoulder.y - pelvis.y;
  const len = Math.hypot(dx, dy) || 1;
  const nx = (-dy / len) * facing;
  const ny = (dx / len) * facing;

  const wPF = 12.2 * scale * vol;
  const wPB = 11.8 * scale * vol;
  const wWF = 11.4 * scale * vol;
  const wWB = 11.0 * scale * vol;
  const wCF = 18.0 * scale * vol;
  const wBB = 15.8 * scale * vol;

  const pF = `${(pelvis.x + nx * wPF).toFixed(1)},${(pelvis.y + ny * wPF).toFixed(1)}`;
  const mF = `${(mid.x + nx * wWF).toFixed(1)},${(mid.y + ny * wWF).toFixed(1)}`;
  const cX = pelvis.x + dx * 0.77 + nx * wCF;
  const cY = pelvis.y + dy * 0.77 + ny * wCF;
  const sF = `${(shoulder.x + nx * 14.2 * scale * vol).toFixed(1)},${(shoulder.y + ny * 14.2 * scale * vol).toFixed(1)}`;
  const sB = `${(shoulder.x - nx * wBB).toFixed(1)},${(shoulder.y - ny * wBB).toFixed(1)}`;
  const mB = `${(mid.x - nx * wWB).toFixed(1)},${(mid.y - ny * wWB).toFixed(1)}`;
  const pB = `${(pelvis.x - nx * wPB).toFixed(1)},${(pelvis.y - ny * wPB).toFixed(1)}`;

  return `M ${pF} C ${mF}, ${cX.toFixed(1)},${cY.toFixed(1)}, ${sF} Q ${(shoulder.x + (dx / len) * 6.5 * scale).toFixed(1)},${(shoulder.y + (dy / len) * 6.5 * scale).toFixed(1)} ${sB} Q ${mB} ${pB} Z`;
}

const FluidAniconicHead: React.FC<{
  head: Vec2;
  neck: Vec2;
  shoulder: Vec2;
  headAngleDeg: number;
  scale: number;
  facing: 1 | -1;
  projAbs: number;
  fill: string;
  rimHighlight: string;
  showRim: boolean;
}> = ({ head, neck, shoulder, headAngleDeg, scale, facing, projAbs, fill, rimHighlight, showRim }) => {
  const r = FLUID_SEG.headR * scale;
  const rotDeg = headAngleDeg * facing * Math.max(0.25, projAbs);
  const headWidth = 0.88 + 0.12 * projAbs;

  return (
    <g>
      <path
        d={organicLimbPath(
          shoulder,
          { x: head.x - facing * 2.2 * scale * projAbs, y: head.y + 4 * scale },
          9.2 * scale,
          7.6 * scale,
          8.2 * scale,
          6.8 * scale,
          facing
        )}
        fill={fill}
      />
      <path
        d={organicLimbPath(neck, head, 7.0 * scale, 6.6 * scale, 7.0 * scale, 6.2 * scale, facing)}
        fill={fill}
      />
      <g
        transform={`translate(${head.x.toFixed(1)}, ${head.y.toFixed(1)}) rotate(${rotDeg.toFixed(1)}) scale(${(facing * headWidth).toFixed(3)}, 1)`}
      >
        <path
          d={[
            `M 0 ${(-r * 1.06).toFixed(1)}`,
            `C ${(r * 0.68).toFixed(1)} ${(-r * 1.04).toFixed(1)}, ${(r * 0.96).toFixed(1)} ${(-r * 0.46).toFixed(1)}, ${(r * 0.88).toFixed(1)} ${(r * 0.18).toFixed(1)}`,
            `C ${(r * 0.82).toFixed(1)} ${(r * 0.68).toFixed(1)}, ${(r * 0.45).toFixed(1)} ${(r * 1.04).toFixed(1)}, ${(r * 0.12).toFixed(1)} ${(r * 1.06).toFixed(1)}`,
            `C ${(-r * 0.36).toFixed(1)} ${(r * 1.04).toFixed(1)}, ${(-r * 0.88).toFixed(1)} ${(r * 0.72).toFixed(1)}, ${(-r * 0.98).toFixed(1)} ${(r * 0.12).toFixed(1)}`,
            `C ${(-r * 1.06).toFixed(1)} ${(-r * 0.56).toFixed(1)}, ${(-r * 0.64).toFixed(1)} ${(-r * 1.06).toFixed(1)}, 0 ${(-r * 1.06).toFixed(1)}`,
            'Z',
          ].join(' ')}
          fill={fill}
        />
        {showRim && (
          <path
            d={`M ${(-r * 0.16).toFixed(1)} ${(-r * 0.98).toFixed(1)} C ${(r * 0.54).toFixed(1)} ${(-r * 0.96).toFixed(1)}, ${(r * 0.86).toFixed(1)} ${(-r * 0.40).toFixed(1)}, ${(r * 0.78).toFixed(1)} ${(r * 0.24).toFixed(1)}`}
            fill="none"
            stroke={rimHighlight}
            strokeOpacity={0.58}
            strokeWidth={2.4 * scale}
            strokeLinecap="round"
          />
        )}
      </g>
    </g>
  );
};

const FluidExpressiveHand: React.FC<{
  wrist: Vec2;
  forearmDeg: number;
  wristRotOverride?: number;
  gesture: FluidHandGesture;
  scale: number;
  facing: 1 | -1;
  fill: string;
  rimHighlight?: string;
}> = ({ wrist, forearmDeg, wristRotOverride, gesture, scale, facing, fill, rimHighlight }) => {
  const rotDeg = wristRotOverride !== undefined ? wristRotOverride : forearmDeg;
  const s = scale * 0.98;

  let pathD: string;
  switch (gesture) {
    case 'gripPole':
      pathD =
        'M -4 -5.5 C 1 -9.5, 9.5 -10.5, 13.5 -6.5 C 16.5 -3.0, 16.5 4.0, 12.2 7.2 ' +
        'C 8.2 9.2, 1.5 8.5, -3.5 5.2 C -5.5 2.5, -5.5 -2.5, -4 -5.5 Z';
      break;
    case 'holdLantern':
      pathD =
        'M -3 -4.5 C 2 -6.5, 9.5 -5.8, 12.2 -2.2 C 13.5 1.8, 11.4 6.2, 6.5 6.8 ' +
        'C 2.2 6.8, -1.5 5.2, -3 3.4 Z';
      break;
    case 'heartRest':
      pathD =
        'M -2 -3.6 C 3 -5.2, 7.6 -6.4, 9.6 -5.4 C 10.2 -4.2, 7.8 -2.6, 5.5 -2.2 ' +
        'C 11.8 -2.2, 17.2 -0.8, 18.8 1.2 C 19.2 3.0, 14.4 4.8, 8.6 4.8 ' +
        'C 4.0 4.6, 0.5 3.8, -2 3.0 Z';
      break;
    case 'duaCup':
      pathD =
        'M -2 -3.8 C 3 -5.2, 6.5 -7.5, 9.5 -7.2 C 10.5 -6.8, 9.2 -4.2, 6.2 -3.2 ' +
        'C 11.5 -3.6, 16.5 -5.8, 19.2 -7.4 C 20.6 -6.8, 19.8 -3.6, 15.8 -1.2 ' +
        'C 18.2 -1.6, 19.8 -2.8, 20.5 -2.2 C 20.8 -0.4, 16.4 2.8, 10.2 3.8 ' +
        'C 5.2 4.4, 0.8 4.0, -2 3.2 Z';
      break;
    case 'openSpread':
      pathD =
        'M -2 -3.6 C 2.5 -5.8, 6.2 -9.5, 8.8 -9.8 C 10.0 -9.2, 8.6 -5.5, 5.8 -3.5 ' +
        'L 17.5 -6.2 C 18.8 -5.8, 18.5 -4.0, 13.5 -2.2 ' +
        'L 19.8 -2.4 C 21.0 -1.8, 20.6 0.0, 14.2 0.4 ' +
        'L 18.8 1.8 C 19.6 2.6, 18.8 4.0, 12.8 2.8 ' +
        'L 15.6 5.0 C 16.0 6.0, 14.5 6.8, 8.5 4.6 C 3.8 4.2, 0.2 3.8, -2 3.2 Z';
      break;
    case 'fist':
      pathD =
        'M -2 -4.4 C 3.5 -5.4, 9.2 -4.8, 11.0 -2.0 C 11.8 1.2, 10.2 4.6, 6.4 5.2 ' +
        'C 2.6 5.2, -0.5 4.0, -2 3.2 Z';
      break;
    case 'relaxed':
    default:
      pathD =
        'M -2 -3.6 C 2.5 -5.0, 6.8 -6.4, 9.0 -5.6 C 9.8 -4.6, 7.8 -2.8, 5.4 -2.4 ' +
        'C 11.2 -2.2, 15.8 -0.4, 17.6 2.2 C 18.0 3.8, 15.2 4.8, 11.4 3.8 ' +
        'C 7.4 4.4, 2.5 4.0, -2 3.2 Z';
      break;
  }

  return (
    <g
      transform={`translate(${wrist.x.toFixed(1)}, ${wrist.y.toFixed(1)}) scale(${facing}, 1) rotate(${rotDeg.toFixed(1)}) scale(${s.toFixed(3)})`}
    >
      <path d={pathD} fill={fill} />
      {gesture === 'gripPole' && rimHighlight && (
        <g stroke={rimHighlight} strokeOpacity={0.38} strokeWidth={1.35} strokeLinecap="round" fill="none">
          <path d="M 3.5 -5.2 Q 7.8 -4.8 9.8 -2.2" />
          <path d="M 3.2 -1.2 Q 8.2 -0.8 10.5 1.2" />
          <path d="M 2.8 2.8 Q 7.4 3.2 9.4 4.8" />
        </g>
      )}
    </g>
  );
};

const FluidSculptedFoot: React.FC<{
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
        d="M -6.0 -2.2 C -7.4 2.8, -7.2 9.6, -3.2 10.8 L 9.5 10.8 C 15.2 11.0, 21.8 10.8, 25.0 9.4 C 26.6 8.2, 26.2 5.2, 22.0 3.4 C 15.5 1.2, 7.6 -1.4, 2.2 -3.4 Z"
        fill={fill}
      />
    </g>
  );
};

export interface FluidCharacterProps {
  state: FluidCharacterState;
  color?: string;
  backColor?: string;
  glowColor?: string;
  rimHighlight?: string;
  opacity?: number;
  showShadow?: boolean;
  showReflection?: boolean;
  reflectionOpacity?: number;
  showTailoredTunic?: boolean;
  showCloak?: boolean;
  cloakColor?: string;
  showScarf?: boolean;
  scarfColor?: string;
  scarfLength?: number;
  scarfWind?: number;
  innerHeartGlow?: number;
  renderPart?: 'all' | 'bodyBehindPole' | 'nearArmOverPole';
  frame: number;
}

export const FluidCharacter: React.FC<FluidCharacterProps> = ({
  state: j,
  color = '#FFF6EA',
  backColor = '#A89482',
  glowColor = '#FFE49C',
  rimHighlight = '#FFFFFF',
  opacity = 1,
  showShadow = true,
  showReflection = false,
  reflectionOpacity = 0.16,
  showTailoredTunic = true,
  showCloak = false,
  cloakColor,
  showScarf = false,
  scarfColor = '#D49252',
  scarfLength = 104,
  scarfWind = 1.0,
  innerHeartGlow = 0,
  renderPart = 'all',
  frame,
}) => {
  const rawUid = useId();
  const uid = `fl-${rawUid.replace(/[^a-zA-Z0-9]/g, '')}`;

  if (opacity <= 0.01) return null;

  const { scale, facing, projX, volumeScale, groundY } = j;
  const projAbs = Math.abs(projX);
  const dirBack = -facing;
  const resolvedCloak = cloakColor ?? backColor;

  const windForce = scarfWind + j.strideSpeedNorm * 0.85;
  const w1 = Math.sin(frame * 0.11 + j.pelvis.x * 0.01) * (7 + windForce * 4) * scale;
  const w2 = Math.cos(frame * 0.13 + j.pelvis.x * 0.013 + 1.2) * (10 + windForce * 5) * scale;

  const scLen = scarfLength * scale * (0.72 + windForce * 0.25);
  const sc0x = j.shoulder.x + dirBack * 5 * scale;
  const sc0y = j.shoulder.y + 4 * scale;
  const sc1x = sc0x + dirBack * scLen * 0.42;
  const sc1y = sc0y + 18 * scale + w1 * 0.65;
  const sc2x = sc0x + dirBack * scLen * 0.78;
  const sc2y = sc0y + 28 * scale + w2 * 0.75;
  const sc3x = sc0x + dirBack * scLen;
  const sc3y = sc0y + 22 * scale - w1 * 0.5;
  const scarfPath = `M ${sc0x.toFixed(1)} ${(sc0y - 6.5 * scale).toFixed(1)} C ${sc1x.toFixed(1)} ${(sc1y - 8.5 * scale).toFixed(1)}, ${sc2x.toFixed(1)} ${(sc2y - 6.0 * scale).toFixed(1)}, ${sc3x.toFixed(1)} ${sc3y.toFixed(1)} C ${sc2x.toFixed(1)} ${(sc2y + 7.5 * scale).toFixed(1)}, ${sc1x.toFixed(1)} ${(sc1y + 9.5 * scale).toFixed(1)}, ${sc0x.toFixed(1)} ${(sc0y + 7.5 * scale).toFixed(1)} Z`;

  const cloakDropY = Math.min(groundY - 12 * scale, j.pelvis.y + 84 * scale);
  const cloakTrailX = j.pelvis.x + dirBack * (32 + windForce * 16) * scale + w1 * 0.7;
  const cloakInnerX = j.pelvis.x + dirBack * 4 * scale;
  const cloakPath = [
    `M ${(j.shoulder.x + dirBack * 12 * scale).toFixed(1)} ${(j.shoulder.y + 2 * scale).toFixed(1)}`,
    `C ${(j.midSpine.x + dirBack * (22 + windForce * 7) * scale).toFixed(1)} ${(j.midSpine.y + 10 * scale).toFixed(1)}, ${(cloakTrailX + facing * 6 * scale).toFixed(1)} ${(cloakDropY - 24 * scale).toFixed(1)}, ${cloakTrailX.toFixed(1)} ${cloakDropY.toFixed(1)}`,
    `Q ${((cloakTrailX + cloakInnerX) * 0.5).toFixed(1)} ${(cloakDropY + 7 * scale).toFixed(1)} ${cloakInnerX.toFixed(1)} ${(cloakDropY - 8 * scale).toFixed(1)}`,
    `Q ${(j.midSpine.x + facing * 6 * scale).toFixed(1)} ${j.midSpine.y.toFixed(1)} ${(j.shoulder.x + facing * 6 * scale).toFixed(1)} ${(j.shoulder.y + 3 * scale).toFixed(1)}`,
    'Z',
  ].join(' ');

  const leadKnee =
    facing === 1
      ? j.nearKnee.x >= j.farKnee.x
        ? j.nearKnee
        : j.farKnee
      : j.nearKnee.x <= j.farKnee.x
        ? j.nearKnee
        : j.farKnee;
  const trailKnee =
    facing === 1
      ? j.nearKnee.x < j.farKnee.x
        ? j.nearKnee
        : j.farKnee
      : j.nearKnee.x > j.farKnee.x
        ? j.nearKnee
        : j.farKnee;

  const frontFlapX = lerpVal(j.pelvis.x, leadKnee.x, 0.52) + facing * 12.0 * scale * volumeScale;
  const frontFlapY = lerpVal(j.pelvis.y, leadKnee.y, 0.52) + 4 * scale;
  const backFlapX =
    lerpVal(j.pelvis.x, trailKnee.x, 0.52) + dirBack * (13.0 + windForce * 2.2) * scale * volumeScale;
  const backFlapY = lerpVal(j.pelvis.y, trailKnee.y, 0.52) + 3 * scale;

  const tailoredTunicPath = [
    `M ${(j.midSpine.x + facing * 11 * scale * volumeScale).toFixed(1)} ${j.midSpine.y.toFixed(1)}`,
    `Q ${(j.pelvis.x + facing * 14.5 * scale * volumeScale).toFixed(1)} ${(j.pelvis.y + 12 * scale).toFixed(1)} ${frontFlapX.toFixed(1)} ${frontFlapY.toFixed(1)}`,
    `Q ${j.pelvis.x.toFixed(1)} ${(Math.max(frontFlapY, backFlapY) + 4 * scale).toFixed(1)} ${backFlapX.toFixed(1)} ${backFlapY.toFixed(1)}`,
    `Q ${(j.pelvis.x + dirBack * 14 * scale * volumeScale).toFixed(1)} ${(j.pelvis.y + 12 * scale).toFixed(1)} ${(j.midSpine.x + dirBack * 11.5 * scale * volumeScale).toFixed(1)} ${j.midSpine.y.toFixed(1)}`,
    'Z',
  ].join(' ');

  const bodyGradId = `${uid}-body`;
  const cloakGradId = `${uid}-cloak`;
  const heartGradId = `${uid}-heart`;
  const headAuraGradId = `${uid}-haura`;

  // World-space gradient coordinates spanning whole figure -> 0.0% color seam across knee/elbow/hip/shoulder joints!
  const gradXBack = j.pelvis.x + dirBack * 54 * scale;
  const gradXFront = j.pelvis.x + facing * 52 * scale;

  const renderNearArm = (isRef = false) => {
    const fillMain = isRef ? color : `url(#${bodyGradId})`;
    return (
      <g>
        {/* Seamless shoulder & elbow caps eliminate sharp angular V-creases completely! */}
        <circle cx={j.nearShoulder.x} cy={j.nearShoulder.y} r={9.2 * scale} fill={fillMain} />
        <path
          d={
            showTailoredTunic
              ? tailoredSleevePath(j.nearShoulder, j.nearElbow, scale, facing)
              : organicLimbPath(
                  j.nearShoulder,
                  j.nearElbow,
                  9.0 * scale,
                  8.0 * scale,
                  7.4 * scale,
                  6.2 * scale,
                  facing
                )
          }
          fill={fillMain}
        />
        <circle cx={j.nearElbow.x} cy={j.nearElbow.y} r={6.3 * scale} fill={fillMain} />
        <path
          d={organicLimbPath(
            j.nearElbow,
            j.nearHand,
            6.2 * scale,
            5.8 * scale,
            5.4 * scale,
            4.3 * scale,
            facing
          )}
          fill={fillMain}
        />
        {!isRef && (
          <path
            d={`M ${(j.nearShoulder.x + facing * 5 * scale).toFixed(1)} ${(j.nearShoulder.y - 2 * scale).toFixed(1)} L ${(j.nearElbow.x + facing * 3 * scale).toFixed(1)} ${(j.nearElbow.y - 2 * scale).toFixed(1)}`}
            fill="none"
            stroke={rimHighlight}
            strokeOpacity={0.3}
            strokeWidth={1.8 * scale}
            strokeLinecap="round"
          />
        )}
        <FluidExpressiveHand
          wrist={j.nearHand}
          forearmDeg={j.nearForearmDeg}
          wristRotOverride={j.nearWristRotOverride}
          gesture={j.nearHandGesture}
          scale={scale}
          facing={facing}
          fill={fillMain}
          rimHighlight={isRef ? undefined : rimHighlight}
        />
      </g>
    );
  };

  if (renderPart === 'nearArmOverPole') {
    return (
      <g opacity={opacity}>
        <defs>
          <linearGradient
            id={bodyGradId}
            gradientUnits="userSpaceOnUse"
            x1={gradXBack}
            y1={j.head.y}
            x2={gradXFront}
            y2={j.groundY}
          >
            <stop offset="0%" stopColor={backColor} />
            <stop offset="44%" stopColor={color} />
            <stop offset="100%" stopColor={color} />
          </linearGradient>
        </defs>
        {renderNearArm(false)}
      </g>
    );
  }

  const renderCoreBody = (isRef = false) => {
    const fillMain = isRef ? color : `url(#${bodyGradId})`;
    const fillCloak = isRef ? resolvedCloak : `url(#${cloakGradId})`;

    return (
      <g>
        {/* Soft volumetric radial aura behind head (ZERO hard-edge circle!) */}
        {!isRef && innerHeartGlow > 0.05 && (
          <circle
            cx={j.head.x}
            cy={j.head.y}
            r={FLUID_SEG.headR * scale * 2.1}
            fill={`url(#${headAuraGradId})`}
            opacity={0.45 + innerHeartGlow * 0.45}
          />
        )}

        {/* Flowing traveler cloak behind spine */}
        {showCloak && (
          <g>
            <path d={cloakPath} fill={fillCloak} opacity={isRef ? 0.65 : 0.95} />
            {!isRef && (
              <path
                d={`M ${(j.shoulder.x + dirBack * 12 * scale).toFixed(1)} ${(j.shoulder.y + 4 * scale).toFixed(1)} C ${(j.midSpine.x + dirBack * (22 + windForce * 7) * scale).toFixed(1)} ${(j.midSpine.y + 10 * scale).toFixed(1)}, ${(cloakTrailX + facing * 6 * scale).toFixed(1)} ${(cloakDropY - 24 * scale).toFixed(1)}, ${cloakTrailX.toFixed(1)} ${cloakDropY.toFixed(1)}`}
                fill="none"
                stroke={rimHighlight}
                strokeOpacity={0.22}
                strokeWidth={1.8 * scale}
                strokeLinecap="round"
              />
            )}
          </g>
        )}

        {/* Flowing shoulder shawl / scarf */}
        {showScarf && (
          <g>
            <path d={scarfPath} fill={scarfColor} opacity={isRef ? 0.55 : 0.94} />
            {!isRef && (
              <path
                d={`M ${sc0x.toFixed(1)} ${(sc0y - 4 * scale).toFixed(1)} C ${sc1x.toFixed(1)} ${(sc1y - 5.5 * scale).toFixed(1)}, ${sc2x.toFixed(1)} ${(sc2y - 3.5 * scale).toFixed(1)}, ${sc3x.toFixed(1)} ${sc3y.toFixed(1)}`}
                fill="none"
                stroke="#FFF6DF"
                strokeOpacity={0.42}
                strokeWidth={1.8 * scale}
                strokeLinecap="round"
              />
            )}
          </g>
        )}

        {/* 1. FAR LEG & FAR ARM WITH SEAMLESS ROUNDED JOINT CAPS */}
        <g>
          <path
            d={organicLimbPath(
              j.farHip,
              j.farKnee,
              10.8 * scale,
              9.8 * scale,
              8.8 * scale,
              7.0 * scale,
              facing
            )}
            fill={backColor}
          />
          <circle cx={j.farKnee.x} cy={j.farKnee.y} r={7.0 * scale} fill={backColor} />
          <path
            d={organicLimbPath(
              j.farKnee,
              j.farAnkle,
              7.0 * scale,
              6.2 * scale,
              7.6 * scale,
              4.8 * scale,
              facing
            )}
            fill={backColor}
          />
          <circle cx={j.farAnkle.x} cy={j.farAnkle.y} r={4.6 * scale} fill={backColor} />
          <FluidSculptedFoot
            ankle={j.farAnkle}
            footDeg={j.farFootDeg}
            scale={scale * 0.97}
            facing={facing}
            fill={backColor}
          />

          <path
            d={
              showTailoredTunic
                ? tailoredSleevePath(j.farShoulder, j.farElbow, scale * 0.94, facing)
                : organicLimbPath(
                    j.farShoulder,
                    j.farElbow,
                    8.4 * scale,
                    7.4 * scale,
                    7.0 * scale,
                    5.6 * scale,
                    facing
                  )
            }
            fill={backColor}
          />
          <circle cx={j.farElbow.x} cy={j.farElbow.y} r={5.6 * scale} fill={backColor} />
          <path
            d={organicLimbPath(
              j.farElbow,
              j.farHand,
              5.6 * scale,
              5.2 * scale,
              4.8 * scale,
              3.9 * scale,
              facing
            )}
            fill={backColor}
          />
          <FluidExpressiveHand
            wrist={j.farHand}
            forearmDeg={j.farForearmDeg}
            wristRotOverride={j.farWristRotOverride}
            gesture={j.farHandGesture}
            scale={scale * 0.94}
            facing={facing}
            fill={backColor}
          />
        </g>

        {/* 2. NEAR LEG WITH SEAMLESS JOINT CAPS & UNIFIED USER-SPACE GRADIENT */}
        <g>
          <path
            d={organicLimbPath(
              j.nearHip,
              j.nearKnee,
              11.4 * scale,
              10.4 * scale,
              9.4 * scale,
              7.4 * scale,
              facing
            )}
            fill={fillMain}
          />
          <circle cx={j.nearKnee.x} cy={j.nearKnee.y} r={7.4 * scale} fill={fillMain} />
          <path
            d={organicLimbPath(
              j.nearKnee,
              j.nearAnkle,
              7.4 * scale,
              6.6 * scale,
              8.0 * scale,
              5.0 * scale,
              facing
            )}
            fill={fillMain}
          />
          <circle cx={j.nearAnkle.x} cy={j.nearAnkle.y} r={4.8 * scale} fill={fillMain} />
          <FluidSculptedFoot
            ankle={j.nearAnkle}
            footDeg={j.nearFootDeg}
            scale={scale}
            facing={facing}
            fill={fillMain}
          />
        </g>

        {/* 3. TAILORED MODEST TUNIC + SCULPTED TORSO + NOBLE FACELESS HEAD */}
        <g>
          {showTailoredTunic && <path d={tailoredTunicPath} fill={fillMain} />}
          <circle cx={j.pelvis.x} cy={j.pelvis.y} r={11.2 * scale * volumeScale} fill={fillMain} />
          <path
            d={sculptedTorsoBodyPath(j.pelvis, j.midSpine, j.shoulder, scale, facing, volumeScale)}
            fill={fillMain}
          />
          {!isRef && (
            <path
              d={`M ${(j.shoulder.x + facing * 13 * scale * volumeScale).toFixed(1)} ${(j.shoulder.y + 4 * scale).toFixed(1)} Q ${(j.chest.x + facing * 12 * scale * volumeScale).toFixed(1)} ${j.chest.y.toFixed(1)} ${(j.midSpine.x + facing * 10 * scale * volumeScale).toFixed(1)} ${j.midSpine.y.toFixed(1)}`}
              fill="none"
              stroke={rimHighlight}
              strokeOpacity={0.42}
              strokeWidth={2.2 * scale}
              strokeLinecap="round"
            />
          )}

          <FluidAniconicHead
            head={j.head}
            neck={j.neck}
            shoulder={j.shoulder}
            headAngleDeg={j.headAngleDeg}
            scale={scale}
            facing={facing}
            projAbs={projAbs}
            fill={fillMain}
            rimHighlight={rimHighlight}
            showRim={!isRef}
          />
        </g>

        {/* Shoulder Shawl Collar */}
        {showScarf && (
          <path
            d={`M ${(j.shoulder.x - 15 * scale * volumeScale).toFixed(1)} ${(j.shoulder.y - 1 * scale).toFixed(1)} Q ${j.shoulder.x.toFixed(1)} ${(j.shoulder.y + 9 * scale).toFixed(1)} ${(j.shoulder.x + 15.5 * scale * volumeScale).toFixed(1)} ${(j.shoulder.y - 1 * scale).toFixed(1)} Q ${j.shoulder.x.toFixed(1)} ${(j.shoulder.y - 7.5 * scale).toFixed(1)} ${(j.shoulder.x - 15 * scale * volumeScale).toFixed(1)} ${(j.shoulder.y - 1 * scale).toFixed(1)} Z`}
            fill={scarfColor}
          />
        )}

        {/* Visible Living Golden Heart Glow Inside Chest */}
        {!isRef && innerHeartGlow > 0.02 && (
          <g>
            <circle
              cx={j.chest.x}
              cy={j.chest.y}
              r={44 * scale * (0.9 + 0.14 * Math.sin(frame * 0.14))}
              fill={`url(#${heartGradId})`}
            />
            <circle
              cx={j.chest.x}
              cy={j.chest.y}
              r={9.0 * scale * (0.88 + 0.22 * innerHeartGlow)}
              fill="#FFFDF2"
              opacity={0.78 * innerHeartGlow}
            />
          </g>
        )}

        {renderPart === 'all' && renderNearArm(isRef)}
      </g>
    );
  };

  const shadowCx = (j.farAnkle.x + j.nearAnkle.x) * 0.5;
  const footSpread = Math.abs(j.nearAnkle.x - j.farAnkle.x);
  const shadowRx = Math.max(44 * scale, footSpread * 0.54 + 24 * scale);

  return (
    <g opacity={opacity}>
      <defs>
        <linearGradient
          id={bodyGradId}
          gradientUnits="userSpaceOnUse"
          x1={gradXBack}
          y1={j.head.y}
          x2={gradXFront}
          y2={j.groundY}
        >
          <stop offset="0%" stopColor={backColor} />
          <stop offset="44%" stopColor={color} />
          <stop offset="100%" stopColor={color} />
        </linearGradient>
        <linearGradient
          id={cloakGradId}
          gradientUnits="userSpaceOnUse"
          x1={j.shoulder.x}
          y1={j.shoulder.y}
          x2={cloakTrailX}
          y2={cloakDropY}
        >
          <stop offset="0%" stopColor={resolvedCloak} />
          <stop offset="68%" stopColor={resolvedCloak} />
          <stop offset="100%" stopColor="#1B130E" />
        </linearGradient>
        <radialGradient id={headAuraGradId} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={glowColor} stopOpacity="0.34" />
          <stop offset="62%" stopColor={glowColor} stopOpacity="0.1" />
          <stop offset="100%" stopColor={glowColor} stopOpacity="0" />
        </radialGradient>
        {innerHeartGlow > 0.02 && (
          <radialGradient id={heartGradId} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFFDF5" stopOpacity={0.94 * innerHeartGlow} />
            <stop offset="36%" stopColor={glowColor} stopOpacity={0.56 * innerHeartGlow} />
            <stop offset="100%" stopColor={glowColor} stopOpacity="0" />
          </radialGradient>
        )}
      </defs>

      {showReflection && (
        <g
          transform={`translate(0, ${groundY}) scale(1, -0.38) translate(0, ${-groundY})`}
          opacity={reflectionOpacity}
        >
          {renderCoreBody(true)}
        </g>
      )}

      {showShadow && (
        <ellipse cx={shadowCx} cy={groundY + 1} rx={shadowRx} ry={9.0 * scale} fill="rgba(0, 0, 0, 0.5)" />
      )}

      {renderCoreBody(false)}
    </g>
  );
};
