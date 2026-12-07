import React from 'react';
import { Easing, Img, interpolate, spring, staticFile } from 'remotion';
import {
  CinemaCameraShell,
  FlockOfBirds,
  SculptedSilhouette,
  V3_POSES,
  lerpV3Pose,
  v3Lerp,
} from '../../../shared';
import { getVoiceRmsAtTime, SABEEL_ISTIGHFAR_CONFIG } from '../config';

/**
 * Scene 5 (32.15s - 36.38s) — Pure Visual Storytelling (ZERO Text):
 * Spoken: "جعل الله له من كل ضيقٍ... مخرجاً"
 * Visual Parable:
 * - Claustrophobic volcanic basalt gorge (`bg-05-narrow-gorge.jpg`) physically squeezing inward around
 *   our trapped figure (`trappedPush`) with trembling stone tension.
 * - On "مخرجاً!" (2.85s): Blinding golden flash as the cliff walls shatter into 22 flying boulders,
 *   opening wide onto the sunlit dawn horizon (`bg-06-dawn-abundance.jpg`) with birds soaring upward!
 */
export const Scene05WayOutBreakthrough: React.FC = () => {
  return (
    <CinemaCameraShell
      sceneIndex={5}
      sceneStartSec={SABEEL_ISTIGHFAR_CONFIG.starts.s5 / 60}
      getRms={getVoiceRmsAtTime}
      themeMode="crimson"
      bgImage={SABEEL_ISTIGHFAR_CONFIG.plates.s5NarrowGorge}
      bgImageOpacity={0.94}
      bgImageScale={1.18}
      skyGradient="radial-gradient(ellipse at 50% 42%, #26181A 0%, #100B0D 56%, #050405 100%)"
      horizonGlowColor="rgba(255, 198, 112, 0.25)"
      particleColor="#FFE49C"
      particleSecondary="#A8988E"
      particleCount={42}
      particleSpeed={1.35}
      filmGrainOpacity={0.07}
      renderScene={({ frame, fps, localSec, rms }) => {
        const crushProg = Easing.inOut(Easing.cubic)(
          interpolate(localSec, [0.1, 2.78], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );
        const burstSpring = spring({
          frame: Math.max(0, frame - Math.round(2.85 * fps)),
          fps,
          config: { damping: 11, stiffness: 180 },
        });
        const burstProg = Easing.out(Easing.cubic)(
          interpolate(localSec, [2.85, 4.15], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );
        const isBurst = localSec >= 2.85;

        const crushTremor = !isBurst ? Math.sin(frame * 2.5) * crushProg * 5 : 0;
        const burstShake =
          isBurst && localSec < 3.45
            ? Math.sin(frame * 3.6) * (1 - (localSec - 2.85) / 0.6) * 22
            : 0;

        const zoom = !isBurst ? v3Lerp(1.08, 1.46, crushProg) : v3Lerp(1.46, 0.98, burstSpring);
        const dawnWash = Easing.out(Easing.cubic)(
          interpolate(localSec, [2.85, 3.28], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );
        const flashPeak =
          isBurst ? Math.sin(Math.min(1, (localSec - 2.85) / 0.42) * Math.PI) : 0;

        const floorY = 1525;
        const heroPose = lerpV3Pose(V3_POSES.trappedPush, V3_POSES.breakthroughLeap, burstSpring);
        const heroY = floorY - v3Lerp(184, 245, burstSpring);

        return {
          camera: {
            zoom,
            panY: !isBurst ? crushProg * -40 : v3Lerp(-40, 0, burstSpring),
            shakeX: crushTremor + burstShake,
            shakeY: burstShake * 0.55,
          },
          bgImageOpacityOverride: 0.96 * (1 - dawnWash * 0.95),
          foregroundBlurPx: 5,
          background: (
            <>
              {burstProg < 0.92 && (
                <div style={{ position: 'absolute', inset: -80, opacity: (1 - burstProg) * 0.96 }}>
                  <div
                    style={{
                      position: 'absolute',
                      inset: 0,
                      clipPath: 'inset(0 54% 0 0)',
                      transform: `translateX(${crushProg * 125 - burstProg * 680}px)`,
                    }}
                  >
                    <Img
                      src={staticFile(SABEEL_ISTIGHFAR_CONFIG.plates.s5NarrowGorge)}
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                  </div>
                  <div
                    style={{
                      position: 'absolute',
                      inset: 0,
                      clipPath: 'inset(0 0 0 54%)',
                      transform: `translateX(${-crushProg * 125 + burstProg * 680}px)`,
                    }}
                  >
                    <Img
                      src={staticFile(SABEEL_ISTIGHFAR_CONFIG.plates.s5NarrowGorge)}
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                  </div>
                </div>
              )}

              {dawnWash > 0.01 && (
                <div style={{ position: 'absolute', inset: -120, opacity: dawnWash }}>
                  <Img
                    src={staticFile(SABEEL_ISTIGHFAR_CONFIG.plates.s6DawnAbundance)}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                </div>
              )}
            </>
          ),
          midground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>
              <defs>
                <linearGradient id="s5DawnBeam" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
                  <stop offset="55%" stopColor="#FFE8A3" stopOpacity="0.52" />
                  <stop offset="100%" stopColor="#FFE08A" stopOpacity="0" />
                </linearGradient>
              </defs>

              {/* Radiant Golden Light Sliver widening into full Dawn Breakthrough */}
              <polygon
                points={`${540 - v3Lerp(22, 460, dawnWash)},0 ${540 + v3Lerp(22, 460, dawnWash)},0 ${540 + v3Lerp(58, 660, dawnWash)},1620 ${540 - v3Lerp(58, 660, dawnWash)},1620`}
                fill="url(#s5DawnBeam)"
                opacity={0.34 + crushProg * 0.45 + dawnWash * 0.25}
              />

              {/* Soaring birds liberated into the open dawn sky */}
              {isBurst && (
                <FlockOfBirds
                  originX={440}
                  originY={980}
                  count={8}
                  progress={burstProg * 0.9}
                  color="#7A4E24"
                  frame={frame}
                />
              )}

              {/* 22 EXPLODING BASALT BOULDERS SHATTERING OUTWARD */}
              {isBurst &&
                Array.from({ length: 22 }).map((_, i) => {
                  const side = i % 2 === 0 ? -1 : 1;
                  const ang = (side === -1 ? Math.PI : 0) + (((i * 37) % 100) / 100 - 0.5) * 1.35;
                  const dist = burstProg * (260 + (i % 4) * 205);
                  const bx = 540 + side * 120 + Math.cos(ang) * dist;
                  const by = 1120 + Math.sin(ang) * dist * 0.85 + burstProg * burstProg * 280;
                  const rot = burstProg * side * (160 + (i % 3) * 85);
                  const sz = 24 + (i % 4) * 16;
                  return (
                    <polygon
                      key={i}
                      points={`${-sz},0 0,${-sz * 0.72} ${sz * 0.9},${sz * 0.25} ${-sz * 0.35},${sz}`}
                      transform={`translate(${bx}, ${by}) rotate(${rot})`}
                      fill={i % 3 === 0 ? '#3A2E2A' : '#1E1817'}
                      stroke="#FFE49C"
                      strokeWidth="2"
                      opacity={1 - burstProg * 0.85}
                    />
                  );
                })}

              {isBurst && burstProg < 0.95 && (
                <circle
                  cx="540"
                  cy="1180"
                  r={60 + burstProg * 780}
                  fill="none"
                  stroke="#FFE08A"
                  strokeWidth={16 * (1 - burstProg)}
                  opacity={(1 - burstProg) * 0.95}
                />
              )}

              <SculptedSilhouette
                pose={heroPose}
                x={540}
                y={heroY}
                scale={1.58}
                facing={1}
                color={dawnWash > 0.45 ? '#1B130E' : '#FFF7EA'}
                backColor={dawnWash > 0.45 ? '#483426' : '#A69589'}
                glowColor="#FFE49C"
                rimHighlight="#FFFFFF"
                showScarf
                scarfColor={dawnWash > 0.45 ? '#C47338' : '#E6B26B'}
                scarfLength={150}
                scarfWind={isBurst ? 3.2 + rms * 0.6 : 0.7}
                showReflection
                reflectionOpacity={0.22}
                shadowY={floorY + 3}
                frame={frame}
              />
            </svg>
          ),
          foreground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>
              {!isBurst && (
                <g opacity={0.55}>
                  <rect x="-40" y="0" width={100 + crushProg * 95} height="1920" fill="#060405" />
                  <rect x={1020 - crushProg * 95} y="0" width={150 + crushProg * 95} height="1920" fill="#060405" />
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
                  backgroundColor: '#FFFDF5',
                  opacity: flashPeak * 0.78,
                  pointerEvents: 'none',
                }}
              />
            ) : undefined,
        };
      }}
    />
  );
};
