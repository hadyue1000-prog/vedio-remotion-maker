import React from 'react';
import { Easing, interpolate, spring } from 'remotion';
import {
  CelestialHourglass,
  CinemaCameraShell,
  HeartLightCore,
  SculptedSilhouette,
  V3_POSES,
  computeV3Joints,
  lerpV3Pose,
  v3Lerp,
} from '../../../shared';
import { getOmniyahRmsAtTime, SABEEL_OMNIYAH_CONFIG } from '../config';

/**
 * Scene 7 (59.65s - 70.90s) — Animated Short Film Act 7 (ZERO Text):
 * Audio: "فأقول لها كدة: لو متنا هنقول لربنا إيه؟ وهعمل إيه؟ وهيبقى راح عليّا عمري وحياتي! (59.65-65.5s)
 *         مش هضيّعها بشهواتٍ عاجلة يا نفس! (65.5-68.8s)
 *         ويفضل يقول لها كدة: لو راحت نفسي يبقى خلاص (68.8-70.9s)."
 *
 * Visual Film Direction:
 * - Crimson Mirage Canyon (`bg-06-crimson-mirage-canyon.jpg` — `crimson`):
 * - 0.00s - 5.85s: Towering `CelestialHourglass` above the canyon drains golden sand rapidly ("عمري وحياتي"),
 *   while 8 seductive crimson-ruby glass mirage bubbles (hiding black thorns inside — "شهوات عاجلة")
 *   swirl inward, pulling the Protagonist's smoky Soul-double toward the dark canyon abyss!
 * - 5.85s - 11.25s ("مش هضيعها بشهوات عاجلة يا نفس!"): Protagonist sweeps a blazing golden arc
 *   (`glass-mirage-shatter.wav`), shattering all 8 crimson mirage bubbles into harmless dust, pulling his
 *   Soul back onto the narrow golden path, and shielding his awakened `HeartLightCore`!
 */
export const Scene07ShatteringFleetingMirages: React.FC = () => {
  return (
    <CinemaCameraShell
      sceneIndex={7}
      sceneStartSec={SABEEL_OMNIYAH_CONFIG.starts.s7 / 60}
      getRms={getOmniyahRmsAtTime}
      themeMode="crimson"
      bgImage={SABEEL_OMNIYAH_CONFIG.plates.s6CrimsonCanyon}
      bgImageOpacity={0.94}
      bgImageScale={1.18}
      particleColor="#FF6B63"
      particleSecondary="#FFE08A"
      particleCount={42}
      particleSpeed={1.35}
      filmGrainOpacity={0.07}
      vignetteStrength={0.9}
      renderScene={({ frame, fps, localSec, rms }) => {
        const lureProg = Easing.inOut(Easing.cubic)(
          interpolate(localSec, [0.2, 5.7], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );
        const isSweep = localSec >= 5.85;
        const sweepSpring = spring({
          frame: Math.max(0, frame - Math.round(5.85 * fps)),
          fps,
          config: { damping: 11, stiffness: 175 },
        });
        const shatterProg = Easing.out(Easing.cubic)(
          interpolate(localSec, [5.85, 7.65], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );
        const protectHeart = Easing.inOut(Easing.cubic)(
          interpolate(localSec, [8.2, 9.6], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );

        const sweepShake =
          isSweep && localSec < 6.45
            ? Math.sin(frame * 3.8) * (1 - (localSec - 5.85) / 0.6) * 18
            : 0;

        const zoom = !isSweep
          ? v3Lerp(1.04, 1.24, lureProg)
          : v3Lerp(1.24, 1.12, sweepSpring) + protectHeart * 0.14;
        const panY = v3Lerp(0, 35, protectHeart);

        const floorY = 1675;
        const preSweepPose = lerpV3Pose(V3_POSES.shieldingStorm, V3_POSES.reachingUp, 0.35);
        const postSweepPose = lerpV3Pose(V3_POSES.breakthroughLeap, V3_POSES.heartTouch, protectHeart);
        const heroPose = lerpV3Pose(preSweepPose, postSweepPose, sweepSpring);
        const heroX = 505;
        const heroY = floorY - 195;
        const heroJoints = computeV3Joints(heroPose, heroX, heroY, 1.54, 1);

        // Soul-double gets pulled right toward crimson crystals (`x: 560 -> 710`) then rescued back (`-> 515`)!
        const soulX = !isSweep ? v3Lerp(555, 705, lureProg) : v3Lerp(705, 515, sweepSpring);

        // 8 Deceptive Crimson Mirage Orbs ("الشهوات العاجلة")
        const mirages = [
          { bx: 245, by: 1080, r: 46 },
          { bx: 815, by: 1040, r: 52 },
          { bx: 195, by: 1320, r: 42 },
          { bx: 845, by: 1295, r: 48 },
          { bx: 315, by: 1465, r: 38 },
          { bx: 755, by: 1450, r: 44 },
          { bx: 345, by: 910, r: 36 },
          { bx: 710, by: 885, r: 40 },
        ];

        return {
          camera: { zoom, panY, shakeX: sweepShake, shakeY: sweepShake * 0.5 },
          foregroundBlurPx: 4.5,
          midground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>
              {/* Looming Lifespan Hourglass draining golden sand rapidly until protected at 5.85s */}
              <CelestialHourglass
                x={505}
                y={525}
                scale={1.36}
                sandProgress={
                  !isSweep
                    ? interpolate(localSec, [0, 5.85], [0.16, 0.82], {
                        extrapolateLeft: 'clamp',
                        extrapolateRight: 'clamp',
                      })
                    : 0.82
                }
                glowColor="#FFE08A"
                frame={frame}
              />

              {/* 8 Hypnotic Crimson-Ruby Mirage Bubbles (glossy outside, black thorns inside!) -> Shatter at 5.85s! */}
              {shatterProg < 0.96 &&
                mirages.map((m, idx) => {
                  const floatX = m.bx + Math.sin(localSec * 2.1 + idx) * 24 + (m.bx < 505 ? lureProg * 55 : -lureProg * 55);
                  const floatY = m.by + Math.cos(localSec * 1.8 + idx * 1.3) * 22;

                  if (!isSweep) {
                    return (
                      <g key={idx} transform={`translate(${floatX}, ${floatY})`}>
                        <circle cx="0" cy="0" r={m.r * 1.65} fill="rgba(255, 68, 92, 0.22)" />
                        <circle
                          cx="0"
                          cy="0"
                          r={m.r}
                          fill="rgba(255, 76, 104, 0.28)"
                          stroke="#FF7A8A"
                          strokeWidth="3"
                        />
                        {/* Hidden dark jagged thorn inside the alluring bubble! */}
                        <polygon
                          points={`0,${-m.r * 0.62} ${m.r * 0.22},0 ${m.r * 0.58},${m.r * 0.35} 0,${m.r * 0.2} ${-m.r * 0.55},${m.r * 0.38} ${-m.r * 0.2},0`}
                          fill="#14060A"
                        />
                        <circle cx={-m.r * 0.32} cy={-m.r * 0.34} r={m.r * 0.2} fill="rgba(255, 255, 255, 0.55)" />
                      </g>
                    );
                  }

                  // Shattering into 5 sharp ruby glass shards flying outward!
                  return (
                    <g key={idx} opacity={1 - shatterProg}>
                      {[0, 1, 2, 3, 4].map((sIdx) => {
                        const ang = (sIdx / 5) * Math.PI * 2 + idx;
                        const dist = shatterProg * (140 + sIdx * 38);
                        const sx = floatX + Math.cos(ang) * dist;
                        const sy = floatY + Math.sin(ang) * dist + shatterProg * shatterProg * 140;
                        return (
                          <polygon
                            key={sIdx}
                            points="-12,-8 14,0 -6,12"
                            transform={`translate(${sx}, ${sy}) rotate(${shatterProg * 280 * (sIdx % 2 === 0 ? 1 : -1)})`}
                            fill="#FF6B7A"
                          />
                        );
                      })}
                    </g>
                  );
                })}

              {/* Blazing Golden Rejection Shockwave Ring at 5.85s ("مش هضيعها بشهوات عاجلة!") */}
              {isSweep && shatterProg < 0.9 && (
                <circle
                  cx={heroX}
                  cy={heroY - 40}
                  r={75 + shatterProg * 720}
                  fill="none"
                  stroke="#FFE49C"
                  strokeWidth={16 * (1 - shatterProg)}
                  opacity={1 - shatterProg}
                />
              )}

              {/* Rescued Soul-Double pulled back safely behind Protagonist on the narrow golden path */}
              <SculptedSilhouette
                pose={isSweep ? V3_POSES.heartTouch : V3_POSES.reachingUp}
                x={soulX}
                y={heroY + 6}
                scale={1.44}
                facing={1}
                color={isSweep ? 'rgba(255, 224, 156, 0.55)' : 'rgba(225, 135, 155, 0.55)'}
                backColor="rgba(110, 75, 88, 0.4)"
                glowColor={isSweep ? '#FFE49C' : '#FF6B7A'}
                showScarf={false}
                showShadow={false}
                showReflection={false}
                opacity={0.78 - protectHeart * 0.35}
                frame={frame + 11}
              />

              {/* Cloaked Protagonist standing firm on the narrow golden path & shielding his HeartLightCore */}
              <SculptedSilhouette
                pose={heroPose}
                x={heroX}
                y={heroY}
                scale={1.54}
                facing={1}
                color="#FFF8EC"
                backColor="#C2A890"
                glowColor="#FFE49C"
                rimHighlight="#FFFFFF"
                showScarf
                scarfColor="#E09B52"
                scarfLength={145}
                scarfWind={isSweep ? 2.4 + rms * 0.5 : 1.1}
                showCloak
                cloakColor="#291B14"
                showReflection={false}
                shadowY={floorY}
                frame={frame}
              />

              <HeartLightCore
                x={heroJoints.chest.x}
                y={heroJoints.chest.y}
                scale={0.76 + protectHeart * 0.34}
                awakening={isSweep ? 1 : 0.55}
                frame={frame}
              />
            </svg>
          ),
        };
      }}
    />
  );
};
