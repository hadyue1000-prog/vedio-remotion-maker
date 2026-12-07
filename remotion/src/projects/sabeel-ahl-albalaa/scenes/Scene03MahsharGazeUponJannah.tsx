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
import {
  MinimalJannahArchPortal,
  MinimalPatientMemoryMedallion,
} from '../components/StoryVisuals';

/**
 * Scene 3 (21.00s – 35.10s | 433f @ 30fps)
 * Spoken: «ثم يدخلون الجنة.. فإذا نظر أهل المحشر إليهم: الجماعة دول إيه ده؟ ده راحوا اتكرموا وخدوا رحمات ودخلوا ع الجنة!
 *          مين دول؟! قالوا: الناس المبتلين اللي كانوا عيانين ومرضانين وحصل لهم...»
 * Pure Visual Expressive Acting (100% ZERO Text):
 * - Spatial Logic & Obstacle Anti-Clipping:
 *   - On the Right (`x = 795`) stands `MinimalJannahArchPortal`, whose doors glide open (`0 -> 1` in first 1.25s)
 *     BEFORE the honored believer in radiant Ivory Thobe walks across its threshold (`obstacle` guard + `computeWalkLocomotion`!).
 *   - On the Left (`x = 205` & `x = 345`), two figures of Ahl Al-Mahshar (`slate` & `midnight` thobes) stand watching:
 *     their heads visibly turn (`headYaw` sweeping smoothly from `0` to `+0.94` right!) following the honored believer in astonishment,
 *     one raising an amazed questioning hand ("مين دول؟!") at `localSec = 8.2s`.
 *   - At `localSec = 10.2s` ("الناس المبتلين اللي كانوا عيانين..."): `MinimalPatientMemoryMedallion` shimmers above the threshold,
 *     transforming the memory of earthly sickness/storm into an 8-point Star of Honor!
 */
export const Scene03MahsharGazeUponJannah: React.FC = () => {
  return (
    <CinemaCameraShell
      sceneIndex={3}
      sceneStartSec={SABEEL_AHL_ALBALAA_CONFIG.starts.s3 / SABEEL_AHL_ALBALAA_CONFIG.fps}
      getRms={getBalaaRmsAtTime}
      moodPreset="serenity"
      bgImage={SABEEL_AHL_ALBALAA_CONFIG.plates.mahsharJannahVista}
      bgImageOpacity={0.86}
      bgImageScale={1.16}
      particleColor="#FFE49C"
      particleSecondary="#8CB6F0"
      particleCount={30}
      particleSpeed={0.95}
      filmGrainOpacity={0.05}
      renderScene={({ localSec }) => {
        const groundY = 1555;
        const gateX = 795;

        // Pattern Interrupt Camera: follows the walk right toward Jannah, punches on "مين دول؟!" (9.37s)
        const cam = computePatternInterruptCamera({
          localSec,
          sceneDurationSec: 14.1,
          baseMove: 'slowZoomIn',
          zoomFrom: 1.0,
          zoomTo: 1.1,
          panXFrom: 22,
          panXTo: -26,
          panYFrom: 8,
          panYTo: -16,
          interruptCadenceSec: 2.55,
          punches: [
            {
              atSec: 2.67, // Global 23.67s: "فإذا نظر أهل المحشر إليهم!"
              zoomBoost: 0.07,
              panX: -12,
              attackSec: 0.18,
              holdSec: 0.45,
              releaseSec: 0.95,
              vignetteBoost: 0.12,
              microShakePx: 1.8,
            },
            {
              atSec: 9.37, // Global 30.37s: "مين دول؟!"
              zoomBoost: 0.1,
              panX: -18,
              panY: -14,
              attackSec: 0.17,
              holdSec: 0.55,
              releaseSec: 1.1,
              vignetteBoost: 0.18,
              microShakePx: 2.4,
            },
          ],
        });

        // 1. Jannah Portal opens smoothly BEFORE honored believer arrives (0.00s -> 1.35s)
        const gateOpen = Easing.out(Easing.cubic)(
          interpolate(localSec, [0.0, 1.35], [0.18, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );

        // 2. Honored Believer walks serenely from center-left (`x = 420`) into the open Jannah Portal (`x = 805`)
        //    with genuine 4.2% vertical bobbing and obstacle anti-clipping guard!
        const honoredScale = 1.86;
        const honoredWalk = computeWalkLocomotion({
          localSec,
          startSec: 0.15,
          endSec: 8.6,
          fromX: 430,
          toX: 805,
          scale: honoredScale,
          bobPercent: 0.042,
          restPose: V3_POSES.sereneRida,
          obstacle: {
            x: gateX - 85,
            halfWidth: 18,
            openProgress: gateOpen,
            clearanceMargin: 36,
          },
        });

        // As honored believer steps inside the radiant Jannah portal (7.6s -> 10.4s), he dissolves softly into golden light
        const enterLightFade =
          1 -
          Easing.inOut(Easing.quad)(
            interpolate(localSec, [8.2, 11.4], [0, 0.52], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
          );

        // 3. Two Ahl Al-Mahshar figures on foreground-left (`x = 185` & `x = 325`):
        //    Clear head-turn choreography (`headYaw` sweeping from `0` straight ahead to `+0.95` screen-right!)
        const mahsharHeadYaw = Easing.inOut(Easing.cubic)(
          interpolate(localSec, [1.6, 3.3], [-0.05, 0.95], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );

        // Mahshar watcher #2 raises an astonished questioning hand on "إيه ده؟ .. مين دول؟!" (4.2s -> 9.8s)
        const amazeGestureT = Easing.inOut(Easing.cubic)(
          interpolate(localSec, [4.2, 5.6], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );
        const watcher1Pose = lerpV3Pose(
          V3_POSES.frontStanding,
          { ...V3_POSES.aweLookUp, headTilt: -6, rShoulder: 34, rElbow: 64 },
          amazeGestureT * 0.75
        );
        const watcher2Pose = lerpV3Pose(
          V3_POSES.frontStanding,
          {
            ...V3_POSES.givingCharity,
            torsoLean: 6,
            headTilt: -8,
            rShoulder: 68,
            rElbow: 36,
            rHandGesture: 'openSpread',
          },
          amazeGestureT
        );

        // 4. Memory Medallion at 10.05s ("قالوا الناس المبتلين اللي كانوا عيانين ومرضانين...")
        const medallionReveal = Easing.out(Easing.cubic)(
          interpolate(localSec, [10.0, 10.9], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );
        const medallionHonorMorph = Easing.inOut(Easing.cubic)(
          interpolate(localSec, [11.9, 13.5], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );

        return {
          camera: cam.camera,
          vignetteBoost: cam.vignetteBoost,
          contrastBoost: cam.contrastBoost,
          midground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>
              {/* Layer 1 (Rear Architecture): Radiant Gate of Jannah on Right */}
              <MinimalJannahArchPortal
                x={gateX}
                groundY={groundY - 22}
                width={272}
                height={570}
                openProgress={gateOpen}
                timeSec={localSec}
              />

              {/* Layer 2 (Honored Afflicted Believer): Walking serenely in glowing Ivory Thobe into Jannah */}
              <g opacity={enterLightFade}>
                {/* Subtle golden crown halo of honor ("اتكرموا وخدوا رحمات") */}
                <circle
                  cx={honoredWalk.x}
                  cy={groundY - 22 - honoredWalk.bobOffsetPx - 445}
                  r={46}
                  fill="none"
                  stroke="#FFE49C"
                  strokeWidth="2"
                  opacity={0.58}
                  strokeDasharray="10 6"
                  strokeDashoffset={-localSec * 24}
                />
                <SculptedSilhouette
                  pose={honoredWalk.pose}
                  viewAngle="threeQuarter"
                  facing={1}
                  x={honoredWalk.x}
                  y={groundY - 22 - honoredWalk.bobOffsetPx}
                  groundY={groundY - 22}
                  scale={honoredScale}
                  thobePreset="ivory"
                  headwear="ghutra"
                  moodPreset="serenity"
                  rimHighlight="#FFFDF2"
                  innerHeartGlow={0.45}
                  timeSec={localSec}
                />
              </g>

              {/* Layer 3 (Ahl Al-Mahshar Watchers on Left): Turning heads unmistakably right (`headYaw = +0.95`) */}
              <SculptedSilhouette
                pose={watcher1Pose}
                viewAngle="threeQuarter"
                facing={1}
                headYaw={mahsharHeadYaw}
                x={178}
                y={groundY + 18}
                groundY={groundY + 18}
                scale={1.92}
                thobePreset="midnight"
                headwear="none"
                moodPreset="sorrow"
                rimHighlight="#A8C6EA"
                timeSec={localSec + 0.7}
              />

              <SculptedSilhouette
                pose={watcher2Pose}
                viewAngle="threeQuarter"
                facing={1}
                headYaw={mahsharHeadYaw}
                x={328}
                y={groundY + 8}
                groundY={groundY + 8}
                scale={1.98}
                thobePreset="slate"
                headwear="taqiyah"
                moodPreset="sorrow"
                rimHighlight="#FFE49C"
                timeSec={localSec}
              />

              {/* Layer 4: Patient Memory Medallion ("الناس المبتلين اللي كانوا عيانين ومرضانين") */}
              <MinimalPatientMemoryMedallion
                x={625}
                y={825}
                scale={1.22}
                revealProgress={medallionReveal}
                honorMorph={medallionHonorMorph}
                timeSec={localSec}
              />
            </svg>
          ),
        };
      }}
    />
  );
};
