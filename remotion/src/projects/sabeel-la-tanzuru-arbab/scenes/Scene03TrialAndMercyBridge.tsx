import React from 'react';
import {
  ArchitecturalSkylightShaft,
  CinemaCameraShell,
  GuidingLantern,
  SHOT_PRESETS,
  SculptedSilhouette,
  V3_POSES,
  applyMicroActing,
  buildKneelToStandingPose,
  computeBreathSigh,
  computeHeadNod,
  computeQuickPunchIn,
  computeWalkLocomotion,
  lerpV3Pose,
  transitionBetweenShots,
  type CharacterEmotionKind,
  type V3Pose,
} from '../../../shared';
import {
  ARBAB_PALETTES,
  SABEEL_LA_TANZURU_ARBAB_CONFIG,
  V10_THOBE_STYLE,
  getLaTanzuruArbabRmsAtTime,
} from '../config';
import {
  ArchitecturalForegroundPiers,
  CourtyardSplitFarSky,
  CourtyardSplitStage,
} from '../components/SceneBackdrops';
import {
  RainstormOverTrial,
  SubtleBottomGroundingFade,
  smoothStep,
} from '../components/StoryVisuals';

/**
 * Scene 3 (7.27s – 15.27s · 240f):
 *  - 0.00s – 3.30s (global 7.27s–10.57s): «فإنما الناس مبتلى ومعافى» (peak at local 1.86s!)
 *  - 3.30s – 5.60s (global 10.57s–12.87s): «فارحموا أهل البلاء»
 *  - 5.60s – 8.00s (global 12.87s–15.27s): «واحمدوا الله على العافية»
 *
 * TANGIBLE PARABLE 3 — SHELTERED DRY WELLBEING ARCH VS. RAINSTORM TRIAL -> STEPPING OUT IN MERCY:
 *  - Clear spatial division (`x = 536`): Right half is a dry, lantern-lit sheltered limestone arcade
 *    where the Spared Hero (`ivory` + `taqiyah`) stands dry; Left half is exposed to slanted rain and
 *    a dark puddle where the Afflicted Brother (`charcoal`) shivers hunched over.
 *  - On «فارحموا أهل البلاء», the Spared Hero walks RTL (`computeWalkLocomotion`) OUT from under his
 *    dry roof into the rain holding his warm brass lantern, bends down (`comfortHandOnShoulder`),
 *    calms the storm, and helps lift his afflicted brother up (`buildKneelToStandingPose`)!
 *  - On «واحمدوا الله على العافية», the camera transitions cleanly to `lowAngleAwe` as the hero raises
 *    both cupped palms in gratitude (`aweLookUp` + `duaCup` + `emotion="awe"`) under a golden dawn beam!
 */
export const Scene03TrialAndMercyBridge: React.FC = () => {
  const sceneStartSec =
    SABEEL_LA_TANZURU_ARBAB_CONFIG.starts.s3 / SABEEL_LA_TANZURU_ARBAB_CONFIG.fps;

  return (
    <CinemaCameraShell
      sceneIndex={3}
      sceneStartSec={sceneStartSec}
      getRms={getLaTanzuruArbabRmsAtTime}
      moodPreset="hope"
      particleCount={28}
      foregroundDustCount={8}
      particleSpeed={0.6}
      filmGrainOpacity={0.045}
      showLightShafts={false}
      renderScene={({ localSec, rms }) => {
        const floorY = 1490;

        // Exact 3-act progression aligned with breath valleys (`10.37s`, `12.80s`, `14.80s`)
        const mercyWalkProgress = smoothStep(localSec, 2.85, 4.45);
        const reachMercy = smoothStep(localSec, 4.25, 5.15);
        const stormCalm = smoothStep(localSec, 4.35, 6.25);
        const gratitudeRise = smoothStep(localSec, 5.55, 6.65);

        // 1. SPARED HERO walks RTL from sheltered dry right arch (`x = 738`) out to comfort brother (`x = 516`, crisp 200px spacing!)
        const heroWalk = computeWalkLocomotion({
          localSec,
          startSec: 2.85,
          endSec: 4.42,
          fromX: 738,
          toX: 516,
          scale: 1.94,
          bobPercent: 0.036,
          restPose: V3_POSES.lanternBearer,
        });

        const dryWatchPose: V3Pose = {
          ...V3_POSES.lanternBearer,
          torsoLean: 5,
          headTilt: 10,
          rShoulder: 52,
          rElbow: 36,
          lShoulder: 28,
          lElbow: 96,
          rHandGesture: 'gripProp',
          lHandGesture: 'heartRest',
        };
        const mercyComfortPose: V3Pose = {
          ...V3_POSES.comfortHandOnShoulder,
          torsoLean: 14,
          spineCurve: 10,
          headTilt: 14,
          rShoulder: 56,
          rElbow: 28,
          lShoulder: 36,
          lElbow: 64,
          rHandGesture: 'openSpread',
          lHandGesture: 'gripProp',
        };
        // Raised upward palms in sincere gratitude — arms lifted clearly skyward, NEVER poking the brother!
        const gratitudeDuaPose: V3Pose = {
          ...V3_POSES.aweLookUp,
          torsoLean: -6,
          spineCurve: -5,
          headTilt: -26,
          rShoulder: 118,
          rElbow: 46,
          lShoulder: 112,
          lElbow: 52,
          rHandGesture: 'duaCup',
          lHandGesture: 'duaCup',
        };

        const hWalkOrWatch =
          localSec < 2.85
            ? dryWatchPose
            : lerpV3Pose(heroWalk.pose, mercyComfortPose, reachMercy);
        const hFinalBase = lerpV3Pose(hWalkOrWatch, gratitudeDuaPose, gratitudeRise);
        const heroNod = computeHeadNod(localSec, 4.55, { durationSec: 0.75, depthDeg: 9 });
        const heroPose = applyMicroActing(hFinalBase, heroNod);

        const heroEmotion: CharacterEmotionKind =
          gratitudeRise > 0.35
            ? 'awe'
            : reachMercy > 0.25
              ? 'serenity'
              : mercyWalkProgress > 0.1
                ? 'earnest'
                : 'doubt';
        const heroEmotionInt =
          gratitudeRise > 0.35
            ? 0.88
            : reachMercy > 0.25
              ? 0.78
              : 0.62;

        // 2. AFFLICTED BROTHER (`x = 326`) hunched under the slanted rain -> gently lifted in relief!
        const afflictedHunch: V3Pose = {
          ...V3_POSES.shieldingStorm,
          pelvisDrop: 46,
          torsoLean: 26,
          spineCurve: 20,
          headTilt: 28,
          rShoulder: 58,
          rElbow: 108,
          lShoulder: 46,
          lElbow: 102,
        };
        const afflictedRise = buildKneelToStandingPose(
          smoothStep(localSec, 4.55, 6.2) * 0.78,
          afflictedHunch,
          V3_POSES.sereneRida
        );
        const afflictedSigh = computeBreathSigh(localSec, 1.3, { durationSec: 1.9, strength: 0.75 });
        const afflictedPose = applyMicroActing(afflictedRise, afflictedSigh);

        const afflictedEmotion: CharacterEmotionKind =
          gratitudeRise > 0.4 ? 'serenity' : reachMercy > 0.55 ? 'joy' : 'sadness';
        const afflictedEmotionInt =
          gratitudeRise > 0.4 ? 0.72 : reachMercy > 0.55 ? 0.68 : 0.8;

        // Warm Guiding Lantern anchored directly to the hero's hand, then gently set on the stone curb!
        const lanternX = heroWalk.x - 104 + reachMercy * 74 + gratitudeRise * 44;
        const lanternY = 1178 - heroWalk.bobOffsetPx + reachMercy * 92 + gratitudeRise * 170;
        const lanternSwing = Math.sin(localSec * 4.2) * (mercyWalkProgress > 0.05 && reachMercy < 0.8 ? 8 : 2.5);

        // Multi-shot vertical framing keeping feet strictly above bottom safe line (`y <= 1580`)
        const shot1To2 = transitionBetweenShots({
          localSec,
          startSec: 3.15,
          endSec: 4.5,
          from: { zoom: 1.02, panX: 0, panY: -22 },
          to: {
            zoom: 1.18,
            panX: 52,
            panY: -62,
          },
        });
        const shot2To3 = transitionBetweenShots({
          localSec,
          startSec: 5.5,
          endSec: 6.75,
          from: {
            zoom: 1.18,
            panX: 52,
            panY: -62,
          },
          to: {
            ...SHOT_PRESETS.lowAngleAwe,
            zoom: 1.1,
            panX: 20,
            panY: -44,
          },
        });
        const activeShot = (localSec < 5.4 ? shot1To2 : shot2To3).camera;

        const punchContrast = computeQuickPunchIn(localSec, {
          atSec: 1.86, // global 9.13s emphasis peak on "مبتلى ومعافى"
          zoomBoost: 0.06,
          panX: 0,
          panY: -12,
          attackSec: 0.14,
          holdSec: 0.45,
          releaseSec: 0.8,
          vignetteBoost: 0.14,
          microShakePx: 1.2,
        });
        const punchGratitude = computeQuickPunchIn(localSec, {
          atSec: 6.1, // global 13.37s "واحمدوا الله على العافية"
          zoomBoost: 0.05,
          panX: -10,
          panY: -22,
          attackSec: 0.18,
          holdSec: 0.55,
          releaseSec: 0.9,
          vignetteBoost: 0.08,
          microShakePx: 0.6,
        });

        return {
          camera: {
            zoom: (activeShot.zoom ?? 1.02) + punchContrast.zoomDelta + punchGratitude.zoomDelta,
            panX: (activeShot.panX ?? 0) + punchContrast.panXDelta + punchGratitude.panXDelta,
            panY: (activeShot.panY ?? 0) + punchContrast.panYDelta + punchGratitude.panYDelta,
            shakeX: punchContrast.shakeX + punchGratitude.shakeX,
            shakeY: punchContrast.shakeY + punchGratitude.shakeY,
            hasOwnMotion: true,
          },
          vignetteBoost: Math.max(punchContrast.vignetteBoost, punchGratitude.vignetteBoost),
          moodTint:
            gratitudeRise > 0.05
              ? `rgba(250, 214, 146, ${(gratitudeRise * 0.13).toFixed(3)})`
              : undefined,
          background: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              <CourtyardSplitFarSky
                timeSec={localSec}
                mercyProgress={stormCalm}
                gratitudeProgress={gratitudeRise}
              />
            </svg>
          ),
          midground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              <CourtyardSplitStage
                floorY={floorY}
                timeSec={localSec}
                mercyProgress={stormCalm}
                gratitudeProgress={gratitudeRise}
              />

              {/* Golden dawn light shaft breaking through the storm clouds on "واحمدوا الله على العافية"! */}
              {gratitudeRise > 0.02 && (
                <ArchitecturalSkylightShaft
                  x={448}
                  topY={0}
                  floorY={floorY + 12}
                  topWidth={165}
                  bottomWidth={440}
                  openProgress={gratitudeRise}
                  lightColor="#FFE8B0"
                  rms={rms}
                  timeSec={localSec}
                />
              )}

              {/* Slanted rainstorm & live floor puddle ripples strictly over the exposed left side */}
              <RainstormOverTrial
                floorY={floorY}
                timeSec={localSec}
                calmProgress={stormCalm}
              />

              {/* AFFLICTED BROTHER (`x = 314`) on the exposed wet side -> lifted by brotherly mercy */}
              <SculptedSilhouette
                {...V10_THOBE_STYLE}
                {...ARBAB_PALETTES.afflicted}
                pose={afflictedPose}
                x={314}
                y={0}
                groundY={floorY}
                scale={1.88}
                facing={1}
                moodPreset={reachMercy > 0.5 ? 'hope' : 'sorrow'}
                gazeBounceColor={reachMercy > 0.45 ? '#FFE1A3' : '#8EB5E0'}
                gazeBounceIntensity={0.44}
                innerHeartGlow={reachMercy * 0.32}
                emotion={afflictedEmotion}
                emotionIntensity={afflictedEmotionInt}
                lightSide="right"
                timeSec={localSec}
              />

              {/* SPARED HERO (`x: 738 -> 516`) stepping OUT of shelter into the storm to comfort & then thank Allah */}
              <SculptedSilhouette
                {...V10_THOBE_STYLE}
                {...ARBAB_PALETTES.humbleHero}
                pose={heroPose}
                x={heroWalk.x}
                y={-heroWalk.bobOffsetPx}
                groundY={floorY}
                scale={1.94}
                facing={-1}
                moodPreset={gratitudeRise > 0.35 ? 'hope' : 'serenity'}
                gazeBounceColor="#FFE5A8"
                gazeBounceIntensity={0.48}
                innerHeartGlow={0.28 + reachMercy * 0.28 + gratitudeRise * 0.24}
                emotion={heroEmotion}
                emotionIntensity={heroEmotionInt}
                lightSide={gratitudeRise > 0.4 ? 'top' : 'left'}
                timeSec={localSec}
              />

              {/* Guiding brass lantern carried from the dry shelter right into the rainstorm */}
              <GuidingLantern
                x={lanternX}
                y={lanternY}
                scale={0.78}
                swingDeg={lanternSwing}
                glowIntensity={0.85 + reachMercy * 0.32}
                glowColor="#FFE29A"
                timeSec={localSec}
              />

              <SubtleBottomGroundingFade floorY={floorY} color="#090D14" />
            </svg>
          ),
          foreground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              <ArchitecturalForegroundPiers tone="courtyard" />
            </svg>
          ),
        };
      }}
    />
  );
};
