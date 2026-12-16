import React, { useId } from 'react';
import { MOOD_LIGHTING_PRESETS, THOBE_PALETTES } from '../brandTheme';
import {
  CharacterEmotionAura,
  computeEmotionCrownAnchor,
  resolveEmotionLightingBoost,
} from '../CharacterEmotionAura';
import { SEG, clamp, computeV3Joints, offsetV3Joints } from './kinematics';
import { SoftGroundShadow } from './SoftGroundShadow';
import { SideThobeView } from './SideThobeView';
import { FrontBackThobeView } from './FrontBackThobeView';
import type { FootContactPoint, SculptedSilhouetteProps, V3Pose, Vec2 } from './types';

/**
 * Sabeel v10.0 — Sculpted Faceless Aniconic Character Engine (100% ZERO Facial Features!)
 *
 * Major v10.0 Upgrades:
 * 1. Modular architecture (`src/shared/rig/*`) replacing 3,332-line monolith.
 * 2. 5-layer instant head-direction readability (`sculptedCap` / `lightPlane`, asymmetric cranium/jaw,
 *    rear-set neck, sub-jaw shadow, tilted Taqiyah, true `back` view with over-shoulder glance, `gazeBounceColor`).
 * 3. `showReflection = false` default (cuts SVG DOM nodes by ~50% on matte floors!); when opted in,
 *    uses a smooth vertical gradient `<mask>` fading cleanly to 0% instead of hard upside-down mirrors.
 * 4. Dual-foot tight contact AO shadows (`showFootContactAO = true`) eliminating "floating cutout" look.
 * 5. Single-pass `computeV3Joints` + `offsetV3Joints` (half the trig work when `groundY` is specified).
 * 6. Clean ghost/spirit compositing (`isolation: 'isolate'` + below-hem leg clipping — zero inner overlap bleed!).
 */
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
  headCueMode,
  hairColor,
  gazeBounceColor,
  gazeBounceIntensity = 0.42,
  lightSide = 'facing',
  depthHaze = 0,
  depthHazeColor,
  showFootContactAO = true,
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
  showReflection = false,
  reflectionOpacity = 0.16,
  scarfWind = 0,
  showTunic = true,
  enableBreathing = true,
  tremor = 0,
  innerHeartGlow = 0,
  emotion,
  emotionIntensity,
  emotionScale,
  emotionOffsetX = 0,
  emotionOffsetY = 0,
  autoEmotionLighting = true,
  timeSec,
  frame = 0,
  fps = 30,
}) => {
  const rawUid = useId();
  const gradPrefix = `sbl-${rawUid.replace(/[^a-zA-Z0-9]/g, '')}`;

  if (opacity <= 0.01) return null;

  const tSec = timeSec !== undefined ? timeSec : frame / Math.max(1, fps);

  const resolvedEmotionIntensity = emotion ? clamp(emotionIntensity ?? 1, 0, 1) : 0;
  const emotionBoost =
    emotion && resolvedEmotionIntensity > 0.02 && autoEmotionLighting
      ? resolveEmotionLightingBoost(emotion, resolvedEmotionIntensity)
      : undefined;

  const resolvedGazeBounceColor = gazeBounceColor ?? emotionBoost?.gazeBounceColor;
  const resolvedGazeBounceIntensity =
    gazeBounceColor !== undefined
      ? gazeBounceIntensity
      : emotionBoost
        ? emotionBoost.gazeBounceIntensity
        : gazeBounceIntensity;
  const resolvedTremor = tremor > 0.01 ? tremor : (emotionBoost?.tremorBoost ?? 0);

  const presetColors = thobePreset ? THOBE_PALETTES[thobePreset] : undefined;
  const resolvedColor = color ?? presetColors?.color ?? '#F2ECE1';
  const resolvedBackColor = backColor ?? presetColors?.backColor ?? '#B9AA98';
  const resolvedFoldShadow = presetColors?.foldShadow ?? resolvedBackColor;
  const resolvedGlowColor = glowColor ?? presetColors?.glowColor ?? '#FFE08A';
  const resolvedRimHighlight = rimHighlight ?? presetColors?.rimHighlight ?? '#FFFFFF';
  const resolvedCollarAccent = collarAccent ?? presetColors?.collarAccent ?? resolvedRimHighlight;
  const resolvedShowThobe = showThobe ?? (garmentMode === 'thobe' ? true : showTunic);
  const resolvedHeadYaw = clamp(headYaw ?? pose.headYaw ?? 0, -1, 1);

  // Translucent spirits/inner-Nafs default gracefully to `lightPlane` unless caller picks `sculptedCap`
  const resolvedHeadCueMode = headCueMode ?? (opacity < 0.78 ? 'lightPlane' : 'sculptedCap');

  const breathCycle = enableBreathing ? Math.sin(tSec * 3.9) : 0;
  const trembleWave = resolvedTremor > 0.01 ? Math.sin(tSec * 28.0) * resolvedTremor : 0;

  const livedPose: V3Pose =
    enableBreathing || resolvedTremor > 0.01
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

  // Single-pass auto-grounding solver (replaces double `computeV3Joints` trig call!)
  const jitterX = trembleWave * 1.6 * scale;
  const baseJoints = computeV3Joints(livedPose, x + jitterX, groundY !== undefined ? 0 : y, scale, facing);
  const j =
    groundY !== undefined
      ? offsetV3Joints(baseJoints, 0, groundY - airLift * scale - baseJoints.lowestY)
      : baseJoints;

  const floorPlaneY = shadowY ?? groundY ?? j.lowestY + 3 * scale;
  const airH = Math.max(0, floorPlaneY - j.lowestY);
  const shadowScale = Math.max(0.32, 1 - airH / (260 * scale));

  const isFrontOrBack = viewAngle === 'front' || viewAngle === 'back';
  const isKneelingOrSujood =
    livedPose.torsoLean > 58 ||
    ((livedPose.pelvisDrop ?? 0) >= 20 && Math.min(livedPose.lKnee, livedPose.rKnee) <= -106);

  const shadowWidthFactor =
    isFrontOrBack ? 1.14 : livedPose.torsoLean > 70 ? 1.45 : 1.0;
  const shadowCenterX =
    isFrontOrBack
      ? x + jitterX
      : livedPose.torsoLean > 70
        ? j.pelvis.x + (j.head.x - j.pelvis.x) * 0.48
        : j.pelvis.x;

  // Compute tight dual-foot contact AO points for crisp grounding (shrinks as foot lifts mid-stride!)
  let footContacts: FootContactPoint[] | undefined;
  if (showFootContactAO && showShadow && !isKneelingOrSujood) {
    if (isFrontOrBack) {
      const walkAmt = clamp(depthWalkBlend, 0, 1);
      const stepSin = Math.sin(depthWalkPhase);
      const hipSwayX = -stepSin * 2.4 * scale * walkAmt;
      const lLift = walkAmt * Math.pow(0.5 + 0.5 * stepSin, 1.5) * 14 * scale + airH;
      const rLift = walkAmt * Math.pow(0.5 - 0.5 * stepSin, 1.5) * 14 * scale + airH;
      footContacts = [
        { x: x + jitterX + hipSwayX - 11.5 * scale, liftPx: lLift, rx: 14 * scale },
        { x: x + jitterX + hipSwayX + 11.5 * scale, liftPx: rLift, rx: 14 * scale },
      ];
    } else {
      const lSoleY = Math.max(j.lAnkle.y + 5.5 * scale, j.lFoot.y + 1.5 * scale);
      const rSoleY = Math.max(j.rAnkle.y + 5.5 * scale, j.rFoot.y + 1.5 * scale);
      footContacts = [
        {
          x: (j.lAnkle.x + j.lFoot.x) * 0.5,
          liftPx: Math.max(0, floorPlaneY - lSoleY),
          rx: 18 * scale,
        },
        {
          x: (j.rAnkle.x + j.rFoot.x) * 0.5,
          liftPx: Math.max(0, floorPlaneY - rSoleY),
          rx: 19 * scale,
        },
      ];
    }
  }

  // Atmospheric distance haze slightly softens contrast on far 2.5D horizon characters
  const clampedHaze = clamp(depthHaze, 0, 0.55);
  const mood = moodPreset ? MOOD_LIGHTING_PRESETS[moodPreset] : undefined;
  const resolvedOpacity = opacity * (1 - clampedHaze * 0.36);

  const refMaskGradId = `${gradPrefix}-refg`;
  const refMaskId = `${gradPrefix}-refm`;
  const refHeightPx = 115 * scale;

  const renderBody = (isReflection: boolean) =>
    isFrontOrBack ? (
      <FrontBackThobeView
        cx={x + jitterX}
        floorY={(groundY ?? floorPlaneY) - airLift * scale}
        pose={livedPose}
        headYaw={resolvedHeadYaw}
        headCueMode={resolvedHeadCueMode}
        hairColor={hairColor}
        gazeBounceColor={resolvedGazeBounceColor}
        gazeBounceIntensity={resolvedGazeBounceIntensity}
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
      <SideThobeView
        j={j}
        pose={livedPose}
        scale={scale}
        facing={facing}
        viewAngle={viewAngle}
        headYaw={resolvedHeadYaw}
        headCueMode={resolvedHeadCueMode}
        hairColor={hairColor}
        gazeBounceColor={resolvedGazeBounceColor}
        gazeBounceIntensity={resolvedGazeBounceIntensity}
        lightSide={lightSide}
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
    <g
      opacity={resolvedOpacity}
      style={resolvedOpacity < 0.999 ? { isolation: 'isolate' } : undefined}
    >
      {/* Opt-in wet/marble floor reflection with smooth vertical fade mask (zero hard mirrored head!) */}
      {showReflection && (
        <>
          <defs>
            <linearGradient
              id={refMaskGradId}
              gradientUnits="userSpaceOnUse"
              x1={shadowCenterX}
              y1={floorPlaneY}
              x2={shadowCenterX}
              y2={floorPlaneY + refHeightPx}
            >
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.85" />
              <stop offset="38%" stopColor="#FFFFFF" stopOpacity="0.32" />
              <stop offset="78%" stopColor="#FFFFFF" stopOpacity="0.06" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
            </linearGradient>
            <mask id={refMaskId}>
              <rect
                x={shadowCenterX - 180 * scale}
                y={floorPlaneY - 4}
                width={360 * scale}
                height={refHeightPx + 20}
                fill={`url(#${refMaskGradId})`}
              />
            </mask>
          </defs>
          <g mask={`url(#${refMaskId})`}>
            <g
              transform={`translate(0, ${floorPlaneY}) scale(1, -0.38) translate(0, ${-floorPlaneY})`}
              opacity={reflectionOpacity * shadowScale}
            >
              {renderBody(true)}
            </g>
          </g>
        </>
      )}

      {showShadow && (
        <SoftGroundShadow
          cx={shadowCenterX}
          cy={floorPlaneY}
          rx={62 * scale * shadowScale * shadowWidthFactor}
          ry={12 * scale * shadowScale}
          moodPreset={moodPreset}
          shadowColor={depthHazeColor && clampedHaze > 0.35 ? mood?.shadowColor : shadowColor}
          intensity={
            (shadowIntensity ?? mood?.shadowIntensity ?? 0.54) * (1 - clampedHaze * 0.45)
          }
          lightOffsetX={lightOffsetX}
          footContacts={footContacts}
        />
      )}

      {renderBody(false)}

      {/* Official v10.2 Faceless Expressive Emotion Cue anchored cleanly ABOVE head crown (zero overlap!) */}
      {emotion && resolvedEmotionIntensity > 0.02 && (() => {
        let headAnchor: Vec2 = j.head;
        if (isFrontOrBack) {
          const isKneelingFB =
            (livedPose.pelvisDrop ?? 0) >= 20 && Math.min(livedPose.lKnee, livedPose.rKnee) <= -106;
          const isSeatedFB =
            !isKneelingFB && (livedPose.pelvisDrop ?? 0) >= 20 && Math.max(livedPose.lHip, livedPose.rHip) >= 58;
          const walkAmtFB = !isKneelingFB && !isSeatedFB ? clamp(depthWalkBlend, 0, 1) : 0;
          const stepSinFB = Math.sin(depthWalkPhase);
          const hipSwayXFB = -stepSinFB * 2.4 * scale * walkAmtFB;
          const walkBobYFB = -(0.5 - 0.5 * Math.cos(depthWalkPhase * 2)) * 3.8 * scale * walkAmtFB;
          const breatheYFB = Math.sin(tSec * 3.9) * 1.4 * scale;
          const fbFloor = (groundY ?? floorPlaneY) - airLift * scale;
          const pelvisYFB =
            (isKneelingFB
              ? fbFloor - 56 * scale
              : isSeatedFB
                ? fbFloor - 82 * scale
                : fbFloor - 118 * scale) + walkBobYFB;
          const headYFB = pelvisYFB - (SEG.torso + SEG.neck + SEG.headR * 0.92) * scale + breatheYFB;
          headAnchor = { x: x + jitterX + hipSwayXFB, y: headYFB };
        }
        const crown = computeEmotionCrownAnchor(
          headAnchor,
          scale,
          headwear,
          emotionOffsetX,
          emotionOffsetY
        );
        return (
          <CharacterEmotionAura
            x={crown.x}
            y={crown.y}
            emotion={emotion}
            intensity={resolvedEmotionIntensity}
            timeSec={tSec}
            scale={emotionScale ?? clamp(scale / 2.0, 0.55, 1.35)}
            facing={facing}
          />
        );
      })()}
    </g>
  );
};
