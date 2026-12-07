import React from 'react';
import { Easing, interpolate } from 'remotion';
import {
  CinemaCameraShell,
  SculptedSilhouette,
  V3_POSES,
  computePatternInterruptCamera,
  computeWalkLocomotion,
  lerpV3Pose,
} from '../../../shared';
import { SABEEL_AHL_ALBALAA_CONFIG, getBalaaRmsAtTime } from '../config';
import { MinimalTrialShardsAndMercyRain } from '../components/StoryVisuals';

/**
 * Scene 1 (0.00s – 10.40s | 322f @ 30fps)
 * Spoken: «وقال النبي ﷺ: يُؤتى بأهل البلاء يوم القيامة.. فيصب الله عز وجل عليهم الرحمات صباً!»
 * Pure Visual Expressive Acting (100% ZERO Text):
 * - Frame-0 Immediate Action: Weary afflicted believer in Charcoal Thobe is ALREADY mid-stride (`startSec: -0.45`)
 *   walking forward with true distance-locked gait + 4.3% vertical bobbing under dark shards of earthly trial.
 * - At 3.9s: He halts humbly at center stage (`x = 540`) and bows onto his knees (`burdenedKneel`).
 * - At 5.15s ("فيصب الله عز وجل عليهم الرحمات صباً!"): Quick Punch-In + celestial oculus opens, pouring abundant
 *   golden ribbons & droplets of Rahmah; dark trial shards dissolve into light as he rises serenely into `sereneRida`!
 */
export const Scene01MercyPouredOnAfflicted: React.FC = () => {
  return (
    <CinemaCameraShell
      sceneIndex={1}
      sceneStartSec={SABEEL_AHL_ALBALAA_CONFIG.starts.s1 / SABEEL_AHL_ALBALAA_CONFIG.fps}
      getRms={getBalaaRmsAtTime}
      moodPreset="serenity"
      bgImage={SABEEL_AHL_ALBALAA_CONFIG.plates.mercyHorizonHall}
      bgImageOpacity={0.88}
      bgImageScale={1.16}
      particleColor="#FFE49C"
      particleSecondary="#8CB6F0"
      particleCount={28}
      particleSpeed={0.92}
      filmGrainOpacity={0.055}
      renderScene={({ localSec }) => {
        const groundY = 1545;
        const heroScale = 2.02;

        // Pattern Interrupt Camera: immediate slow zoom-in + crisp Quick Punch-in on "الرحمات صباً" (5.15s & 7.8s)
        const cam = computePatternInterruptCamera({
          localSec,
          sceneDurationSec: 10.4,
          baseMove: 'slowZoomIn',
          zoomFrom: 1.01,
          zoomTo: 1.11,
          panXFrom: -18,
          panXTo: 0,
          panYFrom: 16,
          panYTo: -24,
          interruptCadenceSec: 2.5,
          punches: [
            {
              atSec: 1.2,
              zoomBoost: 0.05,
              panY: -8,
              attackSec: 0.18,
              holdSec: 0.35,
              releaseSec: 0.85,
              vignetteBoost: 0.1,
              microShakePx: 1.5,
            },
            {
              atSec: 5.15,
              zoomBoost: 0.11,
              panY: -22,
              attackSec: 0.2,
              holdSec: 0.65,
              releaseSec: 1.35,
              vignetteBoost: 0.2,
              microShakePx: 2.8,
            },
          ],
        });

        // 1. Distance-locked weary walk from Frame 0 (`startSec = -0.45` -> already in full stride at Frame 0!)
        const walk = computeWalkLocomotion({
          localSec,
          startSec: -0.45,
          endSec: 3.75,
          fromX: 255,
          toX: 540,
          scale: heroScale,
          weary: true,
          bobPercent: 0.043,
          restPose: V3_POSES.heavyTrudge,
        });

        // 2. Kneel in humble exhaustion (3.75s -> 5.10s), then rise in serene awe & Rida as Mercy pours (5.25s -> 8.20s)
        const kneelT = Easing.inOut(Easing.cubic)(
          interpolate(localSec, [3.65, 4.75], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );
        const riseMercyT = Easing.inOut(Easing.cubic)(
          interpolate(localSec, [5.35, 7.65], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );
        const lookUpRidaT = Easing.inOut(Easing.quad)(
          interpolate(localSec, [7.4, 9.4], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );

        let activePose = walk.pose;
        if (localSec >= 3.65 && localSec < 5.35) {
          activePose = lerpV3Pose(walk.pose, V3_POSES.burdenedKneel, kneelT);
        } else if (localSec >= 5.35) {
          const risen = lerpV3Pose(V3_POSES.burdenedKneel, V3_POSES.dhikrPalms, riseMercyT);
          activePose = lerpV3Pose(risen, V3_POSES.sereneRida, lookUpRidaT);
        }

        // 3. Mercy cascade & trial shard dissolution
        const mercyFlow = Easing.out(Easing.cubic)(
          interpolate(localSec, [5.05, 6.25], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );
        const trialPresence =
          1 -
          Easing.inOut(Easing.cubic)(
            interpolate(localSec, [5.25, 7.15], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
          );

        // Mood color shift: cool dusk sorrow before 5.15s -> warm golden serenity as Rahmah pours down
        const coolOverlay = (1 - mercyFlow) * 0.28;
        const warmOverlay = mercyFlow * 0.12;

        return {
          camera: cam.camera,
          vignetteBoost: cam.vignetteBoost + (1 - mercyFlow) * 0.14,
          contrastBoost: cam.contrastBoost,
          moodTint:
            mercyFlow < 0.5
              ? `rgba(14, 24, 46, ${coolOverlay.toFixed(3)})`
              : `rgba(255, 220, 142, ${warmOverlay.toFixed(3)})`,
          midground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>
              {/* Bespoke Trial Shards + Abundant Cascade of Golden Mercy ("فيصب الله عليهم الرحمات صباً") */}
              <MinimalTrialShardsAndMercyRain
                heroX={walk.x}
                groundY={groundY}
                trialPresence={trialPresence}
                mercyFlow={mercyFlow}
                timeSec={localSec}
              />

              {/* Afflicted Believer: Charcoal Thobe -> illuminated by warm golden rim & inner heart glow */}
              <SculptedSilhouette
                pose={activePose}
                viewAngle="threeQuarter"
                facing={1}
                headYaw={mercyFlow > 0.4 ? -0.18 * riseMercyT : 0.08}
                x={walk.x}
                y={groundY - walk.bobOffsetPx}
                groundY={groundY}
                scale={heroScale}
                thobePreset={mercyFlow > 0.68 ? 'sand' : 'charcoal'}
                headwear="taqiyah"
                moodPreset={mercyFlow > 0.45 ? 'serenity' : 'sorrow'}
                rimHighlight={mercyFlow > 0.35 ? '#FFF4D2' : '#8CB6F0'}
                innerHeartGlow={0.08 + mercyFlow * 0.42}
                timeSec={localSec}
              />
            </svg>
          ),
        };
      }}
    />
  );
};
