import React from 'react';
import {
  CinemaCameraShell,
  SculptedSilhouette,
  V3_POSES,
  applyMicroActing,
  computeQuickPunchIn,
  computeStartleRecoil,
  lerpV3Pose,
  type CharacterEmotionKind,
  type V3Pose,
} from '../../../shared';
import {
  COMEDY_PALETTES,
  SABEEL_ARBAA_MAHABIS_CONFIG,
  V10_THOBE_STYLE,
  getArbaaMahabisRmsAtTime,
} from '../config';
import { ComicPunchlineBanner } from '../components/ComicPunchlineBanner';
import { ComicForegroundPiers, PlumbingHallStage } from '../components/SceneBackdrops';
import {
  FourRingsToBurstingValves,
  SubtleBottomGroundingFade,
  smoothStep,
} from '../components/StoryVisuals';

/**
 * Scene 2 (9.60s – 14.00s · 132f):
 *  - 0.00s–1.45s (global 9.60s–11.05s): «وبيقول للشاب عاوز أربع محابس!»
 *  - 1.45s–4.40s (global 11.05s–14.00s): «ليه إيه ده؟ بتسرّب ميّة؟! أربع محابس!»
 *
 * COMEDIC PUN #1: 4 Gleaming Gold Wedding Bands (`محابس`) INSTANTLY MORPH into
 * 4 Spinning Red Plumbing Water Valves (`محابس ميّة`) spraying pressurized blue water jets!
 */
export const Scene02FourValvesFlood: React.FC = () => {
  const sceneStartSec =
    SABEEL_ARBAA_MAHABIS_CONFIG.starts.s2 / SABEEL_ARBAA_MAHABIS_CONFIG.fps;

  return (
    <CinemaCameraShell
      sceneIndex={2}
      sceneStartSec={sceneStartSec}
      getRms={getArbaaMahabisRmsAtTime}
      moodPreset="comedic"
      particleCount={24}
      foregroundDustCount={5}
      particleSpeed={0.9}
      filmGrainOpacity={0.04}
      showLightShafts={false}
      renderScene={({ localSec }) => {
        const floorY = 1492;
        const morphStartSec = 1.48; // global 11.08s right before "ليه إيه ده بتسرّب ميّة"
        const flood = smoothStep(localSec, morphStartSec + 0.1, morphStartSec + 0.65);

        // Father pointing demandingly from the left (`x = 325`)
        const fatherDemandPose: V3Pose = {
          ...V3_POSES.dialogueExplain,
          torsoLean: 8,
          headTilt: -8,
          rShoulder: 108,
          rElbow: 24,
          lShoulder: 36,
          lElbow: 74,
          rHandGesture: 'indexPoint',
          lHandGesture: 'openSpread',
        };

        // Groom shocked at "4 rings" -> frantically dodging gushing water pipes in comic outrage!
        const groomShockPose: V3Pose = {
          ...V3_POSES.startledRecoil,
          torsoLean: -12,
          headTilt: -10,
          rShoulder: 64,
          rElbow: 52,
          lShoulder: 52,
          lElbow: 64,
          rHandGesture: 'openSpread',
          lHandGesture: 'palmStop',
        };
        const groomDodgeWaterPose: V3Pose = {
          ...V3_POSES.accusingAnger,
          torsoLean: 14 + Math.sin(localSec * 14) * 3,
          spineCurve: 8,
          headTilt: -16,
          rShoulder: 122 + Math.sin(localSec * 18) * 10,
          rElbow: 38,
          lShoulder: 106 - Math.sin(localSec * 18) * 10,
          lElbow: 46,
          rHandGesture: 'palmStop',
          lHandGesture: 'openSpread',
        };

        const gStartle = computeStartleRecoil(localSec, 1.56, 1, {
          durationSec: 0.65,
          strength: 0.85,
        });
        const groomPose = applyMicroActing(
          lerpV3Pose(groomShockPose, groomDodgeWaterPose, flood),
          gStartle
        );

        const groomEmotion: CharacterEmotionKind =
          flood > 0.55 ? 'anger' : flood > 0.18 ? 'stress' : 'surprise';

        // Punch-ins synced to exact vocal peaks: global 9.83s (local 0.23s) & global 11.50s (local 1.90s)!
        const punchDemand = computeQuickPunchIn(localSec, {
          atSec: 0.25,
          zoomBoost: 0.06,
          panX: 0,
          panY: -10,
          attackSec: 0.1,
          holdSec: 0.3,
          releaseSec: 0.55,
          vignetteBoost: 0.1,
          microShakePx: 1.5,
        });
        const punchWater = computeQuickPunchIn(localSec, {
          atSec: 1.88,
          zoomBoost: 0.095,
          panX: -12,
          panY: -16,
          attackSec: 0.11,
          holdSec: 0.48,
          releaseSec: 0.72,
          vignetteBoost: 0.18,
          microShakePx: 3.6,
        });

        return {
          camera: {
            zoom: 1.03 + flood * 0.05 + punchDemand.zoomDelta + punchWater.zoomDelta,
            panX: punchDemand.panXDelta + punchWater.panXDelta,
            panY: -16 + punchDemand.panYDelta + punchWater.panYDelta,
            shakeX: punchDemand.shakeX + punchWater.shakeX,
            shakeY: punchDemand.shakeY + punchWater.shakeY,
            hasOwnMotion: true,
          },
          vignetteBoost: Math.max(punchDemand.vignetteBoost, punchWater.vignetteBoost),
          midground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              <PlumbingHallStage floorY={floorY} floodProgress={flood} />

              {/* THE LEGENDARY COMEDIC PUN: 4 Gold Rings -> 4 Spinning Red Plumbing Valves spraying blue water! */}
              <FourRingsToBurstingValves
                localSec={localSec}
                morphStartSec={morphStartSec}
                floorY={floorY}
              />

              {/* FATHER-IN-LAW casually demanding 4 rings on the left (`x = 315`) */}
              <SculptedSilhouette
                {...V10_THOBE_STYLE}
                {...COMEDY_PALETTES.father}
                pose={fatherDemandPose}
                x={315}
                y={0}
                groundY={floorY}
                scale={1.86}
                facing={1}
                moodPreset="comedic"
                gazeBounceColor={flood > 0.3 ? '#8CE0FF' : '#FFE48F'}
                gazeBounceIntensity={0.44}
                emotion="earnest"
                emotionIntensity={0.62}
                lightSide="top"
                timeSec={localSec}
              />

              {/* POOR GROOM reacting in shock & comedic water-dodging outrage (`x = 720`) */}
              <SculptedSilhouette
                {...V10_THOBE_STYLE}
                {...COMEDY_PALETTES.groom}
                pose={groomPose}
                x={720 + (gStartle.xOffsetPx ?? 0)}
                y={0}
                groundY={floorY}
                scale={1.92}
                facing={-1}
                moodPreset="comedic"
                gazeBounceColor={flood > 0.3 ? '#7AD8FF' : '#FFAD85'}
                gazeBounceIntensity={0.48}
                emotion={groomEmotion}
                emotionIntensity={0.9}
                tremor={flood > 0.25 ? 0.62 : 0.22}
                lightSide="top"
                timeSec={localSec}
              />

              <SubtleBottomGroundingFade floorY={floorY} color="#0A121B" />
            </svg>
          ),
          foreground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              <ComicForegroundPiers color="#0B131D" />
            </svg>
          ),
          overlay: (
            <>
              <ComicPunchlineBanner
                text="عاوز ٤ محابس!!"
                subText="الطلب الأول"
                enterSec={0.18}
                exitSec={1.48}
                topPx={246}
                tiltDeg={-2.5}
                tone="gold"
                fontSize={64}
              />
              <ComicPunchlineBanner
                text="ليه؟ بتسرّب ميّة؟!"
                subText="٤ محابس!!"
                enterSec={1.58}
                exitSec={4.2}
                topPx={246}
                tiltDeg={2.4}
                tone="crimson"
                fontSize={64}
              />
            </>
          ),
        };
      }}
    />
  );
};
