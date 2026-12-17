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
import { SheikhSpotlightStage, StorybookForegroundPiers } from '../components/SceneBackdrops';
import {
  SheikhLecternAndReplyScroll,
  SubtleBottomGroundingFade,
  smoothStep,
} from '../components/StoryVisuals';

/**
 * Scene 5 (39.40s – 46.83s · 223f · MCU Suspense Build-Up!):
 * «فأجابه — الشيخ —: وافى كتابك سيدي فقرأتهُ، وعرفتها تلك المطالب كلّها»
 */
export const Scene05SheikhReadsAndPreparesTheBurn: React.FC = () => {
  const sceneStartSec = SABEEL_ABU_AZIZA_CONFIG.starts.s5 / SABEEL_ABU_AZIZA_CONFIG.fps;

  return (
    <CinemaCameraShell
      sceneIndex={5}
      sceneStartSec={sceneStartSec}
      getRms={getAbuAzizaRmsAtTime}
      moodPreset="awe"
      particleCount={24}
      foregroundDustCount={5}
      particleSpeed={0.48}
      filmGrainOpacity={0.04}
      showLightShafts={false}
      renderScene={({ localSec }) => {
        const floorY = 1490;
        const suspenseZoom = smoothStep(localSec, 0.2, 7.1);
        const readyToRoast = smoothStep(localSec, 4.2, 5.4);

        const calmReadPose: V3Pose = {
          ...V3_POSES.holdingBook,
          torsoLean: 8,
          headTilt: 10,
          rShoulder: 44,
          rElbow: 96,
          lShoulder: 38,
          lElbow: 92,
          rHandGesture: 'chinReflect',
          lHandGesture: 'gripProp',
        };
        const knowingVerdictPose: V3Pose = {
          ...V3_POSES.dialogueExplain,
          torsoLean: -4,
          headTilt: -4,
          rShoulder: 62,
          rElbow: 46,
          lShoulder: 34,
          lElbow: 88,
          rHandGesture: 'indexPoint',
          lHandGesture: 'heartRest',
        };

        const nod = computeHeadNod(localSec, 2.6, { durationSec: 1.0, depthDeg: 10 });
        const sheikhPose = applyMicroActing(
          lerpV3Pose(calmReadPose, knowingVerdictPose, readyToRoast),
          nod
        );

        const punchVerdict = computeQuickPunchIn(localSec, {
          atSec: 4.55,
          zoomBoost: 0.06,
          panX: 0,
          panY: -12,
          attackSec: 0.16,
          holdSec: 0.45,
          releaseSec: 0.8,
          vignetteBoost: 0.14,
          microShakePx: 1.0,
        });

        return {
          camera: {
            zoom: 1.05 + suspenseZoom * 0.12 + punchVerdict.zoomDelta,
            panX: punchVerdict.panXDelta,
            panY: -32 - suspenseZoom * 16 + punchVerdict.panYDelta,
            shakeX: punchVerdict.shakeX,
            shakeY: punchVerdict.shakeY,
            hasOwnMotion: true,
          },
          vignetteBoost: Math.max(suspenseZoom * 0.12, punchVerdict.vignetteBoost),
          midground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              <SheikhSpotlightStage floorY={floorY} timeSec={localSec} />

              {/* SHEIKH ABU AZIZA centered in dramatic deadpan calm before the ultimate roast! */}
              <SculptedSilhouette
                {...V10_THOBE_STYLE}
                {...AZIZA_PALETTES.sheikh}
                pose={sheikhPose}
                x={576}
                y={0}
                groundY={floorY}
                scale={1.96}
                facing={-1}
                moodPreset="awe"
                gazeBounceColor="#FFE89E"
                gazeBounceIntensity={0.5}
                emotion={readyToRoast > 0.35 ? 'joy' : 'earnest'}
                emotionIntensity={0.82}
                lightSide="top"
                timeSec={localSec}
              />

              {/* Carved wooden lectern with glowing golden reply scroll right before him */}
              <SheikhLecternAndReplyScroll cx={426} floorY={floorY} timeSec={localSec} />

              <SubtleBottomGroundingFade floorY={floorY} color="#091513" />
            </svg>
          ),
          foreground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              <StorybookForegroundPiers color="#0A1715" />
            </svg>
          ),
          overlay: (
            <>
              <KineticCalloutBanner
                text="وافى كتابُك سيّدي فقرأتُه.."
                subText="فأجابَه الشيخ أبو عزيزة"
                enterSec={0.65}
                exitSec={4.05}
                topPx={246}
                tiltDeg={-1.5}
                tone="emerald"
                fontSize={56}
              />
              <KineticCalloutBanner
                text="وعرفتُها تلك المطالبَ كلَّها!"
                subText="استعدّ للردّ.."
                enterSec={4.25}
                exitSec={7.05}
                topPx={246}
                tiltDeg={1.8}
                tone="gold"
                fontSize={54}
              />
            </>
          ),
        };
      }}
    />
  );
};
