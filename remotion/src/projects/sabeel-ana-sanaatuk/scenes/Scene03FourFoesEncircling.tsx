import React from 'react';
import {
  CinemaCameraShell,
  SculptedSilhouette,
  V3_POSES,
  WorldlyIllusionsToDust,
  applyMicroActing,
  computeQuickPunchIn,
  computeStartleRecoil,
  lerpV3Pose,
  type V3Pose,
} from '../../../shared';
import { V10_THOBE_STYLE, getSabeelAnaSanaatukRmsAtTime } from '../config';
import {
  ForegroundArchPiers,
  FourFoesStormCourtyardStage,
  FourFoesStormFarSky,
} from '../components/SceneBackdrops';
import {
  HawaWindVortex,
  ObsidianTemptationDarts,
  SubtleBottomGroundingFade,
  smoothStep,
} from '../components/StoryVisuals';

/**
 * Scene 3 (10.30s – 13.67s · 101f):
 * «وإنما نفسٌ جاهلة، وشيطانٌ، ودنيا، وهوى»
 *
 * High-Energy 4-Beat Visual Parable Montage inside ONE seamless swirling storm courtyard:
 *  - Beat 1 (`0.00s – 0.90s`, peak `0.37s` «نفسٌ جاهلة»): Translucent twin-shadow Inner Nafs (`lightPlane`)
 *    leans close behind hero's right shoulder whispering temptation; hero whips head right!
 *  - Beat 2 (`0.72s – 1.75s`, peak `1.60s` «وشيطانٌ»): Obsidian ballistic darts streak in from left shadows;
 *    hero whips head left and raises tight shielding stance!
 *  - Beat 3 (`1.45s – 2.55s` «ودنيا»): Gilded `WorldlyIllusionsToDust` rises & crumbles into blowing sand!
 *  - Beat 4 (`2.12s – 3.37s`, peak `2.87s` «وهوى»): `HawaWindVortex` whips around hero straining in `trappedPush`!
 */
export const Scene03FourFoesEncircling: React.FC = () => {
  return (
    <CinemaCameraShell
      sceneIndex={3}
      sceneStartSec={10.3}
      getRms={getSabeelAnaSanaatukRmsAtTime}
      moodPreset="awe"
      particleCount={36}
      foregroundDustCount={12}
      particleSpeed={1.35}
      filmGrainOpacity={0.06}
      showLightShafts={false}
      renderScene={({ localSec, rms }) => {
        const floorY = 1522;
        const heroScale = 1.96;
        const heroCenterX = 535;

        // Four rapid foe intensities synchronized with the 4 spoken nouns!
        const nafsFadeIn = smoothStep(localSec, 0.0, 0.34);
        const nafsFadeOut = 1 - smoothStep(localSec, 1.35, 1.9);
        const nafsOpacity = nafsFadeIn * nafsFadeOut * 0.66;
        const nafsX = 746 - smoothStep(localSec, 0.0, 0.55) * 44;

        const braceBlend = smoothStep(localSec, 0.72, 1.08);
        const dunyaBlend = smoothStep(localSec, 1.18, 2.55);
        const dunyaOpacity = smoothStep(localSec, 1.1, 1.38) * (1 - smoothStep(localSec, 2.75, 3.2));
        const hawaIntensity = smoothStep(localSec, 1.78, 2.32);
        const trappedBlend = smoothStep(localSec, 2.02, 2.55);

        // Tight-stance safe poses (hips strictly within [-11, +12] so feet never approach side UI margins!)
        const nafsRecoilPose: V3Pose = {
          ...V3_POSES.startledRecoil,
          headYaw: 0.86, // Looking back right at the whispering Nafs shadow
          torsoLean: -4,
          lHip: -9,
          rHip: 10,
        };
        const tightShieldPose: V3Pose = {
          ...V3_POSES.shieldingStorm,
          headYaw: -0.84, // Snaps left against incoming obsidian temptation darts
          torsoLean: 16,
          lHip: -10,
          lKnee: -14,
          rHip: 12,
          rKnee: -16,
        };
        const tightTrappedPose: V3Pose = {
          ...V3_POSES.trappedPush,
          headYaw: Math.sin(localSec * 6.8) * 0.45,
          torsoLean: 4,
          lHip: -10,
          rHip: 12,
        };

        const p1 = lerpV3Pose(nafsRecoilPose, tightShieldPose, braceBlend);
        const basePose = lerpV3Pose(p1, tightTrappedPose, trappedBlend);

        const dartRecoil = computeStartleRecoil(localSec, 1.15, -1, {
          durationSec: 0.55,
          strength: 0.85,
        });
        const heroPose = applyMicroActing(basePose, dartRecoil);

        // Dynamic Storm Camera with 3 snappy vocal-peak punch-ins!
        const stormPush = smoothStep(localSec, 0.0, 3.2);
        const baseZoom = 1.05 + stormPush * 0.14;
        const basePanX = Math.sin(localSec * 2.2) * 14;
        const basePanY = -88 - stormPush * 44;

        const beatNafs = computeQuickPunchIn(localSec, {
          atSec: 0.37,
          zoomBoost: 0.08,
          panX: -18,
          panY: -18,
          attackSec: 0.13,
          holdSec: 0.28,
          releaseSec: 0.55,
          vignetteBoost: 0.16,
          microShakePx: 3.0,
        });
        const beatShaytan = computeQuickPunchIn(localSec, {
          atSec: 1.52,
          zoomBoost: 0.1,
          panX: 20,
          panY: -22,
          attackSec: 0.12,
          holdSec: 0.32,
          releaseSec: 0.58,
          vignetteBoost: 0.2,
          microShakePx: 4.5,
        });
        const beatHawa = computeQuickPunchIn(localSec, {
          atSec: 2.8,
          zoomBoost: 0.11,
          panY: -26,
          attackSec: 0.14,
          holdSec: 0.35,
          releaseSec: 0.55,
          vignetteBoost: 0.24,
          microShakePx: 5.0,
        });

        const nafsWhisperPose: V3Pose = {
          ...V3_POSES.whisperLeanIn,
          torsoLean: 24 + Math.sin(localSec * 5.2) * 3,
          headTilt: -6 + Math.sin(localSec * 4.4) * 4,
        };

        return {
          camera: {
            zoom: Math.max(
              1.0,
              baseZoom + beatNafs.zoomDelta + beatShaytan.zoomDelta + beatHawa.zoomDelta
            ),
            panX: basePanX + beatNafs.panXDelta + beatShaytan.panXDelta + beatHawa.panXDelta,
            panY: basePanY + beatNafs.panYDelta + beatShaytan.panYDelta + beatHawa.panYDelta,
            rotateDeg: Math.sin(localSec * 3.4) * (0.4 + hawaIntensity * 0.9),
            shakeX: beatNafs.shakeX + beatShaytan.shakeX + beatHawa.shakeX,
            shakeY: beatNafs.shakeY + beatShaytan.shakeY + beatHawa.shakeY,
            hasOwnMotion: true,
          },
          vignetteBoost: Math.max(
            beatNafs.vignetteBoost,
            beatShaytan.vignetteBoost,
            beatHawa.vignetteBoost
          ),
          contrastBoost: 0.05 + hawaIntensity * 0.05,
          moodTint: `rgba(54, 14, 22, ${(0.08 + hawaIntensity * 0.12).toFixed(3)})`,
          background: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              <FourFoesStormFarSky timeSec={localSec} />
            </svg>
          ),
          midground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              {/* 1.0x Stage-Locked Basalt Storm Courtyard */}
              <FourFoesStormCourtyardStage floorY={floorY} />
              <SubtleBottomGroundingFade
                floorY={floorY + 12}
                topColor="#140E13"
                bottomColor="#050406"
                opacity={0.8}
              />

              {/* FOE 3 («ودنيا»): Gilded Worldly Illusions scaled strictly inside safe band crumbling to dust */}
              {dunyaOpacity > 0.02 && (
                <g
                  opacity={dunyaOpacity * 0.92}
                  transform={`translate(540, ${floorY}) scale(0.74, 0.88) translate(-540, ${-floorY})`}
                >
                  <WorldlyIllusionsToDust
                    centerX={540}
                    groundY={floorY}
                    dissolveProgress={0.05 + dunyaBlend * 0.85}
                    windDirection={-1}
                    timeSec={localSec}
                  />
                </g>
              )}

              {/* FOE 1 («نفسٌ جاهلة»): Translucent Inner Nafs shadow whispering clearly behind right shoulder */}
              {nafsOpacity > 0.02 && (
                <SculptedSilhouette
                  {...V10_THOBE_STYLE}
                  headCueMode="lightPlane"
                  thobePreset="slate"
                  moodPreset="awe"
                  pose={nafsWhisperPose}
                  x={nafsX}
                  y={floorY}
                  groundY={floorY}
                  scale={heroScale * 0.96}
                  facing={-1}
                  opacity={nafsOpacity}
                  showShadow={false}
                  lightSide="left"
                  gazeBounceColor="#FF6B63"
                  gazeBounceIntensity={0.48}
                  timeSec={localSec}
                />
              )}

              {/* HERO surrounded in the storm */}
              <SculptedSilhouette
                {...V10_THOBE_STYLE}
                thobePreset="sand"
                moodPreset="awe"
                pose={heroPose}
                x={heroCenterX + (dartRecoil.xOffsetPx ?? 0)}
                y={floorY}
                groundY={floorY}
                scale={heroScale}
                facing={-1}
                lightSide="left"
                gazeBounceColor={hawaIntensity > 0.4 ? '#FF7B6B' : '#9EC5F8'}
                gazeBounceIntensity={0.4 + rms * 0.16}
                tremor={0.14 + hawaIntensity * 0.3}
                timeSec={localSec}
              />

              {/* FOE 2 («وشيطانٌ»): Parabolic Obsidian Temptation Darts arcing in from left */}
              <ObsidianTemptationDarts
                localSec={localSec}
                startSec={0.72}
                targetX={heroCenterX}
                floorY={floorY}
              />

              {/* FOE 4 («وهوى»): Swirling Hawa Wind Vortex whipping around the hero */}
              <HawaWindVortex
                cx={heroCenterX}
                cy={floorY - 240}
                intensity={hawaIntensity}
                timeSec={localSec}
              />
            </svg>
          ),
          foreground: <ForegroundArchPiers color="#07050A" rimColor="#8C4A52" opacity={0.72} />,
        };
      }}
    />
  );
};
