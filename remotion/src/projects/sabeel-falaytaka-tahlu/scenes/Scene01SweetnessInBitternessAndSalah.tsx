import React from 'react';
import { Easing, Img, interpolate, staticFile } from 'remotion';
import {
  CinemaCameraShell,
  HeartLightCore,
  SculptedSilhouette,
  V3_POSES,
  computeV3Joints,
  lerpV3Pose,
  v3Lerp,
} from '../../../shared';
import { getTahluRmsAtTime, SABEEL_TAHLU_CONFIG } from '../config';

/**
 * Scene 1 (0.00s - 6.45s) — Pure Visual Storytelling (100% Zero Text):
 * Spoken:
 *   0.00s - 2.77s: "فَلَيْتَكَ تَحْلُو وَالحَيَاةُ مَرِيرَةٌ..."
 *   2.77s - 6.45s: "ما يضر! المهم أكون أنا صلّيت يعني كويس، صمت كويس..."
 *
 * v6.1 Expressive Choreography:
 * - Frame-0 Action Hook (0.00s - 2.75s): Immediate close-up inside the rain-lashed, thorny stone courtyard
 *   (`bg-01-thorny-rain-courtyard.jpg`). Cold rain streaks & creeping dark brambles surround the hero,
 *   yet his cupped hands cradle a warm, living golden orb of Divine Sweetness (`فليتك تحلو`) at his chest.
 * - Act 1B (2.75s - 6.45s): Smooth environmental transformation into the warm candlelit Mihrab sanctuary
 *   (`bg-02-moonlit-mihrab-niche.jpg`) beneath a luminous silver fasting crescent (`صمت كويس`).
 *   The believer performs a complete, reverent, 100% modest & grounded Salah flow:
 *   `qiyamPrayer` (hands folded closely on chest) -> `rukooBow` -> `prostrationSujood` (forehead, palms, knees & toes on prayer rug).
 */
export const Scene01SweetnessInBitternessAndSalah: React.FC = () => {
  return (
    <CinemaCameraShell
      sceneIndex={1}
      sceneStartSec={SABEEL_TAHLU_CONFIG.starts.s1 / 60}
      getRms={getTahluRmsAtTime}
      themeMode="dark"
      bgImage={SABEEL_TAHLU_CONFIG.plates.s1ThornyCourtyard}
      bgImageOpacity={0.92}
      bgImageScale={1.16}
      skyGradient="radial-gradient(ellipse at 50% 34%, #1A2436 0%, #0D1119 58%, #05070B 100%)"
      horizonGlowColor="rgba(255, 214, 128, 0.28)"
      particleColor="#FFE49C"
      particleSecondary="#8CB6F0"
      particleCount={36}
      particleSpeed={1.15}
      filmGrainOpacity={0.065}
      vignetteStrength={0.85}
      renderScene={({ frame, localSec, rms }) => {
        const toMihrab = Easing.inOut(Easing.cubic)(
          interpolate(localSec, [2.55, 3.25], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );
        const toRukoo = Easing.inOut(Easing.cubic)(
          interpolate(localSec, [3.95, 4.65], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );
        const toSujood = Easing.inOut(Easing.cubic)(
          interpolate(localSec, [4.85, 5.65], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );

        // Frame-0 dramatic close-up hook (zoom 1.46 -> 1.18) -> pulls wide for Salah & Sujood (1.04 -> 1.12)
        const zoom =
          localSec < 2.55
            ? interpolate(localSec, [0, 2.55], [1.46, 1.18], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
            : localSec < 4.85
              ? v3Lerp(1.18, 1.02, toMihrab)
              : v3Lerp(1.02, 1.14, toSujood);

        const panY =
          localSec < 2.55
            ? interpolate(localSec, [0, 2.55], [-65, -10], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
            : v3Lerp(-10, 42, toSujood);

        const floorY = v3Lerp(1585, 1565, toMihrab);
        const heroScale = 1.72;
        const heroX = v3Lerp(540, 485, toSujood);

        // Expressive Pose Arc: Yearning/Sweetness -> Reverent Qiyam -> Dignified Ruku' -> Modest Grounded Sujood
        const sweetnessPose = lerpV3Pose(
          V3_POSES.sincereYearning,
          V3_POSES.dhikrPalms,
          0.45 + Math.sin(localSec * 2.2) * 0.15
        );
        const qiyamBlend = lerpV3Pose(sweetnessPose, V3_POSES.qiyamPrayer, toMihrab);
        const rukooBlend = lerpV3Pose(qiyamBlend, V3_POSES.rukooBow, toRukoo);
        const activePose = lerpV3Pose(rukooBlend, V3_POSES.prostrationSujood, toSujood);

        // Probe joints for warm sweetness orb placement in Act 1A
        const probe = computeV3Joints(activePose, heroX, 0, heroScale, 1);
        const resolvedPelvisY = floorY - probe.lowestY;
        const heroJoints = computeV3Joints(activePose, heroX, resolvedPelvisY, heroScale, 1);

        const thornRetreat = toMihrab * 240;
        const rainOpacity = 1 - toMihrab;

        return {
          camera: { zoom, panY },
          bgImageOpacityOverride: 0.92 * (1 - toMihrab),
          moodTint:
            toMihrab > 0.02
              ? `rgba(42, 26, 12, ${(toMihrab * 0.22).toFixed(3)})`
              : 'rgba(10, 16, 28, 0.24)',
          foregroundBlurPx: 4,
          background:
            toMihrab > 0.01 ? (
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  opacity: toMihrab * 0.96,
                }}
              >
                <Img
                  src={staticFile(SABEEL_TAHLU_CONFIG.plates.s1MoonlitMihrab)}
                  style={{ width: '100%', height: '100%', objectFit: 'cover', transform: 'scale(1.14)' }}
                />
              </div>
            ) : undefined,
          midground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>
              <defs>
                <radialGradient id="s1SweetnessGlow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#FFFDF5" stopOpacity="0.92" />
                  <stop offset="35%" stopColor="#FFE08A" stopOpacity="0.48" />
                  <stop offset="100%" stopColor="#D4883A" stopOpacity="0" />
                </radialGradient>
              </defs>

              {/* Act 1B: Luminous silver fasting crescent ("صمت كويس") inside the night sky archway */}
              {toMihrab > 0.05 && (
                <g opacity={toMihrab}>
                  <circle cx="515" cy="835" r={82 + rms * 18} fill="rgba(255, 244, 214, 0.16)" />
                  <path
                    d="M 536 798 A 38 38 0 1 1 495 852 A 30 30 0 1 0 536 798 Z"
                    fill="#FFFDF5"
                    opacity="0.94"
                  />
                  {/* Woven luminous prayer rug anchored cleanly on the Mihrab sandstone floor */}
                  <polygon
                    points={`245,${floorY - 22} 845,${floorY - 22} 895,${floorY + 34} 195,${floorY + 34}`}
                    fill="rgba(168, 104, 56, 0.28)"
                    stroke="rgba(255, 228, 156, 0.62)"
                    strokeWidth="2.6"
                  />
                  <polygon
                    points={`275,${floorY - 14} 815,${floorY - 14} 855,${floorY + 24} 235,${floorY + 24}`}
                    fill="none"
                    stroke="rgba(255, 228, 156, 0.32)"
                    strokeWidth="1.6"
                  />
                </g>
              )}

              {/* Act 1A: Cold diagonal rain streaks ("والحياة مريرة") evaporating near hero's warm golden aura */}
              {rainOpacity > 0.02 && (
                <g opacity={rainOpacity}>
                  {Array.from({ length: 42 }).map((_, i) => {
                    const rx = ((i * 97 + frame * 5 - thornRetreat * 0.1) % 1160) - 40;
                    const ry = ((i * 173 + frame * 26) % 1680) - 80;
                    const distToHeart = Math.hypot(rx - heroJoints.chest.x, ry - heroJoints.chest.y);
                    if (distToHeart < 235) return null; // Warmth of faith melts bitter rain!
                    return (
                      <line
                        key={i}
                        x1={rx}
                        y1={ry}
                        x2={rx - 10}
                        y2={ry + 48}
                        stroke="rgba(180, 210, 245, 0.36)"
                        strokeWidth="2"
                        strokeLinecap="round"
                      />
                    );
                  })}
                </g>
              )}

              {/* Warm Golden Sweetness Aura ("فليتك تحلو") */}
              <circle
                cx={localSec < 2.8 ? (heroJoints.rHand.x + heroJoints.chest.x) * 0.5 : heroJoints.chest.x}
                cy={localSec < 2.8 ? (heroJoints.rHand.y + heroJoints.chest.y) * 0.5 : heroJoints.chest.y}
                r={v3Lerp(245, 190, toMihrab) + rms * 45}
                fill="url(#s1SweetnessGlow)"
              />

              {/* Reverent Grounded Believer (v6.1 Modest Thobe & Over-the-Back Cloak) */}
              <SculptedSilhouette
                pose={activePose}
                x={heroX}
                y={0}
                groundY={floorY}
                scale={heroScale}
                facing={1}
                color="#FFF8EC"
                backColor="#C5AC92"
                glowColor="#FFE49C"
                rimHighlight="#FFFFFF"
                showScarf
                scarfColor="#D89652"
                scarfLength={125}
                scarfWind={v3Lerp(1.6, 0.85, toMihrab)}
                showCloak
                cloakColor="#362419"
                innerHeartGlow={0.88}
                showReflection
                reflectionOpacity={v3Lerp(0.28, 0.18, toMihrab)}
                frame={frame}
              />

              {/* Living Golden Drop of Sweetness cradled between hands in Act 1A */}
              {toMihrab < 0.85 && (
                <g opacity={1 - toMihrab * 1.15}>
                  <HeartLightCore
                    x={heroJoints.rHand.x + 12}
                    y={heroJoints.rHand.y - 16}
                    scale={0.86 + rms * 0.18}
                    awakening={1}
                    frame={frame}
                  />
                </g>
              )}

              {/* Tranquil golden prayer ripples expanding along the mat when forehead touches ground in Sujood */}
              {toSujood > 0.55 &&
                [0, 1].map((rIdx) => {
                  const p = ((localSec * 0.85 + rIdx * 0.5) % 1);
                  return (
                    <ellipse
                      key={rIdx}
                      cx={heroJoints.head.x}
                      cy={floorY + 2}
                      rx={26 + p * 185}
                      ry={6 + p * 28}
                      fill="none"
                      stroke="#FFE49C"
                      strokeWidth={3 * (1 - p)}
                      opacity={(toSujood - 0.55) * 2.2 * (1 - p) * 0.72}
                    />
                  );
                })}
            </svg>
          ),
        };
      }}
    />
  );
};
