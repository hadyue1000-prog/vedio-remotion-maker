import React from 'react';
import { Easing, interpolate } from 'remotion';
import {
  CinemaCameraShell,
  KineticKeywordOverlay,
  PrayerMatSanctuary,
  SculptedSilhouette,
  V3_POSES,
  computePatternInterruptCamera,
  lerpV3Pose,
} from '../../../shared';
import { SABEEL_FULUSAK_CONFIG, getFulusakRmsAtTime } from '../config';

/**
 * Scene 5 (18.80s – 24.13s | 160f @ 30fps) — «فاصحى كده وفوق.. اصحى وفوق..»
 * - Dramatic illumination from twilight reflection into warm golden Fajr `serenity` awakening
 * - Front View Pose Progression: Tashahhud (both palms on thighs) -> dignified standing -> humble Front Du'a with glowing Qalb
 * - Final 30 frames (23.13s–24.13s) overlapped seamlessly by 1.00s `SnappyStingOutro mode="overlay"`!
 */
export const Scene05AwakeningDawn: React.FC = () => {
  return (
    <CinemaCameraShell
      sceneIndex={5}
      sceneStartSec={SABEEL_FULUSAK_CONFIG.starts.s5 / SABEEL_FULUSAK_CONFIG.fps}
      getRms={getFulusakRmsAtTime}
      moodPreset="serenity"
      bgImage={SABEEL_FULUSAK_CONFIG.plates.fajrHorizon}
      bgImageOpacity={0.9}
      bgImageScale={1.16}
      watermarkText="أَفِقْ"
      watermarkOpacity={0.09}
      particleColor="#FFE6A8"
      particleSecondary="#E6C9A8"
      particleCount={26}
      particleSpeed={0.85}
      filmGrainOpacity={0.042}
      renderScene={({ localSec, rms }) => {
        const groundY = 1525;
        const heroScale = 2.04;

        // Awakening sunrise bloom right at "فاصحى كده وفوق" (0.85s local = 19.65s global)
        const dawnBloom = Easing.out(Easing.cubic)(
          interpolate(localSec, [0.75, 2.25], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );

        // Pattern Interrupt Camera: Quick Punch-in on first "فاصحى كده وفوق" (0.88s) + gentle uplift on "اصحى وفوق" (2.85s)
        const cam = computePatternInterruptCamera({
          localSec,
          sceneDurationSec: 5.33,
          baseMove: 'slowZoomIn',
          zoomFrom: 1.0,
          zoomTo: 1.1,
          panYFrom: 22,
          panYTo: -26,
          punches: [
            {
              atSec: 0.88,
              zoomBoost: 0.09,
              panY: -18,
              attackSec: 0.2,
              holdSec: 0.55,
              releaseSec: 1.1,
              vignetteBoost: 0.14,
              microShakePx: 1.8,
            },
            {
              atSec: 2.85,
              zoomBoost: 0.06,
              panY: -14,
              attackSec: 0.22,
              holdSec: 0.65,
              releaseSec: 1.2,
              vignetteBoost: 0.1,
              microShakePx: 1.2,
            },
          ],
        });

        // Front-View Pose Awakening: Tashahhud (palms on thighs) -> calm standing -> humble raised Du'a palms!
        const riseT = Easing.inOut(Easing.cubic)(
          interpolate(localSec, [0.85, 1.95], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );
        const duaT = Easing.inOut(Easing.cubic)(
          interpolate(localSec, [2.15, 3.15], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );
        const pose =
          localSec < 2.15
            ? lerpV3Pose(V3_POSES.tashahhudKneel, V3_POSES.frontStanding, riseT)
            : lerpV3Pose(V3_POSES.frontStanding, V3_POSES.frontDua, duaT);

        const auraR = 230 + dawnBloom * 170 + rms * 36;

        return {
          camera: cam.camera,
          vignetteBoost: cam.vignetteBoost,
          moodTint: `rgba(255, 214, 134, ${(dawnBloom * 0.11).toFixed(3)})`,
          midground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>
              <defs>
                <radialGradient id="s5DawnHalo" cx="50%" cy="46%" r="50%">
                  <stop offset="0%" stopColor="#FFF6DC" stopOpacity={0.34 * dawnBloom} />
                  <stop offset="48%" stopColor="#FFE094" stopOpacity={0.18 * dawnBloom} />
                  <stop offset="100%" stopColor="#BA855E" stopOpacity="0" />
                </radialGradient>
              </defs>

              {/* Warm descending Fajr dawn radiance expanding behind the awakened hero */}
              <circle cx="540" cy="1115" r={auraR} fill="url(#s5DawnHalo)" />

              {/* Grounded prayer mat sanctuary beneath him */}
              <PrayerMatSanctuary
                x={540}
                groundY={groundY + 10}
                scale={1.18}
                glow={0.55 + dawnBloom * 0.4}
                color="#20453A"
              />

              {/* Front-View Hero in luminous Ivory Arabic Thobe awakening in golden serenity */}
              <SculptedSilhouette
                pose={pose}
                viewAngle="front"
                headYaw={0}
                x={540}
                y={groundY}
                groundY={groundY}
                scale={heroScale}
                thobePreset="ivory"
                headwear="taqiyah"
                moodPreset="serenity"
                rimHighlight="#FFF8E2"
                glowColor="#FFE49C"
                innerHeartGlow={0.18 + dawnBloom * 0.56}
                timeSec={localSec}
              />
            </svg>
          ),
          overlay: (
            <KineticKeywordOverlay
              cues={[
                {
                  text: 'فَاصْحَ وَفُقْ',
                  startSec: 0.9,
                  durationSec: 1.35,
                  tone: 'gold',
                  position: 'upper',
                },
                {
                  text: 'اصْحَ وَفُقْ',
                  startSec: 2.85,
                  durationSec: 1.25,
                  tone: 'gold',
                  position: 'upper',
                },
              ]}
              timeSec={localSec}
            />
          ),
        };
      }}
    />
  );
};
