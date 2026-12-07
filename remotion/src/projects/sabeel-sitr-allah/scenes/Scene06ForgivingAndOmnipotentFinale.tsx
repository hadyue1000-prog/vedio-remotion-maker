import React from 'react';
import { Easing, interpolate } from 'remotion';
import {
  CinemaCameraShell,
  FlockOfBirds,
  MonumentalPortalGate,
  SanctuaryRidaPillar,
  SculptedSilhouette,
  SproutingTreeOfLight,
  V3_POSES,
  lerpV3Pose,
} from '../../../shared';
import { getSitrRmsAtTime, SABEEL_SITR_CONFIG } from '../config';

/**
 * Scene 6 (68.00s - 81.00s | 402f @ 30fps) — Finale: "أن الله غفورٌ قهار! هيجيبك وأنت في أي حتة"
 * Spoken (internal sync only — 100% Zero On-Screen Text):
 *  68.00s - 81.00s: Dual Visual Horizon —
 *    - Low Horizon ("غفور"): Wide-open golden MonumentalPortalGate, blossoming twin SproutingTreeOfLight, soaring FlockOfBirds!
 *    - Upper Infinite Starry Cosmos ("قهار — هيجيبك وأنت في أي حتة"): Vast rotating celestial astrolabe & sovereign light rays spanning the entire sky!
 *    - Hero stands in profound awe (`aweLookUp`), bows in reverent `rukooBow`, and settles into humble grounded `prostrationSujood`!
 */
export const Scene06ForgivingAndOmnipotentFinale: React.FC = () => {
  return (
    <CinemaCameraShell
      sceneIndex={6}
      sceneStartSec={SABEEL_SITR_CONFIG.starts.s6 / SABEEL_SITR_CONFIG.fps}
      getRms={getSitrRmsAtTime}
      themeMode="cosmos"
      bgImage={SABEEL_SITR_CONFIG.plates.cosmicDawn}
      bgImageOpacity={0.96}
      bgImageScale={1.14}
      skyGradient="radial-gradient(ellipse at 50% 42%, #242E4C 0%, #0D1426 56%, #050810 100%)"
      horizonGlowColor="rgba(255, 224, 146, 0.44)"
      particleColor="#FFE8A8"
      particleSecondary="#8CB6F0"
      particleCount={40}
      particleSpeed={0.95}
      filmGrainOpacity={0.045}
      vignetteStrength={0.56}
      showLightShafts
      lightShaftColor="rgba(255, 240, 198, 0.24)"
      renderScene={({ localSec, rms }) => {
        const animFrame = Math.round(localSec * 60);
        const gateBottomY = 1425;
        const groundY = 1555;
        const heroX = 515;
        const heroScale = 1.78;

        // Grand majestic cosmic pullback then gentle push-in onto the prostrating believer
        const camT = Easing.inOut(Easing.cubic)(
          interpolate(localSec, [0, 12.2], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );
        const zoom = 0.90 + camT * 0.14;
        const panY = 26 - camT * 52;

        // Open Mercy Gate (`غفور`) opens grandly across 0.0 -> 3.8s
        const gateOpen = Easing.out(Easing.cubic)(
          interpolate(localSec, [0.2, 3.8], [0.22, 1.0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );
        const treeGrowth = Easing.out(Easing.cubic)(
          interpolate(localSec, [1.5, 6.2], [0.12, 0.96], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );
        const birdsP = interpolate(localSec, [3.2, 12.6], [0, 1.08], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        });

        // Sovereign Omnipotent Celestial Astrolabe (`قهار` — peaks around 73.9s - 79.0s -> local 5.9s - 11.0s!)
        const majestyP = Easing.out(Easing.cubic)(
          interpolate(localSec, [3.6, 8.2], [0.18, 1.0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );

        // Reverent 3-stage worship arc: `aweLookUp` (0-5.2s) -> `rukooBow` (5.2-8.4s) -> grounded `prostrationSujood` (8.4-13.0s)
        const tRukoo = Easing.inOut(Easing.cubic)(
          interpolate(localSec, [5.0, 7.6], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );
        const tSujood = Easing.inOut(Easing.cubic)(
          interpolate(localSec, [8.2, 10.6], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );

        const poseA = lerpV3Pose(V3_POSES.aweLookUp, V3_POSES.rukooBow, tRukoo);
        const heroPose = lerpV3Pose(poseA, V3_POSES.prostrationSujood, tSujood);

        return {
          camera: { zoom, panX: 0, panY },
          moodTint: `rgba(255, 232, 168, ${(0.04 + rms * 0.07).toFixed(3)})`,
          midground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>
              <defs>
                <radialGradient id="s6HorizonMercy" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#FFFDF5" stopOpacity={0.78 + rms * 0.16} />
                  <stop offset="45%" stopColor="#FFE49C" stopOpacity="0.38" />
                  <stop offset="100%" stopColor="#FFE49C" stopOpacity="0" />
                </radialGradient>
                <linearGradient id="s6FloorCarpet" x1="50%" y1="0%" x2="50%" y2="100%">
                  <stop offset="0%" stopColor="#FFFDF4" stopOpacity={0.56 * gateOpen} />
                  <stop offset="70%" stopColor="#FFE49C" stopOpacity={0.22 * gateOpen} />
                  <stop offset="100%" stopColor="#FFE49C" stopOpacity="0" />
                </linearGradient>
              </defs>

              {/* === UPPER COSMOS ("قهار — هيجيبك وأنت في أي حتة"): INFINITE SOVEREIGN ASTROLABE RINGS === */}
              <g opacity={majestyP * 0.72}>
                {[290, 420, 560].map((r, i) => (
                  <circle
                    key={`cosmos-ring-${i}`}
                    cx="540"
                    cy="520"
                    r={r}
                    fill="none"
                    stroke={i === 1 ? '#FFE49C' : '#9CC4F5'}
                    strokeWidth={i === 1 ? 2.6 : 1.6}
                    strokeDasharray={`${24 + i * 18} ${16 + i * 12}`}
                    strokeDashoffset={(i % 2 === 0 ? 1 : -1) * animFrame * (0.7 + i * 0.25)}
                    opacity={0.55 - i * 0.1}
                  />
                ))}
                {/* 12 All-Encompassing Sovereign Meridian Rays sweeping edge-to-edge across the night sky */}
                {Array.from({ length: 12 }).map((_, i) => {
                  const ang = (i / 12) * Math.PI * 2 + localSec * 0.08;
                  return (
                    <line
                      key={`meridian-${i}`}
                      x1={540 + Math.cos(ang) * 140}
                      y1={520 + Math.sin(ang) * 140}
                      x2={540 + Math.cos(ang) * 680}
                      y2={520 + Math.sin(ang) * 680}
                      stroke={i % 2 === 0 ? '#FFE8A8' : '#8CB6F0'}
                      strokeWidth="1.4"
                      opacity={0.26 + rms * 0.18}
                    />
                  );
                })}
              </g>

              {/* Golden Dawn Mercy Glow pouring behind the open Sanctuary Gate */}
              <circle cx="540" cy={gateBottomY - 290} r={420 + gateOpen * 120} fill="url(#s6HorizonMercy)" />

              {/* Twin Blossoming Olive/Sidr Trees of Light flanking the Gate */}
              <SproutingTreeOfLight
                x={195}
                groundY={gateBottomY + 26}
                growth={treeGrowth}
                scale={0.76}
                leafColor="#FFE49C"
                secondaryLeafColor="#5DB896"
                trunkColor="#68452A"
                frame={animFrame}
              />
              <SproutingTreeOfLight
                x={885}
                groundY={gateBottomY + 26}
                growth={treeGrowth}
                scale={0.76}
                leafColor="#FFE49C"
                secondaryLeafColor="#5DB896"
                trunkColor="#68452A"
                frame={animFrame}
              />

              {/* Wide-Open Monumental Gate of Forgiveness ("غفور") */}
              <MonumentalPortalGate
                x={540}
                bottomY={gateBottomY}
                width={410}
                height={610}
                openProgress={gateOpen}
                lightColor="#FFF2C6"
              />

              {/* Luminous carpet of golden dawn light across reflective terrace */}
              <polygon
                points={`${540 - 185 * gateOpen},${gateBottomY} ${540 + 185 * gateOpen},${gateBottomY} ${540 + 440 * gateOpen},1920 ${540 - 440 * gateOpen},1920`}
                fill="url(#s6FloorCarpet)"
              />

              {/* Soaring Backlit Flock of Birds rising across dawn into cosmic horizon */}
              <FlockOfBirds
                originX={490}
                originY={gateBottomY - 295}
                count={14}
                progress={birdsP}
                direction={1}
                color="#7E4F28"
                frame={animFrame}
              />
              <FlockOfBirds
                originX={585}
                originY={gateBottomY - 335}
                count={8}
                progress={Math.max(0, birdsP - 0.14)}
                direction={-1}
                color="#FFE8B0"
                frame={animFrame + 14}
              />

              {/* Soft Sanctuary Pillar embracing the bowing & prostrating believer */}
              <SanctuaryRidaPillar
                x={heroX + 25}
                groundY={groundY + 4}
                width={390}
                intensity={0.35 + tRukoo * 0.35 + tSujood * 0.25}
                shieldPulse={0}
                accentColor="#FFE8A8"
                frame={animFrame}
              />

              {/* HERO: Reverent awe -> Ruku' -> Humble Grounded Modest Sujood! */}
              <SculptedSilhouette
                pose={heroPose}
                x={heroX}
                y={groundY}
                groundY={groundY}
                scale={heroScale}
                facing={1}
                color="#261A13"
                backColor="#150E0A"
                cloakColor="#1E140E"
                scarfColor="#D4965C"
                rimHighlight="#FFFDF2"
                glowColor="#FFE49C"
                showTunic
                showCloak
                showScarf
                scarfLength={82}
                scarfWind={0.78}
                showShadow
                showReflection
                reflectionOpacity={0.32}
                innerHeartGlow={0.55 + tSujood * 0.45}
                frame={animFrame}
              />
            </svg>
          ),
        };
      }}
    />
  );
};
