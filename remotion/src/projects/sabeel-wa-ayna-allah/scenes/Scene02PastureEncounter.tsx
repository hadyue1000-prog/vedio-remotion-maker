import React from 'react';
import {
  CinemaCameraShell,
  SculptedSilhouette,
  V3_POSES,
  applyMicroActing,
  computeHeadNod,
  computeHeadShake,
  computeQuickPunchIn,
  computeWalkLocomotion,
  lerpV3Pose,
  type V3Pose,
} from '../../../shared';
import {
  AYNA_ALLAH_PALETTES,
  SABEEL_WA_AYNA_ALLAH_CONFIG,
  V10_THOBE_STYLE,
  getSabeelWaAynaAllahRmsAtTime,
} from '../config';
import {
  DesertForegroundFraming,
  DesertPastureFarSky,
  DesertPastureStage,
} from '../components/SceneBackdrops';
import {
  SculptedSheepFlock,
  ShepherdWoodenStaff,
  SubtleBottomGroundingFade,
  smoothStep,
} from '../components/StoryVisuals';

/**
 * Scene 2 (9.00s – 17.80s · 264f):
 * «لما عدّى سيدنا عبد الله بن عمر على الغلام، ولقى عنده غنم، قال له: ادّيني غنماية. قال له: مش بتاعتي، أنا شغال عند صاحبها.»
 *
 * Sunlit Arabian Pasture Encounter:
 *  - 0.00s–3.10s: Dignified Abdullah ibn Umar (Sand Thobe + draped white Ghutra) walks RTL (`x=835 -> 678`)
 *    into the golden pasture where the 17-year-old Shepherd Boy watches over his grazing sheep flock.
 *  - 3.10s–5.20s: Ibn Umar gestures warmly toward a sheep ("ادّيني غنماية") with calm testing demeanor.
 *  - 5.20s–8.80s: Shepherd shakes head firmly (`computeHeadShake`), lifts protective `palmStop` + hand over heart,
 *    glowing with honest **`emotion="earnest"`** ("مش بتاعتي، أنا شغال عند صاحبها")!
 */
export const Scene02PastureEncounter: React.FC = () => {
  const sceneStartSec = SABEEL_WA_AYNA_ALLAH_CONFIG.starts.s2 / SABEEL_WA_AYNA_ALLAH_CONFIG.fps;

  return (
    <CinemaCameraShell
      sceneIndex={2}
      sceneStartSec={sceneStartSec}
      getRms={getSabeelWaAynaAllahRmsAtTime}
      moodPreset="comedic"
      particleCount={22}
      foregroundDustCount={8}
      particleSpeed={0.7}
      filmGrainOpacity={0.048}
      showLightShafts={false}
      renderScene={({ localSec }) => {
        const floorY = 1525;
        const ibnUmarScale = 2.04;
        const boyScale = 1.88;

        // 1. Ibn Umar walks calmly RTL from right into the pasture
        const ibnWalk = computeWalkLocomotion({
          localSec,
          startSec: -0.2,
          endSec: 2.85,
          fromX: 840,
          toX: 682,
          scale: ibnUmarScale,
          bobPercent: 0.035,
          restPose: V3_POSES.idle,
        });

        const askSheep = smoothStep(localSec, 2.95, 3.75); // ~12.0s "ادّيني غنماية"
        const boyRefuse = smoothStep(localSec, 5.1, 5.75); // ~14.1s "مش بتاعتي، أنا شغال عند صاحبها"

        // Ibn Umar Poses: Walks in -> extends warm asking gesture toward grazing sheep -> listens attentively
        const ibnAskPose: V3Pose = {
          ...V3_POSES.dialogueExplain,
          torsoLean: 8,
          headTilt: 4,
          lShoulder: 18,
          lElbow: 54,
          rShoulder: 68,
          rElbow: 26,
          lHandGesture: 'relaxed',
          rHandGesture: 'beckon',
        };
        const ibnListenPose: V3Pose = {
          ...V3_POSES.dialogueListen,
          torsoLean: 3,
          headTilt: 2,
          lShoulder: 12,
          lElbow: 46,
          rShoulder: 20,
          rElbow: 64,
          lHandGesture: 'relaxed',
          rHandGesture: 'chinReflect',
        };
        const i1 = lerpV3Pose(ibnWalk.pose, ibnAskPose, askSheep);
        const ibnNod = computeHeadNod(localSec, 6.2, { count: 1, durationSec: 0.8, depthDeg: 9 });
        const ibnPose = applyMicroActing(lerpV3Pose(i1, ibnListenPose, smoothStep(localSec, 5.4, 6.3)), ibnNod);

        // Shepherd Boy Poses: Calm shepherd resting hand on staff -> attentive turn -> firm earnest refusal!
        const boyCalmPose: V3Pose = {
          ...V3_POSES.idle,
          torsoLean: 2,
          headTilt: -2,
          lShoulder: 20,
          lElbow: 44,
          rShoulder: 32,
          rElbow: 60,
          lHandGesture: 'gripProp',
          rHandGesture: 'relaxed',
        };
        const boyRefusePose: V3Pose = {
          ...V3_POSES.heartTouch,
          torsoLean: -2,
          spineCurve: 2,
          headTilt: -4,
          lShoulder: 68,
          lElbow: 38,
          rShoulder: 34,
          rElbow: 108,
          lHandGesture: 'palmStop',
          rHandGesture: 'heartRest',
        };
        const boyShake = computeHeadShake(localSec, 5.2, { cycles: 2, durationSec: 1.05, intensity: 0.62 });
        const boyBase = lerpV3Pose(boyCalmPose, boyRefusePose, boyRefuse);
        const boyPose = applyMicroActing(boyBase, boyShake);
        const boyX = 392;

        // Camera: Wide pasture establishing -> gentle mediumTwoShot + punch-ins on "غنماية" & "مش بتاعتي"
        const pushIn = smoothStep(localSec, 0.2, 8.5);
        const askPunch = computeQuickPunchIn(localSec, {
          atSec: 3.45,
          zoomBoost: 0.08,
          panX: -28,
          panY: -22,
          attackSec: 0.16,
          holdSec: 0.55,
          releaseSec: 1.1,
          vignetteBoost: 0.1,
          microShakePx: 1.4,
        });
        const refusePunch = computeQuickPunchIn(localSec, {
          atSec: 5.45,
          zoomBoost: 0.11,
          panX: 38,
          panY: -32,
          attackSec: 0.14,
          holdSec: 0.72,
          releaseSec: 1.25,
          vignetteBoost: 0.14,
          microShakePx: 2.0,
        });

        return {
          camera: {
            zoom: 1.04 + pushIn * 0.14 + askPunch.zoomDelta + refusePunch.zoomDelta,
            panX: 4 + askPunch.panXDelta + refusePunch.panXDelta,
            panY: -72 - pushIn * 44 + askPunch.panYDelta + refusePunch.panYDelta,
            shakeX: askPunch.shakeX + refusePunch.shakeX,
            shakeY: askPunch.shakeY + refusePunch.shakeY,
            hasOwnMotion: true,
          },
          vignetteBoost: Math.max(askPunch.vignetteBoost, refusePunch.vignetteBoost),
          background: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              <DesertPastureFarSky timeSec={localSec + 9.0} timeOfDay="afternoon" />
            </svg>
          ),
          midground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              <DesertPastureStage
                floorY={floorY}
                timeSec={localSec + 9.0}
                timeOfDay="afternoon"
                acaciaSide="right"
                showSandstoneRidge={true}
              />

              {/* Living Grazing Sheep Flock anchored directly on pasture floor */}
              <SculptedSheepFlock floorY={floorY} timeSec={localSec + 9.0} tint="cream" />

              {/* Shepherd's Wooden Staff resting cleanly beside the boy */}
              <ShepherdWoodenStaff
                x={boyX - 58}
                bottomY={floorY - 4}
                height={308}
                tiltDeg={-9}
              />

              {/* Young Shepherd Boy (Left, facing right — honest Amanah & `earnest` emotion!) */}
              <SculptedSilhouette
                {...V10_THOBE_STYLE}
                thobePreset={AYNA_ALLAH_PALETTES.shepherd.thobePreset}
                hairColor={AYNA_ALLAH_PALETTES.shepherd.hairColor}
                moodPreset="comedic"
                pose={boyPose}
                x={boyX}
                y={floorY}
                groundY={floorY}
                scale={boyScale}
                facing={1}
                gazeBounceColor="#FFE4A4"
                gazeBounceIntensity={0.34 + boyRefuse * 0.22}
                emotion="earnest"
                emotionIntensity={boyRefuse * 0.92}
                timeSec={localSec + 9.0}
              />

              {/* Abdullah ibn Umar (Right, facing left — noble sand thobe + white ghutra) */}
              <SculptedSilhouette
                {...V10_THOBE_STYLE}
                thobePreset={AYNA_ALLAH_PALETTES.ibnUmar.thobePreset}
                headwear={AYNA_ALLAH_PALETTES.ibnUmar.headwear}
                collarAccent={AYNA_ALLAH_PALETTES.ibnUmar.collarAccent}
                hairColor={AYNA_ALLAH_PALETTES.ibnUmar.hairColor}
                moodPreset="comedic"
                pose={ibnPose}
                x={ibnWalk.x}
                y={floorY - ibnWalk.bobOffsetPx}
                groundY={floorY}
                scale={ibnUmarScale}
                facing={-1}
                gazeBounceColor="#FFDF9E"
                gazeBounceIntensity={0.32}
                timeSec={localSec + 9.0}
              />

              <SubtleBottomGroundingFade floorY={floorY + 16} />
            </svg>
          ),
          foreground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              <DesertForegroundFraming color="#1D130B" accentColor="#C69862" opacity={0.74} />
            </svg>
          ),
        };
      }}
    />
  );
};
