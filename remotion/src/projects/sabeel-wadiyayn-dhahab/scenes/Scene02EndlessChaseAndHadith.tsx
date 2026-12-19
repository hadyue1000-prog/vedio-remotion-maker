import React from 'react';
import {
  CinemaCameraShell,
  KineticCalloutBanner,
  SculptedOpenMushaf,
  SculptedSilhouette,
  V3_POSES,
  applyMicroActing,
  computeBreathSigh,
  computeDepthWalk,
  computeQuickPunchIn,
  lerpV3Pose,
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
  ChaseToSanctuarySky,
  ChaseToSanctuaryStage,
} from '../components/SceneBackdrops';
import {
  MultiplyingMirageTokens,
  SubtleBottomGroundingFade,
  smoothStep,
} from '../components/StoryVisuals';

/**
 * Scene 2 (7.47s – 18.87s · 342f):
 *  - 0.00s–5.20s (global 7.47s–12.67s): «ما بيحصلش! اللي هيجري ورا الدنيا مالهاش نهاية!» (peak global 9.87s -> local 2.40s)
 *  - 5.20s–11.40s (global 12.67s–18.87s): «ده مش كلامي.. النبي قال كده عليه الصلاة والسلام ﷺ»
 */
export const Scene02EndlessChaseAndHadith: React.FC = () => {
  const sceneStartSec =
    SABEEL_WADIYAYN_DHAHAB_CONFIG.starts.s2 / SABEEL_WADIYAYN_DHAHAB_CONFIG.fps;

  return (
    <CinemaCameraShell
      sceneIndex={2}
      sceneStartSec={sceneStartSec}
      getRms={getWadiRmsAtTime}
      moodPreset="awe"
      particleCount={26}
      foregroundDustCount={5}
      particleSpeed={0.72}
      filmGrainOpacity={0.04}
      showLightShafts={false}
      renderScene={({ localSec }) => {
        const floorY = 1490;
        // Seamless world morph from dusty endless mirage chase -> moonlit prophetic reverence!
        const sanctuaryBlend = smoothStep(localSec, 5.1, 6.45);

        // Beat A: Real 2.5D hyperbolic depth walk receding into endless desert dunes!
        const depthChase = computeDepthWalk({
          localSec,
          startSec: -0.4,
          endSec: 5.5,
          fromX: 675,
          toX: 490,
          fromGroundY: 1495,
          toGroundY: 1365,
          fromScale: 1.92,
          toScale: 1.48,
          direction: 'away',
          stepsPerSec: 2.8,
          projection: 'perspective',
        });

        // Beat B: Humble reverent listener beside the illuminated Mushaf/Hadith stand
        const reverentPose: V3Pose = {
          ...V3_POSES.dhikrPalms,
          torsoLean: 4,
          headTilt: 10,
          rShoulder: 42,
          rElbow: 88,
          lShoulder: 36,
          lElbow: 86,
          rHandGesture: 'heartRest',
          lHandGesture: 'duaCup',
        };
        const breath = computeBreathSigh(localSec, 7.8, { durationSec: 1.6, strength: 0.7 });
        const sanctuaryPose = applyMicroActing(reverentPose, breath);

        const pNoEnd = computeQuickPunchIn(localSec, {
          atSec: 2.4, // global 9.87s emphasis peak!
          zoomBoost: 0.08,
          panX: 8,
          panY: -12,
          attackSec: 0.14,
          holdSec: 0.45,
          releaseSec: 0.85,
          vignetteBoost: 0.16,
          microShakePx: 2.0,
        });
        const pProphet = computeQuickPunchIn(localSec, {
          atSec: 8.65, // global ~16.1s «النبي قال كده عليه الصلاة والسلام»
          zoomBoost: 0.06,
          panX: -14,
          panY: -14,
          attackSec: 0.2,
          holdSec: 0.55,
          releaseSec: 1.0,
          vignetteBoost: 0.12,
          microShakePx: 0.5,
        });

        const slowDrift = smoothStep(localSec, 0, 11.2);
        const pageTurn = smoothStep(localSec, 7.0, 9.6);

        return {
          camera: {
            zoom: 1.03 + slowDrift * 0.045 + pNoEnd.zoomDelta + pProphet.zoomDelta,
            panX: pNoEnd.panXDelta + pProphet.panXDelta,
            panY: -14 + pNoEnd.panYDelta + pProphet.panYDelta,
            shakeX: pNoEnd.shakeX + pProphet.shakeX,
            shakeY: pNoEnd.shakeY + pProphet.shakeY,
            hasOwnMotion: true,
          },
          vignetteBoost: Math.max(pNoEnd.vignetteBoost, pProphet.vignetteBoost),
          background: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              <ChaseToSanctuarySky sanctuaryBlend={sanctuaryBlend} timeSec={localSec} />
            </svg>
          ),
          midground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              <ChaseToSanctuaryStage
                floorY={floorY}
                sanctuaryBlend={sanctuaryBlend}
                timeSec={localSec}
              />

              {/* Beat A: Multiplying mirage coins escaping faster than he can run! */}
              <MultiplyingMirageTokens timeSec={localSec} fadeOut={sanctuaryBlend} />

              {/* Beat A Character: Receding 2.5D depth walk (`viewAngle="back"`) */}
              {sanctuaryBlend < 0.98 && (
                <g opacity={1 - sanctuaryBlend}>
                  <SculptedSilhouette
                    {...V10_THOBE_STYLE}
                    {...WADI_PALETTES.believer}
                    pose={lerpV3Pose(depthChase.pose, V3_POSES.carryingHeavyBurden, 0.22)}
                    x={depthChase.x}
                    y={0}
                    groundY={depthChase.groundY}
                    scale={depthChase.scale}
                    viewAngle="back"
                    depthHaze={depthChase.depthHaze}
                    moodPreset="awe"
                    gazeBounceColor="#F5BA4B"
                    gazeBounceIntensity={0.38}
                    emotion="stress"
                    emotionIntensity={0.85}
                    lightSide="top"
                    timeSec={localSec}
                  />
                </g>
              )}

              {/* Beat B: Elevated Sculpted Open Mushaf / Prophetic Light (`showStand={true}`, `readingDirection="rtl"`) */}
              {sanctuaryBlend > 0.02 && (
                <g opacity={sanctuaryBlend}>
                  <SculptedOpenMushaf
                    x={405}
                    y={1312}
                    scale={1.15}
                    pageTurn={pageTurn}
                    readingDirection="rtl"
                    glowIntensity={0.85}
                    showStand={true}
                  />

                  <SculptedSilhouette
                    {...V10_THOBE_STYLE}
                    {...WADI_PALETTES.believer}
                    pose={sanctuaryPose}
                    x={724}
                    y={0}
                    groundY={floorY}
                    scale={1.88}
                    facing={-1}
                    moodPreset="awe"
                    gazeBounceColor="#FFF0BA"
                    gazeBounceIntensity={0.5}
                    emotion="awe"
                    emotionIntensity={0.88}
                    lightSide="left"
                    timeSec={localSec}
                  />
                </g>
              )}

              <SubtleBottomGroundingFade floorY={floorY} color="#0D101B" />
            </svg>
          ),
          foreground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              <CanyonForegroundFrame color="#0C0F1A" accentColor="#E3B766" />
            </svg>
          ),
          overlay: (
            <>
              <KineticCalloutBanner
                text="الدنيا مالهاش نهاية!!"
                subText="ما بيحصلش"
                enterSec={0.28}
                exitSec={4.9}
                topPx={248}
                tiltDeg={2.0}
                tone="coral"
                fontSize={58}
              />
              <KineticCalloutBanner
                text="النبي ﷺ قال كده.."
                subText="ده مش كلامي"
                enterSec={5.35}
                exitSec={10.9}
                topPx={248}
                tiltDeg={-1.4}
                tone="emerald"
                fontSize={58}
              />
            </>
          ),
        };
      }}
    />
  );
};
