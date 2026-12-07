import React from 'react';
import { Easing, interpolate, spring } from 'remotion';
import {
  CinemaCameraShell,
  GuidingLantern,
  HeartLightCore,
  SculptedSilhouette,
  V3_POSES,
  computeV3Joints,
  lerpV3Pose,
  v3Lerp,
} from '../../../shared';
import { getOmniyahRmsAtTime, SABEEL_OMNIYAH_CONFIG } from '../config';

/**
 * Scene 5 (36.20s - 48.78s) — Animated Short Film Act 5 (ZERO Text):
 * Audio: "وبعدين راح ضارب الغطا بإيده! (36.2-37.6s) وطلع قعد على شفير القبر (37.6-39.5s)،
 *         وقال لها: يا نفسُ ممَّ كنتِ تبكين؟ تتمنين الرجعة؟ فها أنتِ الآن في الأمنية!
 *         فانظري ما تفعلين! مش كنتِ جوة بتقولي نفسي أرجع؟ (39.5-48.78s)"
 *
 * Visual Film Direction:
 * - MASSIVE RETINA CONTRAST SHOCK (`bg-04-sunlit-room-open-awakening.jpg` — `dawnLight`):
 * - 0.00s - 1.85s: Blinding white-gold morning flash! 5 heavy cedar wood planks explode upward and
 *   outward in spinning trajectories (`wood-cover-smash.wav`) as our Protagonist leaps out of the pit!
 * - 1.85s - 12.58s: He sits calmly on the left stone lip of the open grave trench (`seatedContemplation`, `x=335`),
 *   gesturing earnestly across the open dark pit toward his cowering smoky Soul-double (`x=735`)!
 *   At `6.9s` ("فها أنتِ الآن في الأمنية!"), golden sunlight & a `GuidingLantern` warm the trembling
 *   Soul-double from cold indigo shadow into living amber light!
 */
export const Scene05ShatterCoverConfrontSoul: React.FC = () => {
  return (
    <CinemaCameraShell
      sceneIndex={5}
      sceneStartSec={SABEEL_OMNIYAH_CONFIG.starts.s5 / 60}
      getRms={getOmniyahRmsAtTime}
      themeMode="dawnLight"
      bgImage={SABEEL_OMNIYAH_CONFIG.plates.s4SunlitRoomOpen}
      bgImageOpacity={0.95}
      bgImageScale={1.16}
      particleColor="#D4883A"
      particleSecondary="#FFE08A"
      particleCount={42}
      particleSpeed={1.15}
      filmGrainOpacity={0.06}
      vignetteStrength={0.68}
      renderScene={({ frame, fps, localSec, rms }) => {
        const smashBurst = Easing.out(Easing.cubic)(
          interpolate(localSec, [0, 1.75], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );
        const sitSettle = Easing.inOut(Easing.cubic)(
          interpolate(localSec, [1.35, 2.75], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );
        const soulAwaken = Easing.inOut(Easing.cubic)(
          interpolate(localSec, [6.8, 9.6], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );

        const smashPop = spring({
          frame,
          fps,
          config: { damping: 10, stiffness: 185 },
        });
        const flashPeak = localSec < 0.48 ? Math.sin((localSec / 0.48) * Math.PI) : 0;
        const smashShake =
          localSec < 0.75 ? Math.sin(frame * 3.8) * (1 - localSec / 0.75) * 24 : 0;

        const zoom =
          localSec < 2.75
            ? v3Lerp(1.32, 0.98, sitSettle)
            : interpolate(localSec, [2.75, 12.5], [0.98, 1.12], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
              });
        const panY = v3Lerp(-45, 35, sitSettle);

        const pitY = 1615;
        // Expressive gesturing arm while seated on the edge of the grave talking to his soul!
        const gestureSwing = sitSettle * Math.sin(localSec * 3.4) * (10 + rms * 18);
        const seatedGesturePose = {
          ...V3_POSES.seatedContemplation,
          rShoulder: 58 + gestureSwing,
          rElbow: 36 - gestureSwing * 0.5,
          headTilt: -4 + Math.sin(localSec * 2.2) * 5,
        };
        const heroPose = lerpV3Pose(V3_POSES.breakthroughLeap, seatedGesturePose, sitSettle);
        const heroX = v3Lerp(530, 335, sitSettle);
        const heroY = v3Lerp(pitY - 265 * smashPop, pitY - 142, sitSettle);
        const heroJoints = computeV3Joints(heroPose, heroX, heroY, 1.5, 1);

        // Soul-double sitting on the opposite edge of the open trench: cowering -> awakening!
        const soulPose = lerpV3Pose(V3_POSES.burdenedKneel, V3_POSES.dhikrPalms, soulAwaken);
        const soulY = pitY - v3Lerp(128, 168, soulAwaken);
        const soulTremor = (1 - soulAwaken) * Math.sin(frame * 0.65) * 4;

        return {
          camera: { zoom, panY, shakeX: smashShake, shakeY: smashShake * 0.6 },
          foregroundBlurPx: 4,
          midground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>
              <defs>
                <radialGradient id="s5SunGift" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.92" />
                  <stop offset="48%" stopColor="#FFE08A" stopOpacity="0.45" />
                  <stop offset="100%" stopColor="#FFE08A" stopOpacity="0" />
                </radialGradient>
              </defs>

              {/* Open dark grave pit right in the sunlit courtyard floor (`x=530, y=1615`) */}
              <polygon
                points="330,1585 730,1585 775,1675 285,1675"
                fill="#120C09"
                stroke="#8A6240"
                strokeWidth="6"
              />
              <polygon
                points="348,1595 712,1595 742,1662 318,1662"
                fill="#060403"
              />

              {/* 5 Heavy Cedar Planks blasting upward & spinning away when he slams the cover open! */}
              {smashBurst < 0.96 &&
                [-2, -1, 0, 1, 2].map((dir, i) => {
                  const px = 530 + dir * 75 + dir * smashBurst * 320 + (i % 2 === 0 ? -45 : 45) * smashBurst;
                  const py =
                    1560 -
                    Math.sin(Math.min(1, smashBurst * 1.15) * Math.PI * 0.82) * (680 + (i % 3) * 140) +
                    smashBurst * smashBurst * 240;
                  const rot = dir * smashBurst * (195 + i * 42) + (i - 2) * 18;
                  return (
                    <rect
                      key={i}
                      x="-85"
                      y="-16"
                      width="170"
                      height="32"
                      rx="5"
                      transform={`translate(${px}, ${py}) rotate(${rot})`}
                      fill="#4A301E"
                      stroke="#FFE49C"
                      strokeWidth="2.5"
                      opacity={1 - smashBurst * 0.92}
                    />
                  );
                })}

              {/* Shockwave ring on cover smash */}
              {smashBurst < 0.85 && (
                <circle
                  cx="530"
                  cy="1560"
                  r={70 + smashBurst * 720}
                  fill="none"
                  stroke="#D4883A"
                  strokeWidth={14 * (1 - smashBurst)}
                  opacity={1 - smashBurst}
                />
              )}

              {/* Floating Golden "Wish / Living Day" Sun-Lantern shining between Protagonist & his Soul */}
              {sitSettle > 0.2 && (
                <g opacity={sitSettle}>
                  <circle cx="535" cy="1210" r={165 + soulAwaken * 85 + rms * 28} fill="url(#s5SunGift)" />
                  <GuidingLantern
                    x={535}
                    y={1165 + Math.sin(localSec * 2) * 10}
                    scale={1.32 + soulAwaken * 0.2}
                    glowIntensity={1.25 + soulAwaken * 0.45}
                    glowColor="#FFB84D"
                    frame={frame}
                  />
                </g>
              )}

              {/* Protagonist seated calmly on the left edge of the grave ("شَفِير القبر") addressing his Soul */}
              <SculptedSilhouette
                pose={heroPose}
                x={heroX}
                y={heroY}
                scale={1.5}
                facing={1}
                color="#1E140E"
                backColor="#4A3426"
                glowColor="#FFE08A"
                rimHighlight="#FFF8E6"
                showScarf
                scarfColor="#C87335"
                scarfLength={125}
                scarfWind={1.1}
                showCloak
                cloakColor="#332218"
                showReflection={false}
                shadowY={pitY + 12}
                frame={frame}
              />
              <HeartLightCore
                x={heroJoints.chest.x}
                y={heroJoints.chest.y}
                scale={0.68}
                awakening={1}
                frame={frame}
              />

              {/* His Soul-Double ("يا نفس") on the right edge of the pit: trembling blue-grey -> warm gold awakening! */}
              {sitSettle > 0.15 && (
                <g opacity={sitSettle * 0.88}>
                  <SculptedSilhouette
                    pose={soulPose}
                    x={735 + soulTremor}
                    y={soulY}
                    scale={1.42}
                    facing={-1}
                    color={soulAwaken > 0.5 ? 'rgba(186, 122, 56, 0.78)' : 'rgba(92, 112, 148, 0.68)'}
                    backColor={soulAwaken > 0.5 ? 'rgba(138, 84, 34, 0.62)' : 'rgba(58, 72, 102, 0.55)'}
                    glowColor={soulAwaken > 0.5 ? '#FFE08A' : '#8CB6F0'}
                    rimHighlight="#FFFFFF"
                    showScarf={false}
                    showReflection={false}
                    shadowY={pitY + 12}
                    frame={frame + 12}
                  />
                </g>
              )}
            </svg>
          ),
          overlay:
            flashPeak > 0.02 ? (
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  backgroundColor: '#FFFDF6',
                  opacity: flashPeak * 0.86,
                  pointerEvents: 'none',
                }}
              />
            ) : undefined,
        };
      }}
    />
  );
};
