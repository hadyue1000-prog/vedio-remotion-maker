import React from 'react';
import { Easing, interpolate, spring } from 'remotion';
import {
  CinemaCameraShell,
  GuidingLantern,
  HeartLightCore,
  SculptedSilhouette,
  V3_POSES,
  buildV3WalkPose,
  computeV3Joints,
  lerpV3Pose,
  v3Lerp,
} from '../../../shared';
import { getOmniyahRmsAtTime, SABEEL_OMNIYAH_CONFIG } from '../config';

/**
 * Scene 2 (10.45s - 19.85s) — Animated Short Film Act 2 (ZERO Text):
 * Audio: "طب أديكي إنتِ في الإيه؟ في الأمنية! مش كنتِ هتتمني كدة؟ (10.45-14.32s)
 *         بعض السلف حفر في بيته حفرة على هيئة القبر، ونزل فيها وغطّاها... (14.32-19.85s)"
 *
 * Visual Film Direction:
 * - Act 2A (0.00s - 3.85s): Reality Snap! Protagonist stands alive inside a warm lamp-lit historical
 *   mudbrick room (`bg-02-candlelit-mudbrick-room.jpg`), looking down at his own glowing, living hands
 *   as golden pulse rings radiate from his `HeartLightCore` — he IS inside the wish right now!
 * - Act 2B (3.85s - 9.40s): Camera pulls wide to reveal the room's sandy earthen floor. He bends down
 *   and digs a dark rectangular grave-trench right in the middle of his floor (dirt clods flying upward),
 *   climbs down inside at `7.35s` ("ونزل فيها"), and slides 5 heavy cedar planks shut over himself ("وغطّاها")!
 */
export const Scene02AwakeningAndDigging: React.FC = () => {
  return (
    <CinemaCameraShell
      sceneIndex={2}
      sceneStartSec={SABEEL_OMNIYAH_CONFIG.starts.s2 / 60}
      getRms={getOmniyahRmsAtTime}
      themeMode="dark"
      bgImage={SABEEL_OMNIYAH_CONFIG.plates.s2CandlelitRoom}
      bgImageOpacity={0.94}
      bgImageScale={1.16}
      skyGradient="radial-gradient(ellipse at 42% 48%, #3B281B 0%, #18110C 58%, #080605 100%)"
      horizonGlowColor="rgba(255, 206, 118, 0.32)"
      particleColor="#FFE49C"
      particleSecondary="#C88D55"
      particleCount={32}
      particleSpeed={0.85}
      filmGrainOpacity={0.065}
      vignetteStrength={0.82}
      renderScene={({ frame, fps, localSec, rms }) => {
        // 0.00s - 3.85s: Awakening realization ("في الأمنية!")
        const wakePop = spring({
          frame,
          fps,
          config: { damping: 13, stiffness: 145 },
        });
        const toDig = Easing.inOut(Easing.cubic)(
          interpolate(localSec, [3.75, 4.55], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );
        const digProg = Easing.out(Easing.cubic)(
          interpolate(localSec, [4.35, 7.15], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );
        const descendProg = Easing.inOut(Easing.cubic)(
          interpolate(localSec, [7.2, 8.35], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );
        const coverPlanksProg = Easing.inOut(Easing.cubic)(
          interpolate(localSec, [8.15, 9.25], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );

        const zoom =
          localSec < 3.75
            ? v3Lerp(1.36, 1.18, wakePop * 0.6 + (localSec / 3.75) * 0.4)
            : localSec < 7.2
              ? v3Lerp(1.18, 0.96, toDig)
              : v3Lerp(0.96, 1.24, descendProg);

        const panY =
          localSec < 3.75
            ? -55
            : localSec < 7.2
              ? v3Lerp(-55, 25, toDig)
              : v3Lerp(25, 135, descendProg);

        const floorY = 1625;
        const digMotion =
          localSec >= 4.35 && localSec < 7.15 ? Math.abs(Math.sin((localSec - 4.35) * 6.8)) : 0;

        const baseAwakePose = lerpV3Pose(V3_POSES.heartTouch, V3_POSES.dhikrPalms, 0.65);
        const diggingPose: typeof V3_POSES.plantingSeed = {
          ...V3_POSES.plantingSeed,
          torsoLean: 34 + digMotion * 22,
          rShoulder: 42 + digMotion * 38,
          lShoulder: 36 + digMotion * 28,
        };
        const activePose =
          localSec < 7.2
            ? lerpV3Pose(baseAwakePose, diggingPose, toDig)
            : lerpV3Pose(buildV3WalkPose(localSec * 4), V3_POSES.seatedContemplation, descendProg);

        const heroX = v3Lerp(435, 560, descendProg);
        const heroY =
          floorY -
          v3Lerp(205, 112, toDig) +
          descendProg * 285; // Physically kneels on floor edge to dig, then steps down INTO the floor trench!
        const heroJoints = computeV3Joints(activePose, heroX, heroY, 1.54, 1);

        const trenchW = 420 * digProg;
        const trenchH = 92 * digProg;

        return {
          camera: { zoom, panY },
          moodTint: coverPlanksProg > 0.05 ? `rgba(4, 3, 3, ${(coverPlanksProg * 0.72).toFixed(3)})` : undefined,
          foregroundBlurPx: 4,
          midground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>
              <defs>
                <clipPath id="s2AboveTrenchFloor">
                  {/* Clips character cleanly at the front lip of the grave trench as he climbs down into it! */}
                  <rect x="0" y="0" width="1080" height={floorY + 18} />
                </clipPath>
                <radialGradient id="s2AlivePulse" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#FFF8DE" stopOpacity="0.55" />
                  <stop offset="55%" stopColor="#FFE08A" stopOpacity="0.18" />
                  <stop offset="100%" stopColor="#FFE08A" stopOpacity="0" />
                </radialGradient>
              </defs>

              {/* Warm oil lamp glow anchored over the arched wall niche in bg-02 (x=335, y=1180) */}
              <GuidingLantern
                x={335}
                y={1145}
                scale={0.85}
                glowIntensity={1.15 + rms * 0.35}
                frame={frame}
              />

              {/* Act 2A ("في الأمنية!"): Radiant rings of living breath around his hands & heart */}
              {toDig < 0.95 && (
                <g opacity={1 - toDig}>
                  <circle cx={heroJoints.chest.x} cy={heroJoints.chest.y} r={215 + rms * 42} fill="url(#s2AlivePulse)" />
                  {[0, 1].map((rIdx) => {
                    const p = ((localSec * 0.75 + rIdx * 0.5) % 1);
                    return (
                      <circle
                        key={rIdx}
                        cx={heroJoints.rHand.x}
                        cy={heroJoints.rHand.y}
                        r={24 + p * 145}
                        fill="none"
                        stroke="#FFE49C"
                        strokeWidth={4 * (1 - p)}
                        opacity={(1 - p) * 0.78}
                      />
                    );
                  })}
                </g>
              )}

              {/* Act 2B: Earthen Grave-Trench opening in the middle of his room floor */}
              {digProg > 0.02 && (
                <g>
                  {/* Raised earthen soil mound piled beside the dug trench */}
                  <path
                    d={`M ${560 - trenchW * 0.62} ${floorY + 12} Q 560 ${floorY - 46 * digProg} ${560 + trenchW * 0.62} ${floorY + 12} Z`}
                    fill="#3B291D"
                    opacity="0.92"
                  />
                  {/* Dark rectangular grave pit in perspective */}
                  <polygon
                    points={`${560 - trenchW * 0.46},${floorY - trenchH * 0.35} ${560 + trenchW * 0.46},${floorY - trenchH * 0.35} ${560 + trenchW * 0.55},${floorY + trenchH * 0.65} ${560 - trenchW * 0.55},${floorY + trenchH * 0.65}`}
                    fill="#070504"
                    stroke="#5C402C"
                    strokeWidth="5"
                  />

                  {/* Flying dirt clods kicked up during digging (4.35s - 7.15s) */}
                  {localSec >= 4.35 &&
                    localSec < 7.15 &&
                    Array.from({ length: 12 }).map((_, i) => {
                      const burst = ((localSec - 4.35) * 2.4 + i * 0.17) % 1;
                      const dx = (i % 2 === 0 ? -1 : 1) * (45 + burst * (90 + (i % 3) * 45));
                      const dy = -Math.sin(burst * Math.PI) * (95 + (i % 4) * 35);
                      return (
                        <circle
                          key={i}
                          cx={550 + dx}
                          cy={floorY - 10 + dy}
                          r={4 + (i % 3) * 2.5}
                          fill="#6E4E36"
                          opacity={1 - burst}
                        />
                      );
                    })}
                </g>
              )}

              {/* Protagonist clipped cleanly as he steps down inside the room's grave trench */}
              <g clipPath="url(#s2AboveTrenchFloor)">
                <SculptedSilhouette
                  pose={activePose}
                  x={heroX}
                  y={heroY}
                  scale={1.54}
                  facing={1}
                  color="#FFF7EA"
                  backColor="#BFA68E"
                  glowColor="#FFE49C"
                  rimHighlight="#FFFFFF"
                  showScarf
                  scarfColor="#D49255"
                  scarfLength={125}
                  scarfWind={1.1}
                  showCloak
                  cloakColor="#2B1E16"
                  showShadow={descendProg < 0.25}
                  showReflection={false}
                  shadowY={floorY + 6}
                  frame={frame}
                />
                {descendProg < 0.65 && (
                  <HeartLightCore
                    x={heroJoints.chest.x}
                    y={heroJoints.chest.y}
                    scale={0.72}
                    awakening={1}
                    frame={frame}
                  />
                )}
              </g>

              {/* Front earthen lip of the trench + 5 heavy cedar wood planks sliding shut ("وغطّاها") */}
              {digProg > 0.1 && (
                <path
                  d={`M ${560 - trenchW * 0.56} ${floorY + 16} L ${560 + trenchW * 0.56} ${floorY + 16} L ${560 + trenchW * 0.6} ${floorY + 42} L ${560 - trenchW * 0.6} ${floorY + 42} Z`}
                  fill="#261A12"
                />
              )}

              {coverPlanksProg > 0.02 &&
                Array.from({ length: 5 }).map((_, pIdx) => {
                  const pStart = pIdx * 0.14;
                  const pSlide = Easing.out(Easing.cubic)(
                    interpolate(coverPlanksProg, [pStart, Math.min(1, pStart + 0.44)], [0, 1], {
                      extrapolateLeft: 'clamp',
                      extrapolateRight: 'clamp',
                    })
                  );
                  if (pSlide <= 0.01) return null;
                  const targetX = 560 - 205 + pIdx * 84;
                  const slideOffset = (1 - pSlide) * (pIdx % 2 === 0 ? -420 : 420);
                  return (
                    <polygon
                      key={pIdx}
                      points={`${targetX + slideOffset},${floorY - 32} ${targetX + 78 + slideOffset},${floorY - 32} ${targetX + 84 + slideOffset},${floorY + 26} ${targetX - 6 + slideOffset},${floorY + 26}`}
                      fill="#3D281A"
                      stroke="#6E4B32"
                      strokeWidth="2.5"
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
