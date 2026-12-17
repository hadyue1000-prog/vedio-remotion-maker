import React from 'react';
import {
  CinemaCameraShell,
  LivingTearDrop,
  PropGroundShadow,
  SculptedSilhouette,
  V3_POSES,
  applyMicroActing,
  computeBreathSigh,
  computeGravityDrop,
  computeQuickPunchIn,
  computeStartleRecoil,
  lerpV3Pose,
  type CharacterEmotionKind,
  type V3Pose,
} from '../../../shared';
import {
  ARBAB_PALETTES,
  SABEEL_LA_TANZURU_ARBAB_CONFIG,
  V10_THOBE_STYLE,
  getLaTanzuruArbabRmsAtTime,
} from '../config';
import {
  ArchitecturalForegroundPiers,
  MirrorChamberFarSky,
  MirrorChamberStage,
} from '../components/SceneBackdrops';
import {
  BrassMagnifyingLens,
  StandingBrassMirror,
  SubtleBottomGroundingFade,
  smoothStep,
} from '../components/StoryVisuals';

/**
 * Scene 2 (3.53s – 7.80s · 128f · MCU):
 * «وانظروا إلى ذنوبكم كأنكم عباد»
 *
 * TANGIBLE PARABLE 2 — THE STANDING BRASS MIRROR & HIDDEN BOULDER ON HIS OWN BACK:
 *  - Intimate `mediumCloseUp (MCU)` chamber facing a tall floor-standing antique brass mirror (`cx = 318`).
 *  - Inside the mirror glass, his reflection reveals a MASSIVE cracked dark stone boulder resting
 *    heavily on his own shoulders & back!
 *  - Right on the major vocal emphasis peak (`global 4.67s` = `local 1.14s` «إلى ذنوبكم»):
 *    1. He jolts back in shocked awakening (`startledRecoil` + `emotion="surprise"`).
 *    2. The brass magnifying lens physically SLIPS from his hand and drops with real `computeGravityDrop`
 *       gravity + 2 bounces onto the chamber tiles!
 *  - On «كأنكم عباد» (`1.85s – 4.27s`), he bows down smoothly onto his knees in weeping humility
 *    (`weepingHandsCover` + `LivingTearDrop` + `emotion="weeping"`).
 */
export const Scene02MirrorOfTheServant: React.FC = () => {
  const sceneStartSec =
    SABEEL_LA_TANZURU_ARBAB_CONFIG.starts.s2 / SABEEL_LA_TANZURU_ARBAB_CONFIG.fps;

  return (
    <CinemaCameraShell
      sceneIndex={2}
      sceneStartSec={sceneStartSec}
      getRms={getLaTanzuruArbabRmsAtTime}
      moodPreset="sorrow"
      particleCount={24}
      foregroundDustCount={7}
      particleSpeed={0.5}
      filmGrainOpacity={0.05}
      showLightShafts={false}
      renderScene={({ localSec }) => {
        const floorY = 1482;
        const dropStartSec = 1.08; // right at "ذنوبكم" vocal peak (global 4.61s–4.67s)

        const boulderReveal = smoothStep(localSec, 0.2, 1.18);
        const shockPeak = smoothStep(localSec, 0.96, 1.38);
        const kneelContrition = smoothStep(localSec, 1.85, 3.05);

        // 3-stage emotional body language: peering into mirror -> shocked recoil -> weeping servant kneel
        const mirrorGazePose: V3Pose = {
          ...V3_POSES.mirrorReflectionGaze,
          torsoLean: 8,
          headTilt: 6,
          rShoulder: 36,
          rElbow: 56,
          rHandGesture: 'gripProp',
          lHandGesture: 'relaxed',
        };
        const shockPose: V3Pose = {
          ...V3_POSES.startledRecoil,
          torsoLean: -11,
          spineCurve: -4,
          headTilt: -4,
          rShoulder: 28,
          rElbow: 46,
          lShoulder: 44,
          lElbow: 88,
          rHandGesture: 'openSpread',
          lHandGesture: 'heartRest',
        };
        const servantKneelPose: V3Pose = {
          ...V3_POSES.weepingHandsCover,
          pelvisDrop: 52,
          torsoLean: 24,
          spineCurve: 18,
          headTilt: 30,
          rShoulder: 58,
          rElbow: 112,
          lShoulder: 54,
          lElbow: 108,
          rHandGesture: 'duaCup',
          lHandGesture: 'duaCup',
        };

        const p1 = lerpV3Pose(mirrorGazePose, shockPose, shockPeak);
        const p2 = lerpV3Pose(p1, servantKneelPose, kneelContrition);
        const startle = computeStartleRecoil(localSec, 1.06, 1, {
          durationSec: 0.78,
          strength: 0.85,
        });
        const sigh = computeBreathSigh(localSec, 2.4, { durationSec: 1.8, strength: 0.95 });
        const heroPose = applyMicroActing(applyMicroActing(p2, startle), sigh);

        const heroEmotion: CharacterEmotionKind =
          kneelContrition > 0.35
            ? 'weeping'
            : shockPeak > 0.25
              ? 'surprise'
              : 'doubt';
        const heroEmotionInt =
          kneelContrition > 0.35
            ? 0.72 + kneelContrition * 0.24
            : shockPeak > 0.25
              ? 0.88
              : 0.56;

        // Real gravity physics (`computeGravityDrop`) for the brass magnifying lens slipping out of his hand!
        const lensDrop = computeGravityDrop({
          localSec,
          startSec: dropStartSec,
          durationSec: 0.46,
          x: 576,
          driftX: -24,
          startY: 1185,
          groundY: floorY - 14,
          restitution: 0.36,
          bounces: 2,
          initialRotationDeg: -26,
          restRotationDeg: 18,
        });
        const lensDropped = localSec >= dropStartSec;
        const lensX = lensDropped ? lensDrop.x : 584 - boulderReveal * 8;
        const lensY = lensDropped ? lensDrop.y : 1185;
        const lensRot = lensDropped ? lensDrop.rotationDeg : -26;

        // Delicate pearlescent tear falling cleanly as he kneels in repentance (`localSec >= 2.55`)
        const tearPhase = smoothStep(localSec, 2.55, 3.65);
        const tearY = 1170 + tearPhase * 298;
        const tearSplash = smoothStep(localSec, 3.58, 4.18);

        // Intimate MCU camera pushing gently inward + sharp awakening punch-in on «ذنوبكم» (`1.14s`)
        const mcuDrift = smoothStep(localSec, 0, 4.15);
        const punchAwaken = computeQuickPunchIn(localSec, {
          atSec: 1.14,
          zoomBoost: 0.09,
          panX: 28,
          panY: -22,
          attackSec: 0.13,
          holdSec: 0.52,
          releaseSec: 0.95,
          vignetteBoost: 0.22,
          microShakePx: 2.2,
        });

        return {
          camera: {
            zoom: 1.08 + mcuDrift * 0.1 + punchAwaken.zoomDelta,
            panX: 10 - mcuDrift * 8 + punchAwaken.panXDelta,
            panY: -56 + kneelContrition * 16 + punchAwaken.panYDelta,
            shakeX: punchAwaken.shakeX,
            shakeY: punchAwaken.shakeY,
            hasOwnMotion: true,
          },
          vignetteBoost: Math.max(punchAwaken.vignetteBoost, kneelContrition * 0.14),
          moodTint:
            kneelContrition > 0.1
              ? `rgba(22, 34, 58, ${(kneelContrition * 0.14).toFixed(3)})`
              : undefined,
          background: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              <MirrorChamberFarSky timeSec={localSec} />
            </svg>
          ),
          midground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              <MirrorChamberStage
                floorY={floorY}
                timeSec={localSec}
                humilityProgress={kneelContrition}
              />

              {/* TANGIBLE PARABLE: Full-height brass mirror exposing the massive dark boulder on HIS OWN back! */}
              <StandingBrassMirror
                cx={318}
                floorY={floorY}
                heroPose={heroPose}
                revealProgress={boulderReveal}
                humilityProgress={kneelContrition}
                timeSec={localSec}
              />

              {/* Fallen lens contact shadow tightening as the lens hits the stone tiles */}
              {lensDropped && (
                <PropGroundShadow
                  cx={lensX - 42}
                  cy={floorY + 2}
                  rx={42 + (lensDrop.y - 1185) * 0.08}
                  ry={10}
                  opacity={0.18 + ((lensDrop.y - 1185) / 290) * 0.44}
                />
              )}

              {/* The Brass Magnifying Lens dropping out of his hand and bouncing to rest on the floor */}
              <BrassMagnifyingLens
                x={lensX}
                y={lensY}
                rotateDeg={lensRot}
                scale={0.84}
                showBeam={false}
              />

              {/* Hero facing his own reflection (`x = 668`, `facing = -1`) -> dropping to humble knees */}
              <SculptedSilhouette
                {...V10_THOBE_STYLE}
                {...ARBAB_PALETTES.prideful}
                pose={heroPose}
                x={668 + (startle.xOffsetPx ?? 0)}
                y={0}
                groundY={floorY}
                scale={1.96}
                facing={-1}
                moodPreset="sorrow"
                gazeBounceColor={kneelContrition > 0.4 ? '#A4C6EE' : '#E8C496'}
                gazeBounceIntensity={0.48}
                innerHeartGlow={kneelContrition * 0.36}
                emotion={heroEmotion}
                emotionIntensity={heroEmotionInt}
                tremor={kneelContrition > 0.35 ? 0.32 : shockPeak > 0.4 ? 0.48 : 0}
                lightSide="left"
                timeSec={localSec}
              />

              {/* Delicate pearlescent tear of repentance falling to the chamber floor */}
              {localSec >= 2.52 && (
                <LivingTearDrop
                  x={608}
                  y={Math.min(floorY - 4, tearY)}
                  scale={0.38}
                  splashProgress={tearSplash}
                  tint="#BFE2FF"
                  timeSec={localSec}
                />
              )}

              <SubtleBottomGroundingFade floorY={floorY} color="#0A090B" />
            </svg>
          ),
          foreground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              <ArchitecturalForegroundPiers tone="chamber" />
            </svg>
          ),
        };
      }}
    />
  );
};
