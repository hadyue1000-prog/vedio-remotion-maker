import React from 'react';
import { Easing, interpolate } from 'remotion';
import {
  CinemaCameraShell,
  GuidingLantern,
  HeartLightCore,
  SculptedSilhouette,
  V3_POSES,
  computeV3Joints,
  lerpV3Pose,
} from '../../../shared';
import { getTaibanRmsAtTime, SABEEL_TAIBAN_CONFIG } from '../config';

/**
 * Scene 2 (3.70s - 7.30s | 236f) — Intimate Macro: The Luminous Tear of Remorse & Forgiveness Ripple
 * Spoken (internal sync only — 100% Zero On-Screen Text):
 *   3.70s - 5.20s (0.00 - 1.50s local): "فاقبل بعفوِك..." (Penitent lifts cupped dua palms beneath sanctuary arch)
 *   5.20s - 7.30s (1.50 - 3.60s local): "توبةَ الندمانِ" (Peak 6.45s -> Single luminous tear falls into cupped palms at 5.65s,
 *                                        igniting golden forgiveness shockwaves & healing his HeartLightCore!)
 */
export const Scene02TearOfRemorseAndPardon: React.FC = () => {
  return (
    <CinemaCameraShell
      sceneIndex={2}
      sceneStartSec={SABEEL_TAIBAN_CONFIG.starts.s2 / 60}
      getRms={getTaibanRmsAtTime}
      themeMode="dark"
      bgImage={SABEEL_TAIBAN_CONFIG.plates.sanctuaryArch}
      bgImageOpacity={0.92}
      bgImageScale={1.14}
      skyGradient="radial-gradient(ellipse at 50% 42%, #2A1E15 0%, #14100D 58%, #070605 100%)"
      horizonGlowColor="rgba(255, 214, 130, 0.30)"
      particleColor="#FFE8A8"
      particleSecondary="#BA855E"
      particleCount={36}
      particleSpeed={0.9}
      filmGrainOpacity={0.055}
      vignetteStrength={0.76}
      showLightShafts
      lightShaftColor="rgba(255, 226, 152, 0.14)"
      renderScene={({ frame, localSec, rms }) => {
        const groundY = 1585;
        const heroX = 485;
        const heroScale = 2.04;

        // Intimate close-up framing (1.46 -> 1.15 graceful breathing reveal as golden forgiveness expands)
        const revealT = Easing.inOut(Easing.cubic)(
          interpolate(localSec, [0.45, 3.2], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          })
        );
        const zoom = 1.46 - revealT * 0.30;
        const panX = (1 - revealT) * -32;
        const panY = (1 - revealT) * -142 + revealT * -48;

        // Character smoothly lifts head & cupped palms from weepingContrition -> humbleDuaKneel
        const liftPalmsT = Easing.inOut(Easing.cubic)(
          interpolate(localSec, [0.15, 1.45], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          })
        );
        const heroPose = lerpV3Pose(V3_POSES.weepingContrition, V3_POSES.humbleDuaKneel, liftPalmsT);

        // Compute exact world positions of head (tear origin) & cupped right hand (tear landing target!)
        const probe = computeV3Joints(heroPose, heroX, 0, heroScale, 1);
        const resolvedY = groundY - probe.lowestY;
        const j = computeV3Joints(heroPose, heroX, resolvedY, heroScale, 1);

        // Tear physics: gathers 1.15-1.35s, falls in lyrical slow-motion 1.35-1.95s (5.65s global impact!)
        const tearFallT = Easing.in(Easing.quad)(
          interpolate(localSec, [1.32, 1.95], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          })
        );
        const tearVisible = localSec >= 1.12 && localSec <= 1.98;
        const tearOriginX = j.head.x + 28;
        const tearOriginY = j.head.y + 18;
        const palmTargetX = (j.lHand.x + j.rHand.x) * 0.5 + 14;
        const palmTargetY = (j.lHand.y + j.rHand.y) * 0.5 + 2;

        const tearX = tearOriginX + (palmTargetX - tearOriginX) * tearFallT;
        const tearY = tearOriginY + (palmTargetY - tearOriginY) * tearFallT;

        // Forgiveness bloom starts EXACTLY when tear lands in cupped palms (localSec = 1.95 -> 5.65s global!)
        const bloomT = Easing.out(Easing.cubic)(
          interpolate(localSec, [1.95, 3.35], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          })
        );
        const impactFlash = Math.exp(-Math.pow((localSec - 1.97) / 0.24, 2));

        // HeartLightCore heals its fissure from dim sorrow (0.30) -> warm glowing pardon (0.94)
        const heartAwaken = 0.30 + bloomT * 0.64;

        // Gentle lantern swing above archway
        const lanternSwing = Math.sin(localSec * 1.45) * 4.5;

        return {
          camera: { zoom, panX, panY },
          moodTint: `rgba(255, 218, 140, ${(bloomT * 0.08 + impactFlash * 0.06).toFixed(3)})`,
          background: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>
              {/* Gentle rain streaks drifting outside the pointed sanctuary archway */}
              <defs>
                <clipPath id="s2ArchWindow">
                  <path d="M 355 1440 L 355 680 Q 540 370 725 680 L 725 1440 Z" />
                </clipPath>
              </defs>
              <g clipPath="url(#s2ArchWindow)">
                {Array.from({ length: 22 }).map((_, i) => {
                  const yRaw = ((i * 149 + localSec * (920 + (i % 3) * 180)) % 1120) + 380;
                  const xPos = 370 + ((i * 67) % 340);
                  return (
                    <line
                      key={`arch-rain-${i}`}
                      x1={xPos}
                      y1={yRaw}
                      x2={xPos - 4}
                      y2={yRaw + 56}
                      stroke={bloomT > 0.3 ? '#FFE49C' : '#9EB6D6'}
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      opacity={0.32 + bloomT * 0.22}
                    />
                  );
                })}
              </g>
            </svg>
          ),
          midground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>
              <defs>
                <radialGradient id="s2PalmAura" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#FFFDF5" stopOpacity={0.92 * bloomT} />
                  <stop offset="35%" stopColor="#FFE49C" stopOpacity={0.55 * bloomT} />
                  <stop offset="100%" stopColor="#D49248" stopOpacity="0" />
                </radialGradient>
                <radialGradient id="s2ArchBackGlow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#FFE49C" stopOpacity={0.28 + bloomT * 0.34 + rms * 0.14} />
                  <stop offset="65%" stopColor="#BA855E" stopOpacity={0.12 + bloomT * 0.14} />
                  <stop offset="100%" stopColor="#BA855E" stopOpacity="0" />
                </radialGradient>
                <radialGradient id="s2FloorGlowPool" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#FFE49C" stopOpacity={0.34 + bloomT * 0.32} />
                  <stop offset="55%" stopColor="#BA855E" stopOpacity={0.14 + bloomT * 0.14} />
                  <stop offset="100%" stopColor="#BA855E" stopOpacity="0" />
                </radialGradient>
              </defs>

              {/* Warm forgiveness halo expanding behind the kneeling silhouette */}
              <circle
                cx={heroX + 45}
                cy={groundY - 210}
                r={260 + bloomT * 190}
                fill="url(#s2ArchBackGlow)"
              />

              {/* Ornate hanging Mamluk brass sanctuary lantern suspended from top arch */}
              <line
                x1="540"
                y1="0"
                x2={540 - Math.sin((lanternSwing * Math.PI) / 180) * 40}
                y2="465"
                stroke="#BA855E"
                strokeWidth="3"
                opacity="0.72"
              />
              <GuidingLantern
                x={540}
                y={465}
                scale={1.32}
                swingDeg={lanternSwing}
                glowIntensity={0.85 + bloomT * 0.5 + rms * 0.2}
                glowColor="#FFE49C"
                frame={frame}
              />

              {/* Soft feathered golden reflection pool melting organically into damp sandstone floor */}
              <ellipse
                cx={heroX + 36}
                cy={groundY + 8}
                rx={280 + bloomT * 150}
                ry={52}
                fill="url(#s2FloorGlowPool)"
              />

              {/* HERO: Intimate Kneeling Penitent raising articulated duaCup palms with gentle tremor */}
              <SculptedSilhouette
                pose={heroPose}
                x={heroX}
                y={groundY}
                groundY={groundY}
                scale={heroScale}
                facing={1}
                color="#201712"
                backColor="#100B08"
                cloakColor="#17100C"
                scarfColor="#D89F6B"
                rimHighlight="#FFF0C2"
                glowColor="#FFE49C"
                showTunic
                showCloak
                showScarf
                scarfLength={76}
                scarfWind={0.45 + bloomT * 0.35}
                showShadow
                showReflection
                reflectionOpacity={0.28}
                tremor={0.52 * (1 - bloomT * 0.65)}
                innerHeartGlow={0.35 + bloomT * 0.65}
                frame={frame}
              />

              {/* Healing HeartLightCore inside chest */}
              <HeartLightCore
                x={j.chest.x + 12}
                y={j.chest.y + 6}
                scale={0.86}
                awakening={heartAwaken}
                frame={frame}
              />

              {/* === THE SINGLE LUMINOUS TEAR OF REMORSE (falls into cupped dua palms!) === */}
              {tearVisible && (
                <g transform={`translate(${tearX.toFixed(1)}, ${tearY.toFixed(1)})`}>
                  {/* Vertical gossamer trail behind falling tear */}
                  <line
                    x1="0"
                    y1={-12 - tearFallT * 52}
                    x2="0"
                    y2="-10"
                    stroke="#FFF4D0"
                    strokeWidth="2.8"
                    strokeLinecap="round"
                    opacity={0.55 * tearFallT}
                  />
                  {/* Soft incandescent aura around tear */}
                  <circle cx="0" cy="0" r="30" fill="#FFE8A8" opacity="0.42" />
                  {/* Sculpted crystal-gold teardrop silhouette */}
                  <path
                    d="M 0 -17 C 7 -4, 11 5, 0 14 C -11 5, -7 -4, 0 -17 Z"
                    fill="#FFFDF5"
                    stroke="#FFE08A"
                    strokeWidth="2.2"
                  />
                </g>
              )}

              {/* === FORGIVENESS RADIANCE BURSTING FROM CUPPED PALMS AT 5.65s GLOBAL === */}
              {bloomT > 0.01 && (
                <g>
                  {/* Warm liquid-gold bloom nestled right in his cupped hands */}
                  <circle
                    cx={palmTargetX}
                    cy={palmTargetY - 6}
                    r={62 + bloomT * 125 + rms * 24}
                    fill="url(#s2PalmAura)"
                  />

                  {/* 3 Concentric Golden Forgiveness Waves expanding across the sanctuary arch */}
                  {[0, 0.24, 0.48].map((delay, idx) => {
                    const rp = Math.max(0, Math.min(1, (bloomT - delay) / (1 - delay)));
                    if (rp <= 0.01 || rp >= 0.99) return null;
                    return (
                      <circle
                        key={`pardon-ring-${idx}`}
                        cx={palmTargetX}
                        cy={palmTargetY - 6}
                        r={20 + rp * 440}
                        fill="none"
                        stroke="#FFE8A8"
                        strokeWidth={4.2 * (1 - rp)}
                        opacity={(1 - rp) * 0.78}
                      />
                    );
                  })}

                  {/* 28 Ascending Luminous Embers rising from cupped palms toward heaven */}
                  {Array.from({ length: 28 }).map((_, i) => {
                    const seed = (i * 47.3) % 1;
                    const p = Math.max(0, Math.min(1, (bloomT - seed * 0.35) / 0.65));
                    if (p <= 0.01) return null;
                    const spread = ((i % 9) - 4) * 34;
                    const ex = palmTargetX + spread * p + Math.sin(localSec * 3.2 + i) * 18;
                    const ey = palmTargetY - 12 - p * (360 + (i % 5) * 95);
                    const rad = 2.6 + (i % 4) * 1.4;
                    return (
                      <circle
                        key={`pardon-mote-${i}`}
                        cx={ex}
                        cy={ey}
                        r={rad}
                        fill={i % 3 === 0 ? '#FFFDF5' : '#FFE49C'}
                        opacity={Math.sin(p * Math.PI) * 0.92}
                      />
                    );
                  })}
                </g>
              )}
            </svg>
          ),
          // Soft bokeh foreground light orbs framing edges
          foreground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>
              {[
                { cx: 115, cy: 1320, r: 44 },
                { cx: 965, cy: 1180, r: 52 },
                { cx: 185, cy: 520, r: 34 },
                { cx: 920, cy: 640, r: 38 },
              ].map((b, i) => (
                <circle
                  key={`bokeh-${i}`}
                  cx={b.cx + Math.sin(localSec * 0.8 + i) * 16}
                  cy={b.cy - localSec * 22}
                  r={b.r}
                  fill="#FFE49C"
                  opacity={0.11 + bloomT * 0.14}
                />
              ))}
            </svg>
          ),
          foregroundBlurPx: 14,
          overlay:
            impactFlash > 0.04 ? (
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  background:
                    'radial-gradient(circle at 56% 58%, rgba(255, 244, 206, 0.44) 0%, transparent 66%)',
                  opacity: impactFlash,
                  pointerEvents: 'none',
                }}
              />
            ) : undefined,
        };
      }}
    />
  );
};
