import React from 'react';
import {
  CinemaCameraShell,
  KineticCalloutBanner,
  SculptedSilhouette,
  V3_POSES,
  applyMicroActing,
  computeQuickPunchIn,
  computeStartleRecoil,
  lerpV3Pose,
  type V3Pose,
} from '../../../shared';
import {
  AZIZA_PALETTES,
  SABEEL_ABU_AZIZA_CONFIG,
  V10_THOBE_STYLE,
  getAbuAzizaRmsAtTime,
} from '../config';
import { GoldVaultAlertStage, StorybookForegroundPiers } from '../components/SceneBackdrops';
import {
  GoldCoinShowerAndSacks,
  PaperKingCrown,
  SlammedFamilyDoorGag,
  SubtleBottomGroundingFade,
  smoothStep,
} from '../components/StoryVisuals';

/**
 * Scene 4 (30.37s – 39.73s · 281f):
 *  - 0.00s–5.20s (global 30.37s–35.57s): «وتكون ذا مالٍ وفيرٍ تعطيه من بعد الزواج لبعلها [ضحك]»
 *  - 5.20s–9.37s (global 35.57s–39.73s): «وتطيعُني دوماً وتهجرُ أهلها!» (peaks at local 5.66s & 7.50s!)
 */
export const Scene04RainingMoneyAndCutOffFamily: React.FC = () => {
  const sceneStartSec = SABEEL_ABU_AZIZA_CONFIG.starts.s4 / SABEEL_ABU_AZIZA_CONFIG.fps;

  return (
    <CinemaCameraShell
      sceneIndex={4}
      sceneStartSec={sceneStartSec}
      getRms={getAbuAzizaRmsAtTime}
      moodPreset="comedic"
      particleCount={24}
      foregroundDustCount={5}
      particleSpeed={0.85}
      filmGrainOpacity={0.04}
      showLightShafts={false}
      renderScene={({ localSec }) => {
        const floorY = 1490;
        const alertShift = smoothStep(localSec, 5.15, 5.75);

        // Bachelor catching raining gold coins -> putting on Paper Toy King Crown commanding obedience!
        const catchMoneyPose: V3Pose = {
          ...V3_POSES.radiantRelease,
          torsoLean: -8,
          headTilt: -16,
          rShoulder: 108 + Math.sin(localSec * 10) * 10,
          rElbow: 36,
          lShoulder: 104 - Math.sin(localSec * 10) * 10,
          lElbow: 38,
          rHandGesture: 'duaCup',
          lHandGesture: 'duaCup',
        };
        const bossyKingPose: V3Pose = {
          ...V3_POSES.accusingAnger,
          torsoLean: 12,
          headTilt: -8,
          rShoulder: 92,
          rElbow: 18,
          lShoulder: 28,
          lElbow: 92,
          rHandGesture: 'indexPoint',
          lHandGesture: 'fist',
        };
        const bachelorPose = lerpV3Pose(catchMoneyPose, bossyKingPose, alertShift);

        // Sheikh Abu Aziza slapping head in disbelief -> flaring up in hilarious outrage on «وتهجر أهلها!»
        const sheikhDisbeliefPose: V3Pose = {
          ...V3_POSES.weepingHandsCover,
          pelvisDrop: 0,
          torsoLean: 6,
          headTilt: 14,
          rShoulder: 86,
          rElbow: 112,
          lShoulder: 82,
          lElbow: 110,
          rHandGesture: 'openSpread',
          lHandGesture: 'openSpread',
        };
        const sheikhOutragePose: V3Pose = {
          ...V3_POSES.startledRecoil,
          torsoLean: -10,
          headTilt: -4,
          rShoulder: 84,
          rElbow: 44,
          lShoulder: 64,
          lElbow: 52,
          rHandGesture: 'palmStop',
          lHandGesture: 'openSpread',
        };

        const sRecoil = computeStartleRecoil(localSec, 5.65, -1, {
          durationSec: 0.75,
          strength: 0.85,
        });
        const sheikhPose = applyMicroActing(
          lerpV3Pose(sheikhDisbeliefPose, sheikhOutragePose, alertShift),
          sRecoil
        );

        // Punch-ins on exact peaks: gold laugh (`local 3.1s`) + «تطيعني دوماً» (`local 5.66s`) + «وتهجر أهلها» (`local 7.50s`)!
        const pGold = computeQuickPunchIn(localSec, {
          atSec: 3.1,
          zoomBoost: 0.065,
          panX: -14,
          panY: -8,
          attackSec: 0.14,
          holdSec: 0.42,
          releaseSec: 0.72,
          vignetteBoost: 0.12,
          microShakePx: 1.4,
        });
        const pObey = computeQuickPunchIn(localSec, {
          atSec: 5.66,
          zoomBoost: 0.09,
          panX: -16,
          panY: -12,
          attackSec: 0.12,
          holdSec: 0.45,
          releaseSec: 0.75,
          vignetteBoost: 0.2,
          microShakePx: 2.8,
        });
        const pDoor = computeQuickPunchIn(localSec, {
          atSec: 7.48,
          zoomBoost: 0.085,
          panX: 18,
          panY: -12,
          attackSec: 0.12,
          holdSec: 0.5,
          releaseSec: 0.8,
          vignetteBoost: 0.22,
          microShakePx: 3.4,
        });

        return {
          camera: {
            zoom: 1.03 + alertShift * 0.04 + pGold.zoomDelta + pObey.zoomDelta + pDoor.zoomDelta,
            panX: pGold.panXDelta + pObey.panXDelta + pDoor.panXDelta,
            panY: -16 + pGold.panYDelta + pObey.panYDelta + pDoor.panYDelta,
            shakeX: pGold.shakeX + pObey.shakeX + pDoor.shakeX,
            shakeY: pGold.shakeY + pObey.shakeY + pDoor.shakeY,
            hasOwnMotion: true,
          },
          vignetteBoost: Math.max(pGold.vignetteBoost, pObey.vignetteBoost, pDoor.vignetteBoost),
          midground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              <GoldVaultAlertStage
                floorY={floorY}
                alertProgress={alertShift}
                timeSec={localSec}
              />

              {/* Raining Gold Coins & Money Bags (`computeGravityDrop`)! */}
              <GoldCoinShowerAndSacks
                localSec={localSec}
                floorY={floorY}
                fadeOut={alertShift}
              />

              {/* Slammed Family House Door with Giant Red "X" Seal («وتهجرُ أهلها!») — 100% inside safe zone */}
              <SlammedFamilyDoorGag
                cx={276}
                floorY={floorY}
                progress={smoothStep(localSec, 6.75, 7.35)}
              />

              {/* SHEIKH ABU AZIZA reacting in disbelief -> comical anger (`x = 456` clear of door!) */}
              <SculptedSilhouette
                {...V10_THOBE_STYLE}
                {...AZIZA_PALETTES.sheikh}
                pose={sheikhPose}
                x={368 + alertShift * 88 + (sRecoil.xOffsetPx ?? 0)}
                y={0}
                groundY={floorY}
                scale={1.86}
                facing={1}
                moodPreset="comedic"
                gazeBounceColor={alertShift > 0.4 ? '#FF8778' : '#FFE48F'}
                gazeBounceIntensity={0.46}
                emotion={alertShift > 0.35 ? 'anger' : 'surprise'}
                emotionIntensity={0.9}
                tremor={alertShift > 0.35 ? 0.55 : 0.15}
                lightSide="right"
                timeSec={localSec}
              />

              {/* SMUG BACHELOR catching gold -> putting on Paper Toy King Crown (`x = 716`) */}
              <SculptedSilhouette
                {...V10_THOBE_STYLE}
                {...AZIZA_PALETTES.bachelor}
                pose={bachelorPose}
                x={716}
                y={0}
                groundY={floorY}
                scale={1.88}
                facing={-1}
                moodPreset="comedic"
                gazeBounceColor={alertShift > 0.4 ? '#FF7F73' : '#FFE894'}
                gazeBounceIntensity={0.48}
                emotion={alertShift > 0.35 ? 'indignation' : 'joy'}
                emotionIntensity={0.86}
                lightSide="left"
                timeSec={localSec}
              />

              {/* Comical Paper King Crown popping onto the bossy bachelor's head! */}
              <PaperKingCrown
                cx={688}
                cy={1012}
                opacity={alertShift}
              />

              <SubtleBottomGroundingFade floorY={floorY} color="#140A0A" />
            </svg>
          ),
          foreground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              <StorybookForegroundPiers color="#160B0B" />
            </svg>
          ),
          overlay: (
            <>
              <KineticCalloutBanner
                text="ذا مالٍ وفير.. تعطيه لبعلها!!"
                subText="أهم شرط طبعاً"
                enterSec={0.45}
                exitSec={5.05}
                topPx={246}
                tiltDeg={2.2}
                tone="gold"
                fontSize={56}
              />
              <KineticCalloutBanner
                text="تطيعُني دوماً.. وتهجرُ أهلها!!"
                subText="وكمان عايز إيه؟!"
                enterSec={5.35}
                exitSec={9.0}
                topPx={246}
                tiltDeg={-2.5}
                tone="crimson"
                fontSize={55}
              />
            </>
          ),
        };
      }}
    />
  );
};
