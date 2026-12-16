import React from 'react';
import {
  CinemaCameraShell,
  SculptedSilhouette,
  V3_POSES,
  applyMicroActing,
  computeHeadShake,
  computeQuickPunchIn,
  computeWalkLocomotion,
  lerpV3Pose,
  type CharacterEmotionKind,
  type V3Pose,
} from '../../../shared';
import {
  JIBRILA_PALETTES,
  SABEEL_LAW_SAHABA_JIBRILA_CONFIG,
  V10_THOBE_STYLE,
  getLawSahabaJibrilaRmsAtTime,
} from '../config';
import {
  ObservatoryParapetStage,
  StarlitCosmosFarSky,
} from '../components/SceneBackdrops';
import {
  SlanderShardsVsHeavens,
  SubtleBottomGroundingFade,
  smoothStep,
} from '../components/StoryVisuals';

/**
 * Scene 3 (13.40s – 20.93s · 226f):
 * «قالوا بأنَّ له ولداً وصاحبةً / جوراً عليه وبُهتاناً وتضليلا»
 *
 * CLIMAX — NOBLE INDIGNATION & FALLING SLANDER SHARDS (`lowAngleAwe + Quick Punch-In`):
 *  - Vast, pure, untouchable starlit midnight cosmos spans the upper 62% of the frame (ZERO divine figures!).
 *  - 0.00s–3.90s («قالوا بأن له ولداً وصاحبةً»): On the left stone observatory parapet (`x = 264, 354`),
 *    two shadowed heedless slanderers hurl dark jagged slander shards & ash plumes skyward (`SlanderShardsVsHeavens`),
 *    stalling impotently far below the serene crescent and stars.
 *  - 3.90s–7.53s («جوراً عليه وبهتاناً وتضليلا»): Right on `localSec = 4.05s` (global `17.45s`), our Hero
 *    steps forward half a resolute stride RTL (`x: 752 -> 678`), raises his firm palm (`palmStop`) and
 *    shakes his head in noble jealousy for Allah (`computeHeadShake` + **`emotion="indignation"`**).
 *    Every dark slander shard fractures mid-air below the luminous celestial veil and plummets straight
 *    back to the stone floor under real gravity physics (`computeGravityDrop`)!
 */
export const Scene03SlanderVsHeavens: React.FC = () => {
  const sceneStartSec = SABEEL_LAW_SAHABA_JIBRILA_CONFIG.starts.s3 / SABEEL_LAW_SAHABA_JIBRILA_CONFIG.fps;

  return (
    <CinemaCameraShell
      sceneIndex={3}
      sceneStartSec={sceneStartSec}
      getRms={getLawSahabaJibrilaRmsAtTime}
      moodPreset="awe"
      particleCount={32}
      foregroundDustCount={8}
      particleSpeed={0.72}
      filmGrainOpacity={0.048}
      showLightShafts={false}
      renderScene={({ localSec }) => {
        const floorY = 1528;

        // Exact vocal beats (`sceneStartSec = 13.40s`):
        // 0.45s–3.55s (13.85s–16.95s): "قالوا بأن له ولدا وصاحبة" (peaks at 0.93s & 2.20s)
        // 4.05s–7.05s (17.45s–20.45s): "جوراً عليه وبهتانا وتضليلا" (peak indignation at 4.10s–6.50s)
        const shatterAtSec = 4.1;
        const indignationRise = smoothStep(localSec, 3.65, 4.55);
        const slanderCollapse = smoothStep(localSec, 3.85, 4.75);

        // Hero steps firmly half a stride forward RTL into commanding noble stance with crisp breathing room!
        const heroStep = computeWalkLocomotion({
          localSec,
          startSec: 3.15,
          endSec: 4.45,
          fromX: 774,
          toX: 716,
          scale: 2.02,
          bobPercent: 0.032,
          restPose: V3_POSES.aweLookUp,
        });

        const heroWatchPose: V3Pose = {
          ...V3_POSES.aweLookUp,
          torsoLean: -3,
          headTilt: -14,
          lShoulder: 12,
          lElbow: 46,
          rShoulder: 28,
          rElbow: 88,
          lHandGesture: 'relaxed',
          rHandGesture: 'heartRest',
        };
        const heroIndignationPose: V3Pose = {
          ...V3_POSES.pointingHorizon,
          torsoLean: 4,
          spineCurve: 2,
          headTilt: -8,
          rShoulder: 62,
          rElbow: 68,
          lShoulder: 34,
          lElbow: 96,
          rHandGesture: 'palmStop',
          lHandGesture: 'heartRest',
        };

        const basePose = lerpV3Pose(
          localSec < 3.2 ? heroWatchPose : heroStep.pose,
          heroIndignationPose,
          indignationRise
        );
        const shake = computeHeadShake(localSec, 4.55, { cycles: 2, durationSec: 1.25, intensity: 0.62 });
        const heroPose = applyMicroActing(basePose, shake);

        const heroEmotion: CharacterEmotionKind = indignationRise > 0.35 ? 'indignation' : 'surprise';
        const heroEmotionInt =
          indignationRise > 0.35
            ? 0.72 + indignationRise * 0.28
            : smoothStep(localSec, 0.7, 1.8) * 0.78;

        // Two dark slanderers on the left hurling accusations skyward -> shrinking back as shards fall on them!
        const slAThrow: V3Pose = {
          ...V3_POSES.accusingAnger,
          torsoLean: 16,
          headTilt: -22,
          rShoulder: 128 + Math.sin(localSec * 5.6) * 14,
          rElbow: 18,
          rHandGesture: 'indexPoint',
        };
        const slARecoil: V3Pose = {
          ...V3_POSES.shieldingStorm,
          torsoLean: -10,
          headTilt: 16,
          rShoulder: 54,
          rElbow: 94,
          rHandGesture: 'palmStop',
        };
        const slBThrow: V3Pose = {
          ...V3_POSES.accusingAnger,
          torsoLean: 22,
          headTilt: -18,
          rShoulder: 112 + Math.cos(localSec * 4.8) * 12,
          rElbow: 26,
          rHandGesture: 'fist',
        };
        const slBRecoil: V3Pose = {
          ...V3_POSES.heavyTrudge,
          torsoLean: 18,
          headTilt: 22,
        };

        const slAPose = lerpV3Pose(slAThrow, slARecoil, slanderCollapse);
        const slBPose = lerpV3Pose(slBThrow, slBRecoil, slanderCollapse);

        // Low-angle awe sweep + dramatic Quick Punch-In right on «جوراً عليه وبهتاناً وتضليلا»!
        const drift = smoothStep(localSec, 0.0, 7.2);
        const punchClaim = computeQuickPunchIn(localSec, {
          atSec: 0.95,
          zoomBoost: 0.05,
          panX: 16,
          panY: 14,
          attackSec: 0.16,
          holdSec: 0.5,
          releaseSec: 0.9,
          vignetteBoost: 0.12,
          microShakePx: 1.4,
        });
        const punchJooran = computeQuickPunchIn(localSec, {
          atSec: 4.12,
          zoomBoost: 0.075,
          panX: -6,
          panY: -14,
          attackSec: 0.14,
          holdSec: 0.95,
          releaseSec: 1.25,
          vignetteBoost: 0.22,
          microShakePx: 2.2,
        });

        const slARecoilX = 396 - slanderCollapse * 26;
        const slBRecoilX = 312 - slanderCollapse * 12;

        return {
          camera: {
            zoom: 1.03 + drift * 0.06 + punchClaim.zoomDelta + punchJooran.zoomDelta,
            panX: 6 + punchClaim.panXDelta + punchJooran.panXDelta,
            panY: -24 - drift * 22 + punchClaim.panYDelta + punchJooran.panYDelta,
            tiltX: 0.8 - drift * 0.3,
            shakeX: punchClaim.shakeX + punchJooran.shakeX,
            shakeY: punchClaim.shakeY + punchJooran.shakeY,
            hasOwnMotion: true,
          },
          vignetteBoost: Math.max(punchClaim.vignetteBoost, punchJooran.vignetteBoost),
          contrastBoost: 0.05 + indignationRise * 0.05,
          moodTint:
            indignationRise > 0.05
              ? `rgba(242, 116, 73, ${(indignationRise * 0.075).toFixed(3)})`
              : undefined,
          background: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              <StarlitCosmosFarSky timeSec={localSec + 13.4} indignationPeak={indignationRise} />
            </svg>
          ),
          midground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              <ObservatoryParapetStage floorY={floorY} timeSec={localSec + 13.4} />

              {/* Real Physics Parable: Slander Shards hurled skyward -> shattered -> crashing back to earth! */}
              <SlanderShardsVsHeavens
                originX={375}
                floorY={floorY}
                localSec={localSec}
                shatterAtSec={shatterAtSec}
              />

              {/* LEFT SHADOWED SLANDERERS (strictly inside x >= 176 dual-UI safe zone even at peak punch-in!) */}
              <SculptedSilhouette
                {...V10_THOBE_STYLE}
                {...JIBRILA_PALETTES.slandererB}
                pose={slBPose}
                x={slBRecoilX}
                y={0}
                groundY={floorY - 14}
                scale={1.74}
                facing={1}
                depthHaze={0.26}
                depthHazeColor="#0F182B"
                moodPreset="sorrow"
                lightSide="right"
                timeSec={localSec + 0.3}
              />
              <SculptedSilhouette
                {...V10_THOBE_STYLE}
                {...JIBRILA_PALETTES.slandererA}
                pose={slAPose}
                x={slARecoilX}
                y={0}
                groundY={floorY}
                scale={1.82}
                facing={1}
                depthHaze={0.14}
                depthHazeColor="#0F182B"
                moodPreset="sorrow"
                lightSide="right"
                timeSec={localSec}
              />

              {/* RIGHT HERO — Standing tall in blazing noble indignation & reverence for Allah! */}
              <SculptedSilhouette
                {...V10_THOBE_STYLE}
                {...JIBRILA_PALETTES.hero}
                pose={heroPose}
                x={heroStep.x}
                y={-heroStep.bobOffsetPx}
                groundY={floorY}
                scale={2.04}
                facing={-1}
                moodPreset="awe"
                innerHeartGlow={0.45 + indignationRise * 0.4}
                emotion={heroEmotion}
                emotionIntensity={heroEmotionInt}
                tremor={indignationRise * 0.28}
                lightSide="right"
                timeSec={localSec + 0.2}
              />

              <SubtleBottomGroundingFade floorY={floorY} color="#060A13" />
            </svg>
          ),
        };
      }}
    />
  );
};
