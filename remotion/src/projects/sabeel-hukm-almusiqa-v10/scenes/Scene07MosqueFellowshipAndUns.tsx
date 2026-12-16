import React from 'react';
import {
  CinemaCameraShell,
  GlowingSmartphone,
  SculptedSilhouette,
  V3_POSES,
  applyMicroActing,
  computeDepthWalk,
  computeHeadNod,
  computeQuickPunchIn,
  computeStartleRecoil,
  lerpV3Pose,
  type V3Pose,
} from '../../../shared';
import { V10_THOBE_STYLE, getSabeelHukmAlmusiqaV10RmsAtTime } from '../config';
import {
  ForegroundArchPiers,
  GoldenMosqueFarSunsetSky,
  GoldenMosqueHallStage,
} from '../components/SceneBackdrops';
import {
  SubtleBottomGroundingFade,
  WaterGlassProp,
  smoothStep,
} from '../components/StoryVisuals';

/**
 * Scene 7 (41.20s – 52.73s · 346f):
 * [وقفة صمت تتخللها نغمة هاتف مفاجئة داخل المسجد → ضحك عفوي دافئ → «درسُ أُنس النهارده!» → ضحك دافئ + خاتمة 1.00s]
 *
 * True 2.5D Stage-Lock Architecture:
 *  - `background` (0.32×): Golden-hour sunset sky & distant courtyard dome/minaret shining LIVE through
 *    the open pointed mosque archway (`evenodd` architectural cutout — genuine exterior 2.5D depth!).
 *  - `midground` (1.00×): Calm sandstone mosque vault, feathered arch-clipped sunbeams (ZERO hard top cutoff
 *    below «سبيل» Outro emblem!), flanking columns, woven mosque carpet locked DIRECTLY beneath the 4 seated
 *    study-circle men, face-down buzzing phone, and rippling glass of water!
 */
export const Scene07MosqueFellowshipAndUns: React.FC = () => {
  return (
    <CinemaCameraShell
      sceneIndex={7}
      sceneStartSec={41.2}
      getRms={getSabeelHukmAlmusiqaV10RmsAtTime}
      moodPreset="comedic"
      particleColor="#FFE8AE"
      particleSecondary="#E6B26B"
      particleCount={28}
      foregroundDustCount={8}
      particleSpeed={0.5}
      filmGrainOpacity={0.045}
      showLightShafts={false}
      renderScene={({ localSec, rms }) => {
        const groundY = 1368;

        const isBuzzing = localSec >= 0.42 && localSec <= 1.98;
        const buzzEnv = isBuzzing
          ? smoothStep(localSec, 0.42, 0.56) * (1 - smoothStep(localSec, 1.82, 1.98))
          : 0;
        const phoneSilenceTap = smoothStep(localSec, 1.55, 2.25);

        const revealCircle = smoothStep(localSec, 2.35, 5.5);
        const unsWarmth = smoothStep(localSec, 6.75, 8.2);
        const outroLift = smoothStep(localSec, 8.8, 11.2);

        // Beat A close-up (`1.24x`) smoothly eases out to full warm mosque study circle (`1.03x`) + calm Outro vault!
        const baseZoom = 1.24 - revealCircle * 0.21 + outroLift * 0.02;
        const basePanX = 34 * (1 - revealCircle);
        const basePanY = -126 * (1 - revealCircle) - 16 * revealCircle + outroLift * 36;

        const buzzSurprise = computeQuickPunchIn(localSec, {
          atSec: 0.52,
          zoomBoost: 0.05,
          panY: -8,
          attackSec: 0.14,
          holdSec: 0.25,
          releaseSec: 0.75,
          vignetteBoost: 0.1,
          microShakePx: 2.0,
        });
        const unsPunch = computeQuickPunchIn(localSec, {
          atSec: 6.82,
          zoomBoost: 0.05,
          panY: -8,
          attackSec: 0.18,
          holdSec: 0.45,
          releaseSec: 1.15,
          vignetteBoost: 0.06,
          microShakePx: 1.2,
        });

        const phoneBuzzX = Math.sin(localSec * 68) * 3.8 * buzzEnv;
        const phoneBuzzY = Math.cos(localSec * 54) * 1.4 * buzzEnv;
        const phonePulse = buzzEnv * (0.45 + 0.55 * Math.pow(Math.sin(localSec * 7.5), 2));
        const phoneX = 508 - phoneSilenceTap * 56 + phoneBuzzX;
        const phoneY = groundY - 8 + phoneBuzzY;

        const tapPhonePose: V3Pose = {
          ...V3_POSES.tashahhudKneel,
          torsoLean: 24,
          headTilt: 28,
          rShoulder: 54,
          rElbow: 24,
          rHandGesture: 'floorFlat',
          lShoulder: 10,
          lElbow: 26,
        };
        const tapWindow = smoothStep(localSec, 1.15, 1.65) * (1 - smoothStep(localSec, 2.15, 2.75));
        const chuckleBob = revealCircle * Math.sin(localSec * 9.2) * (1.2 + rms * 3.8);
        const ownerStartle = computeStartleRecoil(localSec, 0.58, 1, { durationSec: 0.65, strength: 0.85 });
        const ownerBase = lerpV3Pose(V3_POSES.tashahhudKneel, tapPhonePose, tapWindow);
        const ownerPose = applyMicroActing(
          {
            ...ownerBase,
            headTilt: ownerBase.headTilt + chuckleBob * 0.8,
            torsoLean: ownerBase.torsoLean + chuckleBob * 0.45,
          },
          ownerStartle
        );

        const sheikhOpenPose: V3Pose = {
          ...V3_POSES.seatedContemplation,
          torsoLean: 4,
          headTilt: -6,
          rShoulder: 46,
          rElbow: 58,
          rHandGesture: 'openSpread',
          lShoulder: 36,
          lElbow: 64,
          lHandGesture: 'openSpread',
        };
        const sheikhBase = lerpV3Pose(V3_POSES.seatedContemplation, sheikhOpenPose, unsWarmth);
        const sheikhNod = computeHeadNod(localSec, 6.85, { count: 2, durationSec: 1.25, depthDeg: 9 });
        const sheikhPose = applyMicroActing(
          {
            ...sheikhBase,
            headTilt: sheikhBase.headTilt + chuckleBob * 0.6,
          },
          sheikhNod
        );

        const companionLeftPose: V3Pose = {
          ...V3_POSES.tashahhudKneel,
          torsoLean: 10 + chuckleBob * 0.55,
          headTilt: 8 + chuckleBob * 0.9,
          headYaw: 0.25,
        };
        const companionMidPose: V3Pose = {
          ...V3_POSES.seatedContemplation,
          torsoLean: 7 - chuckleBob * 0.45,
          headTilt: 4 + chuckleBob * 0.8,
          headYaw: -0.2,
        };

        const courtyardWalker = computeDepthWalk({
          localSec,
          startSec: 2.8,
          endSec: 11.4,
          fromX: 548,
          toX: 526,
          fromGroundY: 1326,
          toGroundY: 1264,
          fromScale: 0.72,
          toScale: 0.52,
          direction: 'away',
          stepsPerSec: 1.75,
          restPose: V3_POSES.handsBehindBackWalk,
        });

        return {
          camera: {
            zoom: Math.max(1.0, baseZoom + buzzSurprise.zoomDelta + unsPunch.zoomDelta),
            panX: basePanX + buzzSurprise.panXDelta + unsPunch.panXDelta,
            panY: basePanY + buzzSurprise.panYDelta + unsPunch.panYDelta,
            shakeX: buzzSurprise.shakeX + unsPunch.shakeX,
            shakeY: buzzSurprise.shakeY + unsPunch.shakeY,
            hasOwnMotion: true,
          },
          vignetteBoost: Math.max(buzzSurprise.vignetteBoost, unsPunch.vignetteBoost),
          contrastBoost: 0.02 + unsWarmth * 0.03,
          moodTint:
            unsWarmth > 0.02
              ? `rgba(255, 224, 152, ${(unsWarmth * 0.08).toFixed(3)})`
              : undefined,
          background: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              {/* 0.32x Deep Golden-Hour Sunset Sky & Courtyard Dome visible THROUGH the open mosque arch! */}
              <GoldenMosqueFarSunsetSky warmthBoost={unsWarmth} rms={rms} />
            </svg>
          ),
          midground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              {/* 1.0x Unified Sandstone Mosque Vault, Open Arch Cutout, Arch-Clipped Sunbeams & Woven Carpet */}
              <GoldenMosqueHallStage
                floorY={groundY}
                warmthBoost={unsWarmth}
                timeSec={localSec}
                rms={rms}
              />

              {/* Distant peaceful 2.5D depth-walking worshipper inside the sunlit courtyard */}
              <SculptedSilhouette
                {...V10_THOBE_STYLE}
                headCueMode="lightPlane"
                pose={courtyardWalker.pose}
                viewAngle="back"
                depthWalkPhase={courtyardWalker.depthWalkPhase}
                depthWalkBlend={courtyardWalker.depthWalkBlend}
                depthHaze={0.44}
                x={courtyardWalker.x}
                y={courtyardWalker.groundY}
                groundY={courtyardWalker.groundY}
                scale={courtyardWalker.scale}
                thobePreset="ivory"
                moodPreset="hope"
                opacity={0.55 * revealCircle}
                showFootContactAO={false}
                timeSec={localSec}
              />

              {/* Study Circle Member 1 (far left inside safe zone, charcoal thobe) */}
              <SculptedSilhouette
                {...V10_THOBE_STYLE}
                pose={companionLeftPose}
                viewAngle="threeQuarter"
                facing={1}
                x={252}
                y={groundY - 10}
                groundY={groundY - 10}
                scale={1.54}
                thobePreset="charcoal"
                moodPreset="comedic"
                lightSide="top"
                gazeBounceColor="#FFE4A4"
                gazeBounceIntensity={0.32}
                timeSec={localSec}
              />

              {/* Study Circle Member 3 (center-right attendee, ivory thobe) */}
              <SculptedSilhouette
                {...V10_THOBE_STYLE}
                pose={companionMidPose}
                viewAngle="threeQuarter"
                facing={-1}
                x={622}
                y={groundY - 14}
                groundY={groundY - 14}
                scale={1.5}
                thobePreset="ivory"
                moodPreset="comedic"
                lightSide="top"
                gazeBounceColor="#FFE4A4"
                gazeBounceIntensity={0.34}
                timeSec={localSec}
              />

              {/* Study Circle Member 2 (slate thobe, seated solidly on carpet beside buzzing phone) */}
              <SculptedSilhouette
                {...V10_THOBE_STYLE}
                pose={ownerPose}
                viewAngle="side"
                facing={1}
                x={396 + (ownerStartle.xOffsetPx ?? 0) * 0.5}
                y={groundY}
                groundY={groundY}
                scale={1.66}
                thobePreset="slate"
                moodPreset="comedic"
                lightSide="right"
                gazeBounceColor={buzzEnv > 0.1 ? '#FFD98A' : '#FFE4A4'}
                gazeBounceIntensity={0.38}
                timeSec={localSec}
              />

              {/* Sheikh / Mentor seated on RIGHT (sand thobe + taqiyah, cleanly inside dual safe zone!) */}
              <SculptedSilhouette
                {...V10_THOBE_STYLE}
                headwear="taqiyah"
                pose={sheikhPose}
                viewAngle="threeQuarter"
                facing={-1}
                x={768}
                y={groundY}
                groundY={groundY}
                scale={1.72}
                thobePreset="sand"
                moodPreset="comedic"
                lightSide="left"
                gazeBounceColor="#FFE8B0"
                gazeBounceIntensity={0.44 + unsWarmth * 0.16}
                timeSec={localSec}
              />

              {/* Face-down smartphone lying solidly on the mosque carpet */}
              <GlowingSmartphone
                x={phoneX}
                y={phoneY}
                scale={0.86}
                placement="tabletopFaceDown"
                screenGlow={phonePulse}
                screenColor="#FFD98A"
                dir="rtl"
                timeSec={localSec}
              />

              {/* Clear glass cup of still water resting on the mosque carpet */}
              <WaterGlassProp
                x={574}
                y={groundY - 4}
                scale={1.08}
                rippleIntensity={buzzEnv}
                timeSec={localSec}
              />

              <SubtleBottomGroundingFade floorY={groundY + 14} topColor="#221912" bottomColor="#090605" />
            </svg>
          ),
          foreground: <ForegroundArchPiers color="#0B0806" rimColor="#C49A74" opacity={0.62} />,
          foregroundBlurPx: 4,
        };
      }}
    />
  );
};
