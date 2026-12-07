import React from 'react';
import { Easing, interpolate } from 'remotion';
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
 * Scene 4 (19.65s - 28.65s) — Intimate Emotional Heart of the Film (100% Zero Text):
 * Spoken:
 *   19.65s - 25.00s: "إِذَا صَحَّ مِنْكَ الوُدُّ... بس... بس تحبني بس!"
 *   25.00s - 28.65s: "نسأل الله عز وجل أن يجعلنا في مواضع حبه..."
 *
 * v6.1 Expressive Choreography:
 * - Set inside the mirror-still starry emerald-gold water courtyard (`bg-05-starlit-water-sanctuary.jpg`, `floorY=1535`).
 * - 0.00s - 2.60s: Standing quietly in `sincereYearning` (both articulated hands cradling his glowing chest).
 * - 2.60s - 5.60s ("بس.. بس تحبني بس!"): Intimate camera push-in (`zoom: 1.48`) as he drops gently onto his
 *   knees (`humbleDuaKneel`), shoulders trembling softly (`tremor: 0.42`), both sculpted `duaCup` palms raised
 *   earnestly toward the emerald-gold nebula as luminous tear-sparks rise!
 * - 5.60s - 9.00s ("أن يجعلنا في مواضع حبه"): A living emerald-gold star-drop of Divine Affection (`الود`)
 *   descends from the nebula straight into his cupped palms (`6.8s`), merging into his chest & sending 5
 *   concentric emerald-gold ripples across the water courtyard!
 */
export const Scene04IntimatePleaOfLove: React.FC = () => {
  return (
    <CinemaCameraShell
      sceneIndex={4}
      sceneStartSec={SABEEL_TAHLU_CONFIG.starts.s4 / 60}
      getRms={getTahluRmsAtTime}
      themeMode="cosmos"
      bgImage={SABEEL_TAHLU_CONFIG.plates.s4StarlitWater}
      bgImageOpacity={0.94}
      bgImageScale={1.16}
      skyGradient="radial-gradient(ellipse at 50% 30%, #103238 0%, #07161C 58%, #03080B 100%)"
      horizonGlowColor="rgba(124, 199, 172, 0.32)"
      particleColor="#FFE49C"
      particleSecondary="#7CC7AC"
      particleCount={46}
      particleSpeed={0.95}
      filmGrainOpacity={0.06}
      vignetteStrength={0.8}
      renderScene={({ frame, localSec, rms }) => {
        // 2.60s local = 22.25s global ("بس.. بس تحبني بس!")
        const kneelPlea = Easing.inOut(Easing.cubic)(
          interpolate(localSec, [2.45, 3.85], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );
        // 5.2s..7.2s local = 24.85s..26.85s global ("أن يجعلنا في مواضع حبه" — star-drop descends!)
        const dropDescend = Easing.inOut(Easing.cubic)(
          interpolate(localSec, [4.95, 7.15], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );
        const loveAwaken = Easing.out(Easing.cubic)(
          interpolate(localSec, [6.85, 8.65], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );

        const zoom =
          localSec < 5.2
            ? v3Lerp(1.2, 1.48, kneelPlea)
            : v3Lerp(1.48, 1.28, loveAwaken);
        const panY = v3Lerp(18, 62, kneelPlea) - loveAwaken * 18;

        const floorY = 1535;
        const heroScale = 1.78;
        const heroX = 505;

        const pleaPose = lerpV3Pose(V3_POSES.sincereYearning, V3_POSES.humbleDuaKneel, kneelPlea);
        const activePose = lerpV3Pose(pleaPose, V3_POSES.heartTouch, loveAwaken * 0.35);

        const probe = computeV3Joints(activePose, heroX, 0, heroScale, 1);
        const heroJoints = computeV3Joints(activePose, heroX, floorY - probe.lowestY, heroScale, 1);

        // Emotional tremble peaks during "بس تحبني بس!" (2.7s - 5.5s), then calms into serene peace!
        const activeTremor =
          localSec >= 2.6 && localSec <= 6.8
            ? Math.sin(((localSec - 2.6) / 4.2) * Math.PI) * 0.42
            : 0;

        // Descending star-drop coordinates from upper nebula `(545, 680)` to cupped hands!
        const dropTargetX = heroJoints.rHand.x + 14;
        const dropTargetY = heroJoints.rHand.y - 12;
        const dropX = v3Lerp(545, dropTargetX, dropDescend);
        const dropY = v3Lerp(690, dropTargetY, dropDescend);
        const dropVisible = localSec >= 4.7 && dropDescend < 0.99;

        return {
          camera: { zoom, panY },
          foregroundBlurPx: 4.5,
          midground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>
              <defs>
                <radialGradient id="s4WuddAura" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#FFFDF5" stopOpacity="0.88" />
                  <stop offset="40%" stopColor="#FFE49C" stopOpacity="0.38" />
                  <stop offset="75%" stopColor="#7CC7AC" stopOpacity="0.18" />
                  <stop offset="100%" stopColor="#7CC7AC" stopOpacity="0" />
                </radialGradient>
              </defs>

              {/* Concentric emerald-and-gold water ripples expanding across the mirror pool */}
              {Array.from({ length: 5 }).map((_, i) => {
                const speed = loveAwaken > 0.05 ? 0.55 : 0.28;
                const p = ((localSec * speed + i * 0.2) % 1);
                const maxRx = 190 + loveAwaken * 240;
                const rx = 45 + p * maxRx;
                return (
                  <ellipse
                    key={`rip-${i}`}
                    cx={heroX + 15}
                    cy={floorY + 6}
                    rx={rx}
                    ry={rx * 0.16}
                    fill="none"
                    stroke={i % 2 === 0 ? '#FFE49C' : '#7CC7AC'}
                    strokeWidth={(2.8 + loveAwaken * 1.4) * (1 - p)}
                    opacity={(1 - p) * (0.42 + loveAwaken * 0.45)}
                  />
                );
              })}

              {/* Warm Spiritual Aura blooming as Divine Affection ("الود") touches the heart */}
              <circle
                cx={heroJoints.chest.x}
                cy={heroJoints.chest.y}
                r={175 + loveAwaken * 165 + rms * 42}
                fill="url(#s4WuddAura)"
                opacity={0.45 + loveAwaken * 0.52}
              />

              {/* Kneeling Believer with Sculpted `duaCup` Palms Yearning Upward */}
              <SculptedSilhouette
                pose={activePose}
                x={heroX}
                y={0}
                groundY={floorY}
                scale={heroScale}
                facing={1}
                color="#FFF8EC"
                backColor="#BFA992"
                glowColor="#FFE49C"
                rimHighlight="#FFFFFF"
                showScarf
                scarfColor="#D89B58"
                scarfLength={125}
                scarfWind={1.0 + loveAwaken * 0.45}
                showCloak
                cloakColor="#1D2630"
                tremor={activeTremor}
                innerHeartGlow={0.65 + loveAwaken * 0.35}
                showReflection
                reflectionOpacity={0.34}
                frame={frame}
              />

              {/* Delicate luminous tear-sparks of sincere longing rising during "بس تحبني بس!" */}
              {kneelPlea > 0.35 &&
                loveAwaken < 0.8 &&
                [0, 1, 2].map((tIdx) => {
                  const tp = ((localSec * 0.65 + tIdx * 0.33) % 1);
                  const tx = heroJoints.head.x + 18 + Math.sin(tp * 5 + tIdx) * 14;
                  const ty = heroJoints.head.y + 8 - tp * 145;
                  return (
                    <circle
                      key={`tear-${tIdx}`}
                      cx={tx}
                      cy={ty}
                      r={3.8 * (1 - tp * 0.5)}
                      fill="#FFFDF5"
                      opacity={(1 - tp) * 0.82}
                    />
                  );
                })}

              {/* Descending Emerald-Gold Star-Drop of Divine Love ("مواضع حبه") */}
              {dropVisible && (
                <g>
                  <line
                    x1={dropX}
                    y1={dropY - 95}
                    x2={dropX}
                    y2={dropY}
                    stroke="#FFE49C"
                    strokeWidth="2.5"
                    opacity={0.45}
                  />
                  <HeartLightCore
                    x={dropX}
                    y={dropY}
                    scale={0.78 + dropDescend * 0.16}
                    awakening={1}
                    frame={frame}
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
