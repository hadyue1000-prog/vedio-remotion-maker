import React from 'react';
import { Easing, interpolate } from 'remotion';
import {
  CinemaCameraShell,
  SculptedSilhouette,
  V3_POSES,
  computeDepthWalk,
  computePatternInterruptCamera,
  computeSmoothPivot,
  computeWalkLocomotion,
  lerpV3Pose,
} from '../../../shared';
import {
  SABEEL_ANNAHU_YARAK_CONFIG,
  V9_THOBE_STYLE,
  getAnnahuYarakRmsAtTime,
} from '../config';
import {
  CelestialWitnessBeam,
  DilemmaSplitArch,
  IllusionBoxDissolve,
} from '../components/StoryVisuals';

/**
 * Scene 4 (22.00s – 28.47s | 194f @ 30fps, final 30f overlapped by SnappyStingOutro at f824 = local 5.47s)
 * 100% Pure Visual (ZERO Text!)
 * Spoken:
 *  - local 0.50–3.45s (global 22.50–25.45s): «يعني بيقولوا ربنا مش مطّلع عليّا، ما يعرفش عني حاجة، لو قلت كده يبقى إيه؟»
 *    (peaks: 22.83s=0.83s, 24.97s=2.97s)
 *  - local 3.45–4.25s (global 25.45–26.25s): Dramatic Silence Drop (`26.18s = 4.18s`)!
 *  - local 4.25–4.65s (global 26.25–26.65s): «يبقى ده كفر»
 *  - local 5.05–5.65s (global 27.05–27.65s): «فقد كفرت.» (outro overlay starts cleanly at local 5.47s = global 27.47s!)
 *
 * Climax & 2.5D Horizon Finale:
 * - Upper center: `DilemmaSplitArch` (minimalist dual-path summary — Left: Beam + heavy stone; Right: Snapped cord, glowing red).
 * - Left (`x = 345`): The deluded man inside a flimsy dashed `IllusionBoxDissolve` gesturing dismissively ("doesn't see me")
 *   while bright golden zenith rays pierce straight through his false roof uninterrupted!
 * - Right (`x = 760`): The Wise Sage (`sand` thobe + `taqiyah`) steps forward decisively (`-0.25..1.15s`) and opens both palms
 *   in the piercing rhetorical question (`2.65..3.5s`: «لو قلت كده يبقى إيه؟»).
 * - At `local 4.25s` («يبقى ده كفر» — Quick Punch-In!): the flimsy illusion box SHATTERS & DISSOLVES via `computeGravityDrop`!
 * - Then (`4.45..6.47s`): The awakened seeker smoothly pivots (`computeSmoothPivot`) and walks AWAY in **2.5D depth**
 *   (`computeDepthWalk`, `viewAngle="back"`, receding down the basalt walkway toward the golden horizon) as the vast
 *   Celestial Witness Pillar floods the starry sky right underneath the 1.00s golden `SnappyStingOutro` overlay!
 */
export const Scene04TruthRevealedHorizon: React.FC = () => {
  return (
    <CinemaCameraShell
      sceneIndex={4}
      sceneStartSec={SABEEL_ANNAHU_YARAK_CONFIG.starts.s4 / SABEEL_ANNAHU_YARAK_CONFIG.fps}
      getRms={getAnnahuYarakRmsAtTime}
      moodPreset="awe"
      bgImage={SABEEL_ANNAHU_YARAK_CONFIG.plates.obsidianHorizon}
      bgImageOpacity={0.93}
      bgImageScale={1.15}
      particleColor="#FFE49C"
      particleSecondary="#FF857D"
      particleCount={28}
      particleSpeed={0.82}
      filmGrainOpacity={0.048}
      renderScene={({ localSec, rms }) => {
        const groundY = 1560;
        const dissolveSec = 4.25; // Exact match to global 26.25s ("يبقى ده كفر")!

        // Pattern Interrupt Camera: slow push-in + sharp punch on "يبقى ده كفر" (4.25s) + second echo punch on "فقد كفرت" (5.07s)
        const cam = computePatternInterruptCamera({
          localSec,
          sceneDurationSec: 6.47,
          baseMove: 'slowZoomIn',
          zoomFrom: 1.01,
          zoomTo: 1.12,
          panYFrom: 12,
          panYTo: -16,
          interruptCadenceSec: 2.2,
          punches: [
            {
              atSec: 2.95, // Global 24.95s: "لو قلت كده يبقى إيه؟"
              zoomBoost: 0.05,
              panX: -14,
              attackSec: 0.16,
              holdSec: 0.38,
              releaseSec: 0.75,
              vignetteBoost: 0.12,
              microShakePx: 1.4,
            },
            {
              atSec: dissolveSec, // Global 26.25s: "يبقى ده كفر"
              zoomBoost: 0.115,
              panX: 0,
              panY: -10,
              attackSec: 0.13,
              holdSec: 0.45,
              releaseSec: 0.85,
              vignetteBoost: 0.24,
              microShakePx: 3.6,
            },
            {
              atSec: 5.07, // Global 27.07s: "فقد كفرت."
              zoomBoost: 0.06,
              attackSec: 0.14,
              holdSec: 0.4,
              releaseSec: 0.9,
              vignetteBoost: 0.18,
              microShakePx: 2.2,
            },
          ],
        });

        // 1. Wise Sage enters from right with crisp short steps (`-0.25..1.10s`) -> rhetorical question -> calm witness
        const sageWalk = computeWalkLocomotion({
          localSec,
          startSec: -0.25,
          endSec: 1.1,
          fromX: 875,
          toX: 755,
          scale: 2.02,
          bobPercent: 0.035,
          restPose: V3_POSES.dialogueListen,
        });

        const sageAskT = Easing.inOut(Easing.cubic)(
          interpolate(localSec, [2.4, 3.05], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );
        const sageVerdictT = Easing.out(Easing.cubic)(
          interpolate(localSec, [dissolveSec, dissolveSec + 0.45], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          })
        );
        const sageFadeOut = 1 - Easing.inOut(Easing.quad)(
          interpolate(localSec, [4.65, 5.45], [0, 0.78], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          })
        );

        const sageQuestionPose = {
          ...V3_POSES.dialogueExplain,
          rShoulder: 68,
          rElbow: 40,
          lShoulder: 58,
          lElbow: 46,
          rHandGesture: 'openSpread' as const,
          lHandGesture: 'openSpread' as const,
          headTilt: -6,
        };
        const sageFinalPose = {
          ...V3_POSES.pointingHorizon,
          rShoulder: 108,
          rElbow: 22,
          headTilt: -10,
        };

        let sagePose = sageWalk.pose;
        if (localSec >= 1.1 && localSec < dissolveSec) {
          sagePose = lerpV3Pose(V3_POSES.dialogueListen, sageQuestionPose, sageAskT);
        } else if (localSec >= dissolveSec) {
          sagePose = lerpV3Pose(sageQuestionPose, sageFinalPose, sageVerdictT);
        }

        // 2. Left Figure: dismissive denial inside flimsy dashed box -> smooth pivot -> 2.5D walk AWAY toward horizon!
        const denyShrugWave = Math.sin(localSec * 5.2) * 10;
        const denyPose = {
          ...V3_POSES.dialogueExplain,
          rShoulder: 38 + denyShrugWave,
          rElbow: 64,
          lShoulder: -16 - denyShrugWave * 0.4,
          lElbow: 42,
          rHandGesture: 'openSpread' as const,
          headTilt: -6,
        };
        const pivot = computeSmoothPivot(localSec, 4.18, 0.36, 1, -1);
        const isWalkingAway = localSec >= 4.42;

        const walkAway = computeDepthWalk({
          localSec,
          startSec: 4.42,
          endSec: 6.55,
          fromX: 350,
          toX: 540,
          fromGroundY: groundY,
          toGroundY: 1320,
          fromScale: 1.94,
          toScale: 1.24,
          direction: 'away',
          stepsPerSec: 2.15,
          restPose: V3_POSES.frontStanding,
        });

        // 3. Upper-center two-path summary arch (`DilemmaSplitArch`) -> lifts/fades gently into final light beam
        const archPresence =
          Easing.out(Easing.cubic)(
            interpolate(localSec, [0.35, 1.05], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
          ) *
          (1 -
            Easing.inOut(Easing.quad)(
              interpolate(localSec, [4.95, 5.55], [0, 0.72], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
            ));
        const highlightRight = Easing.out(Easing.cubic)(
          interpolate(localSec, [2.45, 4.35], [0.2, 1.0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );

        // 4. Grand golden zenith pillar swells softly as the illusion dissolves into truth
        const finalBeamGlow =
          0.52 +
          Easing.out(Easing.cubic)(
            interpolate(localSec, [dissolveSec, 5.45], [0, 0.45], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            })
          );
        const dawnHorizonWarmth = Easing.out(Easing.cubic)(
          interpolate(localSec, [4.35, 5.75], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );

        return {
          camera: cam.camera,
          vignetteBoost: cam.vignetteBoost,
          contrastBoost: cam.contrastBoost,
          moodTint:
            localSec >= dissolveSec && localSec < dissolveSec + 0.32
              ? `rgba(255, 118, 102, ${(Math.sin(((localSec - dissolveSec) / 0.32) * Math.PI) * 0.18).toFixed(3)})`
              : undefined,
          midground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>
              {/* Subtle warm amber dawn whisper blooming at the distant 2.5D vanishing point horizon */}
              <defs>
                <radialGradient id="s4-horizon-bloom" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#FFE49C" stopOpacity={(0.14 + dawnHorizonWarmth * 0.34).toFixed(3)} />
                  <stop offset="55%" stopColor="#BA855E" stopOpacity={(0.05 + dawnHorizonWarmth * 0.14).toFixed(3)} />
                  <stop offset="100%" stopColor="#BA855E" stopOpacity="0" />
                </radialGradient>
              </defs>
              <ellipse cx="540" cy="1005" rx="460" ry="185" fill="url(#s4-horizon-bloom)" />

              {/* Vast Golden Zenith Witness Beam proving nothing was ever hidden */}
              <CelestialWitnessBeam
                cx={540}
                topY={0}
                groundY={groundY}
                topWidth={240}
                bottomWidth={680}
                intensity={finalBeamGlow}
                tint={localSec >= dissolveSec && localSec < 5.05 ? 'crimsonGold' : 'gold'}
                showAstrolabe={true}
                astrolabeY={345}
                astrolabeRadius={128}
                rms={rms}
                timeSec={localSec}
              />

              {/* Dual-Path Minimalist Verdict Arch (ZERO text! Summarizes both halves of the admonition!) */}
              <DilemmaSplitArch
                cx={540}
                cy={685}
                presence={archPresence}
                highlightRight={highlightRight}
                timeSec={localSec}
              />

              {/* Left Character: Dismissive denial inside flimsy box -> smooth pivot -> 2.5D walk AWAY into horizon! */}
              {!isWalkingAway ? (
                <g transform={`translate(350, 0) scale(${pivot.turnScaleX.toFixed(3)}, 1) translate(-350, 0)`}>
                  <SculptedSilhouette
                    {...V9_THOBE_STYLE}
                    pose={localSec < 3.65 ? denyPose : lerpV3Pose(denyPose, V3_POSES.burdenedKneel, 0.15)}
                    viewAngle="threeQuarter"
                    facing={pivot.facing}
                    headYaw={localSec < 3.65 ? Math.sin(localSec * 2.8) * 0.35 : pivot.headYaw}
                    x={350}
                    y={groundY}
                    groundY={groundY}
                    scale={1.94}
                    thobePreset={localSec >= dissolveSec ? 'ivory' : 'slate'}
                    color={localSec >= dissolveSec ? undefined : '#4D5E78'}
                    backColor={localSec >= dissolveSec ? undefined : '#2A3547'}
                    headwear="none"
                    moodPreset="awe"
                    rimHighlight={localSec >= dissolveSec ? '#FFE49C' : '#D2E6FF'}
                    innerHeartGlow={localSec >= dissolveSec ? 0.18 : 0.06}
                    timeSec={localSec}
                  />
                </g>
              ) : (
                <SculptedSilhouette
                  {...V9_THOBE_STYLE}
                  pose={walkAway.pose}
                  viewAngle={walkAway.viewAngle}
                  depthWalkPhase={walkAway.depthWalkPhase}
                  depthWalkBlend={walkAway.depthWalkBlend}
                  x={walkAway.x}
                  y={walkAway.groundY}
                  groundY={walkAway.groundY}
                  scale={walkAway.scale}
                  thobePreset="ivory"
                  headwear="none"
                  moodPreset="serenity"
                  rimHighlight="#FFF4D2"
                  innerHeartGlow={0.22}
                  timeSec={localSec}
                />
              )}

              {/* Flimsy Dashed Illusion Box ("ما يعرفش عني حاجة") -> CRUMBLES with real `computeGravityDrop` at 4.25s! */}
              <IllusionBoxDissolve
                cx={350}
                bottomY={groundY}
                dissolveSec={dissolveSec}
                localSec={localSec}
              />

              {/* Wise Sage / Mentor (Right foreground, Sand Thobe + Taqiyah, facing LEFT `-1`) */}
              {sageFadeOut > 0.02 && (
                <g opacity={sageFadeOut}>
                  <SculptedSilhouette
                    {...V9_THOBE_STYLE}
                    pose={sagePose}
                    viewAngle="threeQuarter"
                    facing={-1}
                    x={sageWalk.x}
                    y={groundY - sageWalk.bobOffsetPx}
                    groundY={groundY}
                    scale={2.02}
                    thobePreset="sand"
                    headwear="taqiyah"
                    moodPreset="awe"
                    rimHighlight="#FFE8B8"
                    innerHeartGlow={0.28}
                    timeSec={localSec + 0.5}
                  />
                </g>
              )}
            </svg>
          ),
        };
      }}
    />
  );
};
