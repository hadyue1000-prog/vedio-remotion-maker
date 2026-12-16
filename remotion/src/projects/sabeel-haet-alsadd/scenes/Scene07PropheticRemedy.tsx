import React from 'react';
import {
  ArchitecturalSkylightShaft,
  CinemaCameraShell,
  GuidingLantern,
  LivingBalanceScales,
  SculptedSilhouette,
  V3_POSES,
  applyMicroActing,
  computeBreathSigh,
  computeHeadNod,
  computeQuickPunchIn,
  computeSmoothPivot,
  computeWalkLocomotion,
  lerpV3Pose,
} from '../../../shared';
import {
  SABEEL_HAET_ALSADD_CONFIG,
  V10_THOBE_STYLE,
  getSabeelHaetAlsaddRmsAtTime,
} from '../config';
import {
  GouacheSanctuaryBackdrop,
  MirageSparkCluster,
  SubtleBottomGroundingFade,
  smoothStep,
} from '../components/StoryVisuals';

/**
 * Scene 7 (60.60s – 71.70s · 345f · localSec 0..11.50s):
 * «شوف النبي ﷺ يقول: إذا نظر أحدكم إلى امرأة فأعجبه منها شيء
 *  فليأتِ أهله فإن معها مثل الذي معها.. ما هو يعني مش كده ولا لأ؟»
 *
 * Entered via Official Transition `17 — Day to Night` (`mode: 'nightToDay'`, 20f — Prophetic Fajr dawn breaking!).
 * Parable & Return Choreography (dramatic turn LEFT -> RIGHT toward the warm home arch!):
 *  - Local 0.0–3.2s: hero glances briefly LEFT toward a fading cold mirage spark (`x = 258`).
 *  - Local 3.4–4.2s («فليأتِ أهله»): smooth biomechanical pivot (`computeSmoothPivot`: `-1 -> +1`) turning his back on the mirage!
 *  - Local 4.2–7.0s: walks deliberately **RIGHT** (`420 -> 628`, `facing = +1` — intentional dramatic return home!) toward the glowing warm travertine Home Arch (`x = 740`) illuminated by a radiant golden lantern!
 *  - Local 6.0–10.5s («فإن معها مثل الذي معها»): overhead `LivingBalanceScales` swings from tilted (`-16°` illusion) smoothly to **perfect level `0°` (`lightPan="both"`)** — cold mirage dissolves away while home warmth doubles!
 */
export const Scene07PropheticRemedy: React.FC = () => {
  const sceneStart = SABEEL_HAET_ALSADD_CONFIG.starts.s7 / 30; // 60.60s

  return (
    <CinemaCameraShell
      sceneIndex={7}
      sceneStartSec={sceneStart}
      getRms={getSabeelHaetAlsaddRmsAtTime}
      moodPreset="hope"
      bgImage={SABEEL_HAET_ALSADD_CONFIG.plates.sanctuary || undefined}
      bgImageOpacity={0.9}
      bgImageScale={1.15}
      bgImageFilter="brightness(0.94) contrast(1.02) saturate(1.02)"
      particleCount={36}
      foregroundDustCount={10}
      particleSpeed={0.5}
      filmGrainOpacity={0.044}
      showLightShafts={false}
      renderScene={({ localSec, rms }) => {
        const groundY = 1368;
        const heroScale = 1.96;

        // Shot grammar: Wide Establishing (1.03x) -> Medium follow toward right home arch (1.22x) -> Warm settling breath (1.08x)
        const followRight = smoothStep(localSec, 3.6, 7.4);
        const settleWide = smoothStep(localSec, 8.8, 11.2);
        const baseZoom = 1.04 + followRight * 0.18 - settleWide * 0.12;
        const basePanX = -followRight * 72 * (1 - settleWide * 0.65) + Math.sin(localSec * 0.8) * 3;
        const basePanY = -75 * followRight + 22 * settleWide;

        // Gentle affirming pulse on «فإن معها مثل الذي معها» (global 67.27s -> local 6.67s)
        const matchBeat = computeQuickPunchIn(localSec, {
          atSec: 6.65,
          zoomBoost: 0.055,
          panY: -10,
          attackSec: 0.18,
          holdSec: 0.45,
          releaseSec: 1.0,
          vignetteBoost: 0.05,
          microShakePx: 0,
        });

        // Smooth pivot from facing LEFT (-1, glancing at mirage) -> RIGHT (+1, returning to lawful home!)
        const pivot = computeSmoothPivot(localSec, 3.15, 0.72, -1, 1);

        // Walk home RIGHT (`415 -> 612`) after pivoting
        const walkHome = computeWalkLocomotion({
          localSec,
          startSec: 3.9,
          endSec: 7.05,
          fromX: 415,
          toX: 612,
          scale: heroScale,
          bobPercent: 0.032,
          restPose: V3_POSES.sereneRida,
        });

        const glancePose = lerpV3Pose(
          V3_POSES.headTurnLeft,
          V3_POSES.heartTouch,
          smoothStep(localSec, 2.2, 3.3)
        );
        const arrivedPose = lerpV3Pose(
          V3_POSES.sereneRida,
          V3_POSES.dialogueExplain,
          smoothStep(localSec, 8.0, 9.6)
        );
        const activeBase =
          localSec < 3.9
            ? glancePose
            : localSec < 7.1
              ? walkHome.pose
              : lerpV3Pose(walkHome.pose, arrivedPose, smoothStep(localSec, 7.1, 8.1));

        const nodAffirm = computeHeadNod(localSec, 6.75, { count: 1, durationSec: 0.65, depthDeg: 9 });
        const nodClose = computeHeadNod(localSec, 8.9, { count: 2, durationSec: 0.9, depthDeg: 9 });
        const reliefSigh = computeBreathSigh(localSec, 7.35, { durationSec: 1.35, strength: 0.85 });
        const heroPose = applyMicroActing(activeBase, nodAffirm, nodClose, reliefSigh);

        // Mirage dissolves away left as hero returns home; balance scales settle from -16° illusion to perfect 0°!
        const mirageFade = 1 - smoothStep(localSec, 3.4, 6.2);
        const scaleLevelT = smoothStep(localSec, 4.8, 6.9);
        const scaleTilt = -16 * (1 - scaleLevelT);
        const scaleShow = smoothStep(localSec, 3.8, 5.2);

        return {
          camera: {
            zoom: Math.max(1.0, baseZoom + matchBeat.zoomDelta),
            panX: basePanX,
            panY: basePanY + matchBeat.panYDelta,
            hasOwnMotion: true,
          },
          vignetteBoost: matchBeat.vignetteBoost,
          moodTint: `rgba(255, 236, 192, ${(0.04 + followRight * 0.08).toFixed(3)})`,
          background: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              {!SABEEL_HAET_ALSADD_CONFIG.plates.sanctuary && (
                <GouacheSanctuaryBackdrop floorY={groundY} lightVariant="dawnGold" archCenterX={540} archWidth={540} />
              )}
              <ArchitecturalSkylightShaft
                x={778}
                floorY={groundY}
                topWidth={190}
                bottomWidth={410}
                openProgress={0.52 + followRight * 0.42}
                lightColor="#FFF6DC"
                rms={rms}
                timeSec={localSec}
              />
            </svg>
          ),
          midground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              {/* Fleeting mirage sparks on the LEFT dissolving cleanly as hero walks away */}
              <MirageSparkCluster cx={256} cy={1125} timeSec={localSec} intensity={mirageFade * 0.88} />

              {/* Warm lawful home hearth archway on the RIGHT (aligns visually with S8 arch Graphic Match Cut!) */}
              <g>
                <path
                  d={`M 672 ${groundY} L 672 1045 Q 672 910 778 860 Q 884 910 884 1045 L 884 ${groundY} Z`}
                  fill="#FFF2CE"
                  opacity={0.22 + followRight * 0.24}
                  stroke="#BA855E"
                  strokeWidth={4}
                />
                <GuidingLantern
                  x={778}
                  y={965}
                  scale={1.36}
                  swingDeg={Math.sin(localSec * 1.1) * 1.4}
                  glowIntensity={0.95 + followRight * 0.45 + rms * 0.14}
                  glowColor="#FFEBA8"
                  timeSec={localSec}
                />
              </g>

              {/* Ornate Brass Balance Scales settling from -16° illusion to EXACT 0° equality («مثل الذي معها») */}
              {scaleShow > 0.02 && (
                <g opacity={scaleShow * 0.94}>
                  <LivingBalanceScales
                    x={522}
                    y={695}
                    scale={1.18}
                    tiltDeg={scaleTilt}
                    lightPan={scaleLevelT > 0.5 ? 'both' : 'right'}
                    timeSec={localSec}
                  />
                </g>
              )}

              {/* Hero smoothly pivoting & returning home RIGHT (+1) */}
              <g transform={`translate(${walkHome.x.toFixed(1)}, 0) scale(${pivot.turnScaleX.toFixed(3)}, 1) translate(${(-walkHome.x).toFixed(1)}, 0)`}>
                <SculptedSilhouette
                  {...V10_THOBE_STYLE}
                  pose={heroPose}
                  viewAngle="threeQuarter"
                  facing={pivot.facing}
                  x={walkHome.x}
                  y={groundY - walkHome.bobOffsetPx}
                  groundY={groundY}
                  scale={heroScale}
                  thobePreset="charcoal"
                  moodPreset="hope"
                  lightSide="right"
                  gazeBounceColor="#FFF0C4"
                  gazeBounceIntensity={0.36 + followRight * 0.24}
                  timeSec={localSec}
                />
              </g>

              <SubtleBottomGroundingFade floorY={groundY + 8} topColor="#3D2B1D" bottomColor="#160F0A" opacity={0.78} />
            </svg>
          ),
        };
      }}
    />
  );
};
