import React from 'react';
import { Easing, interpolate } from 'remotion';
import {
  CinemaCameraShell,
  SculptedSilhouette,
  V3_POSES,
  computeGravityDrop,
  computePatternInterruptCamera,
  getProportionalPropScale,
  lerpV3Pose,
} from '../../../shared';
import { SABEEL_AHL_ALBALAA_CONFIG, getBalaaRmsAtTime } from '../config';
import {
  MinimalAfflictionOrb,
  MinimalSanctuaryAegisDome,
  MinimalTearToLotusPearl,
} from '../components/StoryVisuals';

/**
 * Scene 2 (10.40s – 21.00s | 328f @ 30fps)
 * Spoken: «ويقول: وعزتي وجلالي لا أجمع عليكم عذابين! ما تبتلوش مرتين! حصل لكم بلاء في الدنيا؟ لا يمكن تبتلوا يوم القيامة!»
 * Pure Visual Expressive Acting (100% ZERO Text):
 * - Symmetrical Front View (`viewAngle="front"`): Believer stands inside the blooming Golden Sanctuary Aegis Dome.
 * - Behind/left on the floor rests the faded, cracked orb of his past earthly trial ("بلاء في الدنيا").
 * - At 1.25s -> 1.83s ("عذابين!"): A second dark orb of torment plummets from above via `computeGravityDrop` and
 *   STRIKES the outer apex of the Golden Aegis Dome at `localSec = 1.83s` (global `12.23s` peak!), shattering into harmless golden dust!
 * - At 6.10s ("حصل لكم بلاء في الدنيا؟"): A single head-proportional tear falls from his cheek (`computeGravityDrop`),
 *   and at 8.07s ("لا يمكن تبتلوا يوم القيامة!") blooms into a luminous golden pearl lotus on the sanctuary floor!
 */
export const Scene02NeverTwoTorments: React.FC = () => {
  return (
    <CinemaCameraShell
      sceneIndex={2}
      sceneStartSec={SABEEL_AHL_ALBALAA_CONFIG.starts.s2 / SABEEL_AHL_ALBALAA_CONFIG.fps}
      getRms={getBalaaRmsAtTime}
      moodPreset="awe"
      bgImage={SABEEL_AHL_ALBALAA_CONFIG.plates.mercyHorizonHall}
      bgImageOpacity={0.78}
      bgImageScale={1.2}
      particleColor="#FFE49C"
      particleSecondary="#BA855E"
      particleCount={26}
      particleSpeed={0.85}
      filmGrainOpacity={0.055}
      renderScene={({ localSec }) => {
        const groundY = 1545;
        const heroScale = 2.04;
        const domeApexY = groundY - 670;

        // Pattern Interrupt Camera synced with vocal climax peaks (0.57s, 1.83s, 6.27s, 8.07s)
        const cam = computePatternInterruptCamera({
          localSec,
          sceneDurationSec: 10.6,
          baseMove: 'slowZoomIn',
          zoomFrom: 1.02,
          zoomTo: 1.12,
          panYFrom: 10,
          panYTo: -18,
          interruptCadenceSec: 2.4,
          punches: [
            {
              atSec: 1.83, // Global 12.23s: "لا أجمع عليكم عذابين!" — Second orb shatters on dome!
              zoomBoost: 0.12,
              panY: -24,
              attackSec: 0.16,
              holdSec: 0.5,
              releaseSec: 1.0,
              vignetteBoost: 0.24,
              microShakePx: 3.4,
            },
            {
              atSec: 8.07, // Global 18.47s: "لا يمكن تبتلوا يوم القيامة!"
              zoomBoost: 0.09,
              panY: -12,
              attackSec: 0.18,
              holdSec: 0.55,
              releaseSec: 1.1,
              vignetteBoost: 0.16,
              microShakePx: 2.2,
            },
          ],
        });

        // 1. Protective Golden Sanctuary Aegis Dome blooms immediately from 0.00s -> 1.15s
        const shieldProgress = Easing.out(Easing.cubic)(
          interpolate(localSec, [0.0, 1.15], [0.22, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );

        // 2. Second Affliction Orb drops from sky (0.95s -> 1.83s) and shatters upon striking Dome Apex!
        const secondOrbDrop = computeGravityDrop({
          localSec,
          startSec: 0.95,
          durationSec: 0.88, // Impacts dome apex cleanly at 1.83s ("عذابين!")
          x: 540,
          driftX: 0,
          startY: 260,
          groundY: domeApexY - 26,
          bounces: 0,
          restitution: 0,
        });
        const orbShatter = Easing.out(Easing.cubic)(
          interpolate(localSec, [1.83, 2.95], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );
        const deflectFlash =
          localSec >= 1.8 && localSec <= 2.75
            ? Math.sin(interpolate(localSec, [1.8, 2.75], [0, Math.PI], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }))
            : 0;

        // 3. Past Earthly Trial Memory Orb (cracked & dim on left floor, fades away peacefully by 9.2s)
        const pastOrbOpacity =
          interpolate(localSec, [0, 0.6], [0.35, 0.72], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }) *
          (1 -
            Easing.inOut(Easing.quad)(
              interpolate(localSec, [7.9, 9.6], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
            ));

        // 4. Delicate Tear of Earthly Patience falls at 6.15s ("حصل لكم بلاء في الدنيا") -> blooms into Golden Lotus at 7.95s!
        const tearDrop = computeGravityDrop({
          localSec,
          startSec: 6.15,
          durationSec: 1.75, // Touches ground at ~7.90s right into 8.07s peak!
          x: 586,
          driftX: 8,
          startY: 1138,
          groundY: groundY - 4,
          bounces: 1,
          restitution: 0.2,
        });
        const tearActive = localSec >= 6.12;
        const tearBloom = Easing.out(Easing.cubic)(
          interpolate(localSec, [7.9, 9.1], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );

        // 5. Hero Pose Discipline (Front View):
        //    - 0..3.6s: Dignified front standing -> hand over heart (`heartTouch`) as Divine Oath shields him
        //    - 3.6..6.8s: Glances slightly toward past earthly trial on left (`headYaw = -0.58`)
        //    - 7.5..10.6s: Opens into tranquil `frontDua` / `sereneRida` in gratitude
        const heartT = Easing.inOut(Easing.cubic)(
          interpolate(localSec, [1.5, 2.8], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );
        const gratitudeT = Easing.inOut(Easing.cubic)(
          interpolate(localSec, [7.6, 9.3], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );

        const poseStage1 = lerpV3Pose(V3_POSES.frontStanding, V3_POSES.heartTouch, heartT);
        const activePose = lerpV3Pose(poseStage1, V3_POSES.dhikrPalms, gratitudeT);

        const headYaw =
          localSec < 5.2
            ? 0
            : localSec < 7.8
              ? interpolate(localSec, [5.2, 6.2, 7.8], [0, -0.56, 0], {
                  extrapolateLeft: 'clamp',
                  extrapolateRight: 'clamp',
                })
              : 0;

        const tearPropScale = getProportionalPropScale(heroScale, 'delicateTear') * 2.1;

        return {
          camera: cam.camera,
          vignetteBoost: cam.vignetteBoost * 0.75,
          contrastBoost: cam.contrastBoost,
          moodTint: `rgba(255, 222, 148, ${(0.06 + gratitudeT * 0.1).toFixed(3)})`,
          midground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>
              {/* Protective Golden Sanctuary Aegis Dome ("وعزتي وجلالي لا أجمع عليكم عذابين") */}
              <MinimalSanctuaryAegisDome
                cx={540}
                groundY={groundY}
                shieldProgress={shieldProgress}
                deflectFlash={deflectFlash}
                timeSec={localSec}
              />

              {/* Faded Cracked Orb of Past Earthly Trial resting outside/left on floor */}
              {pastOrbOpacity > 0.02 && (
                <MinimalAfflictionOrb
                  x={282}
                  y={groundY - 28}
                  scale={0.92}
                  cracked
                  opacity={pastOrbOpacity}
                />
              )}

              {/* Second Orb of Affliction plummeting & shattering harmlessly against the Dome! */}
              {localSec >= 0.92 && orbShatter < 0.99 && (
                <MinimalAfflictionOrb
                  x={secondOrbDrop.x}
                  y={secondOrbDrop.y}
                  scale={1.08}
                  shatterProgress={orbShatter}
                  opacity={interpolate(localSec, [0.92, 1.15], [0, 1], {
                    extrapolateLeft: 'clamp',
                    extrapolateRight: 'clamp',
                  })}
                />
              )}

              {/* Protected Believer in warm Ivory Thobe (`viewAngle="front"`) */}
              <SculptedSilhouette
                pose={activePose}
                viewAngle="front"
                headYaw={headYaw}
                x={540}
                y={groundY}
                groundY={groundY}
                scale={heroScale}
                thobePreset="ivory"
                headwear="taqiyah"
                moodPreset="serenity"
                rimHighlight="#FFFDF2"
                innerHeartGlow={0.28 + heartT * 0.24}
                timeSec={localSec}
              />

              {/* Delicate Tear of Earthly Patience -> Golden Lotus Pearl on Floor */}
              {tearActive && (
                <MinimalTearToLotusPearl
                  x={tearDrop.x}
                  y={tearDrop.y}
                  scale={tearPropScale + tearBloom * 0.45}
                  bloomProgress={tearBloom}
                  opacity={1}
                />
              )}
            </svg>
          ),
        };
      }}
    />
  );
};
