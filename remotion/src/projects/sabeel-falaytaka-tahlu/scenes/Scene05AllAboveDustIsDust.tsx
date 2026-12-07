import React from 'react';
import { Easing, interpolate } from 'remotion';
import {
  CinemaCameraShell,
  FlockOfBirds,
  SculptedSilhouette,
  ShatteringChains,
  V3_POSES,
  WorldlyIllusionsToDust,
  buildV3WalkPose,
  lerpV3Pose,
  v3Lerp,
} from '../../../shared';
import { getTahluRmsAtTime, SABEEL_TAHLU_CONFIG } from '../config';

/**
 * Scene 5 (28.65s - 38.18s) — Grand Dawn Desert Finale (100% Zero Text):
 * Spoken:
 *   28.65s - 32.15s: "إِذَا صَحَّ مِنْكَ الوُدُّ فَالكُلُّ هَيِّنٌ..." (Peak at 28.87s!)
 *   32.15s - 38.18s: "وَكُلُّ الَّذِي فَوْقَ التُّرَابِ... تُرَابُ! وَكُلُّ الَّذِي فَوْقَ التُّرَابِ تُرَابُ." (Peaks 32.28s & 36.62s!)
 *
 * v6.1 Expressive Choreography:
 * - Massive Retina Contrast Shock into `dawnLight` (`bg-06-dawn-desert-horizon.jpg`, sunlit sandstone trail `floorY=1585`).
 * - 0.00s - 3.50s ("فالكل هين!"): Heavy iron fetters (`ShatteringChains`) snap & scatter effortlessly on Frame 14 (`28.88s`),
 *   as our cloaked traveler strides peacefully forward (`buildV3WalkPose`) leaving glowing golden footsteps!
 * - 3.50s - 9.53s ("وكل الذي فوق التراب تراب!"): Looming gilded crowns, treasure goblets, palace towers & obelisks
 *   (`WorldlyIllusionsToDust`) crack open and disintegrate completely into drifting golden-brown desert sand carried
 *   away by the morning wind alongside 14 soaring birds (`FlockOfBirds`), while the believer stands serene facing the dawn!
 */
export const Scene05AllAboveDustIsDust: React.FC = () => {
  return (
    <CinemaCameraShell
      sceneIndex={5}
      sceneStartSec={SABEEL_TAHLU_CONFIG.starts.s5 / 60}
      getRms={getTahluRmsAtTime}
      themeMode="dawnLight"
      bgImage={SABEEL_TAHLU_CONFIG.plates.s5DawnDesert}
      bgImageOpacity={0.96}
      bgImageScale={1.15}
      particleColor="#D49248"
      particleSecondary="#FFE49C"
      particleCount={52}
      particleSpeed={1.35}
      filmGrainOpacity={0.055}
      vignetteStrength={0.58}
      renderScene={({ frame, localSec, rms }) => {
        // 0.22s local = 28.87s global ("فالكل هين!") — chains snap effortlessly!
        const chainsBreak = Easing.out(Easing.cubic)(
          interpolate(localSec, [0.15, 1.55], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );
        // 3.85s..8.65s local = 32.5s..37.3s global ("وكل الذي فوق التراب.. تراب!")
        const dustDissolve = Easing.inOut(Easing.cubic)(
          interpolate(localSec, [3.85, 8.55], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );
        const stopInSerenity = Easing.inOut(Easing.cubic)(
          interpolate(localSec, [6.2, 7.6], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );

        const zoom = interpolate(localSec, [0, 9.5], [1.14, 0.94], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        });
        const panY = v3Lerp(24, -18, dustDissolve);

        const floorY = 1585;
        const heroX = v3Lerp(385, 515, Easing.out(Easing.quad)(Math.min(1, localSec / 6.8)));
        const activePose = lerpV3Pose(
          buildV3WalkPose(localSec * 4.5),
          lerpV3Pose(V3_POSES.sereneRida, V3_POSES.radiantRelease, 0.55),
          stopInSerenity
        );

        return {
          camera: { zoom, panY },
          foregroundBlurPx: 4,
          midground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>
              <defs>
                <radialGradient id="s5DawnSunHalo" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.92" />
                  <stop offset="45%" stopColor="#FFE49C" stopOpacity="0.44" />
                  <stop offset="100%" stopColor="#FFE49C" stopOpacity="0" />
                </radialGradient>
              </defs>

              {/* Pulsing Horizon Sun Halo */}
              <circle
                cx="502"
                cy="815"
                r={210 + stopInSerenity * 140 + rms * 45}
                fill="url(#s5DawnSunHalo)"
                opacity={0.55 + stopInSerenity * 0.35}
              />

              {/* "فالكل هين!": Worldly iron chains snapping effortlessly at the start of the scene */}
              <ShatteringChains
                from={{ x: 160, y: 1475 }}
                to={{ x: 430, y: 1425 }}
                links={8}
                breakProgress={chainsBreak}
                frame={frame}
              />
              <ShatteringChains
                from={{ x: 920, y: 1475 }}
                to={{ x: 640, y: 1425 }}
                links={8}
                breakProgress={chainsBreak}
                frame={frame + 7}
              />

              {/* "وكل الذي فوق التراب.. تراب!": Crowns, goblets, towers & obelisks crumbling into wind-blown sand! */}
              <WorldlyIllusionsToDust
                centerX={540}
                groundY={floorY - 22}
                dissolveProgress={dustDissolve}
                windDirection={1}
                frame={frame}
              />

              {/* Flowing golden-brown sand ribbons sweeping across the desert wind on "تراب!" */}
              {dustDissolve > 0.18 &&
                [0, 1, 2].map((wIdx) => {
                  const wy = floorY - 55 - wIdx * 55;
                  const shift = (frame * (5.5 + wIdx * 1.4)) % 1280;
                  return (
                    <path
                      key={`wind-${wIdx}`}
                      d={`M ${-220 + shift * 0.4} ${wy} Q ${260 + shift * 0.2} ${wy - 28} ${840 + shift * 0.2} ${wy + 16} T 1320 ${wy - 12}`}
                      fill="none"
                      stroke="#C89352"
                      strokeWidth={3.2 - wIdx * 0.6}
                      strokeDasharray="48 34"
                      strokeDashoffset={-frame * 8}
                      opacity={Math.sin(dustDissolve * Math.PI) * 0.48}
                    />
                  );
                })}

              {/* 14 Birds soaring peacefully toward the sunrise */}
              {localSec >= 3.6 && (
                <FlockOfBirds
                  originX={230}
                  originY={1140}
                  count={14}
                  progress={interpolate(localSec, [3.6, 9.4], [0, 1.08], {
                    extrapolateLeft: 'clamp',
                    extrapolateRight: 'clamp',
                  })}
                  color="#6E441F"
                  frame={frame}
                />
              )}

              {/* Subtle golden footsteps left behind along the sandstone path */}
              {[365, 410, 455].map((fx, idx) => {
                if (heroX < fx + 15) return null;
                return (
                  <ellipse
                    key={idx}
                    cx={fx}
                    cy={floorY + 4 + (idx % 2) * 8}
                    rx="18"
                    ry="5"
                    fill="#FFE49C"
                    opacity={Math.max(0, 0.55 - (heroX - fx) * 0.003)}
                  />
                );
              })}

              {/* Serene Cloaked Traveler Walking Above Worldly Dust into Dawn */}
              <SculptedSilhouette
                pose={activePose}
                x={heroX}
                y={0}
                groundY={floorY}
                scale={1.72}
                facing={1}
                color="#1F140E"
                backColor="#4D3525"
                glowColor="#FFE49C"
                rimHighlight="#FFFDF5"
                showScarf
                scarfColor="#D4843B"
                scarfLength={142}
                scarfWind={1.5 + dustDissolve * 0.9}
                showCloak
                cloakColor="#342217"
                innerHeartGlow={0.92}
                showReflection={false}
                frame={frame}
              />
            </svg>
          ),
        };
      }}
    />
  );
};
