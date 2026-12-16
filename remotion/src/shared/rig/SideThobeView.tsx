import React from 'react';
import {
  SEG,
  clamp,
  drapedSleevePath,
  sculptedLimbPath,
  sculptedTorsoPath,
  thobeForearmSleevePath,
} from './kinematics';
import { ExpressiveHand, SculptedFoot } from './handsAndFeet';
import { SculptedAniconicHead } from './SculptedAniconicHead';
import type {
  CharacterViewAngle,
  HeadCueMode,
  HeadwearStyle,
  V3Joints,
  V3Pose,
  Vec2,
} from './types';

export interface SideThobeViewProps {
  j: V3Joints;
  pose: V3Pose;
  scale: number;
  facing: 1 | -1;
  viewAngle: CharacterViewAngle;
  headYaw: number;
  headCueMode: HeadCueMode;
  hairColor?: string;
  gazeBounceColor?: string;
  gazeBounceIntensity: number;
  lightSide: 'facing' | 'left' | 'right' | 'top';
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
}

/**
 * Sabeel v10.0 — Sculpted Side / 3/4 Tailored Arabic Thobe Renderer
 * - Organic curved A-line tailoring (eliminates rigid straight cardboard-tube feel!)
 * - Soft integrated mandarin stand collar (replaces sharp blocky collar box)
 * - Clean below-hem leg clipPath so exposed shins NEVER bleed through translucent spirit/Nafs thobes!
 * - Scene key-light-aware volumetric gradient (`lightSide`)
 */
export const SideThobeView: React.FC<SideThobeViewProps> = ({
  j,
  pose,
  scale,
  facing,
  viewAngle,
  headYaw,
  headCueMode,
  hairColor,
  gazeBounceColor,
  gazeBounceIntensity,
  lightSide,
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

  const spineDx = j.shoulder.x - j.pelvis.x;
  const spineDy = j.shoulder.y - j.pelvis.y;
  const spineLen = Math.hypot(spineDx, spineDy) || 1;
  const spineUx = spineDx / spineLen;
  const spineUy = spineDy / spineLen;
  const backNx = (spineDy / spineLen) * facing;
  const backNy = (-spineDx / spineLen) * facing;
  const frontNx = -backNx;
  const frontNy = -backNy;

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

  const hemSway = steadyThobe
    ? 0
    : Math.sin(tSec * 2.8 + breeze * 0.4) * (2.2 + Math.min(1.5, breeze) * 1.4) * scale;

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

  // Subtle organic A-line width locked steadily to pelvis when `steadyThobe` is active
  const frontHemX = steadyThobe
    ? j.pelvis.x + facing * 24.5 * scale
    : frontAnkleX + facing * 13.5 * scale + hemSway * 0.35;
  const backHemX = steadyThobe
    ? j.pelvis.x + dirBack * 25.5 * scale
    : rearAnkleX + dirBack * 17.5 * scale + dirBack * Math.abs(hemSway);
  const midHemX = (frontHemX + backHemX) * 0.5;
  const hemMinX = Math.min(frontHemX, backHemX);
  const hemMaxX = Math.max(frontHemX, backHemX);

  const computeExposedLegOrigin = (knee: Vec2, ankle: Vec2): Vec2 => {
    const legTopY = Math.min(ankleHemY - 8 * scale, ankle.y - 12 * scale);
    const dy = ankle.y - knee.y;
    const tTop = Math.abs(dy) > 1 ? clamp((legTopY - knee.y) / dy, 0, 0.55) : 0;
    const rawTopX = knee.x + (ankle.x - knee.x) * tTop;
    const clampedTopX = clamp(rawTopX, hemMinX + 5.5 * scale, hemMaxX - 5.5 * scale);
    return { x: clampedTopX, y: legTopY };
  };
  const lExposedTop = computeExposedLegOrigin(j.lKnee, j.lAnkle);
  const rExposedTop = computeExposedLegOrigin(j.rKnee, j.rAnkle);

  const isVeryDarkThobe =
    foldShadow.toLowerCase() === '#0a0c12' ||
    foldShadow.toLowerCase() === '#0e0c0b' ||
    foldShadow.toLowerCase() === '#161b22';
  const exposedFarLegFill = isVeryDarkThobe ? '#222A38' : foldShadow;
  const exposedNearLegFill = isVeryDarkThobe ? '#38455A' : backColor;

  // Naturally sloped shoulders & refined chest/waist curvature (v10.2 C1/G1 smooth organic drape — ZERO sharp bends!)
  const shFrontX = j.shoulder.x + frontNx * 14.2 * scale;
  const shFrontY = j.shoulder.y + frontNy * 14.2 * scale + 1.4 * scale;
  const shBackX = j.shoulder.x + backNx * 15.2 * scale;
  const shBackY = j.shoulder.y + backNy * 15.2 * scale + 1.8 * scale;
  const shCapX = j.shoulder.x + spineUx * 7.2 * scale;
  const shCapY = j.shoulder.y + spineUy * 7.2 * scale;
  const chestFrontX = j.pelvis.x + spineDx * 0.72 + frontNx * 18.2 * scale;
  const chestFrontY = j.pelvis.y + spineDy * 0.72 + frontNy * 18.2 * scale;
  const waistFrontX = j.midSpine.x + frontNx * 14.0 * scale;
  const waistFrontY = j.midSpine.y + frontNy * 14.0 * scale;
  const midBackX = j.midSpine.x + backNx * 14.2 * scale;
  const midBackY = j.midSpine.y + backNy * 14.2 * scale;

  // Helper to blend two direction vectors into a unit tangent for mathematically smooth G1 Bézier joins (no waist/back kinks!)
  const unitAvgDir = (ax: number, ay: number, bx: number, by: number): Vec2 => {
    const al = Math.hypot(ax, ay) || 1;
    const bl = Math.hypot(bx, by) || 1;
    const sx = ax / al + bx / bl;
    const sy = ay / al + by / bl;
    const sl = Math.hypot(sx, sy) || 1;
    return { x: sx / sl, y: sy / sl };
  };

  let thobeDrapePath: string;
  if (isDeepBowOrSujood) {
    // Smooth continuous curved arch for Ruku' & Sujood (ZERO sharp `L` corners!)
    const bowShBackX = j.shoulder.x + backNx * 16 * scale;
    const bowShBackY = j.shoulder.y + backNy * 16 * scale;
    const bowShFrontX = j.shoulder.x - backNx * 8.5 * scale;
    const bowShFrontY = j.shoulder.y - backNy * 8.5 * scale;
    const bowRearX = rearAnkleX + dirBack * 14 * scale;
    const bowFrontX = frontKneeX + facing * 11 * scale;
    const bowFloorMidX = (bowRearX + bowFrontX) * 0.5;
    const bowFloorMidY = Math.max(rearAnkleY, frontKneeY) + 4.5 * scale;

    thobeDrapePath = [
      `M ${bowShBackX.toFixed(1)} ${bowShBackY.toFixed(1)}`,
      `C ${(j.midSpine.x + backNx * 22.5 * scale).toFixed(1)} ${(j.midSpine.y + backNy * 22.5 * scale).toFixed(1)}, ${(j.pelvis.x + backNx * 17.5 * scale + dirBack * 16 * scale).toFixed(1)} ${(j.pelvis.y + backNy * 16.5 * scale).toFixed(1)}, ${bowRearX.toFixed(1)} ${rearAnkleY.toFixed(1)}`,
      `Q ${bowFloorMidX.toFixed(1)} ${bowFloorMidY.toFixed(1)} ${bowFrontX.toFixed(1)} ${frontKneeY.toFixed(1)}`,
      `C ${(j.pelvis.x + facing * 12 * scale).toFixed(1)} ${(j.pelvis.y + 14 * scale).toFixed(1)}, ${(j.chest.x + facing * 4 * scale).toFixed(1)} ${(j.chest.y + 13 * scale).toFixed(1)}, ${bowShFrontX.toFixed(1)} ${bowShFrontY.toFixed(1)}`,
      `Q ${shCapX.toFixed(1)} ${shCapY.toFixed(1)} ${bowShBackX.toFixed(1)} ${bowShBackY.toFixed(1)}`,
      'Z',
    ].join(' ');
  } else if (isSeatedChair) {
    // v10.2 Organic Smoothly Curved Seated Drape (soft rounded lap, tapered curved knee & smooth seat-back arc — ZERO boxy 90° bends!)
    const kneeTopY = Math.min(j.lKnee.y, j.rKnee.y) - 10.5 * scale;
    const kneeRoundX = frontKneeX + facing * 14.5 * scale;
    const kneeRoundY = Math.min(j.lKnee.y, j.rKnee.y) + 2.5 * scale;
    const seatBackX = j.pelvis.x + dirBack * 18.5 * scale;
    const seatBackY = j.pelvis.y + 11 * scale;
    const hemSeatedFrontX = frontAnkleX + facing * 13.5 * scale;
    const hemSeatedBackX = rearAnkleX + dirBack * 14.5 * scale;
    const hemSeatedY = Math.min(
      j.lowestY - (7.5 + hemLift * 0.58) * scale,
      Math.max(j.lAnkle.y, j.rAnkle.y) - (1 + hemLift * 0.58) * scale
    );

    // Smooth curved under-thigh & rear seat transitions (eliminates sharp `L` under knee and sharp square seat corner!)
    const underKneeX = rearKneeX + dirBack * 11 * scale;
    const underKneeY = frontKneeY + 9 * scale;
    const lapPivotX = j.pelvis.x + frontNx * 14.5 * scale + facing * 4 * scale;
    const lapPivotY = j.pelvis.y - 10 * scale;

    const backSeatTan = unitAvgDir(seatBackX - underKneeX, seatBackY - underKneeY, shBackX - seatBackX, shBackY - seatBackY);

    thobeDrapePath = [
      `M ${shFrontX.toFixed(1)} ${shFrontY.toFixed(1)}`,
      // Chest flowing softly into a curved organic lap bend
      `C ${(chestFrontX + frontNx * 2.5 * scale).toFixed(1)} ${(chestFrontY + 2 * scale).toFixed(1)}, ${(waistFrontX + frontNx * 1.5 * scale).toFixed(1)} ${(waistFrontY + 8 * scale).toFixed(1)}, ${lapPivotX.toFixed(1)} ${lapPivotY.toFixed(1)}`,
      // Smoothly tapered curved thigh sweeping gently over rounded knee
      `C ${(lapPivotX + facing * 22 * scale).toFixed(1)} ${(kneeTopY - 3 * scale).toFixed(1)}, ${(kneeRoundX + facing * 4.5 * scale).toFixed(1)} ${(kneeTopY - 2 * scale).toFixed(1)}, ${kneeRoundX.toFixed(1)} ${kneeRoundY.toFixed(1)}`,
      // Soft vertical cloth fall from curved knee down to shin hem
      `C ${(kneeRoundX + facing * 2.5 * scale).toFixed(1)} ${(kneeRoundY + 22 * scale).toFixed(1)}, ${(hemSeatedFrontX + facing * 2 * scale).toFixed(1)} ${(hemSeatedY - 18 * scale).toFixed(1)}, ${hemSeatedFrontX.toFixed(1)} ${hemSeatedY.toFixed(1)}`,
      // Gentle curved seated hem
      `Q ${((hemSeatedFrontX + hemSeatedBackX) * 0.5).toFixed(1)} ${(hemSeatedY + 5.5 * scale).toFixed(1)} ${hemSeatedBackX.toFixed(1)} ${hemSeatedY.toFixed(1)}`,
      // Smoothly curved calf-to-under-thigh arc (replaces harsh straight `L`!)
      `C ${(hemSeatedBackX + dirBack * 3 * scale).toFixed(1)} ${(hemSeatedY - 22 * scale).toFixed(1)}, ${(underKneeX + facing * 6 * scale).toFixed(1)} ${(underKneeY + 14 * scale).toFixed(1)}, ${underKneeX.toFixed(1)} ${underKneeY.toFixed(1)}`,
      // Softly rounded seated hip & lower-back curve (replaces boxy 90° seat corner!)
      `C ${(underKneeX + dirBack * 18 * scale).toFixed(1)} ${(underKneeY + 4 * scale).toFixed(1)}, ${(seatBackX - backSeatTan.x * 22 * scale).toFixed(1)} ${(seatBackY - backSeatTan.y * 22 * scale + 10 * scale).toFixed(1)}, ${seatBackX.toFixed(1)} ${seatBackY.toFixed(1)}`,
      // G1-continuous curved back rising smoothly through mid-back into shoulder
      `C ${(seatBackX + backSeatTan.x * 22 * scale).toFixed(1)} ${(seatBackY + backSeatTan.y * 22 * scale).toFixed(1)}, ${(midBackX + backNx * 2.8 * scale).toFixed(1)} ${(midBackY + backNy * 2.8 * scale).toFixed(1)}, ${shBackX.toFixed(1)} ${shBackY.toFixed(1)}`,
      `Q ${shCapX.toFixed(1)} ${shCapY.toFixed(1)} ${shFrontX.toFixed(1)} ${shFrontY.toFixed(1)}`,
      'Z',
    ].join(' ');
  } else if (isKneelingFloor) {
    // v10.2 Smoothly Curved Kneeling Drape (soft rounded lap, gentle curved knees & continuous arched back!)
    const kneelFrontX = frontKneeX + facing * 14.5 * scale;
    const kneelBackX = rearAnkleX + dirBack * 15.5 * scale;
    const kneelFloorY = j.lowestY - 5 * scale;
    const kneelMidBackTan = unitAvgDir(midBackX - kneelBackX, midBackY - kneelFloorY, shBackX - midBackX, shBackY - midBackY);

    thobeDrapePath = [
      `M ${shFrontX.toFixed(1)} ${shFrontY.toFixed(1)}`,
      `C ${(chestFrontX + frontNx * 2 * scale).toFixed(1)} ${chestFrontY.toFixed(1)}, ${(waistFrontX + facing * 4 * scale).toFixed(1)} ${(waistFrontY + 6 * scale).toFixed(1)}, ${(j.pelvis.x + facing * 18 * scale).toFixed(1)} ${(j.pelvis.y + 4 * scale).toFixed(1)}`,
      `C ${(frontKneeX + facing * 16 * scale).toFixed(1)} ${(j.pelvis.y + 18 * scale).toFixed(1)}, ${(kneelFrontX + facing * 4 * scale).toFixed(1)} ${(kneelFloorY - 22 * scale).toFixed(1)}, ${kneelFrontX.toFixed(1)} ${kneelFloorY.toFixed(1)}`,
      `Q ${((kneelFrontX + kneelBackX) * 0.5).toFixed(1)} ${(kneelFloorY + 4.5 * scale).toFixed(1)} ${kneelBackX.toFixed(1)} ${kneelFloorY.toFixed(1)}`,
      `C ${(kneelBackX + dirBack * 6 * scale).toFixed(1)} ${(kneelFloorY - 20 * scale).toFixed(1)}, ${(midBackX - kneelMidBackTan.x * 24 * scale + dirBack * 6 * scale).toFixed(1)} ${(midBackY - kneelMidBackTan.y * 24 * scale).toFixed(1)}, ${midBackX.toFixed(1)} ${midBackY.toFixed(1)}`,
      `C ${(midBackX + kneelMidBackTan.x * 22 * scale).toFixed(1)} ${(midBackY + kneelMidBackTan.y * 22 * scale).toFixed(1)}, ${(j.shoulder.x + backNx * 16 * scale).toFixed(1)} ${(j.shoulder.y + backNy * 16 * scale + 12 * scale).toFixed(1)}, ${shBackX.toFixed(1)} ${shBackY.toFixed(1)}`,
      `Q ${shCapX.toFixed(1)} ${shCapY.toFixed(1)} ${shFrontX.toFixed(1)} ${shFrontY.toFixed(1)}`,
      'Z',
    ].join(' ');
  } else {
    // v10.2 G1-Continuous Organic Standing/Leaning Arabic Thobe:
    // Collinear tangent handles at BOTH `waistFront` and `midBack` guarantee ZERO sharp angular kinks when bending forward or backward!
    const frontWaistTan = unitAvgDir(
      waistFrontX - shFrontX,
      waistFrontY - shFrontY,
      frontHemX - waistFrontX,
      ankleHemY - waistFrontY
    );
    const backWaistTan = unitAvgDir(
      midBackX - backHemX,
      midBackY - ankleHemY,
      shBackX - midBackX,
      shBackY - midBackY
    );

    const upperLenF = Math.hypot(waistFrontX - shFrontX, waistFrontY - shFrontY);
    const lowerLenF = Math.hypot(frontHemX - waistFrontX, ankleHemY - waistFrontY);
    const upperLenB = Math.hypot(shBackX - midBackX, shBackY - midBackY);
    const lowerLenB = Math.hypot(midBackX - backHemX, midBackY - ankleHemY);

    const hUpF = Math.min(26 * scale, upperLenF * 0.42);
    const hDnF = Math.min(34 * scale, lowerLenF * 0.34);
    const hDnB = Math.min(34 * scale, lowerLenB * 0.34);
    const hUpB = Math.min(26 * scale, upperLenB * 0.42);

    thobeDrapePath = [
      `M ${shFrontX.toFixed(1)} ${shFrontY.toFixed(1)}`,
      `C ${(chestFrontX + frontNx * 1.2 * scale).toFixed(1)} ${chestFrontY.toFixed(1)}, ${(waistFrontX - frontWaistTan.x * hUpF).toFixed(1)} ${(waistFrontY - frontWaistTan.y * hUpF).toFixed(1)}, ${waistFrontX.toFixed(1)} ${waistFrontY.toFixed(1)}`,
      `C ${(waistFrontX + frontWaistTan.x * hDnF).toFixed(1)} ${(waistFrontY + frontWaistTan.y * hDnF).toFixed(1)}, ${(frontHemX - facing * 1.6 * scale).toFixed(1)} ${(ankleHemY - 24 * scale).toFixed(1)}, ${frontHemX.toFixed(1)} ${(ankleHemY - 0.5 * scale).toFixed(1)}`,
      `Q ${midHemX.toFixed(1)} ${(ankleHemY + 7.2 * scale).toFixed(1)} ${backHemX.toFixed(1)} ${(ankleHemY - 2.0 * scale).toFixed(1)}`,
      `C ${(backHemX - dirBack * 1.4 * scale).toFixed(1)} ${(ankleHemY - 24 * scale).toFixed(1)}, ${(midBackX - backWaistTan.x * hDnB).toFixed(1)} ${(midBackY - backWaistTan.y * hDnB).toFixed(1)}, ${midBackX.toFixed(1)} ${midBackY.toFixed(1)}`,
      `C ${(midBackX + backWaistTan.x * hUpB).toFixed(1)} ${(midBackY + backWaistTan.y * hUpB).toFixed(1)}, ${(j.shoulder.x + backNx * 16.2 * scale).toFixed(1)} ${(j.shoulder.y + backNy * 16.2 * scale + 16 * scale).toFixed(1)}, ${shBackX.toFixed(1)} ${shBackY.toFixed(1)}`,
      `Q ${shCapX.toFixed(1)} ${shCapY.toFixed(1)} ${shFrontX.toFixed(1)} ${shFrontY.toFixed(1)}`,
      'Z',
    ].join(' ');
  }

  const lForearmSleeve = thobeForearmSleevePath(j.lElbow, j.lHand, scale * 0.94, facing);
  const rForearmSleeve = thobeForearmSleevePath(j.rElbow, j.rHand, scale, facing);

  // Refined integrated Mandarin Stand Collar (soft downward front taper — goodbye Lego box ring!)
  const collarBaseX = j.shoulder.x + spineUx * 3.0 * scale;
  const collarBaseY = j.shoulder.y + spineUy * 3.0 * scale;
  const collarTopX = j.shoulder.x + spineUx * 9.8 * scale;
  const collarTopY = j.shoulder.y + spineUy * 9.8 * scale;
  const collarW = 9.4 * scale;
  const collarPath = [
    `M ${(collarBaseX - frontNx * collarW).toFixed(1)} ${(collarBaseY - frontNy * collarW).toFixed(1)}`,
    `Q ${(collarTopX - frontNx * (collarW * 0.96)).toFixed(1)} ${(collarTopY - frontNy * (collarW * 0.96)).toFixed(1)} ${(collarTopX - frontNx * (collarW * 0.82)).toFixed(1)} ${(collarTopY - frontNy * (collarW * 0.82)).toFixed(1)}`,
    `Q ${(collarTopX + frontNx * (collarW * 0.15)).toFixed(1)} ${(collarTopY + frontNy * (collarW * 0.15) + 2.8 * scale).toFixed(1)} ${(collarTopX + frontNx * (collarW * 0.84)).toFixed(1)} ${(collarTopY + frontNy * (collarW * 0.84) + 1.8 * scale).toFixed(1)}`,
    `Q ${(collarBaseX + frontNx * (collarW * 1.02)).toFixed(1)} ${(collarBaseY + frontNy * (collarW * 1.02) + 1.2 * scale).toFixed(1)} ${(collarBaseX + frontNx * (collarW * 0.98)).toFixed(1)} ${(collarBaseY + frontNy * (collarW * 0.98) + 2.2 * scale).toFixed(1)}`,
    `Q ${(collarBaseX + frontNx * (collarW * 0.08)).toFixed(1)} ${(collarBaseY + frontNy * (collarW * 0.08) + 4.8 * scale).toFixed(1)} ${(collarBaseX - frontNx * collarW).toFixed(1)} ${(collarBaseY - frontNy * collarW).toFixed(1)}`,
    'Z',
  ].join(' ');

  const placketTopX = collarBaseX + frontNx * (8.6 * scale);
  const placketTopY = collarBaseY + frontNy * (8.6 * scale) + 1.5 * scale;
  const placketBotX = j.pelvis.x + spineUx * (SEG.torso * 0.54 * scale) + frontNx * (14.4 * scale);
  const placketBotY = j.pelvis.y + spineUy * (SEG.torso * 0.54 * scale) + frontNy * (14.4 * scale);

  // Light-direction-aware body gradient (`lightSide` ties character shading to scene key light!)
  const bodyGradId = `${gradPrefix}-body`;
  const heartGradId = `${gradPrefix}-heart`;
  const legsClipId = `${gradPrefix}-legclip`;
  const bodyFill = isReflection ? color : `url(#${bodyGradId})`;

  const gradDir: 1 | -1 = lightSide === 'left' ? -1 : lightSide === 'right' ? 1 : facing;
  const isTopLight = lightSide === 'top';
  const gx1 = isTopLight ? j.pelvis.x : j.pelvis.x - gradDir * 44 * scale;
  const gy1 = isTopLight ? j.pelvis.y + 115 * scale : j.shoulder.y;
  const gx2 = isTopLight ? j.pelvis.x + facing * 12 * scale : j.pelvis.x + gradDir * 44 * scale;
  const gy2 = isTopLight ? j.shoulder.y - 30 * scale : j.pelvis.y + 88 * scale;

  const shouldClipLegsBelowHem =
    showExposedMovingLegs && !isDeepBowOrSujood && !isKneelingFloor && !isSeatedChair;

  return (
    <g>
      {!isReflection && (
        <defs>
          <linearGradient
            id={bodyGradId}
            gradientUnits="userSpaceOnUse"
            x1={gx1}
            y1={gy1}
            x2={gx2}
            y2={gy2}
          >
            <stop offset="0%" stopColor={backColor} />
            <stop offset="46%" stopColor={color} />
            <stop offset="100%" stopColor={color} />
          </linearGradient>
          {innerHeartGlow > 0.02 && (
            <radialGradient id={heartGradId} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FFFDF5" stopOpacity={0.92 * innerHeartGlow} />
              <stop offset="38%" stopColor={glowColor} stopOpacity={0.55 * innerHeartGlow} />
              <stop offset="100%" stopColor={glowColor} stopOpacity="0" />
            </radialGradient>
          )}
          {shouldClipLegsBelowHem && (
            <clipPath id={legsClipId}>
              <rect
                x={j.pelvis.x - 120 * scale}
                y={ankleHemY - 1.5 * scale}
                width={240 * scale}
                height={200 * scale}
              />
            </clipPath>
          )}
        </defs>
      )}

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

      {/* 1. FAR (LEFT) FOOT, EXPOSED LEG (clipped cleanly below hem!) & FAR ARM */}
      <g>
        {!showThobe && (
          <>
            <path
              d={sculptedLimbPath(j.lHipJoint, j.lKnee, 10.8 * scale, 9.8 * scale, 9.0 * scale, 6.8 * scale, facing)}
              fill={backColor}
            />
            <path
              d={sculptedLimbPath(j.lKnee, j.lAnkle, 6.8 * scale, 6.2 * scale, 7.4 * scale, 4.6 * scale, facing)}
              fill={backColor}
            />
          </>
        )}
        {showExposedMovingLegs && !isDeepBowOrSujood && !isKneelingFloor && (
          <path
            d={sculptedLimbPath(
              isSeatedChair ? j.lKnee : lExposedTop,
              j.lAnkle,
              6.6 * scale,
              6.0 * scale,
              6.8 * scale,
              4.4 * scale,
              facing
            )}
            fill={exposedFarLegFill}
            clipPath={!isReflection && shouldClipLegsBelowHem ? `url(#${legsClipId})` : undefined}
          />
        )}
        <SculptedFoot
          ankle={j.lAnkle}
          footDeg={j.lFootDeg}
          scale={scale * 0.96}
          facing={facing}
          fill={showExposedMovingLegs ? exposedFarLegFill : backColor}
        />

        <path
          d={
            showThobe
              ? drapedSleevePath(j.lShoulderJoint, j.lElbow, scale * 0.94, facing)
              : sculptedLimbPath(j.lShoulderJoint, j.lElbow, 8.6 * scale, 7.4 * scale, 7.2 * scale, 5.6 * scale, facing)
          }
          fill={backColor}
        />
        <path
          d={
            showThobe
              ? lForearmSleeve.sleeveD
              : sculptedLimbPath(j.lElbow, j.lHand, 5.8 * scale, 5.5 * scale, 5.2 * scale, 4.0 * scale, facing)
          }
          fill={backColor}
        />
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

      {/* 2. NEAR (RIGHT) FOOT, EXPOSED LEG (clipped cleanly below hem!) + TAILORED THOBE + HEAD + COLLAR */}
      <g>
        {!showThobe && (
          <>
            <path
              d={sculptedLimbPath(j.rHipJoint, j.rKnee, 11.4 * scale, 10.4 * scale, 9.4 * scale, 7.2 * scale, facing)}
              fill={bodyFill}
            />
            <path
              d={sculptedLimbPath(j.rKnee, j.rAnkle, 7.2 * scale, 6.5 * scale, 7.8 * scale, 4.8 * scale, facing)}
              fill={bodyFill}
            />
          </>
        )}
        {showExposedMovingLegs && !isDeepBowOrSujood && !isKneelingFloor && (
          <path
            d={sculptedLimbPath(
              isSeatedChair ? j.rKnee : rExposedTop,
              j.rAnkle,
              7.0 * scale,
              6.2 * scale,
              7.2 * scale,
              4.6 * scale,
              facing
            )}
            fill={exposedNearLegFill}
            clipPath={!isReflection && shouldClipLegsBelowHem ? `url(#${legsClipId})` : undefined}
          />
        )}
        <SculptedFoot
          ankle={j.rAnkle}
          footDeg={j.rFootDeg}
          scale={scale}
          facing={facing}
          fill={showExposedMovingLegs ? exposedNearLegFill : backColor}
        />

        {showThobe && (
          <g>
            {!isReflection && !isDeepBowOrSujood && !isSeatedChair && !isKneelingFloor && (
              <ellipse
                cx={midHemX}
                cy={ankleHemY + 2 * scale}
                rx={Math.max(14 * scale, Math.abs(frontHemX - backHemX) * 0.44)}
                ry={3.8 * scale}
                fill={foldShadow}
                opacity={0.62}
              />
            )}

            <path d={thobeDrapePath} fill={bodyFill} />

            {!isReflection && isDeepBowOrSujood && (
              <path
                d={`M ${(j.shoulder.x + backNx * 16 * scale).toFixed(1)} ${(j.shoulder.y + backNy * 16 * scale).toFixed(1)} C ${(j.midSpine.x + backNx * 22.5 * scale).toFixed(1)} ${(j.midSpine.y + backNy * 22.5 * scale).toFixed(1)}, ${(j.pelvis.x + backNx * 17.5 * scale + dirBack * 16 * scale).toFixed(1)} ${(j.pelvis.y + backNy * 16.5 * scale).toFixed(1)}, ${(rearAnkleX + dirBack * 14 * scale).toFixed(1)} ${rearAnkleY.toFixed(1)} Q ${(rearAnkleX + facing * 2 * scale).toFixed(1)} ${(rearAnkleY + 4 * scale).toFixed(1)} ${(rearAnkleX + facing * 18 * scale).toFixed(1)} ${rearAnkleY.toFixed(1)} Q ${j.pelvis.x.toFixed(1)} ${(j.pelvis.y + 6 * scale).toFixed(1)} ${j.midSpine.x.toFixed(1)} ${j.midSpine.y.toFixed(1)} Z`}
                fill={foldShadow}
                opacity={0.44}
              />
            )}

            {/* Volumetric woven cotton vertical fold creases */}
            {!isReflection && !isDeepBowOrSujood && !isSeatedChair && !isKneelingFloor && (
              <>
                <path
                  d={`M ${(j.pelvis.x + dirBack * 5 * scale).toFixed(1)} ${(j.pelvis.y + 4 * scale).toFixed(1)} Q ${(j.pelvis.x + dirBack * 8 * scale).toFixed(1)} ${(j.pelvis.y + (ankleHemY - j.pelvis.y) * 0.54).toFixed(1)} ${(midHemX + dirBack * 7.5 * scale).toFixed(1)} ${(ankleHemY - 2 * scale).toFixed(1)}`}
                  fill="none"
                  stroke={foldShadow}
                  strokeOpacity={0.32}
                  strokeWidth={2.5 * scale}
                  strokeLinecap="round"
                />
                <path
                  d={`M ${(j.pelvis.x + dirBack * 13 * scale).toFixed(1)} ${(j.pelvis.y + 16 * scale).toFixed(1)} Q ${(backHemX - dirBack * 7 * scale).toFixed(1)} ${(j.pelvis.y + (ankleHemY - j.pelvis.y) * 0.65).toFixed(1)} ${(backHemX - dirBack * 5.5 * scale).toFixed(1)} ${(ankleHemY - 3 * scale).toFixed(1)}`}
                  fill="none"
                  stroke={foldShadow}
                  strokeOpacity={0.2}
                  strokeWidth={1.8 * scale}
                  strokeLinecap="round"
                />
                <path
                  d={`M ${(j.pelvis.x + facing * 7 * scale).toFixed(1)} ${(j.pelvis.y + 5 * scale).toFixed(1)} Q ${(j.pelvis.x + facing * 10 * scale).toFixed(1)} ${(j.pelvis.y + (ankleHemY - j.pelvis.y) * 0.56).toFixed(1)} ${(frontHemX - facing * 8.5 * scale).toFixed(1)} ${(ankleHemY - 3 * scale).toFixed(1)}`}
                  fill="none"
                  stroke={rimHighlight}
                  strokeOpacity={0.28}
                  strokeWidth={1.8 * scale}
                  strokeLinecap="round"
                />
                <path
                  d={`M ${(frontHemX - facing * 2.5 * scale).toFixed(1)} ${(ankleHemY - 2.6 * scale).toFixed(1)} Q ${midHemX.toFixed(1)} ${(ankleHemY + 3.6 * scale).toFixed(1)} ${(backHemX - dirBack * 2.5 * scale).toFixed(1)} ${(ankleHemY - 3.6 * scale).toFixed(1)}`}
                  fill="none"
                  stroke={collarAccent}
                  strokeOpacity={0.22}
                  strokeWidth={1.2 * scale}
                  strokeLinecap="round"
                />
              </>
            )}

            {!isReflection && isSeatedChair && (
              <path
                d={`M ${(j.pelvis.x + facing * 10 * scale).toFixed(1)} ${(j.pelvis.y + 2 * scale).toFixed(1)} Q ${(frontKneeX + facing * 2 * scale).toFixed(1)} ${(frontKneeY - 2 * scale).toFixed(1)} ${(frontAnkleX + facing * 2 * scale).toFixed(1)} ${(ankleHemY - 4 * scale).toFixed(1)}`}
                fill="none"
                stroke={foldShadow}
                strokeOpacity={0.3}
                strokeWidth={2.2 * scale}
                strokeLinecap="round"
              />
            )}
          </g>
        )}

        {!showThobe && !isDeepBowOrSujood && (
          <circle cx={j.pelvis.x} cy={j.pelvis.y} r={11.5 * scale} fill={bodyFill} />
        )}
        {!showThobe && (
          <path d={sculptedTorsoPath(j.pelvis, j.midSpine, j.shoulder, scale, facing)} fill={bodyFill} />
        )}

        {!isReflection && !isDeepBowOrSujood && (
          <path
            d={`M ${(j.shoulder.x + facing * 13.5 * scale).toFixed(1)} ${(j.shoulder.y + 5 * scale).toFixed(1)} Q ${(chestFrontX - facing * 1.8 * scale).toFixed(1)} ${chestFrontY.toFixed(1)} ${(waistFrontX - facing * 1.4 * scale).toFixed(1)} ${waistFrontY.toFixed(1)}`}
            fill="none"
            stroke={rimHighlight}
            strokeOpacity={0.36}
            strokeWidth={1.9 * scale}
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

        {isDeepBowOrSujood && (
          <circle
            cx={(j.shoulder.x + j.neck.x) * 0.5}
            cy={(j.shoulder.y + j.neck.y) * 0.5}
            r={12.5 * scale}
            fill={bodyFill}
          />
        )}

        {/* v10.0 5-Layer Faceless Aniconic Head (100% ZERO facial features, crystal-clear direction!) */}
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
          baseColor={color}
          backFill={foldShadow}
          rimHighlight={rimHighlight}
          showRim={!isReflection}
          headwear={headwear}
          collarAccent={collarAccent}
          headCueMode={headCueMode}
          hairColor={hairColor}
          gazeBounceColor={gazeBounceColor}
          gazeBounceIntensity={gazeBounceIntensity}
        />

        {/* Soft Integrated Arabic Thobe Stand Collar & Directional Front Placket */}
        {showThobe && !isReflection && !isDeepBowOrSujood && (
          <g>
            <path
              d={collarPath}
              fill={color}
              stroke={foldShadow}
              strokeOpacity={0.34}
              strokeWidth={1.15 * scale}
              strokeLinejoin="round"
            />
            <path
              d={`M ${(collarTopX - frontNx * (collarW * 0.65)).toFixed(1)} ${(collarTopY - frontNy * (collarW * 0.65)).toFixed(1)} Q ${(collarTopX + frontNx * (collarW * 0.2)).toFixed(1)} ${(collarTopY + frontNy * (collarW * 0.2) + 2.8 * scale).toFixed(1)} ${(collarTopX + frontNx * (collarW * 0.82)).toFixed(1)} ${(collarTopY + frontNy * (collarW * 0.82) + 1.8 * scale).toFixed(1)}`}
              fill="none"
              stroke={collarAccent}
              strokeOpacity={0.55}
              strokeWidth={1.1 * scale}
              strokeLinecap="round"
            />
            {/* Front chest placket clearly marks torso facing direction */}
            <line
              x1={placketTopX.toFixed(1)}
              y1={placketTopY.toFixed(1)}
              x2={placketBotX.toFixed(1)}
              y2={placketBotY.toFixed(1)}
              stroke={foldShadow}
              strokeOpacity={0.36}
              strokeWidth={1.8 * scale}
              strokeLinecap="round"
            />
            {[0.26, 0.58].map((bt, idx) => (
              <circle
                key={`btn-${idx}`}
                cx={placketTopX + (placketBotX - placketTopX) * bt}
                cy={placketTopY + (placketBotY - placketTopY) * bt}
                r={1.3 * scale}
                fill={collarAccent}
                opacity={0.78}
              />
            ))}
          </g>
        )}
      </g>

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
              : sculptedLimbPath(j.rShoulderJoint, j.rElbow, 9.2 * scale, 8.0 * scale, 7.6 * scale, 5.8 * scale, facing)
          }
          fill={bodyFill}
        />
        {!isReflection && showThobe && !isDeepBowOrSujood && (
          <path
            d={`M ${(j.rShoulderJoint.x + facing * 7 * scale).toFixed(1)} ${j.rShoulderJoint.y.toFixed(1)} L ${j.rElbow.x.toFixed(1)} ${(j.rElbow.y - 4 * scale).toFixed(1)}`}
            fill="none"
            stroke={rimHighlight}
            strokeOpacity={0.28}
            strokeWidth={1.5 * scale}
            strokeLinecap="round"
          />
        )}
        <path
          d={
            showThobe
              ? rForearmSleeve.sleeveD
              : sculptedLimbPath(j.rElbow, j.rHand, 6.0 * scale, 5.8 * scale, 5.4 * scale, 4.2 * scale, facing)
          }
          fill={bodyFill}
        />
        {showThobe && <circle cx={j.rElbow.x} cy={j.rElbow.y} r={7.6 * scale} fill={bodyFill} />}
        {showThobe && !isReflection && (
          <line
            x1={rForearmSleeve.cuffLine.x1.toFixed(1)}
            y1={rForearmSleeve.cuffLine.y1.toFixed(1)}
            x2={rForearmSleeve.cuffLine.x2.toFixed(1)}
            y2={rForearmSleeve.cuffLine.y2.toFixed(1)}
            stroke={foldShadow}
            strokeOpacity={0.42}
            strokeWidth={1.6 * scale}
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
