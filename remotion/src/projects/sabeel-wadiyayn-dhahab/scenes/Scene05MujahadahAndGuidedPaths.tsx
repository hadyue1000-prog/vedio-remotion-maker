import React from 'react';
import {
  CinemaCameraShell,
  KineticCalloutBanner,
  SculptedSilhouette,
  V3_POSES,
  applyMicroActing,
  computeBreathSigh,
  computeQuickPunchIn,
  computeWalkLocomotion,
  lerpV3Pose,
  type CharacterEmotionKind,
  type V3Pose,
} from '../../../shared';
import {
  SABEEL_WADIYAYN_DHAHAB_CONFIG,
  V10_THOBE_STYLE,
  WADI_PALETTES,
  getWadiRmsAtTime,
} from '../config';
import {
  CanyonForegroundFrame,
  StruggleToDawnSky,
  StruggleToDawnStage,
} from '../components/SceneBackdrops';
import {
  SubtleBottomGroundingFade,
  TemptationPileAndBreakingLinks,
  smoothStep,
} from '../components/StoryVisuals';

/**
 * Scene 5 (34.77s – 47.07s · 369f):
 *  - 0.00s–5.05s (global 34.77s–39.82s): «ربنا جبلنا كده.. وده نوع مجاهدة بقى.. جبلنا كده ليه طيب؟» (peak 37.87s -> local 3.10s!)
 *  - 5.05s–12.30s (global 39.82s–47.07s): «عشان نجاهد! ﴿والذين جاهدوا فينا لنهدينهم سبلنا﴾»
 */
export const Scene05MujahadahAndGuidedPaths: React.FC = () => {
  const sceneStartSec =
    SABEEL_WADIYAYN_DHAHAB_CONFIG.starts.s5 / SABEEL_WADIYAYN_DHAHAB_CONFIG.fps;

  return (
    <CinemaCameraShell
      sceneIndex={5}
      sceneStartSec={sceneStartSec}
      getRms={getWadiRmsAtTime}
      moodPreset="serenity"
      particleCount={28}
      foregroundDustCount={5}
      particleSpeed={0.58}
      filmGrainOpacity={0.04}
      showLightShafts={false}
      renderScene={({ localSec }) => {
        const floorY = 1490;
        // Breakthrough moment on «عشان نجاهد!» (`localSec 5.05s` = global `39.82s`)
        const breakProgress = smoothStep(localSec, 5.05, 6.2);
        const dawnProgress = smoothStep(localSec, 5.15, 7.2);
        const phantomFade = 1 - smoothStep(localSec, 5.1, 6.6);

        // Beat A: Bracing firmly against Nafs phantom pulling him right!
        const tugStrain = Math.sin(localSec * 10) * 3.5 * (1 - breakProgress);
        const bracingPose: V3Pose = {
          ...V3_POSES.carryingHeavyBurden,
          pelvisDrop: 0,
          torsoLean: 18 + tugStrain,
          headTilt: -8,
          rShoulder: 64,
          rElbow: 62,
          lShoulder: 52,
          lElbow: 74,
          rHandGesture: 'fist',
          lHandGesture: 'fist',
        };
        const sereneDawnPose: V3Pose = {
          ...V3_POSES.sereneRida,
          torsoLean: -4,
          headTilt: -14,
          rShoulder: 46,
          rElbow: 84,
          lShoulder: 40,
          lElbow: 82,
          rHandGesture: 'duaCup',
          lHandGesture: 'heartRest',
        };

        // After shattering desire chains, he takes a dignified victorious RTL stride toward the 3 illuminated paths!
        const victoryWalk = computeWalkLocomotion({
          localSec,
          startSec: 6.1,
          endSec: 9.2,
          fromX: 520,
          toX: 375,
          scale: 1.88,
          restPose: sereneDawnPose,
        });

        const sigh = computeBreathSigh(localSec, 8.2, { durationSec: 1.6, strength: 0.65 });
        const believerPose = applyMicroActing(
          localSec < 6.1
            ? lerpV3Pose(bracingPose, sereneDawnPose, breakProgress)
            : victoryWalk.pose,
          sigh
        );
        const believerX = localSec < 6.1 ? 520 : victoryWalk.x;
        const believerBobY = localSec < 6.1 ? 0 : victoryWalk.bobOffsetPx;

        // Nafs shadow specter pulling backward on the right (`x = 710`)
        const phantomPullPose: V3Pose = {
          ...V3_POSES.accusingAnger,
          torsoLean: -14 + tugStrain,
          headTilt: 6,
          rShoulder: 74,
          rElbow: 36,
          lShoulder: 66,
          lElbow: 46,
          rHandGesture: 'gripProp',
          lHandGesture: 'gripProp',
        };

        const emotion: CharacterEmotionKind =
          dawnProgress > 0.6
            ? 'serenity'
            : breakProgress > 0.25
              ? 'awe'
              : 'earnest';

        // Vocal punch-ins: `local 3.10s` (global 37.87s peak «مجاهدة!») & `local 5.15s` («عشان نجاهد!»)
        const pStruggle = computeQuickPunchIn(localSec, {
          atSec: 3.1,
          zoomBoost: 0.07,
          panX: -8,
          panY: -10,
          attackSec: 0.14,
          holdSec: 0.45,
          releaseSec: 0.85,
          vignetteBoost: 0.14,
          microShakePx: 1.8,
        });
        const pBreak = computeQuickPunchIn(localSec, {
          atSec: 5.12,
          zoomBoost: 0.085,
          panX: 16,
          panY: -16,
          attackSec: 0.12,
          holdSec: 0.5,
          releaseSec: 1.0,
          vignetteBoost: 0.12,
          microShakePx: 2.4,
        });

        const slowDrift = smoothStep(localSec, 0, 12.1);

        return {
          camera: {
            zoom: 1.02 + slowDrift * 0.05 + pStruggle.zoomDelta + pBreak.zoomDelta,
            panX: -8 + dawnProgress * 22 + pStruggle.panXDelta + pBreak.panXDelta,
            panY: -14 + pStruggle.panYDelta + pBreak.panYDelta,
            shakeX: pStruggle.shakeX + pBreak.shakeX,
            shakeY: pStruggle.shakeY + pBreak.shakeY,
            hasOwnMotion: true,
          },
          vignetteBoost: Math.max(pStruggle.vignetteBoost, pBreak.vignetteBoost),
          background: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              <StruggleToDawnSky dawnProgress={dawnProgress} timeSec={localSec} />
            </svg>
          ),
          midground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              <StruggleToDawnStage
                floorY={floorY}
                dawnProgress={dawnProgress}
                timeSec={localSec}
              />

              {/* Temptation Gold Hoard + Shattering Chains of Desire */}
              <TemptationPileAndBreakingLinks
                cx={794}
                floorY={floorY}
                breakProgress={breakProgress}
                believerX={believerX}
                localSec={localSec}
              />

              {/* Translucent Shadowy Nafs Specter (`headCueMode="lightPlane"`) dissolving on victory! */}
              {phantomFade > 0.02 && (
                <g opacity={phantomFade * 0.72}>
                  <SculptedSilhouette
                    {...V10_THOBE_STYLE}
                    headCueMode="lightPlane"
                    {...WADI_PALETTES.nafsPhantom}
                    pose={phantomPullPose}
                    x={692 + (1 - phantomFade) * 60}
                    y={0}
                    groundY={floorY}
                    scale={1.86}
                    facing={-1}
                    moodPreset="awe"
                    gazeBounceColor="#F2BC54"
                    gazeBounceIntensity={0.48}
                    lightSide="left"
                    timeSec={localSec}
                  />
                </g>
              )}

              {/* Hero Believer breaking free from temptation & stepping into the Emerald Dawn Paths! */}
              <SculptedSilhouette
                {...V10_THOBE_STYLE}
                {...WADI_PALETTES.believer}
                pose={believerPose}
                x={believerX}
                y={believerBobY}
                groundY={floorY}
                scale={1.88}
                facing={-1}
                moodPreset="serenity"
                gazeBounceColor={dawnProgress > 0.35 ? '#96F5D9' : '#FFE494'}
                gazeBounceIntensity={0.5}
                emotion={emotion}
                emotionIntensity={0.88}
                tremor={localSec < 5.1 ? 0.25 : 0}
                lightSide="left"
                timeSec={localSec}
              />

              <SubtleBottomGroundingFade floorY={floorY} color="#0A1214" />
            </svg>
          ),
          foreground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              <CanyonForegroundFrame
                color="#0A1214"
                accentColor={dawnProgress > 0.35 ? '#8EF2D4' : '#C99B52'}
              />
            </svg>
          ),
          overlay: (
            <>
              <KineticCalloutBanner
                text="ربنا جبلنا كده.. عشان نجاهد!"
                subText="سرّ الابتلاء"
                enterSec={0.35}
                exitSec={5.6}
                topPx={248}
                tiltDeg={-1.6}
                tone="smoke"
                fontSize={48}
              />
              <KineticCalloutBanner
                text="﴿وَالَّذِينَ جَاهَدُوا فِينَا لَنَهْدِيَنَّهُمْ سُبُلَنَا﴾"
                subText="وعد الله الحق"
                enterSec={5.85}
                exitSec={11.8}
                topPx={248}
                tiltDeg={0}
                tone="emerald"
                fontSize={40}
              />
            </>
          ),
        };
      }}
    />
  );
};
