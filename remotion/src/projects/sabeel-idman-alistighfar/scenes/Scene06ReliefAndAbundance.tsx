import React from 'react';
import { Easing, Img, interpolate, spring, staticFile } from 'remotion';
import {
  CinemaCameraShell,
  FlockOfBirds,
  SculptedSilhouette,
  ShatteringChains,
  SproutingTreeOfLight,
  V3_POSES,
  computeV3Joints,
  lerpV3Pose,
  v3Lerp,
} from '../../../shared';
import { getVoiceRmsAtTime, SABEEL_ISTIGHFAR_CONFIG } from '../config';

/**
 * Scene 6 (36.38s - 44.03s) — Pure Visual Storytelling Finale (ZERO Text):
 * Spoken: "ومن كل... ها؟ [همّ فرجاً] همّ فرجاً، ورزقه من حيث لا يحتسب"
 * Visual Parable:
 * - Act A (0.00s - 3.70s): Stormy indigo twilight — kneeling figure crushed under a colossal jagged
 *   obsidian boulder & taut iron `ShatteringChains` anchoring wrists to the stone ground (zero text needed!).
 * - Act B (3.70s - 5.20s): On "همّ فرجاً!", chains glow molten gold & snap, the boulder dissolves into
 *   38 rising light motes + soaring `FlockOfBirds`, unveiling the golden-emerald sunrise lake!
 * - Act C (5.20s - 7.65s): On "ورزقه من حيث لا يحتسب", diagonal cathedral sunbeams shower luminous orbs
 *   while two `SproutingTreeOfLight` trees blossom spontaneously beside the open-armed protagonist!
 */
export const Scene06ReliefAndAbundance: React.FC = () => {
  return (
    <CinemaCameraShell
      sceneIndex={6}
      sceneStartSec={SABEEL_ISTIGHFAR_CONFIG.starts.s6 / 60}
      getRms={getVoiceRmsAtTime}
      themeMode="cosmos"
      bgImage={SABEEL_ISTIGHFAR_CONFIG.plates.s5NarrowGorge}
      bgImageOpacity={0.62}
      bgImageFilter="hue-rotate(190deg) saturate(0.85) brightness(0.65)"
      bgImageScale={1.16}
      skyGradient="radial-gradient(ellipse at 50% 34%, #1C2338 0%, #0C101C 58%, #04060B 100%)"
      horizonGlowColor="rgba(140, 182, 240, 0.24)"
      particleColor="#FFE49C"
      particleSecondary="#7CC7AC"
      particleCount={48}
      particleSpeed={1.2}
      filmGrainOpacity={0.065}
      vignetteStrength={0.78}
      renderScene={({ frame, fps, localSec, rms }) => {
        const weightProg = Easing.inOut(Easing.cubic)(
          interpolate(localSec, [0.15, 3.55], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );

        const isRelief = localSec >= 3.7;
        const reliefSpring = spring({
          frame: Math.max(0, frame - Math.round(3.7 * fps)),
          fps,
          config: { damping: 12, stiffness: 155 },
        });
        const dissolveProg = Easing.out(Easing.cubic)(
          interpolate(localSec, [3.7, 5.1], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );
        const dawnReveal = Easing.out(Easing.cubic)(
          interpolate(localSec, [3.7, 4.25], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );
        const flashPeak = isRelief
          ? Math.sin(Math.min(1, (localSec - 3.7) / 0.44) * Math.PI)
          : 0;

        const rizqProg = Easing.out(Easing.cubic)(
          interpolate(localSec, [5.15, 7.5], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );

        const zoom = !isRelief
          ? v3Lerp(1.12, 1.34, weightProg)
          : localSec < 5.2
            ? v3Lerp(1.34, 1.06, reliefSpring)
            : v3Lerp(1.06, 0.94, rizqProg);

        const panY = !isRelief
          ? v3Lerp(10, 48, weightProg)
          : v3Lerp(48, -16, reliefSpring);

        const tremor = !isRelief ? Math.sin(frame * 2.4) * weightProg * 3.8 : 0;
        const releaseShake =
          isRelief && localSec < 4.25
            ? Math.sin(frame * 3.5) * (1 - (localSec - 3.7) / 0.55) * 16
            : 0;

        const floorY = v3Lerp(1525, 1655, dawnReveal);
        const heroPose = lerpV3Pose(V3_POSES.burdenedKneel, V3_POSES.radiantRelease, reliefSpring);
        const heroY = floorY - v3Lerp(148, 224, reliefSpring) - (isRelief ? Math.sin(localSec * 2.6) * 8 : 0);
        const heroJoints = computeV3Joints(heroPose, 540, heroY, 1.58, 1);

        const boulderY = heroY - 135 + weightProg * 28;
        const crackGlow = interpolate(localSec, [2.75, 3.68], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        });
        const chainBreak = interpolate(localSec, [3.4, 4.55], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        });

        return {
          camera: {
            zoom,
            panY,
            shakeX: tremor + releaseShake,
            shakeY: releaseShake * 0.5,
          },
          bgImageOpacityOverride: 0.62 * (1 - dawnReveal),
          foregroundBlurPx: 4,
          background:
            dawnReveal > 0.01 ? (
              <div style={{ position: 'absolute', inset: -130, opacity: dawnReveal }}>
                <Img
                  src={staticFile(SABEEL_ISTIGHFAR_CONFIG.plates.s6DawnAbundance)}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </div>
            ) : null,
          midground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>
              <defs>
                <linearGradient id="s6BoulderGrad" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#2C3246" />
                  <stop offset="52%" stopColor="#161924" />
                  <stop offset="100%" stopColor="#090A10" />
                </linearGradient>
                <linearGradient id="s6RizqShaft" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.68" />
                  <stop offset="55%" stopColor="#FFE69E" stopOpacity="0.32" />
                  <stop offset="100%" stopColor="#7CC7AC" stopOpacity="0" />
                </linearGradient>
                <radialGradient id="s6HeroRadiance" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#FFFDF5" stopOpacity="0.88" />
                  <stop offset="48%" stopColor="#FFE08A" stopOpacity="0.38" />
                  <stop offset="100%" stopColor="#FFE08A" stopOpacity="0" />
                </radialGradient>
              </defs>

              {dawnReveal > 0.05 && (
                <circle
                  cx="540"
                  cy={heroY - 50}
                  r={260 + rms * 55 + rizqProg * 80}
                  fill="url(#s6HeroRadiance)"
                  opacity={dawnReveal * 0.85}
                />
              )}

              {/* Soaring birds lifting away across the sunrise sky on relief */}
              {isRelief && (
                <FlockOfBirds
                  originX={310}
                  originY={1020}
                  count={10}
                  progress={interpolate(localSec, [3.75, 7.4], [0, 1], {
                    extrapolateLeft: 'clamp',
                    extrapolateRight: 'clamp',
                  })}
                  color="#6B4423"
                  frame={frame}
                />
              )}

              {/* ACT C: UNSEEN DIAGONAL CATHEDRAL RIZQ SHAFTS, BLOOMING TREES & ABUNDANCE ORBS */}
              {rizqProg > 0.02 && (
                <g opacity={rizqProg}>
                  {[
                    { x1: 120, x2: 460 },
                    { x1: 420, x2: 640 },
                    { x1: 760, x2: 880 },
                  ].map((s, idx) => (
                    <polygon
                      key={idx}
                      points={`${s.x1},-80 ${s.x1 + 190},-80 ${s.x2 + 160},1660 ${s.x2 - 140},1660`}
                      fill="url(#s6RizqShaft)"
                      opacity={0.45 + Math.sin(frame * 0.05 + idx) * 0.14 + rms * 0.16}
                    />
                  ))}

                  {/* Twin spontaneous trees of light blooming along the shore */}
                  <SproutingTreeOfLight
                    x={215}
                    groundY={floorY - 6}
                    growth={rizqProg}
                    scale={0.92}
                    leafColor="#FFE49C"
                    secondaryLeafColor="#7CC7AC"
                    frame={frame}
                  />
                  <SproutingTreeOfLight
                    x={865}
                    groundY={floorY - 6}
                    growth={Math.max(0, (rizqProg - 0.12) / 0.88)}
                    scale={0.86}
                    leafColor="#FFE49C"
                    secondaryLeafColor="#7CC7AC"
                    frame={frame + 19}
                  />

                  {Array.from({ length: 30 }).map((_, i) => {
                    const col = ((i * 79 + 110) % 860) + 110;
                    const fallT = ((localSec - 5.15) * (0.42 + (i % 4) * 0.12) + i * 0.13) % 1.15;
                    if (fallT < 0 || fallT > 1) return null;
                    const ox = col + Math.sin(fallT * 5 + i) * 34 - fallT * 45;
                    const oy = 180 + fallT * 1310;
                    const op = Math.sin(fallT * Math.PI) * 0.92;
                    const r = 7 + (i % 4) * 3.8 + rms * 2.5;
                    const isEmerald = i % 3 === 0;
                    return (
                      <g key={i} opacity={op}>
                        <circle
                          cx={ox}
                          cy={oy}
                          r={r * 2.4}
                          fill={isEmerald ? 'rgba(78, 201, 155, 0.28)' : 'rgba(255, 224, 138, 0.34)'}
                        />
                        <circle
                          cx={ox}
                          cy={oy}
                          r={r}
                          fill={isEmerald ? '#A8F0D4' : i % 2 === 0 ? '#FFFDF5' : '#FFD873'}
                        />
                      </g>
                    );
                  })}
                </g>
              )}

              {/* Taut heavy chains binding wrists to stone floor before snapping at 3.70s */}
              <ShatteringChains
                from={{ x: 260, y: floorY }}
                to={heroJoints.lHand}
                links={8}
                breakProgress={chainBreak}
                tensionShake={weightProg}
                frame={frame}
              />
              <ShatteringChains
                from={{ x: 820, y: floorY }}
                to={heroJoints.rHand}
                links={8}
                breakProgress={chainBreak}
                tensionShake={weightProg}
                frame={frame + 11}
              />

              {/* ACT A: COLOSSAL FACETED ANXIETY BOULDER (100% Visual — Zero Text!) */}
              {dissolveProg < 0.72 && (
                <g
                  transform={`translate(540, ${boulderY}) scale(${1 + dissolveProg * 0.32})`}
                  opacity={1 - dissolveProg * 1.38}
                >
                  <polygon
                    points="-215,-55 -140,-175 25,-195 190,-135 230,-10 155,105 -35,122 -195,78"
                    fill="url(#s6BoulderGrad)"
                    stroke={crackGlow > 0.1 ? '#FFE49C' : '#4E5B7A'}
                    strokeWidth={3 + crackGlow * 3}
                  />
                  <polygon points="-140,-175 25,-195 45,-25 -95,-15" fill="rgba(140, 182, 240, 0.12)" />
                  <polygon points="45,-25 190,-135 230,-10 155,105" fill="rgba(4, 6, 12, 0.42)" />

                  {/* Dark thorny iron bands wrapping the boulder */}
                  <polyline
                    points="-195,-15 -55,-38 85,-12 215,-22"
                    fill="none"
                    stroke="#0A0C14"
                    strokeWidth="9"
                  />
                  <polyline
                    points="-95,-165 -15,-32 65,98"
                    fill="none"
                    stroke="#0A0C14"
                    strokeWidth="8"
                  />

                  {/* Blazing golden fracture veins glowing right before shatter */}
                  {crackGlow > 0.04 && (
                    <g stroke="#FFE49C" strokeLinecap="round" fill="none" opacity={crackGlow}>
                      <polyline points="-18,-188 -48,-62 22,12 -16,118" strokeWidth="7.5" />
                      <polyline points="-195,-20 -52,-56 96,-88 212,-14" strokeWidth="6" />
                      <polyline points="22,12 135,55" strokeWidth="5" />
                    </g>
                  )}
                </g>
              )}

              {/* ACT B: 38 SOARING GOLDEN LIGHT MOTES AS THE BOULDER DISSOLVES */}
              {isRelief &&
                Array.from({ length: 38 }).map((_, i) => {
                  const ang = (i / 38) * Math.PI * 2 + 0.18;
                  const burstD = dissolveProg * (160 + (i % 5) * 145);
                  const mx = 540 + Math.cos(ang) * burstD;
                  const my =
                    1160 + Math.sin(ang) * burstD * 0.72 - dissolveProg * (240 + (i % 4) * 115);
                  const op = Math.max(0, 1 - dissolveProg * 0.92);
                  return (
                    <g key={i} opacity={op}>
                      <circle cx={mx} cy={my} r={10 + (i % 3) * 6} fill="rgba(255, 228, 156, 0.32)" />
                      <circle
                        cx={mx}
                        cy={my}
                        r={4.5 + (i % 3) * 3}
                        fill={i % 4 === 0 ? '#9EF0D1' : '#FFFBF0'}
                      />
                    </g>
                  );
                })}

              {isRelief && dissolveProg < 0.95 && (
                <circle
                  cx="540"
                  cy="1180"
                  r={65 + dissolveProg * 820}
                  fill="none"
                  stroke="#FFE08A"
                  strokeWidth={14 * (1 - dissolveProg)}
                  opacity={(1 - dissolveProg) * 0.9}
                />
              )}

              {dawnReveal < 0.75 && (
                <line
                  x1="-200"
                  y1={floorY}
                  x2="1280"
                  y2={floorY}
                  stroke="rgba(140, 182, 240, 0.32)"
                  strokeWidth="2.5"
                  opacity={1 - dawnReveal * 1.33}
                />
              )}

              <SculptedSilhouette
                pose={heroPose}
                x={540}
                y={heroY}
                scale={1.58}
                facing={1}
                color={dawnReveal > 0.45 ? '#1B130E' : '#EBF2FF'}
                backColor={dawnReveal > 0.45 ? '#483426' : '#8A98B5'}
                glowColor={dawnReveal > 0.45 ? '#FFE49C' : '#8CB6F0'}
                rimHighlight="#FFFFFF"
                showScarf
                scarfColor={dawnReveal > 0.45 ? '#C8783A' : '#8CB6F0'}
                scarfLength={152}
                scarfWind={isRelief ? 2.1 + rms * 0.6 : 0.45}
                showReflection
                reflectionOpacity={dawnReveal > 0.45 ? 0.3 : 0.18}
                shadowY={floorY + 3}
                frame={frame}
              />
            </svg>
          ),
          foreground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>
              {dawnReveal > 0.2 &&
                [
                  { x: 115, y: 1520, r: 30 },
                  { x: 950, y: 1440, r: 36 },
                  { x: 880, y: 380, r: 24 },
                  { x: 155, y: 520, r: 28 },
                ].map((b, i) => (
                  <circle
                    key={i}
                    cx={b.x + Math.sin(frame * 0.03 + i) * 24}
                    cy={b.y - ((frame * (1.1 + i * 0.25)) % 220)}
                    r={b.r}
                    fill={i % 2 === 0 ? '#FFE49C' : '#7CC7AC'}
                    opacity={0.28 * dawnReveal}
                  />
                ))}
            </svg>
          ),
          overlay:
            flashPeak > 0.02 ? (
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  backgroundColor: '#FFFDF5',
                  opacity: flashPeak * 0.8,
                  pointerEvents: 'none',
                }}
              />
            ) : undefined,
        };
      }}
    />
  );
};
