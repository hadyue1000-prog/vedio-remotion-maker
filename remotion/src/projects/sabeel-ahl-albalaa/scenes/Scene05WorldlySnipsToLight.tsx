import React from 'react';
import { Easing, interpolate } from 'remotion';
import {
  CinemaCameraShell,
  SculptedSilhouette,
  V3_POSES,
  computeBallisticArc,
  computePatternInterruptCamera,
  getProportionalPropScale,
  lerpV3Pose,
} from '../../../shared';
import { SABEEL_AHL_ALBALAA_CONFIG, getBalaaRmsAtTime } from '../config';
import {
  CelestialLoftyStation,
  MinimalShearsOfLonging,
} from '../components/StoryVisuals';

/**
 * Scene 5 (46.80s – 54.30s | 237f @ 30fps)
 * Spoken: «لو كنا في الدنيا كده ومسكت مقص وتقعد تقطع حتة جلدة حتة جلدة، كان أحب إلينا بس لو شفنا مثل هذا!»
 * Pure Visual Expressive Acting (100% ZERO Text):
 * - 0.00s – 4.10s ("لو كنا في الدنيا كده ومسكت مقص وتقعد تقطع حتة جلدة حتة جلدة"):
 *   Three rhythmic snips (`1.45s`, `2.35s`, `3.25s`) sever dark earthly ribbon-shards; each falls along a true
 *   parabolic `computeBallisticArc`, then reverses into a rising golden orb of reward!
 * - 4.20s – 7.50s ("كان أحب إلينا بس لو شفنا مثل هذا!"):
 *   Quick Punch-In + a grand golden veil parts across the upper sky revealing the luminous Horizon of Reward,
 *   while the figure gazes upward in `aweLookUp`!
 */
export const Scene05WorldlySnipsToLight: React.FC = () => {
  return (
    <CinemaCameraShell
      sceneIndex={5}
      sceneStartSec={SABEEL_AHL_ALBALAA_CONFIG.starts.s5 / SABEEL_AHL_ALBALAA_CONFIG.fps}
      getRms={getBalaaRmsAtTime}
      moodPreset="sorrow"
      bgImage={SABEEL_AHL_ALBALAA_CONFIG.plates.mercyHorizonHall}
      bgImageOpacity={0.76}
      bgImageScale={1.18}
      particleColor="#FFE49C"
      particleSecondary="#8CB6F0"
      particleCount={26}
      particleSpeed={0.88}
      filmGrainOpacity={0.055}
      renderScene={({ localSec }) => {
        const groundY = 1550;
        const heroScale = 2.0;

        // Pattern Interrupt Camera: subtle contemplative drift + Quick Punch-In on "بس لو شفنا مثل هذا!" (4.65s)
        const cam = computePatternInterruptCamera({
          localSec,
          sceneDurationSec: 7.5,
          baseMove: 'slowZoomIn',
          zoomFrom: 1.02,
          zoomTo: 1.11,
          panYFrom: 14,
          panYTo: -24,
          interruptCadenceSec: 2.35,
          punches: [
            {
              atSec: 4.65,
              zoomBoost: 0.1,
              panY: -20,
              attackSec: 0.18,
              holdSec: 0.55,
              releaseSec: 1.15,
              vignetteBoost: 0.16,
              microShakePx: 2.2,
            },
          ],
        });

        // 3 rhythmic snips ("تقطع حتة جلدة.. حتة جلدة..")
        const snipTimes = [1.35, 2.3, 3.25];
        let snipClose = 0;
        let sparkBurst = 0;
        for (const st of snipTimes) {
          if (localSec >= st - 0.18 && localSec <= st + 0.42) {
            const p = Math.sin(
              interpolate(localSec, [st - 0.18, st + 0.42], [0, Math.PI], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
              })
            );
            snipClose = Math.max(snipClose, p);
          }
          if (localSec >= st && localSec <= st + 0.55) {
            sparkBurst = Math.max(sparkBurst, 1 - (localSec - st) / 0.55);
          }
        }

        const shearsOpacity =
          Easing.out(Easing.cubic)(
            interpolate(localSec, [0.15, 0.75], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
          ) *
          (1 -
            Easing.inOut(Easing.quad)(
              interpolate(localSec, [4.35, 5.45], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
            ));

        // Unveiled Vista of Reward ("بس لو شفنا مثل هذا!")
        const vistaUnveil = Easing.out(Easing.cubic)(
          interpolate(localSec, [4.25, 5.85], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );

        // Hero pose: reflective front standing looking left at shears -> aweLookUp at unveiled golden horizon
        const aweT = Easing.inOut(Easing.cubic)(
          interpolate(localSec, [4.2, 5.6], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );
        const activePose = lerpV3Pose(
          { ...V3_POSES.frontStanding, headTilt: 8, rShoulder: 22, rElbow: 64 },
          V3_POSES.aweLookUp,
          aweT
        );
        const headYaw = interpolate(localSec, [0.6, 1.4, 4.1, 5.2], [-0.25, -0.62, -0.52, 0], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        });

        const shearsScale = getProportionalPropScale(heroScale, 'padlockOrCompass') * 1.85;

        return {
          camera: cam.camera,
          vignetteBoost: cam.vignetteBoost,
          contrastBoost: cam.contrastBoost,
          moodTint: `rgba(255, 224, 150, ${(vistaUnveil * 0.16).toFixed(3)})`,
          midground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>
              {/* Unveiled Golden Horizon Arch & Station ("بس لو شفنا مثل هذا!") */}
              {vistaUnveil > 0.02 && (
                <g opacity={vistaUnveil}>
                  <circle
                    cx="540"
                    cy="480"
                    r={180 + vistaUnveil * 95}
                    fill="none"
                    stroke="#FFE49C"
                    strokeWidth="2.2"
                    opacity="0.55"
                  />
                  <CelestialLoftyStation
                    x={540}
                    y={470}
                    scale={1.26}
                    glowProgress={vistaUnveil}
                    timeSec={localSec}
                  />
                </g>
              )}

              {/* 3 Snipped Worldly Fragments: Ballistic Gravity Drop -> Golden Ascension to Horizon */}
              {snipTimes.map((st, idx) => {
                if (localSec < st) return null;
                const arc = computeBallisticArc({
                  localSec,
                  startSec: st,
                  flightDurationSec: 0.68,
                  startX: 355,
                  startY: 985,
                  landX: 395 + idx * 42,
                  groundY: 1340,
                  arcHeightPx: 45,
                  bounces: 1,
                  restitution: 0.28,
                });
                const ascendT = Easing.inOut(Easing.cubic)(
                  interpolate(localSec, [st + 0.85, st + 2.65], [0, 1], {
                    extrapolateLeft: 'clamp',
                    extrapolateRight: 'clamp',
                  })
                );
                const fx = arc.x + (540 - arc.x) * ascendT;
                const fy = arc.y + (480 - arc.y) * ascendT;
                const fadeEnd =
                  1 -
                  interpolate(localSec, [st + 2.45, st + 3.05], [0, 1], {
                    extrapolateLeft: 'clamp',
                    extrapolateRight: 'clamp',
                  });
                if (fadeEnd <= 0.02) return null;

                return (
                  <g key={idx} transform={`translate(${fx.toFixed(1)}, ${fy.toFixed(1)})`} opacity={fadeEnd}>
                    {ascendT < 0.45 ? (
                      <rect
                        x="-9"
                        y="-5"
                        width="18"
                        height="10"
                        rx="3"
                        fill="#232B3C"
                        stroke="#DCE8F8"
                        strokeWidth="1.8"
                        transform={`rotate(${arc.rotationDeg.toFixed(1)})`}
                      />
                    ) : (
                      <>
                        <circle cx="0" cy="0" r="18" fill="#FFE49C" opacity="0.35" />
                        <circle cx="0" cy="0" r="7.5" fill="#FFFDF2" stroke="#FFE49C" strokeWidth="2" />
                      </>
                    )}
                  </g>
                );
              })}

              {/* Rhythmic Flat Minimal Shears ("ومسكت مقص وتقعد تقطع حتة جلدة حتة جلدة") */}
              <MinimalShearsOfLonging
                x={315}
                y={980}
                scale={shearsScale}
                rotationDeg={-18}
                snipClose={snipClose}
                sparkBurst={sparkBurst}
                opacity={shearsOpacity}
              />

              {/* Contemplative Believer looking from worldly trial up to the unveiled reward */}
              <SculptedSilhouette
                pose={activePose}
                viewAngle="front"
                headYaw={headYaw}
                x={565}
                y={groundY}
                groundY={groundY}
                scale={heroScale}
                thobePreset={vistaUnveil > 0.55 ? 'sand' : 'charcoal'}
                headwear="taqiyah"
                moodPreset={vistaUnveil > 0.5 ? 'serenity' : 'sorrow'}
                rimHighlight={vistaUnveil > 0.35 ? '#FFFDF2' : '#A8C6EA'}
                innerHeartGlow={0.14 + vistaUnveil * 0.34}
                timeSec={localSec}
              />
            </svg>
          ),
        };
      }}
    />
  );
};
