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
  buildV3WalkPose,
  lerpV3Pose,
} from '../../../shared';
import { getTaibanRmsAtTime, SABEEL_TAIBAN_CONFIG } from '../config';

/**
 * Scene 5 (16.70s - 20.29s | 236f) — Dawn Contrast Shock: The Wide-Open Gate of Forgiveness & Humble Sujood
 * Spoken (internal sync only — 100% Zero On-Screen Text):
 *  16.70s - 18.10s (0.00 - 1.40s local): "فأتيتُ بابَك..." (MonumentalPortalGate swings wide open pouring golden light; hero approaches)
 *  18.10s - 20.29s (1.40 - 3.59s local): "...طالبَ الغفرانِ" (Grand Vocal Climax 19.28s = 2.58s local ->
 *                                        True grounded modest prostrationSujood bathed in SanctuaryRidaPillar +
 *                                        twin blossoming SproutingTreeOfLight + soaring FlockOfBirds!)
 */
export const Scene05OpenGateOfForgiveness: React.FC = () => {
  return (
    <CinemaCameraShell
      sceneIndex={5}
      sceneStartSec={SABEEL_TAIBAN_CONFIG.starts.s5 / 60}
      getRms={getTaibanRmsAtTime}
      themeMode="dawnLight"
      bgImage={SABEEL_TAIBAN_CONFIG.plates.goldenSanctuary}
      bgImageOpacity={0.94}
      bgImageScale={1.14}
      skyGradient="radial-gradient(ellipse at 50% 24%, #FFFDF7 0%, #F9EEDB 54%, #E6CFAF 100%)"
      horizonGlowColor="rgba(255, 224, 138, 0.52)"
      particleColor="#FFFDF4"
      particleSecondary="#7CC7AC"
      particleCount={42}
      particleSpeed={1.05}
      filmGrainOpacity={0.04}
      vignetteStrength={0.42}
      showLightShafts
      lightShaftColor="rgba(255, 252, 238, 0.44)"
      renderScene={({ frame, localSec, rms }) => {
        const gateBottomY = 1418;
        const groundY = 1548;
        const heroScale = 1.84;

        // Majestic gentle architectural push-in & upward awe lift (0.94 -> 1.07)
        const camT = Easing.inOut(Easing.cubic)(
          interpolate(localSec, [0, 3.45], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );
        const zoom = 0.94 + camT * 0.13;
        const panY = 18 - camT * 46;

        // Colossal MonumentalPortalGate ALREADY opening on entry & gliding wide open!
        const gateOpenP = Easing.out(Easing.cubic)(
          interpolate(localSec, [0.0, 1.48], [0.26, 1.0], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          })
        );

        // Hero glides warmly from left-center onto the sunlit sanctuary threshold (0.0 -> 1.15s)
        const approachT = Easing.out(Easing.quad)(
          interpolate(localSec, [0.0, 1.15], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );
        const heroX = 368 + approachT * 144;

        // Smooth 3-stage reverent worship arc: serene stride -> humbleDuaKneel -> true grounded prostrationSujood!
        const kneelT = Easing.inOut(Easing.cubic)(
          interpolate(localSec, [0.95, 1.72], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );
        const sujoodT = Easing.inOut(Easing.cubic)(
          interpolate(localSec, [1.72, 2.52], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );

        const walkPose = buildV3WalkPose(localSec * 4.4, false);
        const poseA = lerpV3Pose(walkPose, V3_POSES.humbleDuaKneel, kneelT);
        const heroPose = lerpV3Pose(poseA, V3_POSES.prostrationSujood, sujoodT);

        // Grand forgiveness climax triggers right on "الغفرانِ" (19.28s global = 2.58s local!)
        const pillarIntensity = Easing.out(Easing.cubic)(
          interpolate(localSec, [1.65, 2.75], [0.15, 0.96], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          })
        );
        const treeGrowth = Easing.out(Easing.cubic)(
          interpolate(localSec, [0.75, 3.15], [0.10, 0.96], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          })
        );
        const birdsProgress = interpolate(localSec, [1.95, 3.65], [0, 1.05], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        });

        const dawnWarmPulse = Math.exp(-Math.pow((localSec - 2.58) / 0.55, 2));

        return {
          camera: { zoom, panX: 0, panY },
          moodTint: `rgba(255, 245, 214, ${(0.05 + dawnWarmPulse * 0.12 + rms * 0.05).toFixed(3)})`,
          midground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>
              <defs>
                <radialGradient id="s5GateRadiance" cx="50%" cy="46%" r="54%">
                  <stop offset="0%" stopColor="#FFFFFF" stopOpacity={0.78 + rms * 0.16} />
                  <stop offset="45%" stopColor="#FFE8A8" stopOpacity={0.42} />
                  <stop offset="100%" stopColor="#FFE49C" stopOpacity="0" />
                </radialGradient>
                <linearGradient id="s5CarpetLight" x1="50%" y1="0%" x2="50%" y2="100%">
                  <stop offset="0%" stopColor="#FFFDF5" stopOpacity={0.62 * gateOpenP} />
                  <stop offset="65%" stopColor="#FFE49C" stopOpacity={0.28 * gateOpenP} />
                  <stop offset="100%" stopColor="#FFE49C" stopOpacity="0" />
                </linearGradient>
              </defs>

              {/* Sweeping sunrise halo pouring out from behind the open Sanctuary Gate */}
              <circle cx="540" cy={gateBottomY - 310} r={440 + gateOpenP * 140} fill="url(#s5GateRadiance)" />

              {/* Twin organic olive/sidr Trees of Light blossoming along the sanctuary flanks */}
              <SproutingTreeOfLight
                x={198}
                groundY={gateBottomY + 26}
                growth={treeGrowth}
                scale={0.78}
                leafColor="#FFE49C"
                secondaryLeafColor="#5DB896"
                trunkColor="#68452A"
                frame={frame}
              />
              <SproutingTreeOfLight
                x={882}
                groundY={gateBottomY + 26}
                growth={treeGrowth}
                scale={0.78}
                leafColor="#FFE49C"
                secondaryLeafColor="#5DB896"
                trunkColor="#68452A"
                frame={frame}
              />

              {/* === CENTERPIECE: THE WIDE-OPEN MONUMENTAL GATE OF FORGIVENESS === */}
              <MonumentalPortalGate
                x={540}
                bottomY={gateBottomY}
                width={420}
                height={625}
                openProgress={gateOpenP}
                lightColor="#FFF2C6"
              />

              {/* Luminous carpet of warm golden dawn light spilling across the travertine courtyard */}
              <polygon
                points={`${540 - 190 * gateOpenP},${gateBottomY} ${540 + 190 * gateOpenP},${gateBottomY} ${540 + 460 * gateOpenP},1920 ${540 - 460 * gateOpenP},1920`}
                fill="url(#s5CarpetLight)"
              />

              {/* Flock of 22 backlit warm bronze-gold birds soaring clearly across the radiant dawn sky! */}
              <FlockOfBirds
                originX={495}
                originY={gateBottomY - 290}
                count={15}
                progress={birdsProgress}
                direction={1}
                color="#7E4F28"
                frame={frame}
              />
              <FlockOfBirds
                originX={575}
                originY={gateBottomY - 335}
                count={7}
                progress={Math.max(0, birdsProgress - 0.12)}
                direction={-1}
                color="#A6703E"
                frame={frame + 12}
              />

              {/* Descending Sanctuary Pillar of Forgiveness embracing the prostrating believer (clean, no hard dome wire!) */}
              <SanctuaryRidaPillar
                x={heroX + 35}
                groundY={groundY + 4}
                width={410}
                intensity={pillarIntensity}
                shieldPulse={0}
                accentColor="#FFE8A8"
                frame={frame}
              />

              {/* HERO: Backlit deep espresso traveler approaching & bowing into true grounded humble Sujood! */}
              <SculptedSilhouette
                pose={heroPose}
                x={heroX}
                y={groundY}
                groundY={groundY}
                scale={heroScale}
                facing={1}
                color="#2C1F16"
                backColor="#1A110B"
                cloakColor="#231710"
                scarfColor="#C88A52"
                rimHighlight="#FFFDF2"
                glowColor="#FFE49C"
                showTunic
                showCloak
                showScarf
                scarfLength={82}
                scarfWind={0.72}
                showShadow
                showReflection
                reflectionOpacity={0.28}
                innerHeartGlow={0.55 + sujoodT * 0.45}
                frame={frame}
              />

              {/* Expanding gentle golden serenity ripples beneath the prostrating believer on 19.28s climax */}
              {sujoodT > 0.2 &&
                [0, 0.35].map((delay, idx) => {
                  const rp = Math.max(0, Math.min(1, ((localSec - 1.95) / 1.55 - delay) % 1));
                  if (localSec < 1.95 + delay) return null;
                  return (
                    <ellipse
                      key={`sujood-rip-${idx}`}
                      cx={heroX + 42}
                      cy={groundY + 4}
                      rx={50 + rp * 340}
                      ry={10 + rp * 48}
                      fill="none"
                      stroke="#FFF6D6"
                      strokeWidth={3.2 * (1 - rp)}
                      opacity={(1 - rp) * 0.72}
                    />
                  );
                })}
            </svg>
          ),
          // Soft sun-drenched golden-emerald bokeh motes drifting across foreground
          foreground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>
              {[
                { cx: 120, cy: 1620, r: 52, col: '#FFE8A8' },
                { cx: 950, cy: 1580, r: 48, col: '#FFFDF5' },
                { cx: 165, cy: 480, r: 36, col: '#7CC7AC' },
                { cx: 910, cy: 520, r: 42, col: '#FFE49C' },
              ].map((b, i) => (
                <circle
                  key={`dawn-bokeh-${i}`}
                  cx={b.cx + Math.sin(localSec * 0.9 + i) * 20}
                  cy={b.cy - localSec * 28}
                  r={b.r}
                  fill={b.col}
                  opacity={0.24}
                />
              ))}
            </svg>
          ),
          foregroundBlurPx: 14,
          // Gentle radiant dawn entrance bloom smoothing zoomThrough arrival
          overlay:
            localSec < 0.32 ? (
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  background:
                    'radial-gradient(circle at 50% 46%, rgba(255, 253, 242, 0.85) 0%, rgba(255, 232, 168, 0.32) 60%, transparent 100%)',
                  opacity: Math.max(0, 1 - localSec / 0.32),
                  pointerEvents: 'none',
                }}
              />
            ) : undefined,
        };
      }}
    />
  );
};
