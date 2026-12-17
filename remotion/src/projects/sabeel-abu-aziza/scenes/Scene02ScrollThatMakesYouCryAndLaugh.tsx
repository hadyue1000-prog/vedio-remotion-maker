import React from 'react';
import {
  CinemaCameraShell,
  KineticCalloutBanner,
  SculptedSilhouette,
  V3_POSES,
  applyMicroActing,
  computeHeadShake,
  computeQuickPunchIn,
  lerpV3Pose,
  type CharacterEmotionKind,
  type V3Pose,
} from '../../../shared';
import {
  AZIZA_PALETTES,
  SABEEL_ABU_AZIZA_CONFIG,
  V10_THOBE_STYLE,
  getAbuAzizaRmsAtTime,
} from '../config';
import { MajlisLibraryStage, StorybookForegroundPiers } from '../components/SceneBackdrops';
import {
  GiantMajlisScrollAndMasks,
  SubtleBottomGroundingFade,
  smoothStep,
} from '../components/StoryVisuals';

/**
 * Scene 2 (12.80s – 20.90s · 243f):
 *  - 0.00s–3.50s (global 12.80s–16.30s): «بعث امرؤ لأبي عزيزة — الشيخ اسمه أبو عزيزة»
 *  - 3.50s–8.10s (global 16.30s–20.90s): «بعث امرؤ لأبي عزيزة مرةً، برسالةٍ يُبكي ويُضحك ما بها»
 */
export const Scene02ScrollThatMakesYouCryAndLaugh: React.FC = () => {
  const sceneStartSec = SABEEL_ABU_AZIZA_CONFIG.starts.s2 / SABEEL_ABU_AZIZA_CONFIG.fps;

  return (
    <CinemaCameraShell
      sceneIndex={2}
      sceneStartSec={sceneStartSec}
      getRms={getAbuAzizaRmsAtTime}
      moodPreset="comedic"
      particleCount={22}
      foregroundDustCount={5}
      particleSpeed={0.55}
      filmGrainOpacity={0.04}
      showLightShafts={false}
      renderScene={({ localSec }) => {
        const floorY = 1490;
        const unroll = smoothStep(localSec, 0.3, 4.6);

        // Alternating hilarious cry -> laugh beat right on «يُبكي ويُضحك ما بها» (`localSec 5.0..7.8`)!
        const laughPhase = smoothStep(localSec, 5.7, 6.4);
        const cryPhase = smoothStep(localSec, 4.2, 5.2) * (1 - laughPhase);
        const cryVsLaugh = laughPhase > 0.35 ? 1 : -1;

        const readScrollPose: V3Pose = {
          ...V3_POSES.holdingBook,
          torsoLean: 8,
          headTilt: 12,
          rShoulder: 54,
          rElbow: 64,
          lShoulder: 52,
          lElbow: 68,
          rHandGesture: 'gripProp',
          lHandGesture: 'gripProp',
        };
        const laughBackPose: V3Pose = {
          ...V3_POSES.radiantRelease,
          torsoLean: -12,
          spineCurve: -6,
          headTilt: -18,
          rShoulder: 58,
          rElbow: 62,
          lShoulder: 46,
          lElbow: 74,
          rHandGesture: 'gripProp',
          lHandGesture: 'openSpread',
        };

        const shake = computeHeadShake(localSec, 4.45, { durationSec: 1.1, intensity: 0.72 });
        const sheikhPose = applyMicroActing(
          lerpV3Pose(readScrollPose, laughBackPose, laughPhase),
          shake
        );

        const sheikhEmotion: CharacterEmotionKind =
          laughPhase > 0.35 ? 'joy' : cryPhase > 0.25 ? 'weeping' : 'doubt';

        // Eager bachelor peeking hopefully from the right edge (`x = 766`)
        const bachelorPose: V3Pose = {
          ...V3_POSES.dialogueListen,
          torsoLean: 10,
          headTilt: 4,
          rShoulder: 36,
          rElbow: 96,
          lShoulder: 28,
          lElbow: 88,
          rHandGesture: 'duaCup',
          lHandGesture: 'heartRest',
        };

        // Punch-ins on exact peaks: global 13.27s (`local 0.47s`) & global 16.27s (`local 3.47s`)
        const p1 = computeQuickPunchIn(localSec, {
          atSec: 0.48,
          zoomBoost: 0.055,
          panX: 16,
          panY: -12,
          attackSec: 0.14,
          holdSec: 0.4,
          releaseSec: 0.75,
          vignetteBoost: 0.1,
          microShakePx: 1.0,
        });
        const p2 = computeQuickPunchIn(localSec, {
          atSec: 5.55,
          zoomBoost: 0.08,
          panX: 10,
          panY: -16,
          attackSec: 0.12,
          holdSec: 0.5,
          releaseSec: 0.85,
          vignetteBoost: 0.16,
          microShakePx: 2.0,
        });

        return {
          camera: {
            zoom: 1.04 + unroll * 0.05 + p1.zoomDelta + p2.zoomDelta,
            panX: 6 + p1.panXDelta + p2.panXDelta,
            panY: -18 + p1.panYDelta + p2.panYDelta,
            shakeX: p1.shakeX + p2.shakeX,
            shakeY: p1.shakeY + p2.shakeY,
            hasOwnMotion: true,
          },
          vignetteBoost: Math.max(p1.vignetteBoost, p2.vignetteBoost),
          midground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              <MajlisLibraryStage floorY={floorY} timeSec={localSec} />

              {/* Giant unwinding floor scroll + Cry Droplet vs Laugh Sunburst orbs */}
              <GiantMajlisScrollAndMasks
                sheikhX={316}
                floorY={floorY}
                unroll={unroll}
                cryVsLaugh={cryVsLaugh}
                timeSec={localSec}
              />

              {/* SHEIKH ABU AZIZA unrolling the ridiculous scroll (`x = 316`) */}
              <SculptedSilhouette
                {...V10_THOBE_STYLE}
                {...AZIZA_PALETTES.sheikh}
                pose={sheikhPose}
                x={316}
                y={0}
                groundY={floorY}
                scale={1.9}
                facing={1}
                moodPreset="comedic"
                gazeBounceColor={laughPhase > 0.35 ? '#FFE894' : '#96D8FF'}
                gazeBounceIntensity={0.46}
                emotion={sheikhEmotion}
                emotionIntensity={0.86}
                lightSide="right"
                timeSec={localSec}
              />

              {/* HOPEFUL BACHELOR waiting proudly on the right (`x = 766`) */}
              <SculptedSilhouette
                {...V10_THOBE_STYLE}
                {...AZIZA_PALETTES.bachelor}
                pose={bachelorPose}
                x={766}
                y={0}
                groundY={floorY}
                scale={1.86}
                facing={-1}
                moodPreset="comedic"
                gazeBounceColor="#FFE5A3"
                gazeBounceIntensity={0.4}
                emotion="earnest"
                emotionIntensity={0.65}
                lightSide="left"
                timeSec={localSec}
              />

              <SubtleBottomGroundingFade floorY={floorY} color="#120C0A" />
            </svg>
          ),
          foreground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              <StorybookForegroundPiers color="#120C09" />
            </svg>
          ),
          overlay: (
            <>
              <KineticCalloutBanner
                text="بعثَ امرؤٌ لأبي عزيزةَ مرّةً"
                subText="الشيخ أبو عزيزة"
                enterSec={0.35}
                exitSec={4.1}
                topPx={248}
                tiltDeg={-2.0}
                tone="gold"
                fontSize={54}
              />
              <KineticCalloutBanner
                text="يُبكي ويُضحك ما بها!!"
                subText="برسالةٍ.."
                enterSec={4.3}
                exitSec={7.7}
                topPx={248}
                tiltDeg={2.4}
                tone="aqua"
                fontSize={62}
              />
            </>
          ),
        };
      }}
    />
  );
};
