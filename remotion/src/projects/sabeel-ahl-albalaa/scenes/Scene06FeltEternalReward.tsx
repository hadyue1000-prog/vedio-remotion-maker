import React from 'react';
import { Easing, interpolate } from 'remotion';
import {
  CinemaCameraShell,
  SculptedSilhouette,
  V3_POSES,
  computePatternInterruptCamera,
  getProportionalPropScale,
  lerpV3Pose,
} from '../../../shared';
import { SABEEL_AHL_ALBALAA_CONFIG, getBalaaRmsAtTime } from '../config';
import {
  MinimalFeltRewardHeart,
  MinimalFleetingMomentRing,
} from '../components/StoryVisuals';

/**
 * Scene 6 (54.30s – 62.80s | 255f @ 30fps)
 * Spoken: «لكن الإنسان زي ما قلنا ابن لحظته.. فإذا سكن المرء إلى المثوبة — وأصل الثواب يا إخواننا بيتحس!»
 * Pure Visual Expressive Acting (100% ZERO Text):
 * - 0.00s – 2.55s ("لكن الإنسان ابن لحظته"): Hero begins enclosed inside a narrow ticking `MinimalFleetingMomentRing`
 *   (zero numbers!) under cool dusk shadows, bowed slightly inward.
 * - 2.60s – 8.50s ("فإذا سكن المرء إلى المثوبة — وأصل الثواب يا إخواننا بيتحس!"):
 *   - Quick Punch-In at `3.87s` (Global `58.17s` climax!)
 *   - The narrow fleeting moment-ring expands and dissolves as radiant Fajr dawn (`bg-03-tranquil-reward-dawn.jpg`) floods the sanctuary!
 *   - Hero folds BOTH palms warmly over his chest (`sincereYearning`) while a proportional `MinimalFeltRewardHeart`
 *     pulses with physiological `lub-dub` warmth inside his chest, radiating golden waves of tranquil felt reward!
 *   - Final 30 frames (`61.80s – 62.80s`) seamlessly overlapped by `SnappyStingOutro mode="overlay"`.
 */
export const Scene06FeltEternalReward: React.FC = () => {
  return (
    <CinemaCameraShell
      sceneIndex={6}
      sceneStartSec={SABEEL_AHL_ALBALAA_CONFIG.starts.s6 / SABEEL_AHL_ALBALAA_CONFIG.fps}
      getRms={getBalaaRmsAtTime}
      moodPreset="hope"
      bgImage={SABEEL_AHL_ALBALAA_CONFIG.plates.tranquilRewardDawn}
      bgImageOpacity={0.9}
      bgImageScale={1.16}
      particleColor="#FFF5D6"
      particleSecondary="#BA855E"
      particleCount={32}
      particleSpeed={0.85}
      filmGrainOpacity={0.045}
      renderScene={({ localSec }) => {
        const groundY = 1555;
        const heroScale = 2.06;

        // Pattern Interrupt Camera: intimate zoom-in toward the felt heart on "وأصل الثواب يا إخواننا بيتحس!" (3.87s)
        const cam = computePatternInterruptCamera({
          localSec,
          sceneDurationSec: 8.5,
          baseMove: 'slowZoomIn',
          zoomFrom: 1.0,
          zoomTo: 1.12,
          panYFrom: 16,
          panYTo: -22,
          interruptCadenceSec: 2.4,
          punches: [
            {
              atSec: 3.87, // Global 58.17s peak: "وأصل الثواب يا إخواننا بيتحس!"
              zoomBoost: 0.11,
              panY: -22,
              attackSec: 0.2,
              holdSec: 0.75,
              releaseSec: 1.4,
              vignetteBoost: 0.14,
              microShakePx: 1.8,
            },
          ],
        });

        // 1. Dawn Awakening transition from cool fleeting moment ("ابن لحظته") -> eternal tranquility ("سكن المرء إلى المثوبة")
        const dawnReveal = Easing.inOut(Easing.cubic)(
          interpolate(localSec, [2.35, 4.15], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );

        // 2. Fleeting Moment Ring dissolves cleanly as eternal reward dawns
        const ringDissolve = Easing.inOut(Easing.cubic)(
          interpolate(localSec, [2.4, 4.0], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );

        // 3. Hero Pose: bowed inward inside the fleeting moment -> warm `sincereYearning` cradling the glowing heart!
        const feelRewardT = Easing.inOut(Easing.cubic)(
          interpolate(localSec, [2.75, 4.35], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );
        const activePose = lerpV3Pose(
          { ...V3_POSES.idle, torsoLean: 12, spineCurve: 10, headTilt: 22 },
          { ...V3_POSES.sincereYearning, headTilt: -8 },
          feelRewardT
        );

        // 4. Head-relative proportional Felt Heart Core (`chestHeart` ~ 0.44x)
        const heartPropScale = getProportionalPropScale(heroScale, 'chestHeart');
        const heartIntensity = Easing.out(Easing.cubic)(
          interpolate(localSec, [3.2, 4.6], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );

        // Cool twilight wash during first 2.5s ("ابن لحظته") fading out completely into warm Fajr sunrise
        const duskWashOpacity = (1 - dawnReveal) * 0.72;

        return {
          camera: cam.camera,
          bgImageOpacityOverride: 0.26 + dawnReveal * 0.66,
          vignetteBoost: cam.vignetteBoost + (1 - dawnReveal) * 0.24,
          contrastBoost: cam.contrastBoost,
          moodTint:
            duskWashOpacity > 0.01
              ? `rgba(10, 16, 30, ${duskWashOpacity.toFixed(3)})`
              : 'rgba(255, 232, 178, 0.06)',
          midground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>
              {/* Narrow Ephemeral Ticking Moment Ring ("لكن الإنسان ابن لحظته" — ZERO numbers!) */}
              <MinimalFleetingMomentRing
                cx={540}
                cy={1245}
                radius={252}
                dissolveProgress={ringDissolve}
                timeSec={localSec}
              />

              {/* Serene Believer settling into Tranquility & Felt Reward (`viewAngle="threeQuarter"` cradling heart) */}
              <SculptedSilhouette
                pose={activePose}
                viewAngle="threeQuarter"
                facing={1}
                headYaw={0}
                x={532}
                y={groundY}
                groundY={groundY}
                scale={heroScale}
                thobePreset={dawnReveal > 0.48 ? 'charcoal' : 'midnight'}
                headwear="taqiyah"
                moodPreset={dawnReveal > 0.48 ? 'hope' : 'sorrow'}
                rimHighlight={dawnReveal > 0.4 ? '#FFFDF2' : '#9CB8E2'}
                innerHeartGlow={0.12 + heartIntensity * 0.55}
                timeSec={localSec}
              />

              {/* Proportional Pulsing Heart of Felt Reward ("وأصل الثواب يا إخواننا بيتحس!") */}
              <MinimalFeltRewardHeart
                x={558}
                y={1214}
                scale={heartPropScale}
                intensity={heartIntensity}
                timeSec={localSec}
              />
            </svg>
          ),
        };
      }}
    />
  );
};
