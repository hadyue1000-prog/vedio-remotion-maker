import React from 'react';
import { Easing } from 'remotion';
import {
  ArchitecturalSkylightShaft,
  CinemaCameraShell,
  SculptedOpenMushaf,
  SculptedSilhouette,
  V3_POSES,
  applyMicroActing,
  computeHeadNod,
  computeHeadShake,
  computeQuickPunchIn,
  lerpV3Pose,
  transitionBetweenShots,
  type V3Pose,
} from '../../../shared';
import { V10_THOBE_STYLE, getSabeelHukmAlmusiqaV10RmsAtTime } from '../config';
import {
  ClassicalScholarlyLibraryStage,
  ForegroundArchPiers,
  ScholarlyLibraryFarSky,
} from '../components/SceneBackdrops';
import {
  CarvedTravertinePlinth,
  ShadowedLuteProp,
  SubtleBottomGroundingFade,
  smoothStep,
} from '../components/StoryVisuals';

/**
 * Scene 5 (23.20s – 30.70s · 225f):
 * «قال ابن القيّم رحمه الله: كلُّ من يعرف من أهل العلم، يعلم أن آلات الطرب لا تجوز.»
 *
 * True 2.5D Stage-Lock Architecture:
 *  - `background` (0.32×): Warm golden morning sky glowing behind the pierced Mashrabiya wooden window!
 *  - `midground` (1.00×): Complete library room — plaster arches, walnut bookshelves, Mashrabiya lattice,
 *    diagonal morning sunbeams, travertine floor, woven terracotta rug anchored DIRECTLY beneath the
 *    lectern & both characters' feet (ZERO floating gap!), elevated Mushaf on Rehal, Scholar & Student!
 */
export const Scene05HallOfScholarship: React.FC = () => {
  return (
    <CinemaCameraShell
      sceneIndex={5}
      sceneStartSec={23.2}
      getRms={getSabeelHukmAlmusiqaV10RmsAtTime}
      moodPreset="serenity"
      particleColor="#FFE8A8"
      particleSecondary="#D4A46A"
      particleCount={28}
      foregroundDustCount={8}
      particleSpeed={0.52}
      filmGrainOpacity={0.048}
      showLightShafts={false}
      renderScene={({ localSec, rms }) => {
        const groundY = 1365;
        const heroScale = 1.88;

        const shot = transitionBetweenShots({
          localSec,
          from: { zoom: 1.03, panX: 0, panY: -12, tiltX: 0.1, vignetteBoost: 0.02 },
          to: { zoom: 1.2, panX: 0, panY: -115, tiltX: 0.22, vignetteBoost: 0.08 },
          startSec: 0.5,
          endSec: 5.2,
        });

        const rulingPunch = computeQuickPunchIn(localSec, {
          atSec: 4.93,
          zoomBoost: 0.06,
          panY: -16,
          attackSec: 0.16,
          holdSec: 0.48,
          releaseSec: 1.05,
          vignetteBoost: 0.14,
          microShakePx: 2.0,
        });

        const pageTurn = Easing.inOut(Easing.cubic)(
          Math.max(0, Math.min(1, (localSec - 0.85) / 1.85))
        );

        const verdictBlend = smoothStep(localSec, 4.75, 5.45);
        const luteFadeIn = smoothStep(localSec, 4.2, 4.9);
        const luteDissolve = smoothStep(localSec, 5.45, 6.95);
        const luteOpacity = luteFadeIn * (1 - luteDissolve * 0.85);

        const scholarFirmPose: V3Pose = {
          ...V3_POSES.dialogueExplain,
          torsoLean: 2,
          headTilt: -2,
          rShoulder: 68,
          rElbow: 26,
          rHandGesture: 'palmStop',
          lShoulder: 22,
          lElbow: 74,
          lHandGesture: 'openSpread',
        };
        const scholarBase = lerpV3Pose(V3_POSES.dialogueExplain, scholarFirmPose, verdictBlend);
        const scholarNod = computeHeadNod(localSec, 1.4, { count: 1, durationSec: 0.7, depthDeg: 10 });
        const scholarShake = computeHeadShake(localSec, 5.15, { cycles: 2, durationSec: 0.95, intensity: 0.52 });
        const scholarPose = applyMicroActing(scholarBase, scholarNod, scholarShake);

        const studentNod = computeHeadNod(localSec, 3.55, { count: 2, durationSec: 1.05, depthDeg: 11 });
        const studentPose = applyMicroActing(V3_POSES.dialogueListen, studentNod);

        const lecternX = 540;
        const lecternH = 144;
        const lecternTopY = groundY - lecternH;

        return {
          camera: {
            zoom: Math.max(1.0, (shot.camera.zoom ?? 1.03) + rulingPunch.zoomDelta),
            panX: (shot.camera.panX ?? 0) + rulingPunch.panXDelta,
            panY: (shot.camera.panY ?? 0) + rulingPunch.panYDelta,
            tiltX: shot.camera.tiltX,
            shakeX: rulingPunch.shakeX,
            shakeY: rulingPunch.shakeY,
            hasOwnMotion: true,
          },
          vignetteBoost: Math.max(shot.vignetteBoost, rulingPunch.vignetteBoost),
          contrastBoost: 0.03,
          background: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              <ScholarlyLibraryFarSky />
            </svg>
          ),
          midground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              {/* 1.0x Unified Library Walls, Bookshelves, Mashrabiya Window, Floor & Woven Rug */}
              <ClassicalScholarlyLibraryStage floorY={groundY} timeSec={localSec} rms={rms} />

              <ArchitecturalSkylightShaft
                x={760}
                floorY={groundY}
                topWidth={210}
                bottomWidth={520}
                openProgress={0.82}
                lightColor="#FFE8B0"
                rms={rms}
                timeSec={localSec}
                angleOffsetX={-195}
              />

              {/* Symbolic shadowed lute medallion dissolving above lectern on «لا تجوز» */}
              {luteOpacity > 0.02 && (
                <g opacity={luteOpacity * 0.72} transform={`translate(0, ${(-luteDissolve * 36).toFixed(1)})`}>
                  <ShadowedLuteProp
                    x={lecternX}
                    y={875}
                    scale={0.88}
                    lit={1 - luteDissolve * 0.7}
                    timeSec={localSec}
                  />
                </g>
              )}

              {/* Carved reading plinth resting solidly ON the woven rug */}
              <CarvedTravertinePlinth
                x={lecternX}
                floorY={groundY}
                width={176}
                height={lecternH}
                tone="warm"
              />
              <SculptedOpenMushaf
                x={lecternX}
                y={lecternTopY - 76}
                scale={0.84}
                pageTurn={pageTurn}
                readingDirection="rtl"
                glowIntensity={0.82 + rms * 0.14}
                showStand
                timeSec={localSec}
              />

              {/* Elder Scholar grounded solidly on the woven rug on RIGHT */}
              <SculptedSilhouette
                {...V10_THOBE_STYLE}
                headwear="taqiyah"
                pose={scholarPose}
                viewAngle="threeQuarter"
                facing={-1}
                x={746}
                y={groundY}
                groundY={groundY}
                scale={heroScale}
                thobePreset="sand"
                moodPreset="serenity"
                lightSide="right"
                gazeBounceColor="#FFE8B0"
                gazeBounceIntensity={0.4 + rms * 0.12}
                timeSec={localSec}
              />

              {/* Attentive Student grounded solidly on the woven rug on LEFT */}
              <SculptedSilhouette
                {...V10_THOBE_STYLE}
                pose={studentPose}
                viewAngle="threeQuarter"
                facing={1}
                x={334}
                y={groundY}
                groundY={groundY}
                scale={heroScale * 0.96}
                thobePreset="ivory"
                moodPreset="serenity"
                lightSide="right"
                gazeBounceColor="#FFE6AA"
                gazeBounceIntensity={0.34 + rms * 0.1}
                timeSec={localSec}
              />

              <SubtleBottomGroundingFade floorY={groundY + 14} topColor="#1F1610" bottomColor="#090605" />
            </svg>
          ),
          foreground: <ForegroundArchPiers color="#0E0906" rimColor="#C49A74" opacity={0.64} />,
          foregroundBlurPx: 4,
        };
      }}
    />
  );
};
