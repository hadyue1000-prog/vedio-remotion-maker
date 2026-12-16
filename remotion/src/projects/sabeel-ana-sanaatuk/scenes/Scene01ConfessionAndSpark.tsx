import React from 'react';
import {
  CinemaCameraShell,
  LivingPulsingHeart,
  STUDIO_DEFAULTS,
  SculptedSilhouette,
  V3_POSES,
  applyMicroActing,
  computeGravityDrop,
  computeHeadNod,
  computeHeadShake,
  computeQuickPunchIn,
  computeStartleRecoil,
  computeWalkLocomotion,
  lerpV3Pose,
  type V3Pose,
} from '../../../shared';
import { V10_THOBE_STYLE, getSabeelAnaSanaatukRmsAtTime } from '../config';
import {
  ForegroundArchPiers,
  PenitenceChamberStage,
  PenitenceFarSky,
} from '../components/SceneBackdrops';
import {
  BurdenStoneWeight,
  DesireSmokeTendril,
  SubtleBottomGroundingFade,
  smoothStep,
} from '../components/StoryVisuals';

/**
 * Scene 1 (0.00s – 6.13s · 184f):
 * «والله العظيم أنا عارف إني أنا مجرم.. بس ما عصيتك إلا بشهوةٍ سرت في نفسي»
 *
 * 4-Act Expressive Choreography (True 2.5D Stage-Lock · ZERO text · ZERO raster):
 *  1. Instant Frame-0 weary RTL walk under heavy dark guilt stone (`0.00s – 1.35s`)
 *  2. Stone drops to floor (`computeGravityDrop`) as hero folds into faceless `weepingHandsCover` confession (`1.35s – 3.15s`)
 *  3. Sinuous crimson-indigo `DesireSmokeTendril` creeps from left into chest `LivingPulsingHeart` (`3.15s – 4.35s`)
 *  4. Startled recoil + `palmStop` + head-shake refusal on vocal peak `4.40s` (`4.35s – 6.13s`)
 */
export const Scene01ConfessionAndSpark: React.FC = () => {
  const rtl = STUDIO_DEFAULTS.rtlVisualFlow;

  return (
    <CinemaCameraShell
      sceneIndex={1}
      sceneStartSec={0}
      getRms={getSabeelAnaSanaatukRmsAtTime}
      moodPreset="sorrow"
      particleCount={26}
      foregroundDustCount={8}
      particleSpeed={0.68}
      filmGrainOpacity={0.055}
      showLightShafts={false}
      renderScene={({ localSec, rms }) => {
        const floorY = 1522;
        const heroScale = 1.98;

        // 1. Frame-0 instant weary RTL walk (already moving on Frame 0!)
        const walk = computeWalkLocomotion({
          localSec,
          startSec: -0.35,
          endSec: 1.35,
          fromX: rtl.entryX, // 780
          toX: 642,
          scale: heroScale,
          weary: true,
          bobPercent: 0.04,
          restPose: V3_POSES.carryingHeavyBurden,
        });

        // 2. Emotional phase blends
        const confessBlend = smoothStep(localSec, 1.32, 1.92);
        const sparkTendrilP = smoothStep(localSec, 3.15, 4.42);
        const riseHeartBlend = smoothStep(localSec, 3.18, 3.72);
        const recoilBlend = smoothStep(localSec, 4.32, 4.72);
        const sparkGlow = smoothStep(localSec, 3.4, 4.55);

        // 3. Guilt burden stone resting snugly on bowed upper shoulders, then dropped on honest confession!
        const stoneDrop = computeGravityDrop({
          localSec,
          startSec: 1.38,
          durationSec: 0.44,
          x: walk.x + 26,
          driftX: 44,
          startY: floorY - 368,
          groundY: floorY - 22,
          bounces: 2,
          restitution: 0.28,
        });
        const stoneX = stoneDrop.isActive ? stoneDrop.x : walk.x + 22;
        const stoneY = stoneDrop.isActive ? stoneDrop.y : floorY - 372 - walk.bobOffsetPx;
        const stoneOpacity = 1 - smoothStep(localSec, 2.35, 3.1);

        // 4. Layered faceless micro-acting poses
        const confessPose: V3Pose = {
          ...V3_POSES.weepingHandsCover,
          torsoLean: 22,
          headTilt: 26,
          lHip: -6,
          rHip: 8,
        };
        const chestGuardPose: V3Pose = {
          ...V3_POSES.heartTouch,
          torsoLean: 6,
          headTilt: 8,
          lShoulder: 28,
          lElbow: 96,
          lHandGesture: 'heartRest',
          rShoulder: 36,
          rElbow: 108,
          rHandGesture: 'heartRest',
        };
        const recoilPose: V3Pose = {
          ...V3_POSES.startledRecoil,
          torsoLean: -9,
          headTilt: -6,
          lHip: -10,
          rHip: 12,
          lHandGesture: 'palmStop',
          rHandGesture: 'palmStop',
        };

        const p1 = lerpV3Pose(walk.pose, confessPose, confessBlend);
        const p2 = lerpV3Pose(p1, chestGuardPose, riseHeartBlend);
        const basePose = lerpV3Pose(p2, recoilPose, recoilBlend);

        const confessNod = computeHeadNod(localSec, 1.62, {
          count: 2,
          durationSec: 1.15,
          depthDeg: 11,
        });
        const sparkRecoil = computeStartleRecoil(localSec, 4.38, -1, {
          durationSec: 0.78,
          strength: 1.05,
        });
        const sparkShake = computeHeadShake(localSec, 4.65, {
          cycles: 2,
          durationSec: 0.95,
          intensity: 0.52,
        });
        const heroPose = applyMicroActing(basePose, confessNod, sparkRecoil, sparkShake);
        const heroX = walk.x + (sparkRecoil.xOffsetPx ?? 0);

        // 5. Dynamic Pattern-Interrupt Camera Choreography (never static > 2.2s!)
        const push1 = smoothStep(localSec, 0.0, 2.8);
        const push2 = smoothStep(localSec, 3.1, 5.4);
        const baseZoom = 1.08 + push1 * 0.1 + push2 * 0.09;
        const basePanX = -18 * (1 - push1) - push2 * 18;
        const basePanY = -98 - push1 * 48 - push2 * 34;

        const oathPunch = computeQuickPunchIn(localSec, {
          atSec: 0.37,
          zoomBoost: 0.05,
          panY: -12,
          attackSec: 0.15,
          holdSec: 0.28,
          releaseSec: 0.72,
          vignetteBoost: 0.1,
          microShakePx: 2.0,
        });
        const confessionPunch = computeQuickPunchIn(localSec, {
          atSec: 1.57,
          zoomBoost: 0.07,
          panX: -14,
          panY: -18,
          attackSec: 0.16,
          holdSec: 0.4,
          releaseSec: 0.85,
          vignetteBoost: 0.14,
          microShakePx: 2.4,
        });
        const sparkPunch = computeQuickPunchIn(localSec, {
          atSec: 4.4,
          zoomBoost: 0.12,
          panX: -18,
          panY: -26,
          attackSec: 0.14,
          holdSec: 0.55,
          releaseSec: 1.1,
          vignetteBoost: 0.24,
          microShakePx: 4.2,
        });

        const heartOpacity = smoothStep(localSec, 3.25, 3.72);
        const chestHeartX = heroX - 10;
        const chestHeartY = floorY - 356;

        return {
          camera: {
            zoom: Math.max(
              1.0,
              baseZoom + oathPunch.zoomDelta + confessionPunch.zoomDelta + sparkPunch.zoomDelta
            ),
            panX: basePanX + oathPunch.panXDelta + confessionPunch.panXDelta + sparkPunch.panXDelta,
            panY: basePanY + oathPunch.panYDelta + confessionPunch.panYDelta + sparkPunch.panYDelta,
            shakeX: oathPunch.shakeX + confessionPunch.shakeX + sparkPunch.shakeX,
            shakeY: oathPunch.shakeY + confessionPunch.shakeY + sparkPunch.shakeY,
            hasOwnMotion: true,
          },
          vignetteBoost: Math.max(
            oathPunch.vignetteBoost,
            confessionPunch.vignetteBoost,
            sparkPunch.vignetteBoost
          ),
          contrastBoost: 0.04 + sparkGlow * 0.05,
          moodTint:
            sparkGlow > 0.05
              ? `rgba(74, 18, 28, ${(sparkGlow * 0.16).toFixed(3)})`
              : undefined,
          background: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              <PenitenceFarSky timeSec={localSec} />
            </svg>
          ),
          midground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              {/* 1.0x Stage-Locked Chamber Architecture */}
              <PenitenceChamberStage floorY={floorY} sparkGlow={sparkGlow} timeSec={localSec} />
              <SubtleBottomGroundingFade
                floorY={floorY + 12}
                topColor="#10131D"
                bottomColor="#05060A"
                opacity={0.78}
              />

              {/* Heavy Dark Guilt Stone carried then dropped on confession */}
              <BurdenStoneWeight x={stoneX} y={stoneY} opacity={stoneOpacity} scale={1.06} />

              {/* Creeping Impulse/Desire Smoke Tendril snaking organically from left archway toward chest */}
              <DesireSmokeTendril
                fromX={245}
                fromY={1175}
                toX={chestHeartX}
                toY={chestHeartY}
                progress={sparkTendrilP}
                timeSec={localSec}
              />

              {/* Faceless Hero in Steady Raised Arabic Thobe */}
              <SculptedSilhouette
                {...V10_THOBE_STYLE}
                thobePreset="sand"
                moodPreset="sorrow"
                pose={heroPose}
                x={heroX}
                y={floorY}
                groundY={floorY}
                scale={heroScale}
                facing={-1}
                lightSide="left"
                gazeBounceColor={sparkGlow > 0.3 ? '#FF7B73' : '#9EC5F8'}
                gazeBounceIntensity={0.34 + sparkGlow * 0.24 + rms * 0.1}
                tremor={confessBlend * (1 - riseHeartBlend) * 0.24 + recoilBlend * 0.28}
                innerHeartGlow={heartOpacity * 0.45}
                timeSec={localSec}
              />

              {/* Living Pulsing Heart igniting anxiously as impulse strikes */}
              {heartOpacity > 0.02 && (
                <g opacity={heartOpacity}>
                  <LivingPulsingHeart
                    x={chestHeartX}
                    y={chestHeartY}
                    scale={0.42}
                    state={localSec >= 4.35 ? 'wounded' : 'anxious'}
                    bpm={localSec >= 4.35 ? 114 : 98}
                    vitality={0.75 + rms * 0.2}
                    timeSec={localSec}
                  />
                </g>
              )}
            </svg>
          ),
          foreground: <ForegroundArchPiers color="#070910" rimColor="#5E78A8" opacity={0.68} />,
        };
      }}
    />
  );
};
