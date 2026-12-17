import React from 'react';
import {
  CinemaCameraShell,
  KineticCalloutBanner,
  PropGroundShadow,
  SculptedSilhouette,
  V3_POSES,
  applyMicroActing,
  computeGravityDrop,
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
import { KnockoutComedyStage, StorybookForegroundPiers } from '../components/SceneBackdrops';
import {
  BrassSpyglassProp,
  ComicConfettiBurst,
  SubtleBottomGroundingFade,
  smoothStep,
} from '../components/StoryVisuals';

/**
 * Scene 6 (46.50s – 55.20s · 261f):
 *  - 0.00s–2.45s (global 46.50s–48.95s): «لو كنتُ أقدرُ أن أرى ما تشتهي…»
 *  - 2.45s–7.40s (global 48.95s–53.90s): «طلّقتُ أمَّ عزيزةٍ وأخذتُها!! [انفجار ضحك الجمهور!]»
 *  - 7.70s–8.70s (global 54.20s–55.20s): Calm upper dome open for Luminous-Float Sabeel Outro!
 */
export const Scene06DivorceUmmAzizaKnockout: React.FC = () => {
  const sceneStartSec = SABEEL_ABU_AZIZA_CONFIG.starts.s6 / SABEEL_ABU_AZIZA_CONFIG.fps;

  return (
    <CinemaCameraShell
      sceneIndex={6}
      sceneStartSec={sceneStartSec}
      getRms={getAbuAzizaRmsAtTime}
      moodPreset="comedic"
      particleCount={30}
      foregroundDustCount={6}
      particleSpeed={0.8}
      filmGrainOpacity={0.04}
      showLightShafts={false}
      renderScene={({ localSec }) => {
        const floorY = 1490;
        const punchStartSec = 2.45; // global 48.95s right on "طلّقت أم عزيزة وأخذتها!!"
        const burst = smoothStep(localSec, punchStartSec, punchStartSec + 0.45);
        const outroClear = smoothStep(localSec, 7.25, 7.72);

        // Sheikh Abu Aziza peering through giant brass spyglass right at eye level -> throwing hands UP!
        const searchSpyglassPose: V3Pose = {
          ...V3_POSES.pointingHorizon,
          torsoLean: 12,
          headTilt: -4,
          rShoulder: 98,
          rElbow: 52,
          lShoulder: 90,
          lElbow: 58,
          rHandGesture: 'gripProp',
          lHandGesture: 'gripProp',
        };
        const knockoutTriumphPose: V3Pose = {
          ...V3_POSES.radiantRelease,
          torsoLean: -10,
          spineCurve: -6,
          headTilt: -14,
          rShoulder: 124 + Math.sin(localSec * 9) * 8,
          rElbow: 30,
          lShoulder: 118 - Math.sin(localSec * 9) * 8,
          lElbow: 34,
          rHandGesture: 'openSpread',
          lHandGesture: 'openSpread',
        };
        const sheikhPose = lerpV3Pose(searchSpyglassPose, knockoutTriumphPose, burst);

        // Bachelor stunned flying backward -> kneeling clutching head laughing/defeated!
        const bachelorListenPose: V3Pose = {
          ...V3_POSES.dialogueListen,
          torsoLean: 8,
          headTilt: 4,
          rShoulder: 32,
          rElbow: 88,
          lShoulder: 28,
          lElbow: 82,
          rHandGesture: 'relaxed',
          lHandGesture: 'heartRest',
        };
        const bachelorKnockoutKneel: V3Pose = {
          ...V3_POSES.burdenedKneel,
          torsoLean: 16 + Math.sin(localSec * 14) * 3,
          spineCurve: 14,
          headTilt: 24,
          rShoulder: 78,
          rElbow: 116,
          lShoulder: 74,
          lElbow: 114,
          rHandGesture: 'openSpread',
          lHandGesture: 'openSpread',
        };

        const bRecoil = computeStartleRecoil(localSec, punchStartSec + 0.08, 1, {
          durationSec: 0.85,
          strength: 0.95,
        });
        const bachelorPose = applyMicroActing(
          lerpV3Pose(bachelorListenPose, bachelorKnockoutKneel, smoothStep(localSec, punchStartSec + 0.35, punchStartSec + 1.1)),
          bRecoil
        );

        // Brass spyglass held right at eye level -> drops cleanly with real gravity bounce on punchline!
        const spyDrop = computeGravityDrop({
          localSec,
          startSec: punchStartSec,
          durationSec: 0.48,
          x: 416,
          driftX: 32,
          startY: 1036,
          groundY: floorY - 16,
          restitution: 0.36,
          bounces: 2,
          initialRotationDeg: -6,
          restRotationDeg: 4,
        });
        const spyDropped = localSec >= punchStartSec;
        const spyX = spyDropped ? spyDrop.x : 416;
        const spyY = spyDropped ? spyDrop.y : 1036 + Math.sin(localSec * 5) * 5;
        const spyRot = spyDropped ? spyDrop.rotationDeg : -6 + Math.sin(localSec * 4.5) * 8;

        // Nuclear comedy punch-in on «طلّقت أم عزيزة وأخذتها!!»
        const punchNuclear = computeQuickPunchIn(localSec, {
          atSec: punchStartSec + 0.1,
          zoomBoost: 0.105,
          panX: 12,
          panY: -14,
          attackSec: 0.12,
          holdSec: 0.65,
          releaseSec: 1.1,
          vignetteBoost: 0.18,
          microShakePx: 4.0,
        });

        return {
          camera: {
            zoom: 1.03 + burst * 0.04 * (1 - outroClear) + punchNuclear.zoomDelta,
            panX: punchNuclear.panXDelta,
            panY: -16 + punchNuclear.panYDelta,
            shakeX: punchNuclear.shakeX,
            shakeY: punchNuclear.shakeY,
            hasOwnMotion: true,
          },
          vignetteBoost: punchNuclear.vignetteBoost,
          midground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              <KnockoutComedyStage
                floorY={floorY}
                burstProgress={burst}
                outroClear={outroClear}
                timeSec={localSec}
              />

              {/* Celebratory Comic Confetti exploding right on the punchline! */}
              <ComicConfettiBurst
                cx={465}
                cy={980}
                localSec={localSec}
                burstStartSec={punchStartSec}
                outroClear={outroClear}
              />

              {/* Fallen spyglass contact shadow */}
              {spyDropped && (
                <PropGroundShadow cx={spyX + 52} cy={floorY + 2} rx={68} ry={10} opacity={0.44} />
              )}

              {/* SHEIKH ABU AZIZA delivering the all-time legendary knockout (`x = 376`)! */}
              <SculptedSilhouette
                {...V10_THOBE_STYLE}
                {...AZIZA_PALETTES.sheikh}
                pose={sheikhPose}
                x={376}
                y={0}
                groundY={floorY}
                scale={1.92}
                facing={1}
                moodPreset="comedic"
                gazeBounceColor="#FFE89C"
                gazeBounceIntensity={0.52}
                emotion={burst > 0.25 ? 'joy' : 'doubt'}
                emotionIntensity={0.92 * (1 - outroClear * 0.65)}
                lightSide="top"
                timeSec={localSec}
              />

              {/* Oversized Brass Spyglass scanning -> dropping onto the floor */}
              <BrassSpyglassProp
                x={spyX}
                y={spyY}
                rotateDeg={spyRot}
                scale={0.94}
              />

              {/* SHOCKED BACHELOR knocked right to his knees laughing in defeat (`x = 732`)! */}
              <SculptedSilhouette
                {...V10_THOBE_STYLE}
                {...AZIZA_PALETTES.bachelor}
                pose={bachelorPose}
                x={732 + (bRecoil.xOffsetPx ?? 0)}
                y={0}
                groundY={floorY}
                scale={1.88}
                facing={-1}
                moodPreset="comedic"
                gazeBounceColor="#FF9A76"
                gazeBounceIntensity={0.48}
                emotion={burst > 0.35 ? 'surprise' : 'earnest'}
                emotionIntensity={0.9 * (1 - outroClear * 0.65)}
                tremor={burst > 0.35 ? 0.52 * (1 - outroClear) : 0}
                lightSide="left"
                timeSec={localSec}
              />

              <SubtleBottomGroundingFade floorY={floorY} color="#0D0C14" />
            </svg>
          ),
          foreground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              <StorybookForegroundPiers color="#0E111D" />
            </svg>
          ),
          overlay: (
            <>
              <KineticCalloutBanner
                text="لو كنتُ أقدرُ أن أرى ما تشتهي.."
                subText="المفاجأة.."
                enterSec={0.2}
                exitSec={2.35}
                topPx={246}
                tiltDeg={-2.0}
                tone="aqua"
                fontSize={52}
              />
              {/* Exits cleanly at local 7.25s (global 53.75s) BEFORE Outro enters at 54.20s! */}
              <KineticCalloutBanner
                text="طلّقتُ أمَّ عزيزةٍ وأخذتُها!!"
                subText="الضربة القاضية"
                enterSec={2.48}
                exitSec={7.25}
                topPx={246}
                tiltDeg={2.5}
                tone="crimson"
                fontSize={56}
              />
            </>
          ),
        };
      }}
    />
  );
};
