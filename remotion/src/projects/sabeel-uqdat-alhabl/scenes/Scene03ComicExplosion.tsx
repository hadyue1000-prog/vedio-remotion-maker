import React from 'react';
import {
  CinemaCameraShell,
  SculptedSilhouette,
  V3_POSES,
  applyMicroActing,
  computeHeadShake,
  computeQuickPunchIn,
  computeStartleRecoil,
  computeWalkLocomotion,
  lerpV3Pose,
  type V3Pose,
} from '../../../shared';
import {
  SABEEL_UQDAT_ALHABL_CONFIG,
  UQDAT_PALETTES,
  V10_THOBE_STYLE,
  getSabeelUqdatAlhablRmsAtTime,
} from '../config';
import {
  ForegroundFramingPiers,
  WarmSalonFarSky,
  WarmSalonStage,
} from '../components/SceneBackdrops';
import {
  CharacterEmotionAura,
  ModestWifeSilhouette,
  SubtleBottomGroundingFade,
  smoothStep,
} from '../components/StoryVisuals';

/**
 * Scene 3 (12.90s – 20.97s · 242f):
 * «تفضل لحد ما تفضل بقى: بجد؟ طب بس مش باين! طب بس... لحد ما إيه: أنا بكرهك وبكره اللي وراكي كمان!»
 *
 * Comedic Escalation & Boiling-Point Anger Payoff:
 *  - 0.00s–2.35s: Wife marches playfully closer insisting ("بجد؟") with bouncing doubt curls
 *  - 2.40s–4.35s: Wife dramatically turns away pouting ("طب بس مش باين!"); Husband's calm simmers into coral heat
 *  - 4.45s–8.07s: COMEDIC ANGER EXPLOSION ("أنا بكرهك وبكره اللي وراكي كمان!") — crimson steam puffs, anger bursts,
 *    tremor lunge (`accusingAnger`), Wife leaps back in hilarious `startledRecoil` + `surprise` rays!
 */
export const Scene03ComicExplosion: React.FC = () => {
  const sceneStartSec = SABEEL_UQDAT_ALHABL_CONFIG.starts.s3 / SABEEL_UQDAT_ALHABL_CONFIG.fps;

  return (
    <CinemaCameraShell
      sceneIndex={3}
      sceneStartSec={sceneStartSec}
      getRms={getSabeelUqdatAlhablRmsAtTime}
      moodPreset="comedic"
      particleCount={28}
      foregroundDustCount={8}
      particleSpeed={0.9}
      filmGrainOpacity={0.052}
      showLightShafts={false}
      renderScene={({ localSec }) => {
        const floorY = 1525;
        const husbandScale = 2.02;
        const wifeScale = 1.88;

        // 1. Wife steps playfully closer during "تفضل لحد ما تفضل بقى: بجد؟"
        const wifeAdvance = computeWalkLocomotion({
          localSec,
          startSec: 0.05,
          endSec: 1.65,
          fromX: 350,
          toX: 468,
          scale: wifeScale,
          bobPercent: 0.036,
          restPose: V3_POSES.dialogueExplain,
        });

        const nagBegad = smoothStep(localSec, 1.35, 1.85); // global ~14.25s ("بجد؟")
        const poutMeshBayen = smoothStep(localSec, 2.4, 2.95); // global ~15.30s ("طب بس مش باين!")
        const simmerHeat = smoothStep(localSec, 2.7, 4.4);
        const explodeAnger = smoothStep(localSec, 4.42, 4.82); // global ~17.32s ("أنا بكرهك...")
        const angerPeak = smoothStep(localSec, 5.2, 5.85); // global ~18.10s–18.87s ("وبكره اللي وراكي كمان!")

        // 2. Wife Poses: Persistent poking -> dramatic pouting turn-away -> hilarious startled leap back!
        const wifeNagPose: V3Pose = {
          ...V3_POSES.dialogueExplain,
          torsoLean: 16,
          headTilt: -10,
          lShoulder: 36,
          lElbow: 74,
          rShoulder: 82 + Math.sin(localSec * 12) * 8,
          rElbow: 36,
          lHandGesture: 'beckon',
          rHandGesture: 'indexPoint',
        };
        const wifePoutPose: V3Pose = {
          ...V3_POSES.dismissiveWave,
          torsoLean: -6,
          spineCurve: 2,
          headTilt: -12,
          headYaw: -0.82, // Turns chin dramatically away in comedic pout!
          lShoulder: 28,
          lElbow: 108,
          rShoulder: 34,
          rElbow: 112,
          lHandGesture: 'fist',
          rHandGesture: 'palmStop',
        };
        const wifeShockPose: V3Pose = {
          ...V3_POSES.startledRecoil,
          torsoLean: -13,
          headTilt: -9,
          headYaw: 0.2,
          lShoulder: 52,
          lElbow: 88,
          rShoulder: 62,
          rElbow: 84,
          lHandGesture: 'palmStop',
          rHandGesture: 'palmStop',
        };

        const wp1 = lerpV3Pose(wifeAdvance.pose, wifeNagPose, nagBegad);
        const wp2 = lerpV3Pose(wp1, wifePoutPose, poutMeshBayen);
        const wifeBase = lerpV3Pose(wp2, wifeShockPose, explodeAnger);
        const wifeShockRecoil = computeStartleRecoil(localSec, 4.48, 1, {
          durationSec: 1.15,
          strength: 1.1,
        });
        const wifePose = applyMicroActing(wifeBase, wifeShockRecoil);
        // Jumps backward cleanly while staying 100% inside the dual-UI safe band (`x >= 352`)!
        const wifeX = wifeAdvance.x - explodeAnger * 92 + (wifeShockRecoil.xOffsetPx ?? 0);

        // 3. Husband Poses: Patient listener -> simmering tense fists -> COMEDIC ANGER EXPLOSION (both feet firmly planted!)
        const husbPatientPose: V3Pose = {
          ...V3_POSES.dialogueListen,
          torsoLean: -2,
          headTilt: 5,
          lShoulder: 16,
          lElbow: 52,
          rShoulder: 24,
          rElbow: 64,
          lHandGesture: 'openSpread',
          rHandGesture: 'heartRest',
        };
        const husbSimmerPose: V3Pose = {
          ...V3_POSES.trappedPush,
          torsoLean: 8,
          spineCurve: 7,
          headTilt: 8,
          lShoulder: 14,
          lElbow: 102,
          rShoulder: 22,
          rElbow: 108,
          lHandGesture: 'fist',
          rHandGesture: 'fist',
        };
        const husbExplodePose: V3Pose = {
          ...V3_POSES.accusingAnger,
          torsoLean: 20,
          spineCurve: 6,
          headTilt: -8,
          lShoulder: 96 + Math.sin(localSec * 18) * 12,
          lElbow: 36,
          rShoulder: 112 + Math.cos(localSec * 18) * 14,
          rElbow: 26,
          // Grounded wide bracing stance so BOTH heels stay planted solidly on the floor!
          lHip: -13,
          lKnee: -10,
          rHip: 16,
          rKnee: -12,
          pelvisDrop: 3,
          lHandGesture: 'openSpread',
          rHandGesture: 'fist',
        };

        const hp1 = lerpV3Pose(husbPatientPose, husbSimmerPose, simmerHeat);
        const husbBase = lerpV3Pose(hp1, husbExplodePose, explodeAnger);
        const husbShake = computeHeadShake(localSec, 3.1, { cycles: 2, durationSec: 0.9, intensity: 0.55 });
        const husbPose = applyMicroActing(husbBase, husbShake);
        const husbX = 710 - explodeAnger * 26;

        // 4. Camera Choreography with Snappy Comedic Anger Punch-Ins
        const angerHeat = clampVal(simmerHeat * 0.42 + explodeAnger * 0.58);
        const push1 = smoothStep(localSec, 0.0, 4.2);

        const poutPunch = computeQuickPunchIn(localSec, {
          atSec: 2.75,
          zoomBoost: 0.08,
          panX: 34,
          panY: -22,
          attackSec: 0.14,
          holdSec: 0.45,
          releaseSec: 0.85,
          vignetteBoost: 0.12,
          microShakePx: 2.2,
        });
        const explodePunch1 = computeQuickPunchIn(localSec, {
          atSec: 4.5,
          zoomBoost: 0.14,
          panX: -22,
          panY: -36,
          attackSec: 0.12,
          holdSec: 0.72,
          releaseSec: 1.2,
          vignetteBoost: 0.24,
          microShakePx: 5.5,
        });
        const explodePunch2 = computeQuickPunchIn(localSec, {
          atSec: 5.85,
          zoomBoost: 0.12,
          panX: -12,
          panY: -28,
          attackSec: 0.12,
          holdSec: 0.65,
          releaseSec: 1.25,
          vignetteBoost: 0.26,
          microShakePx: 6.2,
        });

        return {
          camera: {
            zoom: 1.15 + push1 * 0.08 + poutPunch.zoomDelta + explodePunch1.zoomDelta + explodePunch2.zoomDelta,
            panX: -6 + poutPunch.panXDelta + explodePunch1.panXDelta + explodePunch2.panXDelta,
            panY: -108 - push1 * 28 + poutPunch.panYDelta + explodePunch1.panYDelta + explodePunch2.panYDelta,
            shakeX: poutPunch.shakeX + explodePunch1.shakeX + explodePunch2.shakeX,
            shakeY: poutPunch.shakeY + explodePunch1.shakeY + explodePunch2.shakeY,
            hasOwnMotion: true,
          },
          vignetteBoost: Math.max(poutPunch.vignetteBoost, explodePunch1.vignetteBoost, explodePunch2.vignetteBoost),
          contrastBoost: 0.03 + angerHeat * 0.07,
          moodTint:
            angerHeat > 0.05
              ? `rgba(148, 32, 26, ${(angerHeat * 0.16).toFixed(3)})`
              : undefined,
          background: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              <WarmSalonFarSky timeSec={localSec + 12.9} angerHeat={angerHeat} />
            </svg>
          ),
          midground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              <WarmSalonStage
                floorY={floorY}
                timeSec={localSec + 12.9}
                angerHeat={angerHeat}
                showCoffeeTable={false}
              />

              {/* Wife (Left): Insistent nagging -> comedic pout -> startled jump! */}
              <ModestWifeSilhouette
                pose={wifePose}
                x={wifeX}
                y={floorY - wifeAdvance.bobOffsetPx}
                groundY={floorY}
                scale={wifeScale}
                facing={1}
                moodPreset="comedic"
                gazeBounceColor={explodeAnger > 0.3 ? '#FF8B73' : '#F4CA7C'}
                gazeBounceIntensity={0.38 + explodeAnger * 0.25}
                tremor={explodeAnger * 0.5}
                timeSec={localSec + 12.9}
              />

              {/* Husband (Right): Boiling over into hilarious crimson comedic rage! */}
              <SculptedSilhouette
                {...V10_THOBE_STYLE}
                thobePreset={UQDAT_PALETTES.husband.thobePreset}
                hairColor={UQDAT_PALETTES.husband.hairColor}
                moodPreset={explodeAnger > 0.35 ? 'awe' : 'comedic'}
                pose={husbPose}
                x={husbX}
                y={floorY}
                groundY={floorY}
                scale={husbandScale}
                facing={-1}
                lightSide="top"
                gazeBounceColor={angerHeat > 0.25 ? '#FF5247' : '#FFDFA8'}
                gazeBounceIntensity={0.34 + angerHeat * 0.5}
                tremor={simmerHeat * 0.55 + explodeAnger * 1.15 + angerPeak * 0.45}
                timeSec={localSec + 12.9}
              />

              {/* Expressive Emotion Auras lifted cleanly ABOVE head crowns (zero face/hijab overlap!) */}
              <CharacterEmotionAura
                x={wifeX + 20}
                y={floorY - 486}
                emotion="doubt"
                intensity={(1 - explodeAnger) * (0.65 + poutMeshBayen * 0.35)}
                timeSec={localSec}
                scale={0.94}
              />
              <CharacterEmotionAura
                x={wifeX + 8}
                y={floorY - 498}
                emotion="surprise"
                intensity={explodeAnger}
                timeSec={localSec}
                scale={1.04}
              />
              <CharacterEmotionAura
                x={husbX - 10}
                y={floorY - 510}
                emotion="stress"
                intensity={simmerHeat * (1 - explodeAnger)}
                timeSec={localSec}
                scale={0.94}
              />
              <CharacterEmotionAura
                x={husbX - 36}
                y={floorY - 518}
                emotion="anger"
                intensity={explodeAnger}
                timeSec={localSec}
                scale={1.12}
              />

              <SubtleBottomGroundingFade floorY={floorY + 14} />
            </svg>
          ),
          foreground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              <ForegroundFramingPiers color="#160D09" trimColor="#B26B56" opacity={0.78} />
            </svg>
          ),
        };
      }}
    />
  );
};

function clampVal(v: number): number {
  return Math.max(0, Math.min(1, v));
}
