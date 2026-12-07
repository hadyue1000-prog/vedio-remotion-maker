import React from 'react';
import { SEG, clamp, sculptedLimbPath, thobeForearmSleevePath } from './kinematics';
import { ExpressiveHand } from './handsAndFeet';
import { SculptedAniconicHead } from './SculptedAniconicHead';
import type { HeadCueMode, HeadwearStyle, V3Pose, Vec2 } from './types';

export interface FrontBackThobeViewProps {
  cx: number;
  floorY: number;
  pose: V3Pose;
  headYaw: number;
  headCueMode: HeadCueMode;
  hairColor?: string;
  gazeBounceColor?: string;
  gazeBounceIntensity: number;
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
}

/**
 * Sabeel v10.0 — Front & TRUE Back View Arabic Thobe Renderer (2.5D Depth Storytelling)
 * Fixes the v9 bug where `isBackView` passed `viewAngle="front"` to the head!
 * Now `back` renders full rear cranium/hair cap + nape + rear shoulder yoke seam,
 * plus crisp over-the-shoulder cheek glance when `|headYaw| > 0.28`!
 */
export const FrontBackThobeView: React.FC<FrontBackThobeViewProps> = ({
  cx,
  floorY,
  pose,
  headYaw,
  headCueMode,
  hairColor,
  gazeBounceColor,
  gazeBounceIntensity,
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
  const lFootLift = walkAmt * Math.pow(0.5 + 0.5 * stepSin, 1.5);
  const rFootLift = walkAmt * Math.pow(0.5 - 0.5 * stepSin, 1.5);
  const hipSwayX = -stepSin * 2.4 * scale * walkAmt;
  const walkBobY = -(0.5 - 0.5 * Math.cos(depthWalkPhase * 2)) * 3.8 * scale * walkAmt;

  const breatheY = Math.sin(tSec * 3.9) * 1.4 * scale;
  const hemSway = steadyThobe
    ? 0
    : Math.sin(tSec * 2.6 + breeze * 0.4) * (1.8 + Math.min(1.5, breeze)) * scale;

  const bodyCx = cx + hipSwayX;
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
  const waistHalfW = 21.5 * scale;
  const hemHalfW = isKneeling ? 42 * scale : isSeated ? 36 * scale : 31 * scale;
  const hemY = floorY - (isKneeling ? 5 : 9 + hemLift * 0.72) * scale + walkBobY * 0.65;

  const lSh: Vec2 = { x: bodyCx - shHalfW, y: shoulderY + 3.5 * scale };
  const rSh: Vec2 = { x: bodyCx + shHalfW, y: shoulderY + 3.5 * scale };

  const computeFrontArm = (side: -1 | 1, shDeg: number, elDeg: number) => {
    const sh = side === -1 ? lSh : rSh;
    if (isDua) {
      const elbow: Vec2 = { x: bodyCx + side * 34 * scale, y: shoulderY + 42 * scale };
      const hand: Vec2 = { x: bodyCx + side * 14 * scale, y: shoulderY + 12 * scale };
      return { elbow, hand, forearmDeg: side === 1 ? 155 : 25 };
    }
    if (isKneeling && shDeg < 34) {
      const elbow: Vec2 = { x: bodyCx + side * 35 * scale, y: shoulderY + 46 * scale };
      const hand: Vec2 = { x: bodyCx + side * 24 * scale, y: pelvisY + 26 * scale };
      return { elbow, hand, forearmDeg: side === 1 ? -14 : 14 };
    }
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
  const legsClipId = `${gradPrefix}-flegclip`;
  const bodyFill = isReflection ? color : `url(#${bodyGradId})`;

  const isVeryDarkThobe =
    foldShadow.toLowerCase() === '#0a0c12' ||
    foldShadow.toLowerCase() === '#0e0c0b' ||
    foldShadow.toLowerCase() === '#161b22';
  const leftLegFill = isVeryDarkThobe ? '#222A38' : foldShadow;
  const rightLegFill = isVeryDarkThobe ? '#38455A' : backColor;

  const thobePath = isKneeling
    ? [
        `M ${(bodyCx - shHalfW).toFixed(1)} ${(shoulderY + 4.5 * scale).toFixed(1)}`,
        `Q ${bodyCx.toFixed(1)} ${(shoulderY - 6 * scale).toFixed(1)} ${(bodyCx + shHalfW).toFixed(1)} ${(shoulderY + 4.5 * scale).toFixed(1)}`,
        `C ${(bodyCx + waistHalfW + 3 * scale).toFixed(1)} ${(shoulderY + (pelvisY - shoulderY) * 0.54).toFixed(1)}, ${(bodyCx + hemHalfW * 1.04).toFixed(1)} ${(pelvisY + 12 * scale).toFixed(1)}, ${(bodyCx + hemHalfW).toFixed(1)} ${hemY.toFixed(1)}`,
        `Q ${bodyCx.toFixed(1)} ${(hemY + 6 * scale).toFixed(1)} ${(bodyCx - hemHalfW).toFixed(1)} ${hemY.toFixed(1)}`,
        `C ${(bodyCx - hemHalfW * 1.04).toFixed(1)} ${(pelvisY + 12 * scale).toFixed(1)}, ${(bodyCx - waistHalfW - 3 * scale).toFixed(1)} ${(shoulderY + (pelvisY - shoulderY) * 0.54).toFixed(1)}, ${(bodyCx - shHalfW).toFixed(1)} ${(shoulderY + 4.5 * scale).toFixed(1)}`,
        'Z',
      ].join(' ')
    : [
        `M ${(bodyCx - shHalfW).toFixed(1)} ${(shoulderY + 4.5 * scale).toFixed(1)}`,
        `Q ${bodyCx.toFixed(1)} ${(shoulderY - 6 * scale).toFixed(1)} ${(bodyCx + shHalfW).toFixed(1)} ${(shoulderY + 4.5 * scale).toFixed(1)}`,
        `C ${(bodyCx + waistHalfW).toFixed(1)} ${(shoulderY + (pelvisY - shoulderY) * 0.55).toFixed(1)}, ${(bodyCx + hemHalfW * 0.92).toFixed(1)} ${(pelvisY + 26 * scale).toFixed(1)}, ${(bodyCx + hemHalfW + hemSway * 0.35).toFixed(1)} ${hemY.toFixed(1)}`,
        `Q ${(bodyCx + hemSway * 0.2).toFixed(1)} ${(hemY + 6.5 * scale).toFixed(1)} ${(bodyCx - hemHalfW + hemSway * 0.35).toFixed(1)} ${hemY.toFixed(1)}`,
        `C ${(bodyCx - hemHalfW * 0.92).toFixed(1)} ${(pelvisY + 26 * scale).toFixed(1)}, ${(bodyCx - waistHalfW).toFixed(1)} ${(shoulderY + (pelvisY - shoulderY) * 0.55).toFixed(1)}, ${(bodyCx - shHalfW).toFixed(1)} ${(shoulderY + 4.5 * scale).toFixed(1)}`,
        'Z',
      ].join(' ');

  const lLiftPx = lFootLift * 14 * scale;
  const rLiftPx = rFootLift * 14 * scale;
  const lFootRx = (9.6 + (isBackView ? -lFootLift * 1.4 : lFootLift * 1.8)) * scale;
  const rFootRx = (9.6 + (isBackView ? -rFootLift * 1.4 : rFootLift * 1.8)) * scale;
  const lFootRy = (4.6 + lFootLift * (isBackView ? 2.4 : 1.4)) * scale;
  const rFootRy = (4.6 + rFootLift * (isBackView ? 2.4 : 1.4)) * scale;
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
            <stop offset="30%" stopColor={isBackView ? backColor : color} />
            <stop offset="70%" stopColor={isBackView ? backColor : color} />
            <stop offset="100%" stopColor={foldShadow} />
          </linearGradient>
          {innerHeartGlow > 0.02 && !isBackView && (
            <radialGradient id={heartGradId} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FFFDF5" stopOpacity={0.9 * innerHeartGlow} />
              <stop offset="40%" stopColor={glowColor} stopOpacity={0.5 * innerHeartGlow} />
              <stop offset="100%" stopColor={glowColor} stopOpacity="0" />
            </radialGradient>
          )}
          {!isKneeling && showExposedLegsFront && (
            <clipPath id={legsClipId}>
              <rect
                x={bodyCx - 60 * scale}
                y={hemY - 1.5 * scale}
                width={120 * scale}
                height={120 * scale}
              />
            </clipPath>
          )}
        </defs>
      )}

      {/* Grounded / Stepping feet & exposed lower legs (clipped cleanly below hem!) */}
      {!isKneeling && (
        <g>
          {showExposedLegsFront && (
            <g clipPath={!isReflection ? `url(#${legsClipId})` : undefined}>
              <rect
                x={(bodyCx - 16.5 * scale).toFixed(1)}
                y={(hemY - 6 * scale).toFixed(1)}
                width={(10.0 * scale).toFixed(1)}
                height={Math.max(8 * scale, floorY - hemY + 3 * scale - lLiftPx).toFixed(1)}
                rx={(4.5 * scale).toFixed(1)}
                fill={walkAmt > 0.05 ? lFootColor : leftLegFill}
              />
              <rect
                x={(bodyCx + 6.5 * scale).toFixed(1)}
                y={(hemY - 6 * scale).toFixed(1)}
                width={(10.0 * scale).toFixed(1)}
                height={Math.max(8 * scale, floorY - hemY + 3 * scale - rLiftPx).toFixed(1)}
                rx={(4.5 * scale).toFixed(1)}
                fill={walkAmt > 0.05 ? rFootColor : rightLegFill}
              />
            </g>
          )}
          <ellipse
            cx={bodyCx - 11.5 * scale}
            cy={floorY - 3 * scale - lLiftPx}
            rx={lFootRx}
            ry={lFootRy}
            fill={showExposedLegsFront ? (walkAmt > 0.05 ? lFootColor : leftLegFill) : backColor}
          />
          <ellipse
            cx={bodyCx + 11.5 * scale}
            cy={floorY - 3 * scale - rLiftPx}
            rx={rFootRx}
            ry={rFootRy}
            fill={showExposedLegsFront ? (walkAmt > 0.05 ? rFootColor : rightLegFill) : backColor}
          />
          {!isReflection && showExposedLegsFront && (
            <ellipse
              cx={bodyCx}
              cy={hemY + 2.2 * scale}
              rx={hemHalfW * 0.86}
              ry={3.8 * scale}
              fill={foldShadow}
              opacity={0.62}
            />
          )}
        </g>
      )}

      {/* Tailored Symmetrical Arabic Thobe */}
      <path d={thobePath} fill={bodyFill} />

      {/* Knee contours in Front Tashahhud */}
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
            stroke={isBackView ? foldShadow : rimHighlight}
            strokeOpacity={0.24}
            strokeWidth={1.7 * scale}
            strokeLinecap="round"
          />
        </g>
      )}

      {/* Soft Integrated Mandarin Collar (Front shows chest placket + subtle V notch; Back shows rear yoke seam!) */}
      {!isReflection && (
        <g>
          <path
            d={`M ${(bodyCx - 10.6 * scale).toFixed(1)} ${(shoulderY - 1.5 * scale).toFixed(1)} Q ${(bodyCx - 10.2 * scale).toFixed(1)} ${(shoulderY - 9.5 * scale).toFixed(1)} ${(bodyCx - 8.6 * scale).toFixed(1)} ${(shoulderY - 9.8 * scale).toFixed(1)} Q ${bodyCx.toFixed(1)} ${(shoulderY - (isBackView ? 11.2 : 6.2) * scale).toFixed(1)} ${(bodyCx + 8.6 * scale).toFixed(1)} ${(shoulderY - 9.8 * scale).toFixed(1)} Q ${(bodyCx + 10.2 * scale).toFixed(1)} ${(shoulderY - 9.5 * scale).toFixed(1)} ${(bodyCx + 10.6 * scale).toFixed(1)} ${(shoulderY - 1.5 * scale).toFixed(1)} Q ${bodyCx.toFixed(1)} ${(shoulderY + (isBackView ? 0.8 : 4.2) * scale).toFixed(1)} ${(bodyCx - 10.6 * scale).toFixed(1)} ${(shoulderY - 1.5 * scale).toFixed(1)} Z`}
            fill={isBackView ? backColor : color}
            stroke={foldShadow}
            strokeOpacity={0.38}
            strokeWidth={1.2 * scale}
            strokeLinejoin="round"
          />
          {!isBackView ? (
            <>
              <line
                x1={bodyCx.toFixed(1)}
                y1={(shoulderY + 2 * scale).toFixed(1)}
                x2={bodyCx.toFixed(1)}
                y2={(shoulderY + 38 * scale).toFixed(1)}
                stroke={foldShadow}
                strokeOpacity={0.38}
                strokeWidth={2.0 * scale}
                strokeLinecap="round"
              />
              {[14, 28].map((dy, idx) => (
                <circle
                  key={idx}
                  cx={bodyCx}
                  cy={shoulderY + dy * scale}
                  r={1.4 * scale}
                  fill={collarAccent}
                  opacity={0.82}
                />
              ))}
            </>
          ) : (
            <g>
              {/* Clean horizontal rear shoulder yoke seam + center back box pleat */}
              <path
                d={`M ${(bodyCx - shHalfW * 0.86).toFixed(1)} ${(shoulderY + 14 * scale).toFixed(1)} Q ${bodyCx.toFixed(1)} ${(shoulderY + 17 * scale).toFixed(1)} ${(bodyCx + shHalfW * 0.86).toFixed(1)} ${(shoulderY + 14 * scale).toFixed(1)}`}
                fill="none"
                stroke={foldShadow}
                strokeOpacity={0.44}
                strokeWidth={1.6 * scale}
                strokeLinecap="round"
              />
              <line
                x1={bodyCx.toFixed(1)}
                y1={(shoulderY + 17 * scale).toFixed(1)}
                x2={bodyCx.toFixed(1)}
                y2={(shoulderY + 56 * scale).toFixed(1)}
                stroke={foldShadow}
                strokeOpacity={0.22}
                strokeWidth={1.4 * scale}
                strokeLinecap="round"
              />
            </g>
          )}
        </g>
      )}

      {!isReflection && !isBackView && innerHeartGlow > 0.02 && (
        <circle
          cx={bodyCx}
          cy={shoulderY + 30 * scale}
          r={40 * scale * (0.92 + 0.08 * Math.sin(tSec * 7.2))}
          fill={`url(#${heartGradId})`}
        />
      )}

      {/* v10.0 TRUE Front vs Back Head (passes `viewAngle="back"` when walking away!) */}
      <SculptedAniconicHead
        head={{ x: bodyCx, y: headY }}
        neck={{ x: bodyCx, y: neckY }}
        shoulder={{ x: bodyCx, y: shoulderY }}
        headAngleDeg={pose.headTilt}
        headYaw={headYaw}
        viewAngle={isBackView ? 'back' : 'front'}
        scale={scale}
        facing={headYaw < 0 ? -1 : 1}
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

      {/* LEFT & RIGHT TAILORED THOBE SLEEVES + ARTICULATED HANDS */}
      <g>
        <circle cx={lSh.x + 2 * scale} cy={lSh.y + 6 * scale} r={8.0 * scale} fill={bodyFill} />
        <circle cx={rSh.x - 2 * scale} cy={rSh.y + 6 * scale} r={8.0 * scale} fill={bodyFill} />

        <path
          d={sculptedLimbPath({ x: lSh.x + 1.5 * scale, y: lSh.y + 6 * scale }, lArm.elbow, 8.2 * scale, 8.0 * scale, 8.2 * scale, 7.2 * scale, -1)}
          fill={bodyFill}
          stroke={isReflection ? 'none' : foldShadow}
          strokeOpacity={0.32}
          strokeWidth={1.25 * scale}
        />
        <path
          d={lForearm.sleeveD}
          fill={bodyFill}
          stroke={isReflection ? 'none' : foldShadow}
          strokeOpacity={0.34}
          strokeWidth={1.25 * scale}
        />
        <circle cx={lArm.elbow.x} cy={lArm.elbow.y} r={7.2 * scale} fill={bodyFill} />
        {!isReflection && (
          <line
            x1={lForearm.cuffLine.x1.toFixed(1)}
            y1={lForearm.cuffLine.y1.toFixed(1)}
            x2={lForearm.cuffLine.x2.toFixed(1)}
            y2={lForearm.cuffLine.y2.toFixed(1)}
            stroke={foldShadow}
            strokeOpacity={0.5}
            strokeWidth={1.6 * scale}
            strokeLinecap="round"
          />
        )}
        <g stroke={isReflection ? 'none' : foldShadow} strokeOpacity={0.48} strokeWidth={1.1}>
          <ExpressiveHand
            wrist={lArm.hand}
            forearmDeg={lArm.forearmDeg}
            gesture={pose.lHandGesture}
            scale={scale * 0.96}
            facing={isKneeling || isDua ? 1 : -1}
            fill={isKneeling || isBackView ? backColor : color}
          />
        </g>

        <path
          d={sculptedLimbPath({ x: rSh.x - 1.5 * scale, y: rSh.y + 6 * scale }, rArm.elbow, 8.2 * scale, 8.0 * scale, 8.2 * scale, 7.2 * scale, 1)}
          fill={bodyFill}
          stroke={isReflection ? 'none' : foldShadow}
          strokeOpacity={0.32}
          strokeWidth={1.25 * scale}
        />
        <path
          d={rForearm.sleeveD}
          fill={bodyFill}
          stroke={isReflection ? 'none' : foldShadow}
          strokeOpacity={0.34}
          strokeWidth={1.25 * scale}
        />
        <circle cx={rArm.elbow.x} cy={rArm.elbow.y} r={7.2 * scale} fill={bodyFill} />
        {!isReflection && (
          <line
            x1={rForearm.cuffLine.x1.toFixed(1)}
            y1={rForearm.cuffLine.y1.toFixed(1)}
            x2={rForearm.cuffLine.x2.toFixed(1)}
            y2={rForearm.cuffLine.y2.toFixed(1)}
            stroke={foldShadow}
            strokeOpacity={0.5}
            strokeWidth={1.6 * scale}
            strokeLinecap="round"
          />
        )}
        <g stroke={isReflection ? 'none' : foldShadow} strokeOpacity={0.48} strokeWidth={1.1}>
          <ExpressiveHand
            wrist={rArm.hand}
            forearmDeg={rArm.forearmDeg}
            gesture={pose.rHandGesture}
            scale={scale * 0.96}
            facing={isKneeling || isDua ? -1 : 1}
            fill={isKneeling || isBackView ? backColor : color}
          />
        </g>
      </g>
    </g>
  );
};
