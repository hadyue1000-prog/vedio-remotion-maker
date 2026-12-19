import React from 'react';
import {
  CinemaCameraShell,
  KineticCalloutBanner,
  SculptedSilhouette,
  V3_POSES,
  applyMicroActing,
  computeBreathSigh,
  computeHeadShake,
  computeQuickPunchIn,
  lerpV3Pose,
  type CharacterEmotionKind,
  type V3Pose,
} from '../../../shared';
import {
  SABEEL_HADITHUHU_FIS_SAMA_CONFIG,
  SAMA_PALETTES,
  V10_THOBE_STYLE,
  getSamaRmsAtTime,
} from '../config';
import {
  SpeechlessScrollChamberStage,
  SpiritualForegroundPiers,
} from '../components/SceneBackdrops';
import {
  SpeechlessQuillAndScroll,
  SubtleBottomGroundingFade,
  smoothStep,
} from '../components/StoryVisuals';

/**
 * Scene 2 (4.87s – 13.43s · 257f):
 *  - 0.00s–4.20s (global 4.87s–9.07s): «ده هو عليه الصلاة والسلام.. هوّ..»
 *  - 4.20s–8.57s (global 9.07s–13.43s): «أقول إيه؟ هو إيه؟ ده والله الواحد ما هو عارف يقول صحيح!»
 */
export const Scene02SpeechlessInWonder: React.FC = () => {
  const sceneStartSec =
    SABEEL_HADITHUHU_FIS_SAMA_CONFIG.starts.s2 / SABEEL_HADITHUHU_FIS_SAMA_CONFIG.fps;

  return (
    <CinemaCameraShell
      sceneIndex={2}
      sceneStartSec={sceneStartSec}
      getRms={getSamaRmsAtTime}
      moodPreset="sorrow"
      particleCount={22}
      foregroundDustCount={4}
      particleSpeed={0.46}
      filmGrainOpacity={0.04}
      showLightShafts={false}
      renderScene={({ localSec }) => {
        const floorY = 1490;
        const speechlessShift = smoothStep(localSec, 3.85, 5.45);

        const poisedPose: V3Pose = {
          ...V3_POSES.idle,
          torsoLean: 12,
          headTilt: 14,
          rShoulder: 46,
          rElbow: 74,
          lShoulder: 36,
          lElbow: 82,
          rHandGesture: 'gripProp',
          lHandGesture: 'heartRest',
        };
        const overwhelmedAwePose: V3Pose = {
          ...V3_POSES.sereneRida,
          torsoLean: -4,
          headTilt: -12,
          rShoulder: 38,
          rElbow: 94,
          lShoulder: 32,
          lElbow: 88,
          rHandGesture: 'heartRest',
          lHandGesture: 'openSpread',
        };

        const sigh = computeBreathSigh(localSec, 2.2, { durationSec: 1.8, strength: 0.8 });
        const shake = computeHeadShake(localSec, 4.4, { durationSec: 1.35, intensity: 0.65 });
        const seekerPose = applyMicroActing(
          lerpV3Pose(poisedPose, overwhelmedAwePose, speechlessShift),
          sigh,
          shake
        );

        const emotion: CharacterEmotionKind = speechlessShift > 0.35 ? 'weeping' : 'awe';

        // Gentle contemplative punch-ins on vocal emphasis peaks (`5.73s -> local 0.86s`, `10.60s -> local 5.73s`)
        const p1 = computeQuickPunchIn(localSec, {
          atSec: 0.86,
          zoomBoost: 0.05,
          panX: 10,
          panY: -10,
          attackSec: 0.2,
          holdSec: 0.5,
          releaseSec: 1.0,
          vignetteBoost: 0.12,
          microShakePx: 0.4,
        });
        const p2 = computeQuickPunchIn(localSec, {
          atSec: 5.73,
          zoomBoost: 0.065,
          panX: -8,
          panY: -14,
          attackSec: 0.18,
          holdSec: 0.55,
          releaseSec: 0.95,
          vignetteBoost: 0.16,
          microShakePx: 0.6,
        });

        const slowDrift = smoothStep(localSec, 0, 8.4);

        return {
          camera: {
            zoom: 1.04 + slowDrift * 0.05 + p1.zoomDelta + p2.zoomDelta,
            panX: 6 + p1.panXDelta + p2.panXDelta,
            panY: -18 + p1.panYDelta + p2.panYDelta,
            shakeX: p1.shakeX + p2.shakeX,
            shakeY: p1.shakeY + p2.shakeY,
            hasOwnMotion: true,
          },
          vignetteBoost: Math.max(p1.vignetteBoost, p2.vignetteBoost),
          midground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              <SpeechlessScrollChamberStage floorY={floorY} timeSec={localSec} />

              {/* Carved lectern with untouched glowing scroll & reed quill lowering in speechless awe */}
              <SpeechlessQuillAndScroll
                cx={446}
                floorY={floorY}
                pauseProgress={speechlessShift}
                timeSec={localSec}
              />

              {/* Moved believer standing right of the lectern (`x = 716`), overwhelmed by inability to describe Him ﷺ */}
              <SculptedSilhouette
                {...V10_THOBE_STYLE}
                {...SAMA_PALETTES.believer}
                pose={seekerPose}
                x={716}
                y={0}
                groundY={floorY}
                scale={1.9}
                facing={-1}
                moodPreset="sorrow"
                gazeBounceColor="#FFF0C4"
                gazeBounceIntensity={0.46}
                emotion={emotion}
                emotionIntensity={0.84}
                lightSide="left"
                timeSec={localSec}
              />

              <SubtleBottomGroundingFade floorY={floorY} color="#120C09" />
            </svg>
          ),
          foreground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              <SpiritualForegroundPiers color="#110B08" />
            </svg>
          ),
          overlay: (
            <>
              <KineticCalloutBanner
                text="ده هو عليه الصلاة والسلام.."
                subText="هيبة ومحبة"
                enterSec={0.35}
                exitSec={4.1}
                topPx={248}
                tiltDeg={1.5}
                tone="smoke"
                fontSize={52}
              />
              <KineticCalloutBanner
                text="أقول إيه؟.. تعجز الكلمات!!"
                subText="والله ما هو عارف يقول"
                enterSec={4.3}
                exitSec={8.05}
                topPx={248}
                tiltDeg={-1.8}
                tone="cafe"
                fontSize={52}
              />
            </>
          ),
        };
      }}
    />
  );
};
