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
  SABEEL_ANNAHU_YARAK_CONFIG,
  V9_THOBE_STYLE,
  getAnnahuYarakRmsAtTime,
} from '../config';
import { AudacityWeightDrop, CelestialWitnessBeam } from '../components/StoryVisuals';

/**
 * Scene 1 (0.00s – 8.50s | 265f @ 30fps, +10f transition) — 100% Pure Visual (ZERO Text!)
 * Spoken:
 *  - 0.03–0.95s: «قال عِظني» (peak 0.57s)
 *  - 0.95–4.50s: «قال: لئن كنتَ إذا عصيتَ الله خالياً ظننتَ أنه يراك» (peak 3.43s)
 *  - 4.50–5.65s: Dramatic silence drop (breath pause)
 *  - 5.65–7.90s: «لقد اجترأتَ على أمرٍ عظيم»
 *
 * Choreography:
 * - Mentor & Companion Dialogue inside a soaring travertine limestone sanctuary.
 * - Frame-0 Immediate Action (`startSec = -0.35`): Seeker (`ivory` thobe) walks in from left with short dignified steps,
 *   leaning earnestly toward the Wise Sage (`sand` thobe + `taqiyah`) asking for counsel («عِظني»).
 * - Sage raises his arm pointing skyward (`pointingHorizon` lifted high) as the sacred abstract `CelestialWitnessBeam`
 *   pours from the overhead ceiling oculus right through the sanctuary center (ZERO literal eyes!).
 * - A deceptive small crimson ember floats between them (`2.15s..5.72s`), while the Seeker gazes UP in awareness (`aweLookUp`).
 * - At `5.72s` («لقد اجترأتَ على أمرٍ عظيم» — Quick Punch-In + micro-shake + silence drop): the tiny ember expands into
 *   a heavy dark-obsidian monument weight slamming onto the stone floor with real `computeGravityDrop` damped bounces
 *   and radial floor fractures, causing the Seeker to step back half a pace in stunned reverence!
 */
export const Scene01SageAdmonition: React.FC = () => {
  return (
    <CinemaCameraShell
      sceneIndex={1}
      sceneStartSec={SABEEL_ANNAHU_YARAK_CONFIG.starts.s1 / SABEEL_ANNAHU_YARAK_CONFIG.fps}
      getRms={getAnnahuYarakRmsAtTime}
      moodPreset="serenity"
      bgImage={SABEEL_ANNAHU_YARAK_CONFIG.plates.stoneSanctuary}
      bgImageOpacity={0.92}
      bgImageScale={1.15}
      particleColor="#FFE49C"
      particleSecondary="#E6A47A"
      particleCount={24}
      particleSpeed={0.78}
      filmGrainOpacity={0.048}
      renderScene={({ localSec, rms }) => {
        const groundY = 1560;

        // Pattern Interrupt Camera: steady contemplative push-in + subtle emphasis on "أنه يراك" + sharp punch on "لقد اجترأتَ!"
        const cam = computePatternInterruptCamera({
          localSec,
          sceneDurationSec: 8.5,
          baseMove: 'slowZoomIn',
          zoomFrom: 1.01,
          zoomTo: 1.1,
          panXFrom: -14,
          panXTo: 10,
          panYFrom: 14,
          panYTo: -16,
          interruptCadenceSec: 2.4,
          punches: [
            {
              atSec: 3.35, // "ظننتَ أنه يراك" — subtle upward breath
              zoomBoost: 0.045,
              panY: 18,
              attackSec: 0.18,
              holdSec: 0.4,
              releaseSec: 0.9,
              vignetteBoost: 0.1,
              microShakePx: 1.0,
            },
            {
              atSec: 5.72, // "لقد اجترأتَ على أمرٍ عظيم" — stone weight drop!
              zoomBoost: 0.115,
              panX: 8,
              panY: -12,
              attackSec: 0.15,
              holdSec: 0.55,
              releaseSec: 1.2,
              vignetteBoost: 0.28,
              microShakePx: 3.8,
            },
          ],
        });

        // 1. Seeker (`ivory` thobe, left side): enters immediately on Frame 0 -> gazes up -> recoils half-step on stone impact!
        const seekerEnter = computeWalkLocomotion({
          localSec,
          startSec: -0.35,
          endSec: 1.2,
          fromX: 175,
          toX: 350,
          scale: 1.98,
          bobPercent: 0.035,
          restPose: V3_POSES.dialogueListen,
        });
        const seekerRecoil = computeWalkLocomotion({
          localSec,
          startSec: 6.08,
          endSec: 7.05,
          fromX: 350,
          toX: 278,
          scale: 1.98,
          weary: true,
          bobPercent: 0.032,
          phaseOffset: seekerEnter.walkPhase,
          restPose: V3_POSES.heartTouch,
        });

        const seekerX = localSec < 6.08 ? seekerEnter.x : seekerRecoil.x;
        const seekerBob = localSec < 6.08 ? seekerEnter.bobOffsetPx : seekerRecoil.bobOffsetPx;

        const askT = Easing.out(Easing.cubic)(
          interpolate(localSec, [0.4, 0.95], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );
        const lookUpT = Easing.inOut(Easing.cubic)(
          interpolate(localSec, [2.85, 3.65], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );
        const shockT = Easing.out(Easing.cubic)(
          interpolate(localSec, [5.95, 6.55], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );

        let seekerPose = seekerEnter.pose;
        if (localSec >= 1.2 && localSec < 2.85) {
          const askPose = {
            ...V3_POSES.dialogueListen,
            rShoulder: 38,
            rElbow: 46,
            rHandGesture: 'openSpread' as const,
            headTilt: -4,
          };
          seekerPose = lerpV3Pose(V3_POSES.dialogueListen, askPose, askT);
        } else if (localSec >= 2.85 && localSec < 5.95) {
          seekerPose = lerpV3Pose(V3_POSES.dialogueListen, V3_POSES.aweLookUp, lookUpT * 0.88);
        } else if (localSec >= 5.95 && localSec < 7.05) {
          seekerPose = lerpV3Pose(
            seekerRecoil.pose,
            { ...V3_POSES.heartTouch, headTilt: 14, torsoLean: -6 },
            shockT * 0.72
          );
        } else if (localSec >= 7.05) {
          seekerPose = { ...V3_POSES.heartTouch, headTilt: 16, torsoLean: -4 };
        }

        // 2. Wise Sage (`sand` thobe + `taqiyah`, right side, facing LEFT `-1`)
        const sageRespondT = Easing.inOut(Easing.cubic)(
          interpolate(localSec, [1.05, 1.75], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );
        const sagePointUpT = Easing.inOut(Easing.cubic)(
          interpolate(localSec, [2.25, 3.1], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );
        const sageVerdictT = Easing.out(Easing.cubic)(
          interpolate(localSec, [5.6, 6.2], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );

        const sagePointSky = {
          ...V3_POSES.pointingHorizon,
          rShoulder: 126,
          rElbow: 18,
          headTilt: -14,
        };
        const sageSolemnWarn = {
          ...V3_POSES.dialogueExplain,
          rShoulder: 66,
          rElbow: 28,
          lShoulder: 34,
          lElbow: 52,
          rHandGesture: 'openSpread' as const,
          headTilt: 4,
        };

        let sagePose = lerpV3Pose(V3_POSES.idle, V3_POSES.dialogueExplain, sageRespondT);
        if (localSec >= 2.25 && localSec < 5.6) {
          sagePose = lerpV3Pose(V3_POSES.dialogueExplain, sagePointSky, sagePointUpT);
        } else if (localSec >= 5.6) {
          sagePose = lerpV3Pose(sagePointSky, sageSolemnWarn, sageVerdictT);
        }

        // 3. Sacred Abstract Celestial Zenith Beam descending straight from the real stone oculus!
        const beamIntensity =
          0.32 +
          Easing.out(Easing.cubic)(
            interpolate(localSec, [1.45, 3.2], [0, 0.64], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
          );

        // 4. Crimson ember reveals during "إذا عصيت الله خالياً" -> plunges as heavy stone weight at 5.72s!
        const emberReveal = Easing.out(Easing.cubic)(
          interpolate(localSec, [2.05, 2.75], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );

        // 5. Subtle solemn crimson-espresso grade shift right as "لقد اجترأتَ على أمرٍ عظيم" lands
        const aweShift = Easing.out(Easing.cubic)(
          interpolate(localSec, [5.65, 6.45], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );

        return {
          camera: cam.camera,
          vignetteBoost: cam.vignetteBoost + aweShift * 0.14,
          contrastBoost: cam.contrastBoost + aweShift * 0.05,
          moodTint: aweShift > 0.02 ? `rgba(42, 10, 12, ${(aweShift * 0.24).toFixed(3)})` : undefined,
          midground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>
              {/* Pure Sacred Geometric Zenith Beam (aligned straight down from the real architectural oculus!) */}
              <CelestialWitnessBeam
                cx={540}
                topY={0}
                groundY={groundY}
                topWidth={160}
                bottomWidth={470}
                intensity={beamIntensity}
                tint={aweShift > 0.45 ? 'crimsonGold' : 'gold'}
                showAstrolabe={true}
                astrolabeY={425}
                astrolabeRadius={138}
                rms={rms}
                timeSec={localSec}
              />

              {/* Center-Mid Physics Parable: Small tempting ember -> Crushing heavy weight (`computeGravityDrop`)! */}
              <AudacityWeightDrop
                x={540}
                hoverY={1185}
                groundY={groundY}
                emberReveal={emberReveal}
                dropStartSec={5.72}
                localSec={localSec}
              />

              {/* Seeker / Questioner (Left, Ivory Steady Raised Arabic Thobe, facing RIGHT `+1`) */}
              <SculptedSilhouette
                {...V9_THOBE_STYLE}
                pose={seekerPose}
                viewAngle="threeQuarter"
                facing={1}
                headYaw={localSec >= 2.1 && localSec < 2.85 ? 0.25 : localSec >= 6.0 ? 0.32 : 0}
                x={seekerX}
                y={groundY - seekerBob}
                groundY={groundY}
                scale={1.98}
                thobePreset="ivory"
                headwear="none"
                moodPreset={aweShift > 0.5 ? 'awe' : 'serenity'}
                rimHighlight="#FFF4D2"
                innerHeartGlow={0.22 - aweShift * 0.08}
                timeSec={localSec}
              />

              {/* Wise Sage / Mentor (Right, Sand Steady Raised Arabic Thobe + Taqiyah, facing LEFT `-1`) */}
              <SculptedSilhouette
                {...V9_THOBE_STYLE}
                pose={sagePose}
                viewAngle="threeQuarter"
                facing={-1}
                x={765}
                y={groundY}
                groundY={groundY}
                scale={2.05}
                thobePreset="sand"
                headwear="taqiyah"
                moodPreset={aweShift > 0.5 ? 'awe' : 'serenity'}
                rimHighlight="#FFE8B8"
                innerHeartGlow={0.28}
                timeSec={localSec + 0.6}
              />
            </svg>
          ),
        };
      }}
    />
  );
};
