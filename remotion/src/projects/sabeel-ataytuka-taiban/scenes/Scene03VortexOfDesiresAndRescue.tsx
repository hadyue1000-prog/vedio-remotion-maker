import React from 'react';
import { Easing, interpolate } from 'remotion';
import {
  CinemaCameraShell,
  SanctuaryRidaPillar,
  SculptedSilhouette,
  ShatteringChains,
  V3_POSES,
  WorldlyIllusionsToDust,
  computeV3Joints,
  lerpV3Pose,
} from '../../../shared';
import { getTaibanRmsAtTime, SABEEL_TAIBAN_CONFIG } from '../config';

/**
 * Scene 3 (7.30s - 13.45s | 387f) — Retina Contrast Shock: Vortex of Desires & Heavenly Rescue Pillar
 * Spoken (internal sync only — 100% Zero On-Screen Text):
 *   7.30s - 10.60s (0.00 - 3.30s local): "مَن لي سواكَ يُجيرني ويُعيدُني" (Chained amidst crimson shadow tendrils, reaching skyward)
 *  10.60s - 12.55s (3.30 - 5.25s local): "مِن عالمِ الأهواءِ والشيطانِ" (Vortex tightens -> Peak 12.55s = 5.25s local!)
 *  12.55s - 13.45s (5.25 - 6.15s local): EXPLOSIVE SanctuaryRidaPillar shatters all 4 chains & vaporizes dark tendrils!
 */
export const Scene03VortexOfDesiresAndRescue: React.FC = () => {
  return (
    <CinemaCameraShell
      sceneIndex={3}
      sceneStartSec={SABEEL_TAIBAN_CONFIG.starts.s3 / 60}
      getRms={getTaibanRmsAtTime}
      themeMode="crimson"
      bgImage={SABEEL_TAIBAN_CONFIG.plates.shadowLabyrinth}
      bgImageOpacity={0.92}
      bgImageScale={1.18}
      skyGradient="radial-gradient(ellipse at 50% 34%, #421218 0%, #150A0E 56%, #050407 100%)"
      horizonGlowColor="rgba(255, 86, 78, 0.30)"
      particleColor="#FF7A6B"
      particleSecondary="#FFE49C"
      particleCount={42}
      particleSpeed={1.65}
      filmGrainOpacity={0.065}
      vignetteStrength={0.82}
      showLightShafts={false}
      renderScene={({ frame, localSec, rms }) => {
        const groundY = 1522;
        const heroX = 540;
        const heroScale = 1.78;

        // Exact breakthrough timestamp: 5.23s local = 12.53s global (vocal peak 12.55s = 0.817!)
        const breakStart = 5.20;
        const breakP = interpolate(localSec, [breakStart, breakStart + 0.78], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        });
        const pillarIntensity = Easing.out(Easing.cubic)(
          interpolate(localSec, [breakStart - 0.08, breakStart + 0.25], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          })
        );

        // Suspense build before 5.20s, explosive liberation shockwave at 5.23s!
        const tension = interpolate(localSec, [0.2, 4.95], [0.35, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        }) * (1 - pillarIntensity);

        const impactShake = Math.exp(-Math.max(0, localSec - breakStart) * 8.5) * (localSec >= breakStart ? 1 : 0);
        const shakeX = Math.sin(frame * 2.4) * (tension * 4.5 + impactShake * 22);
        const shakeY = Math.cos(frame * 2.9) * (tension * 3.5 + impactShake * 16);

        // Dynamic camera: wide Dutch-tilt (-3.4 deg) slowly pushing in under siege, snapping level on breakthrough!
        const pushT = Easing.inOut(Easing.cubic)(
          interpolate(localSec, [0, 5.0], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );
        const zoom = 0.94 + pushT * 0.26 - pillarIntensity * 0.14;
        const rotateDeg = (-3.4 + pushT * 3.4) * (1 - pillarIntensity);
        const panY = -12 - pushT * 48 + pillarIntensity * 12;

        // 4-Stage Hero Acting Arc:
        // 0.00-1.15s: chainedSlump -> shieldingStorm
        // 1.15-2.65s: shieldingStorm -> reachingUp ("مَن لي سواكَ يُجيرني!")
        // 2.65-5.15s: desperate reachingUp straining against closing chains
        // 5.20-6.15s: explosive breakthroughLeap -> radiantRelease!
        const t1 = Easing.inOut(Easing.cubic)(
          interpolate(localSec, [0.35, 1.35], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );
        const t2 = Easing.inOut(Easing.cubic)(
          interpolate(localSec, [1.55, 2.75], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );
        const t3 = Easing.out(Easing.cubic)(
          interpolate(localSec, [breakStart, breakStart + 0.36], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          })
        );
        const t4 = Easing.inOut(Easing.cubic)(
          interpolate(localSec, [breakStart + 0.36, 6.1], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          })
        );

        let heroPose = lerpV3Pose(V3_POSES.chainedSlump, V3_POSES.shieldingStorm, t1);
        heroPose = lerpV3Pose(heroPose, V3_POSES.reachingUp, t2);
        heroPose = lerpV3Pose(heroPose, V3_POSES.breakthroughLeap, t3);
        heroPose = lerpV3Pose(heroPose, V3_POSES.radiantRelease, t4);

        const airLift = Math.sin(t3 * Math.PI) * 32 + t4 * 16;

        // Compute exact grounded joints so all 4 ShatteringChains clamp cleanly onto his wrists & waist!
        const probe = computeV3Joints(heroPose, heroX, 0, heroScale, 1);
        const resolvedY = groundY - airLift * heroScale - probe.lowestY;
        const j = computeV3Joints(heroPose, heroX, resolvedY, heroScale, 1);

        // Shadow tendrils coil tighter from 0s to 5.1s, then vaporize rapidly on breakthrough!
        const tendrilReach = interpolate(localSec, [0, 4.9], [0.52, 1.0], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        });
        const tendrilFade = 1 - Easing.out(Easing.cubic)(breakP);

        const whiteFlash = Math.exp(-Math.pow((localSec - (breakStart + 0.04)) / 0.16, 2));

        // 6 crimson-obsidian shadow tendrils snaking from left/right abyss edges toward the hero
        const tendrils = [
          { sx: -40, sy: 1480, ex: j.pelvis.x - 45, ey: j.pelvis.y + 30, amp: 52, freq: 2.3 },
          { sx: -40, sy: 920, ex: j.lElbow.x - 24, ey: j.lElbow.y, amp: 64, freq: 1.9 },
          { sx: -30, sy: 480, ex: j.head.x - 68, ey: j.head.y + 10, amp: 48, freq: 2.6 },
          { sx: 1120, sy: 1460, ex: j.pelvis.x + 50, ey: j.pelvis.y + 36, amp: -56, freq: 2.1 },
          { sx: 1120, sy: 960, ex: j.rElbow.x + 28, ey: j.rElbow.y, amp: -62, freq: 2.4 },
          { sx: 1110, sy: 520, ex: j.head.x + 76, ey: j.head.y + 18, amp: -44, freq: 1.8 },
        ];

        return {
          camera: { zoom, panX: 0, panY, rotateDeg, shakeX, shakeY },
          moodTint:
            pillarIntensity > 0.1
              ? `rgba(255, 224, 148, ${(pillarIntensity * 0.14).toFixed(3)})`
              : `rgba(92, 14, 20, ${(0.12 + tension * 0.12 + rms * 0.08).toFixed(3)})`,
          midground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>
              <defs>
                <filter id="s3SmokeBlur" x="-15%" y="-15%" width="130%" height="130%">
                  <feGaussianBlur stdDeviation="8" />
                </filter>
                <radialGradient id="s3AbyssVortex" cx="50%" cy="46%" r="54%">
                  <stop offset="0%" stopColor={pillarIntensity > 0.2 ? '#FFE8A8' : '#FF4D4D'} stopOpacity={0.28 + rms * 0.2} />
                  <stop offset="55%" stopColor="#6E1520" stopOpacity={0.18 * tendrilFade} />
                  <stop offset="100%" stopColor="#080508" stopOpacity="0" />
                </radialGradient>
              </defs>

              {/* Swirling dark temptation vortex rings behind the canyon ledge */}
              <g opacity={tendrilFade * 0.65}>
                {[280, 380, 490].map((r, i) => (
                  <circle
                    key={`vortex-${i}`}
                    cx="540"
                    cy="1180"
                    r={r - tension * 38}
                    fill="none"
                    stroke={i % 2 === 0 ? '#FF5E58' : '#7E2A44'}
                    strokeWidth={3.5 - i * 0.7}
                    strokeDasharray={`${42 + i * 24} ${28 + i * 16}`}
                    strokeDashoffset={(i % 2 === 0 ? 1 : -1) * frame * (2.6 + i * 1.1)}
                    opacity={0.42 - i * 0.08}
                  />
                ))}
              </g>

              <circle cx="540" cy="1180" r="460" fill="url(#s3AbyssVortex)" />

              {/* Distant Worldly Illusions (mirage crowns/towers) crumbling into golden ash on breakthrough! */}
              <g opacity={0.55 + (1 - breakP) * 0.35}>
                <WorldlyIllusionsToDust
                  centerX={540}
                  groundY={groundY + 6}
                  dissolveProgress={breakP}
                  windDirection={1}
                  frame={frame}
                />
              </g>

              {/* === HEAVENLY RESCUE PILLAR DESCENDING AT 12.55s CLIMAX === */}
              <g filter="url(#s3SmokeBlur)">
                <SanctuaryRidaPillar
                  x={heroX}
                  groundY={groundY + 6}
                  width={420}
                  intensity={pillarIntensity}
                  shieldPulse={0}
                  accentColor="#FFE8A8"
                  frame={frame}
                />
              </g>
              <SanctuaryRidaPillar
                x={heroX}
                groundY={groundY + 6}
                width={310}
                intensity={pillarIntensity * 0.85}
                shieldPulse={0}
                accentColor="#FFF6D6"
                frame={frame}
              />

              {/* Organic Tapered Smoky Tendrils of Whims & Whisperings coiling from canyon cliffs */}
              {tendrilFade > 0.02 && (
                <g opacity={tendrilFade}>
                  {tendrils.map((td, idx) => {
                    const ex = td.sx + (td.ex - td.sx) * tendrilReach;
                    const ey = td.sy + (td.ey - td.sy) * tendrilReach;
                    const wave1 = Math.sin(localSec * td.freq * 2.6 + idx * 1.3) * td.amp * 1.45;
                    const wave2 = Math.cos(localSec * td.freq * 2.1 + idx * 1.9) * td.amp * 1.1;
                    const c1x = td.sx + (ex - td.sx) * 0.34;
                    const c1y = td.sy + (ey - td.sy) * 0.34 + wave1;
                    const c2x = td.sx + (ex - td.sx) * 0.7;
                    const c2y = td.sy + (ey - td.sy) * 0.7 - wave2;
                    const baseHalf = 22 + (idx % 3) * 6;
                    const midHalf = 9;
                    const ribbonD = [
                      `M ${td.sx} ${td.sy - baseHalf}`,
                      `C ${c1x.toFixed(1)} ${(c1y - midHalf).toFixed(1)}, ${c2x.toFixed(1)} ${(c2y - 4).toFixed(1)}, ${ex.toFixed(1)} ${ey.toFixed(1)}`,
                      `C ${c2x.toFixed(1)} ${(c2y + 4).toFixed(1)}, ${c1x.toFixed(1)} ${(c1y + midHalf).toFixed(1)}, ${td.sx} ${td.sy + baseHalf}`,
                      'Z',
                    ].join(' ');
                    return (
                      <g key={`tendril-${idx}`}>
                        {/* Soft misty crimson shadow aura */}
                        <path
                          d={ribbonD}
                          fill="#9A1B24"
                          opacity={0.42 + tension * 0.25}
                          filter="url(#s3SmokeBlur)"
                        />
                        {/* Tapered curling obsidian smoke tendril */}
                        <path d={ribbonD} fill="#16070B" opacity={0.86} />
                        {/* Subtle crimson ember whisper trace along core */}
                        <path
                          d={`M ${td.sx} ${td.sy} C ${c1x.toFixed(1)} ${c1y.toFixed(1)}, ${c2x.toFixed(1)} ${c2y.toFixed(1)}, ${ex.toFixed(1)} ${ey.toFixed(1)}`}
                          fill="none"
                          stroke="#FF635B"
                          strokeWidth="1.8"
                          strokeDasharray="18 26"
                          strokeDashoffset={-frame * 4.5}
                          opacity={0.52 + tension * 0.28}
                        />
                      </g>
                    );
                  })}
                </g>
              )}

              {/* HERO: Battling temptations, stretching hand skyward, then leaping free in golden light! */}
              <SculptedSilhouette
                pose={heroPose}
                x={heroX}
                y={groundY}
                groundY={groundY}
                airLift={airLift}
                scale={heroScale}
                facing={1}
                color={pillarIntensity > 0.35 ? '#261C14' : '#1A1215'}
                backColor="#0C080A"
                cloakColor="#150E11"
                scarfColor={pillarIntensity > 0.35 ? '#FFE08A' : '#C67456'}
                rimHighlight={pillarIntensity > 0.25 ? '#FFF8DC' : '#FF9E8A'}
                glowColor={pillarIntensity > 0.25 ? '#FFE49C' : '#FF6B63'}
                showTunic
                showCloak
                showScarf
                scarfLength={86}
                scarfWind={1.75 + tension * 0.5}
                showShadow
                showReflection
                reflectionOpacity={0.2}
                tremor={tension * 0.58}
                innerHeartGlow={0.22 + pillarIntensity * 0.78}
                frame={frame}
              />

              {/* 4 Heavy Interlocking Iron Chains locked to wrists & ankles — heating & SHATTERING at 12.55s! */}
              <ShatteringChains
                from={{ x: 65, y: 1585 }}
                to={j.lHand}
                links={17}
                breakProgress={breakP}
                tensionShake={tension * (1 + rms * 1.4)}
                frame={frame}
              />
              <ShatteringChains
                from={{ x: 1015, y: 1585 }}
                to={j.rHand}
                links={17}
                breakProgress={breakP}
                tensionShake={tension * (1 + rms * 1.4)}
                frame={frame}
              />
              <ShatteringChains
                from={{ x: 140, y: 1710 }}
                to={j.lAnkle}
                links={12}
                breakProgress={breakP}
                tensionShake={tension * 0.9}
                frame={frame}
              />
              <ShatteringChains
                from={{ x: 940, y: 1710 }}
                to={j.rAnkle}
                links={12}
                breakProgress={breakP}
                tensionShake={tension * 0.9}
                frame={frame}
              />

              {/* Explosive Golden Sparks & Shatter Shockwave bursting outward at 12.55s */}
              {breakP > 0.02 && (
                <g>
                  <circle
                    cx={heroX}
                    cy={j.chest.y}
                    r={35 + breakP * 640}
                    fill="none"
                    stroke="#FFF4CC"
                    strokeWidth={8 * (1 - breakP)}
                    opacity={(1 - breakP) * 0.92}
                  />
                  {Array.from({ length: 34 }).map((_, i) => {
                    const ang = (i / 34) * Math.PI * 2 + (i % 3) * 0.14;
                    const dist = breakP * (180 + (i % 5) * 115);
                    const sx = heroX + Math.cos(ang) * dist;
                    const sy = j.chest.y + Math.sin(ang) * dist - breakP * 90;
                    return (
                      <circle
                        key={`spark-${i}`}
                        cx={sx}
                        cy={sy}
                        r={3.5 + (i % 3) * 2}
                        fill={i % 2 === 0 ? '#FFFDF5' : '#FFE08A'}
                        opacity={(1 - breakP * 0.85) * 0.95}
                      />
                    );
                  })}
                </g>
              )}
            </svg>
          ),
          // White-gold heavenly breakthrough flash right at 12.55s climax
          overlay:
            whiteFlash > 0.03 ? (
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  background:
                    'radial-gradient(circle at 50% 48%, rgba(255, 250, 228, 0.82) 0%, rgba(255, 218, 130, 0.25) 55%, transparent 85%)',
                  opacity: whiteFlash,
                  pointerEvents: 'none',
                }}
              />
            ) : undefined,
        };
      }}
    />
  );
};
