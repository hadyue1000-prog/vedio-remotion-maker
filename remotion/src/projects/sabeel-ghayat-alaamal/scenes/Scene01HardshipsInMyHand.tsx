import React from 'react';
import { Easing, interpolate } from 'remotion';
import {
  CinemaCameraShell,
  SculptedSilhouette,
  V3_POSES,
  computePatternInterruptCamera,
  computeSmoothPivot,
  computeWalkLocomotion,
  lerpV3Pose,
} from '../../../shared';
import {
  SABEEL_GHAYAT_ALAAMAL_CONFIG,
  STEADY_RAISED_THOBE_PROPS,
  getAamalRmsAtTime,
} from '../config';
import { MinimalHardshipStormAndSovereignRing } from '../components/StoryVisuals';

/**
 * Scene 1 (0.00s – 9.47s | 294f @ 30fps)
 * Spoken: «قال الله عز وجل: أيُؤمَّلُ غيري للشدائد، والشدائد بيدي، وأنا الحي القيوم؟»
 * High-Movement Character Storytelling (Raised Steady Thobe + Visible Stepping Legs):
 * - Frame 0 Immediate Action: Burdened believer (`sand` thobe) is ALREADY striding rapidly rightward (`startSec: -0.55`)
 *   against storm wind (`shieldingStorm` blend -> brisk walk with clear moving legs!) seeking a cold mortal figure on right.
 * - Mortal figure (`slate` thobe, right `x = 790`) coldly turns away (`headYaw +0.95` -> smooth pivot -> walks OFF-SCREEN right `3.3s..6.1s`
 *   with clearly visible moving legs!), illustrating the futility of hoping in creation during hardship.
 * - At 4.7s («والشدائد بيدي»): Believer halts, watches storm shards freeze and rise into the Sovereign Golden Ring overhead,
 *   steps steadily back toward center (`5.4s..6.6s`) and raises cupped palms & gaze upward (`aweLookUp` -> `dhikrPalms`) on «وأنا الحي القيوم»!
 */
export const Scene01HardshipsInMyHand: React.FC = () => {
  return (
    <CinemaCameraShell
      sceneIndex={1}
      sceneStartSec={SABEEL_GHAYAT_ALAAMAL_CONFIG.starts.s1 / SABEEL_GHAYAT_ALAAMAL_CONFIG.fps}
      getRms={getAamalRmsAtTime}
      moodPreset="sorrow"
      bgImage={SABEEL_GHAYAT_ALAAMAL_CONFIG.plates.stormCorridor}
      bgImageOpacity={0.88}
      bgImageScale={1.16}
      particleColor="#FFE49C"
      particleSecondary="#8CB6F0"
      particleCount={28}
      particleSpeed={0.95}
      filmGrainOpacity={0.055}
      renderScene={({ localSec }) => {
        const groundY = 1550;
        const heroScale = 2.02;

        // Pattern Interrupt Camera (never static > 3s): Slow Zoom-In + Quick Punch-Ins at 3.25s & 6.85s
        const cam = computePatternInterruptCamera({
          localSec,
          sceneDurationSec: 9.47,
          baseMove: 'slowZoomIn',
          zoomFrom: 1.01,
          zoomTo: 1.11,
          panXFrom: 20,
          panXTo: -8,
          panYFrom: 14,
          panYTo: -22,
          interruptCadenceSec: 2.45,
          punches: [
            {
              atSec: 3.25, // «أيُؤمَّلُ غيري للشدائد»
              zoomBoost: 0.08,
              panX: -14,
              panY: -8,
              attackSec: 0.16,
              holdSec: 0.42,
              releaseSec: 0.9,
              vignetteBoost: 0.16,
              microShakePx: 2.2,
            },
            {
              atSec: 6.85, // «وأنا الحي القيوم»
              zoomBoost: 0.11,
              panY: -24,
              attackSec: 0.18,
              holdSec: 0.65,
              releaseSec: 1.3,
              vignetteBoost: 0.2,
              microShakePx: 2.6,
            },
          ],
        });

        // 1. Hero Believer: Frame-0 brisk approach (0..3.6s) -> brief hesitant reach -> stepping to center (5.4..6.7s) -> humble Du'a & awe!
        const walkApproach = computeWalkLocomotion({
          localSec,
          startSec: -0.55,
          endSec: 3.55,
          fromX: 165,
          toX: 485,
          scale: heroScale,
          weary: false,
          bobPercent: 0.043,
          restPose: V3_POSES.givingCharity,
        });
        const walkCenter = computeWalkLocomotion({
          localSec,
          startSec: 5.35,
          endSec: 6.65,
          fromX: 485,
          toX: 540,
          scale: heroScale,
          weary: false,
          bobPercent: 0.04,
          phaseOffset: walkApproach.walkPhase,
          restPose: V3_POSES.aweLookUp,
        });

        const heroX = localSec < 5.35 ? walkApproach.x : walkCenter.x;
        const heroBob = localSec < 5.35 ? walkApproach.bobOffsetPx : walkCenter.bobOffsetPx;

        // Expressive Hero Pose transitions across all 4 acting phases
        const reachPleaT = Easing.inOut(Easing.cubic)(
          interpolate(localSec, [3.35, 4.15], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );
        const dropHandsT = Easing.inOut(Easing.cubic)(
          interpolate(localSec, [4.55, 5.25], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );
        const liftDuaT = Easing.inOut(Easing.cubic)(
          interpolate(localSec, [6.55, 8.2], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );

        let heroPose = walkApproach.pose;
        if (localSec >= 3.35 && localSec < 4.55) {
          heroPose = lerpV3Pose(walkApproach.pose, V3_POSES.givingCharity, reachPleaT);
        } else if (localSec >= 4.55 && localSec < 5.35) {
          heroPose = lerpV3Pose(V3_POSES.givingCharity, V3_POSES.aweLookUp, dropHandsT);
        } else if (localSec >= 5.35 && localSec < 6.65) {
          heroPose = walkCenter.pose;
        } else if (localSec >= 6.65) {
          heroPose = lerpV3Pose(V3_POSES.aweLookUp, V3_POSES.dhikrPalms, liftDuaT);
        }

        // 2. Cold Earthly Mortal Figure on Right (`x = 765`): stands aloof facing left, pivots coldly away & walks off-screen!
        const mortalPivot = computeSmoothPivot(localSec, 2.75, 0.72, -1, 1);
        const mortalLeave = computeWalkLocomotion({
          localSec,
          startSec: 3.45,
          endSec: 6.35,
          fromX: 765,
          toX: 1185,
          scale: 1.94,
          weary: false,
          bobPercent: 0.041,
          restPose: V3_POSES.idle,
        });
        const mortalOpacity = 1 - Easing.in(Easing.quad)(
          interpolate(localSec, [5.4, 6.3], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );

        // 3. Storm vs Sovereign Golden Light transition ("والشدائد بيدي، وأنا الحي القيوم")
        const sovereignReveal = Easing.out(Easing.cubic)(
          interpolate(localSec, [4.65, 6.95], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );
        const stormIntensity = 1 - Easing.inOut(Easing.cubic)(
          interpolate(localSec, [4.8, 6.75], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );

        return {
          camera: cam.camera,
          vignetteBoost: cam.vignetteBoost,
          contrastBoost: cam.contrastBoost,
          moodTint:
            sovereignReveal > 0.25
              ? `rgba(255, 220, 140, ${(sovereignReveal * 0.16).toFixed(3)})`
              : 'rgba(12, 22, 42, 0.22)',
          midground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>
              {/* Bespoke Storm Wind & Sovereign Golden Ring ("والشدائد بيدي، وأنا الحي القيوم") */}
              <MinimalHardshipStormAndSovereignRing
                cx={540}
                groundY={groundY}
                stormIntensity={stormIntensity}
                sovereignReveal={sovereignReveal}
                timeSec={localSec}
              />

              {/* Secondary Character: Aloof mortal figure turning away & walking off with visible stepping legs */}
              {mortalOpacity > 0.02 && (
                <g
                  opacity={mortalOpacity}
                  transform={`translate(${mortalLeave.x.toFixed(1)}, 0) scale(${mortalPivot.turnScaleX.toFixed(3)}, 1) translate(${(-mortalLeave.x).toFixed(1)}, 0)`}
                >
                  <SculptedSilhouette
                    {...STEADY_RAISED_THOBE_PROPS}
                    pose={localSec < 3.45 ? V3_POSES.idle : mortalLeave.pose}
                    viewAngle="threeQuarter"
                    facing={localSec < 3.45 ? mortalPivot.facing : 1}
                    headYaw={localSec < 2.75 ? -0.35 : mortalPivot.headYaw}
                    x={mortalLeave.x}
                    y={groundY - 12 - mortalLeave.bobOffsetPx}
                    groundY={groundY - 12}
                    scale={1.94}
                    thobePreset="slate"
                    headwear="none"
                    moodPreset="sorrow"
                    rimHighlight="#8CB6F0"
                    timeSec={localSec + 0.5}
                  />
                </g>
              )}

              {/* Hero Believer: Raised Steady Sand Thobe + Crisp Short Stepping Legs -> Illuminated by Sovereign Gold */}
              <SculptedSilhouette
                {...STEADY_RAISED_THOBE_PROPS}
                pose={heroPose}
                viewAngle="threeQuarter"
                facing={1}
                headYaw={sovereignReveal > 0.35 ? -0.14 * sovereignReveal : 0.18}
                x={heroX}
                y={groundY - heroBob}
                groundY={groundY}
                scale={heroScale}
                thobePreset={sovereignReveal > 0.6 ? 'ivory' : 'sand'}
                headwear="taqiyah"
                moodPreset={sovereignReveal > 0.45 ? 'serenity' : 'sorrow'}
                rimHighlight={sovereignReveal > 0.35 ? '#FFF4D2' : '#A8C6EA'}
                innerHeartGlow={0.08 + sovereignReveal * 0.44}
                timeSec={localSec}
              />
            </svg>
          ),
        };
      }}
    />
  );
};
