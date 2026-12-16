import React from 'react';
import {
  CinemaCameraShell,
  SculptedSilhouette,
  V3_POSES,
  applyMicroActing,
  computeBreathSigh,
  computeQuickPunchIn,
  computeV3Joints,
  lerpV3Pose,
  offsetV3Joints,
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
  SunlitSalabahPorchFarSky,
  SunlitSalabahPorchStage,
} from '../components/SceneBackdrops';
import {
  CharacterEmotionAura,
  SculptedRopeKnot,
  SubtleBottomGroundingFade,
  smoothStep,
} from '../components/StoryVisuals';

/**
 * Scene 5 (29.93s – 36.03s · 183f):
 * «السلَبة لما تعملها عقدة ما تتفكش لو أنت بقى بالطبل البلدي! .. قال: كعقدة الحبل.»
 *
 * Comedic Physical Tug-of-War Parable:
 *  - Sun-baked sandstone courtyard with sturdy stone anchor pillar (`x = 248`) holding the braided Salabah rope
 *  - Contemporary Husband grips the right end with both fists and heaves backward in 2 hilarious full-body
 *    tug-of-war bursts (steam puffs, strain tremor, comedic elastic recoil!)
 *  - The Golden Reef Knot does NOT budge — instead it cinches tighter and gleams radiantly as Husband gazes in awe!
 */
export const Scene05TheUnbreakableSalabah: React.FC = () => {
  const sceneStartSec = SABEEL_UQDAT_ALHABL_CONFIG.starts.s5 / SABEEL_UQDAT_ALHABL_CONFIG.fps;

  return (
    <CinemaCameraShell
      sceneIndex={5}
      sceneStartSec={sceneStartSec}
      getRms={getSabeelUqdatAlhablRmsAtTime}
      moodPreset="comedic"
      particleColor="#FFE5A4"
      particleSecondary="#C99660"
      particleCount={24}
      foregroundDustCount={6}
      particleSpeed={0.82}
      filmGrainOpacity={0.048}
      showLightShafts={false}
      renderScene={({ localSec }) => {
        const floorY = 1525;
        const anchorX = 248;
        const ropeY = 1222; // Aligned cleanly with Husband's chest/gripping-hand level!
        const heroScale = 1.96;

        // 1. Two Comedic Tug-of-War Heave Cycles (`0.45s–2.10s` & `2.35s–4.15s`), then stunned release (`4.15s–6.10s`)
        const heave1 =
          smoothStep(localSec, 0.35, 0.85) * (1 - smoothStep(localSec, 1.85, 2.25));
        const heave2 =
          smoothStep(localSec, 2.3, 2.75) * (1 - smoothStep(localSec, 3.85, 4.3));
        const totalPull = Math.min(1, heave1 * 0.82 + heave2 * 1.0);
        const defeatAwe = smoothStep(localSec, 4.15, 4.85);

        // 2. Husband Tug-of-War Pose: BOTH heels planted solidly on the sandstone floor, leaning back pulling the rope!
        const gripReadyPose: V3Pose = {
          ...V3_POSES.idle,
          torsoLean: 6,
          spineCurve: 4,
          headTilt: 4,
          lShoulder: 44,
          lElbow: 30,
          rShoulder: 50,
          rElbow: 26,
          lHip: -14,
          lKnee: -12,
          rHip: 16,
          rKnee: -14,
          pelvisDrop: 4,
          lHandGesture: 'gripProp',
          rHandGesture: 'gripProp',
        };
        const fullTugPose: V3Pose = {
          ...V3_POSES.idle,
          torsoLean: -17, // Bracing firmly backward while keeping head 100% inside safe band!
          spineCurve: -4,
          headTilt: -8,
          lShoulder: 54,
          lElbow: 18,
          rShoulder: 60,
          rElbow: 16,
          // Grounded tug-of-war bracing legs (zero flying rear foot!)
          lHip: -16,
          lKnee: -14,
          rHip: 18,
          rKnee: -14,
          pelvisDrop: 6,
          lHandGesture: 'fist',
          rHandGesture: 'fist',
        };
        const aweAdmirePose: V3Pose = {
          ...V3_POSES.aweLookUp,
          torsoLean: 4,
          spineCurve: 3,
          headTilt: 2,
          lShoulder: 22,
          lElbow: 56,
          rShoulder: 36,
          rElbow: 64,
          lHip: -7,
          lKnee: -4,
          rHip: 9,
          rKnee: -4,
          pelvisDrop: 0,
          lHandGesture: 'openSpread',
          rHandGesture: 'openSpread',
        };

        const pPull = lerpV3Pose(gripReadyPose, fullTugPose, totalPull);
        const basePose = lerpV3Pose(pPull, aweAdmirePose, defeatAwe);
        const tiredSigh = computeBreathSigh(localSec, 4.35, { durationSec: 1.45, strength: 1.1 });
        const heroPose = applyMicroActing(basePose, tiredSigh);

        // Centered cleanly so BOTH head and heels stay 100% inside dual-UI safe band `[176, 904]`!
        const heroX = 708 + totalPull * 22 - defeatAwe * 12;

        // Mathematically compute Husband's exact gripping hand position so the Salabah rope locks 100% into his fists!
        const rawJ = computeV3Joints(heroPose, heroX, 0, heroScale, -1);
        const groundedJ = offsetV3Joints(rawJ, 0, floorY - rawJ.lowestY);
        const gripMidHand = {
          x: (groundedJ.lHand.x + groundedJ.rHand.x) * 0.5,
          y: (groundedJ.lHand.y + groundedJ.rHand.y) * 0.5,
        };
        // Once Husband lets go in awe (`defeatAwe`), the right rope end relaxes smoothly downward onto the knot line
        const relaxedRopeEnd = { x: 645, y: ropeY + 26 };
        const rightEndStage = {
          x: gripMidHand.x + (relaxedRopeEnd.x - gripMidHand.x) * defeatAwe,
          y: gripMidHand.y + (relaxedRopeEnd.y - gripMidHand.y) * defeatAwe,
        };

        // 3. Dynamic Comedic Camera Choreography + Beat Punch-Ins
        const heavePunch1 = computeQuickPunchIn(localSec, {
          atSec: 1.15,
          zoomBoost: 0.08,
          panX: -18,
          panY: -18,
          attackSec: 0.14,
          holdSec: 0.45,
          releaseSec: 0.85,
          vignetteBoost: 0.14,
          microShakePx: 4.0,
        });
        const heavePunch2 = computeQuickPunchIn(localSec, {
          atSec: 2.85,
          zoomBoost: 0.12,
          panX: -24,
          panY: -22,
          attackSec: 0.12,
          holdSec: 0.55,
          releaseSec: 0.9,
          vignetteBoost: 0.2,
          microShakePx: 5.2,
        });
        const settleZoom = smoothStep(localSec, 4.2, 5.8) * 0.06;

        return {
          camera: {
            zoom: 1.12 + settleZoom + heavePunch1.zoomDelta + heavePunch2.zoomDelta,
            panX: -8 + heavePunch1.panXDelta + heavePunch2.panXDelta,
            panY: -86 + heavePunch1.panYDelta + heavePunch2.panYDelta,
            shakeX: heavePunch1.shakeX + heavePunch2.shakeX,
            shakeY: heavePunch1.shakeY + heavePunch2.shakeY,
            hasOwnMotion: true,
          },
          vignetteBoost: Math.max(heavePunch1.vignetteBoost, heavePunch2.vignetteBoost),
          contrastBoost: 0.03 + totalPull * 0.04,
          background: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              <SunlitSalabahPorchFarSky timeSec={localSec} />
            </svg>
          ),
          midground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              <SunlitSalabahPorchStage floorY={floorY} anchorX={anchorX} ropeAnchorY={ropeY} />

              {/* Colossal Braided Salabah Rope Knot anchored solidly to left pillar ring & locked flush to Husband's gripping fists! */}
              <SculptedRopeKnot
                x={448}
                y={ropeY}
                scale={0.96}
                tieProgress={1}
                tensionPull={totalPull}
                radiance={0.35 + totalPull * 0.25 + defeatAwe * 0.55}
                showHeartCore={defeatAwe > 0.3}
                leftLength={158}
                rightEndStage={rightEndStage}
                timeSec={localSec}
              />

              {/* Comedic golden resistance ring pulsing right off the unbudging knot during heave2! */}
              {heave2 > 0.15 && (
                <circle
                  cx={448}
                  cy={ropeY}
                  r={72 + ((localSec * 140) % 78)}
                  fill="none"
                  stroke="#FFE6A2"
                  strokeWidth={3.2}
                  opacity={heave2 * 0.65 * (1 - ((localSec * 140) % 78) / 78)}
                />
              )}

              {/* Husband straining heroically & comically against the unbreakable Salabah knot */}
              <SculptedSilhouette
                {...V10_THOBE_STYLE}
                thobePreset={UQDAT_PALETTES.husband.thobePreset}
                hairColor={UQDAT_PALETTES.husband.hairColor}
                moodPreset="comedic"
                pose={heroPose}
                x={heroX}
                y={floorY}
                groundY={floorY}
                scale={heroScale}
                facing={-1}
                lightSide="top"
                gazeBounceColor={totalPull > 0.4 ? '#FF9A76' : '#FFE4A6'}
                gazeBounceIntensity={0.34 + totalPull * 0.28}
                tremor={totalPull * 1.15}
                timeSec={localSec}
              />

              {/* Comedic Effort / Strain Steam cleanly ABOVE head crown -> Stress Sweat afterward */}
              <CharacterEmotionAura
                x={heroX + 24}
                y={floorY - 498}
                emotion="anger"
                intensity={heave2 * 0.85}
                timeSec={localSec}
                scale={0.92}
              />
              <CharacterEmotionAura
                x={heroX + 8}
                y={floorY - 506}
                emotion="stress"
                intensity={heave1 * 0.8 + defeatAwe * 0.6}
                timeSec={localSec}
                scale={0.95}
              />

              <SubtleBottomGroundingFade floorY={floorY + 14} topColor="#3D2B1D" bottomColor="#160F0A" />
            </svg>
          ),
          foreground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              <ForegroundFramingPiers color="#1B130C" trimColor="#C99D6B" opacity={0.74} />
            </svg>
          ),
        };
      }}
    />
  );
};
