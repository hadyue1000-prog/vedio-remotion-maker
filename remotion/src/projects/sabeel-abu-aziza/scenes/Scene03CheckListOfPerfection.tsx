import React from 'react';
import {
  CinemaCameraShell,
  KineticCalloutBanner,
  SculptedSilhouette,
  V3_POSES,
  applyMicroActing,
  computeHeadNod,
  computeQuickPunchIn,
  lerpV3Pose,
  type V3Pose,
} from '../../../shared';
import {
  AZIZA_PALETTES,
  SABEEL_ABU_AZIZA_CONFIG,
  V10_THOBE_STYLE,
  getAbuAzizaRmsAtTime,
} from '../config';
import { FantasyChecklistStage, StorybookForegroundPiers } from '../components/SceneBackdrops';
import {
  FantasyChecklistStack,
  SubtleBottomGroundingFade,
  smoothStep,
} from '../components/StoryVisuals';

/**
 * Scene 3 (20.57s – 30.68s · 303f):
 *  - 0.00s–6.50s (global 20.57s–27.07s): «فيها يقول أريد منك حليلةً — زوجة يعني — شقراء معروفٌ لديكم أصلُها»
 *  - 6.50s–10.10s (global 27.07s–30.67s): «وعزيزةً وأريبةً ورزينةً في عقلها» (peak at local 6.73s!)
 */
export const Scene03CheckListOfPerfection: React.FC = () => {
  const sceneStartSec = SABEEL_ABU_AZIZA_CONFIG.starts.s3 / SABEEL_ABU_AZIZA_CONFIG.fps;

  return (
    <CinemaCameraShell
      sceneIndex={3}
      sceneStartSec={sceneStartSec}
      getRms={getAbuAzizaRmsAtTime}
      moodPreset="comedic"
      particleCount={26}
      foregroundDustCount={5}
      particleSpeed={0.68}
      filmGrainOpacity={0.04}
      showLightShafts={false}
      renderScene={({ localSec }) => {
        const floorY = 1490;
        const pileUp = smoothStep(localSec, 5.2, 8.2);

        // Proud bachelor on right (`x = 738`) happily gesturing & checking off all 5 fantasy specs!
        const checkTickPose: V3Pose = {
          ...V3_POSES.dialogueExplain,
          torsoLean: 4,
          headTilt: -4,
          rShoulder: 68 + Math.sin(localSec * 5.2) * 14,
          rElbow: 36,
          lShoulder: 34,
          lElbow: 88,
          rHandGesture: 'indexPoint',
          lHandGesture: 'heartRest',
        };
        const proudExpandPose: V3Pose = {
          ...V3_POSES.radiantRelease,
          torsoLean: -6,
          headTilt: -10,
          rShoulder: 86,
          rElbow: 42,
          lShoulder: 76,
          lElbow: 48,
          rHandGesture: 'openSpread',
          lHandGesture: 'openSpread',
        };

        const bNod = computeHeadNod(localSec, 2.5, { durationSec: 0.9, depthDeg: 9 });
        const bachelorPose = applyMicroActing(
          lerpV3Pose(checkTickPose, proudExpandPose, pileUp),
          bNod
        );

        // Punch-ins on «شقراء» (`local 2.8s`) & «عزيزة وأريبة ورزينة» (global 27.30s = `local 6.73s`!)
        const pBlonde = computeQuickPunchIn(localSec, {
          atSec: 2.85,
          zoomBoost: 0.06,
          panX: 16,
          panY: -8,
          attackSec: 0.14,
          holdSec: 0.4,
          releaseSec: 0.72,
          vignetteBoost: 0.1,
          microShakePx: 1.0,
        });
        const pWisdom = computeQuickPunchIn(localSec, {
          atSec: 6.72,
          zoomBoost: 0.085,
          panX: 14,
          panY: -12,
          attackSec: 0.12,
          holdSec: 0.5,
          releaseSec: 0.85,
          vignetteBoost: 0.16,
          microShakePx: 2.0,
        });

        return {
          camera: {
            zoom: 1.02 + pileUp * 0.05 + pBlonde.zoomDelta + pWisdom.zoomDelta,
            panX: pBlonde.panXDelta + pWisdom.panXDelta,
            panY: -16 + pBlonde.panYDelta + pWisdom.panYDelta,
            shakeX: pBlonde.shakeX + pWisdom.shakeX,
            shakeY: pBlonde.shakeY + pWisdom.shakeY,
            hasOwnMotion: true,
          },
          vignetteBoost: Math.max(pBlonde.vignetteBoost, pWisdom.vignetteBoost),
          midground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              <FantasyChecklistStage floorY={floorY} timeSec={localSec} />

              {/* 5 Popping Fantasy Checklist Cards with Animated Green ✓ Stamps on the Left (`x = 390`)! */}
              <FantasyChecklistStack x={392} localSec={localSec} />

              {/* PROUD DAYDREAMING BACHELOR checking off his impossible 5-star wishlist (`x = 746`) */}
              <SculptedSilhouette
                {...V10_THOBE_STYLE}
                {...AZIZA_PALETTES.bachelor}
                pose={bachelorPose}
                x={746}
                y={0}
                groundY={floorY}
                scale={1.9}
                facing={-1}
                moodPreset="comedic"
                gazeBounceColor="#FFE89C"
                gazeBounceIntensity={0.48}
                emotion={pileUp > 0.35 ? 'joy' : 'earnest'}
                emotionIntensity={0.86}
                lightSide="left"
                timeSec={localSec}
              />

              <SubtleBottomGroundingFade floorY={floorY} color="#0E1424" />
            </svg>
          ),
          foreground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              <StorybookForegroundPiers color="#0E1526" />
            </svg>
          ),
          overlay: (
            <>
              <KineticCalloutBanner
                text="أريد منك حليلةً.. شقراء!"
                subText="المواصفة ١"
                enterSec={0.45}
                exitSec={3.75}
                topPx={246}
                tiltDeg={-2.2}
                tone="gold"
                fontSize={56}
              />
              <KineticCalloutBanner
                text="معروفٌ لديكم أصلُها!"
                subText="المواصفة ٢"
                enterSec={3.95}
                exitSec={6.45}
                topPx={246}
                tiltDeg={2.0}
                tone="emerald"
                fontSize={58}
              />
              <KineticCalloutBanner
                text="عزيزة.. أريبة.. ورزينة العقل!!"
                subText="المواصفات ٣ و ٤ و ٥"
                enterSec={6.6}
                exitSec={9.75}
                topPx={246}
                tiltDeg={-2.4}
                tone="coral"
                fontSize={52}
              />
            </>
          ),
        };
      }}
    />
  );
};
