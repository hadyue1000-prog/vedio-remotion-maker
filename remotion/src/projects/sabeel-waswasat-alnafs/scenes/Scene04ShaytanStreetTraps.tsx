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
import {
  SABEEL_WASWASAT_ALNAFS_CONFIG,
  V9_THOBE_STYLE,
  getWaswasahRmsAtTime,
} from '../config';
import { MinimalShaytanStreetTraps } from '../components/StoryVisuals';

/**
 * Scene 4 (30.40s – 41.20s | 334f @ 30fps) — 100% Pure Visual (ZERO Text!)
 * Spoken:
 *  - 0.00–4.70s (30.40–35.10s): «إنما الشيطان بقى أي حاجة.. وأنت ماشي كده يقولك: اشتم فلان!»
 *  - 4.70–7.00s (35.10–37.40s): «خلاص ما شتمتوش؟ طب احدفه بطوبة!»
 *  - 7.00–10.80s (37.40–41.20s): «ما حدفتش؟ امسك التليفون وقول أي حاجة.. اعمل أي حاجة المهم إيه؟»
 *
 * Street Walk Multi-Character Parable + Real Ballistic Stone Physics:
 * - Hero (`ivory` thobe) walks continuously rightward down the evening walkway (`startSec: -0.3 -> 9.2s`)
 *   with crisp short dignified steps under his steady raised Thobe!
 * - Calm Passerby (`sand` thobe + `taqiyah`) walks steadily leftward (`0.1 -> 6.8s`, short dignified steps!).
 * - Rapid-fire Shaytan Bait Parable (`MinimalShaytanStreetTraps`):
 *   (1) Crimson insult speech-bolt flashes -> Hero politely shakes head & walks past peacefully!
 *   (2) Jagged stone drops via `computeGravityDrop` right ahead of his feet + red aim arc -> Hero steps calmly
 *       and kicks it harmlessly away (`computeBallisticArc`)!
 *   (3) Frantic 3-bait crimson carousel orbits Hero -> Hero sweeps it firmly away (`protectiveEmbraceStand` -> `dropBurdenRelief`)!
 */
export const Scene04ShaytanStreetTraps: React.FC = () => {
  return (
    <CinemaCameraShell
      sceneIndex={4}
      sceneStartSec={SABEEL_WASWASAT_ALNAFS_CONFIG.starts.s4 / SABEEL_WASWASAT_ALNAFS_CONFIG.fps}
      getRms={getWaswasahRmsAtTime}
      moodPreset="awe"
      bgImage={SABEEL_WASWASAT_ALNAFS_CONFIG.plates.eveningStreetWalk}
      bgImageOpacity={0.9}
      bgImageScale={1.16}
      particleColor="#FF857D"
      particleSecondary="#FFE49C"
      particleCount={24}
      particleSpeed={0.95}
      filmGrainOpacity={0.05}
      renderScene={({ localSec }) => {
        const groundY = 1565;
        const heroScale = 1.98;

        // Pattern Interrupt Camera: follows the street walk + sharp punches on each rapid Shaytan trap switch!
        const cam = computePatternInterruptCamera({
          localSec,
          sceneDurationSec: 10.8,
          baseMove: 'slowZoomIn',
          zoomFrom: 1.0,
          zoomTo: 1.1,
          panXFrom: 22,
          panXTo: -24,
          panYFrom: 10,
          panYTo: -10,
          interruptCadenceSec: 2.4,
          punches: [
            {
              atSec: 1.6, // Global 32.0s peak (0.882): «اشتم فلان!»
              zoomBoost: 0.08,
              panY: -8,
              attackSec: 0.15,
              holdSec: 0.35,
              releaseSec: 0.75,
              vignetteBoost: 0.16,
              microShakePx: 2.2,
            },
            {
              atSec: 5.33, // Global 35.73s peak: «طب احدفه بطوبة!»
              zoomBoost: 0.1,
              panY: 16, // Looks down toward the dropped stone!
              attackSec: 0.14,
              holdSec: 0.45,
              releaseSec: 0.85,
              vignetteBoost: 0.2,
              microShakePx: 2.6,
            },
            {
              atSec: 8.6, // Sweeping away the frantic 3-bait crimson carousel!
              zoomBoost: 0.09,
              panX: -14,
              attackSec: 0.15,
              holdSec: 0.4,
              releaseSec: 0.9,
              vignetteBoost: 0.16,
              microShakePx: 2.4,
            },
          ],
        });

        // 1. Hero walking steadily rightward down the twilight sidewalk (crisp short natural steps!)
        const heroWalk = computeWalkLocomotion({
          localSec,
          startSec: -0.3,
          endSec: 9.1,
          fromX: 195,
          toX: 695,
          scale: heroScale,
          bobPercent: 0.035,
          restPose: V3_POSES.dropBurdenRelief,
        });

        // Calm head-shake refusing the insult (2.2s..3.8s), brief glance down at stone (5.0s..6.4s), then firm sweep away (9.0s..10.6s)!
        const heroHeadYaw =
          localSec >= 2.2 && localSec < 3.8
            ? Math.sin((localSec - 2.2) * 7.5) * 0.55
            : 0;

        const sweepAwayT = Easing.out(Easing.cubic)(
          interpolate(localSec, [8.95, 9.65], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );
        const calmFinishT = Easing.out(Easing.cubic)(
          interpolate(localSec, [9.7, 10.65], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );

        let heroPose = heroWalk.pose;
        if (localSec >= 8.95 && localSec < 9.7) {
          heroPose = lerpV3Pose(heroWalk.pose, V3_POSES.protectiveEmbraceStand, sweepAwayT);
        } else if (localSec >= 9.7) {
          heroPose = lerpV3Pose(V3_POSES.protectiveEmbraceStand, V3_POSES.dropBurdenRelief, calmFinishT);
        }

        // 2. Peaceful Passerby (`sand` thobe + `taqiyah`): Walking calmly leftward along the street!
        const passerbyWalk = computeWalkLocomotion({
          localSec,
          startSec: -0.15,
          endSec: 7.3,
          fromX: 965,
          toX: 115,
          scale: 1.88,
          bobPercent: 0.035,
          phaseOffset: 1.6,
          restPose: V3_POSES.idle,
        });
        const passerbyAlpha = 1 - Easing.in(Easing.quad)(
          interpolate(localSec, [6.4, 7.25], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );

        return {
          camera: cam.camera,
          vignetteBoost: cam.vignetteBoost,
          contrastBoost: cam.contrastBoost,
          midground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>
              {/* Background Passerby (`sand` thobe): Calm short-step evening walk */}
              {passerbyAlpha > 0.02 && (
                <g opacity={passerbyAlpha}>
                  <SculptedSilhouette
                    {...V9_THOBE_STYLE}
                    pose={passerbyWalk.pose}
                    viewAngle="threeQuarter"
                    facing={-1}
                    x={passerbyWalk.x}
                    y={groundY - 24 - passerbyWalk.bobOffsetPx}
                    groundY={groundY - 24}
                    scale={1.88}
                    thobePreset="sand"
                    headwear="taqiyah"
                    moodPreset="serenity"
                    rimHighlight="#FFE49C"
                    timeSec={localSec + 0.5}
                  />
                </g>
              )}

              {/* Hero Believer: Crisp short steps under steady raised Ivory Thobe */}
              <SculptedSilhouette
                {...V9_THOBE_STYLE}
                pose={heroPose}
                viewAngle="threeQuarter"
                facing={1}
                headYaw={heroHeadYaw}
                x={heroWalk.x}
                y={groundY + 6 - heroWalk.bobOffsetPx}
                groundY={groundY + 6}
                scale={heroScale}
                thobePreset="ivory"
                headwear="none"
                moodPreset={localSec > 9.4 ? 'serenity' : 'awe'}
                rimHighlight={localSec > 9.4 ? '#FFF4D2' : '#FFB8B0'}
                innerHeartGlow={0.14 + calmFinishT * 0.34}
                timeSec={localSec}
              />

              {/* Three Rapid-Fire Shaytan Street Parables (Insult Bolt -> Gravity-Dropped Stone + Aim Arc -> 3-Bait Carousel!) */}
              <MinimalShaytanStreetTraps
                heroX={heroWalk.x}
                passerbyX={passerbyWalk.x}
                groundY={groundY + 6}
                localSec={localSec}
              />
            </svg>
          ),
        };
      }}
    />
  );
};
