import React from 'react';
import { Easing, interpolate } from 'remotion';
import {
  CinemaCameraShell,
  GlowingSmartphone,
  LockedRoomDoor,
  ModernWindowBlinds,
  SculptedSilhouette,
  V3_POSES,
  computePatternInterruptCamera,
  computeV3Joints,
  computeWalkLocomotion,
  getProportionalPropScale,
  lerpV3Pose,
} from '../../../shared';
import {
  SABEEL_ANNAHU_YARAK_CONFIG,
  V9_THOBE_STYLE,
  getAnnahuYarakRmsAtTime,
} from '../config';
import {
  CalamityOverheadRing,
  CelestialWitnessBeam,
  TranslucentRoofWireframe,
} from '../components/StoryVisuals';

/**
 * Scene 2 (8.50s – 16.00s | 235f @ 30fps, +10f transition) — 100% Pure Visual (ZERO Text!)
 * Spoken:
 *  - local 0.00–1.90s (global 8.50–10.40s): «قال له بتعصي ربنا وأنت لوحدك في البيت» (peak 9.77s = 1.27s)
 *  - local 1.90–3.45s (global 10.40–11.95s): «أنت عارف إن ربنا بيشوفك؟ آه!»
 *  - local 3.45–5.10s (global 11.95–13.60s): «قال له يبقى أنت عملت مصيبة سودا!» (peak 12.10s = 3.60s)
 *  - local 5.30–7.30s (global 13.80–15.80s): «لأنك عارف ربنا بيشوفك وبتستهين بنظره.» (peak 14.67s = 6.17s)
 *
 * Contemporary Solitude Parable («السقف الزجاجي والباب المُغلق»):
 * - Left wall (`x = 195`): `<LockedRoomDoor />` deadbolt locks shut right on entry (`0.00..0.55s`).
 * - Right wall (`x = 865`): `<ModernWindowBlinds mode="nightRain" />` covered by a rolling blackout shade (`0.3..1.4s`).
 * - Hero steps cautiously across the dark oak room (`startSec = -0.15..1.75s`) glancing left & right, pulling out
 *   a tiny proportional glowing crimson smartphone (`phoneScrollStand`).
 * - At `local 1.90s`: The dark ceiling header turns into **translucent wireframe glass** revealing the real skylight
 *   as the colossal Golden `CelestialWitnessBeam` slices straight through the closed roof! Hero gazes UP and nods («آه» at `3.05s`).
 * - At `local 3.55s` («مصيبة سودا!» — sharp Quick Punch-In + micro-shake!): `CalamityOverheadRing` & dark ink shadow slam
 *   around his feet.
 * - At `local 5.25..7.5s` («وبتستهين بنظره»): Hero gives a casual dismissive backward hand wave toward the giant golden beam
 *   and leans right back into the tiny crimson screen — stark Scale & Contrast irony!
 */
export const Scene02LockedRoomIllusion: React.FC = () => {
  return (
    <CinemaCameraShell
      sceneIndex={2}
      sceneStartSec={SABEEL_ANNAHU_YARAK_CONFIG.starts.s2 / SABEEL_ANNAHU_YARAK_CONFIG.fps}
      getRms={getAnnahuYarakRmsAtTime}
      moodPreset="sorrow"
      bgImage={SABEEL_ANNAHU_YARAK_CONFIG.plates.solitudeChamber}
      bgImageOpacity={0.92}
      bgImageScale={1.15}
      particleColor="#8CB6F0"
      particleSecondary="#FFE49C"
      particleCount={22}
      particleSpeed={0.68}
      filmGrainOpacity={0.05}
      renderScene={({ localSec, rms }) => {
        const wallBaseY = 1410;
        const groundY = 1565;
        const heroScale = 2.04;

        // Pattern Interrupt Camera: slow push-in + subtle look-up drift + hard punch on "مصيبة سودا!" (3.55s) + punch on "بتستهين بنظره" (6.15s)
        const cam = computePatternInterruptCamera({
          localSec,
          sceneDurationSec: 7.5,
          baseMove: 'slowZoomIn',
          zoomFrom: 1.0,
          zoomTo: 1.1,
          panXFrom: 18,
          panXTo: -10,
          panYFrom: 6,
          panYTo: -14,
          interruptCadenceSec: 2.3,
          punches: [
            {
              atSec: 1.95, // Ceiling turns glass -> zenith beam pours straight through!
              zoomBoost: 0.04,
              panY: 22,
              attackSec: 0.2,
              holdSec: 0.35,
              releaseSec: 0.8,
              vignetteBoost: 0.08,
              microShakePx: 0.8,
            },
            {
              atSec: 3.55, // Global 12.05s: "مصيبة سودا!"
              zoomBoost: 0.12,
              panY: -14,
              attackSec: 0.13,
              holdSec: 0.5,
              releaseSec: 0.95,
              vignetteBoost: 0.28,
              microShakePx: 3.8,
            },
            {
              atSec: 6.1, // Global 14.60s: "وبتستهين بنظره"
              zoomBoost: 0.065,
              panX: -16,
              attackSec: 0.16,
              holdSec: 0.4,
              releaseSec: 0.85,
              vignetteBoost: 0.16,
              microShakePx: 1.8,
            },
          ],
        });

        // 1. Door deadbolt locks shut (`0.0..0.55s`) & blackout shade rolls over window blinds (`0.3..1.4s`)
        const doorLockProgress = Easing.out(Easing.cubic)(
          interpolate(localSec, [0.0, 0.55], [0.15, 1.0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );
        const shadeDrop = Easing.inOut(Easing.cubic)(
          interpolate(localSec, [0.25, 1.4], [0.18, 0.92], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );

        // 2. Hero steps quietly away from locked door to center-right of dark bedroom
        const heroWalk = computeWalkLocomotion({
          localSec,
          startSec: -0.15,
          endSec: 1.75,
          fromX: 295,
          toX: 540,
          scale: heroScale,
          bobPercent: 0.034,
          restPose: V3_POSES.phoneScrollStand,
        });

        // Acting beats: secretive phone scroll -> gaze UP & nod ("آه") -> shock ("مصيبة سودا!") -> casual dismissive wave back at light ("وبتستهين بنظره")
        const lookUpT = Easing.inOut(Easing.cubic)(
          interpolate(localSec, [2.1, 2.7], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );
        // Clear head nod at 2.95s..3.4s ("آه")
        const nodDip =
          localSec >= 2.85 && localSec <= 3.42
            ? Math.sin(((localSec - 2.85) / 0.57) * Math.PI) * 18
            : 0;
        const calamityT = Easing.out(Easing.cubic)(
          interpolate(localSec, [3.5, 4.05], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );
        const dismissT = Easing.inOut(Easing.cubic)(
          interpolate(localSec, [5.1, 5.8], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );
        const backToPhoneT = Easing.inOut(Easing.cubic)(
          interpolate(localSec, [6.25, 6.95], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );

        let heroPose = heroWalk.pose;
        if (localSec >= 1.75 && localSec < 3.5) {
          const gazingUp = {
            ...V3_POSES.phoneScrollStand,
            headTilt: -26 + nodDip,
            torsoLean: -4,
            lShoulder: 16,
            lElbow: 38,
          };
          heroPose = lerpV3Pose(V3_POSES.phoneScrollStand, gazingUp, lookUpT);
        } else if (localSec >= 3.5 && localSec < 5.1) {
          const startled = {
            ...V3_POSES.phoneScrollStand,
            headTilt: -10,
            torsoLean: -10,
            lShoulder: 46,
            lElbow: 58,
            lHandGesture: 'openSpread' as const,
            rShoulder: 36,
            rElbow: 64,
          };
          heroPose = lerpV3Pose(
            { ...V3_POSES.phoneScrollStand, headTilt: -22 },
            startled,
            calamityT
          );
        } else if (localSec >= 5.1) {
          // Dismissive hand flick behind shoulder while leaning forward toward tiny glowing phone!
          const dismissiveWave = {
            ...V3_POSES.phoneScrollStand,
            headTilt: 20,
            torsoLean: 9,
            lShoulder: -56 + Math.sin(localSec * 11) * 10 * (1 - backToPhoneT),
            lElbow: 34,
            lHandGesture: 'openSpread' as const,
            rShoulder: 44,
            rElbow: 84,
          };
          const absorbedInPhone = {
            ...V3_POSES.phoneScrollStand,
            headTilt: 24,
            torsoLean: 11,
          };
          heroPose =
            localSec < 6.25
              ? lerpV3Pose(V3_POSES.phoneScrollStand, dismissiveWave, dismissT)
              : lerpV3Pose(dismissiveWave, absorbedInPhone, backToPhoneT);
        }

        // Secretive glance checks left at locked door -> right at shut blinds during walk-in
        const headYaw =
          localSec < 0.75
            ? interpolate(localSec, [0.1, 0.45, 0.75], [-0.85, -0.7, 0.0], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
              })
            : localSec < 1.65
              ? interpolate(localSec, [0.8, 1.2, 1.65], [0, 0.78, 0], {
                  extrapolateLeft: 'clamp',
                  extrapolateRight: 'clamp',
                })
              : 0;

        // 3. Ceiling turns translucent glass at 1.90s unveiling the massive overhead Golden Zenith Beam!
        const glassReveal = Easing.out(Easing.cubic)(
          interpolate(localSec, [1.85, 2.65], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );

        // 4. Calamity crimson-obsidian warning pulse ("مصيبة سودا!" at 3.55s)
        const calamityIntensity =
          Easing.out(Easing.cubic)(
            interpolate(localSec, [3.52, 3.85], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
          ) *
          (1 -
            Easing.inOut(Easing.quad)(
              interpolate(localSec, [5.1, 6.0], [0, 0.45], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
            ));

        // 5. Tiny proportional glowing smartphone anchored mathematically inside hero's exact right hand joint (`rHand`)!
        const phoneAlpha = Easing.out(Easing.quad)(
          interpolate(localSec, [1.2, 1.65], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );
        const phoneScale = getProportionalPropScale(heroScale, 'handheldPhone') * 0.82;
        const phoneColor = localSec >= 3.5 ? '#FF6B63' : '#7CAEFF';
        const probeJoints = computeV3Joints(heroPose, heroWalk.x, 0, heroScale, 1);
        const handJoints = computeV3Joints(
          heroPose,
          heroWalk.x,
          groundY - probeJoints.lowestY,
          heroScale,
          1
        );
        const phoneX = handJoints.rHand.x + 8;
        const phoneY = handJoints.rHand.y - 16;

        return {
          camera: cam.camera,
          vignetteBoost: cam.vignetteBoost + calamityIntensity * 0.12,
          contrastBoost: cam.contrastBoost + calamityIntensity * 0.05,
          moodTint:
            calamityIntensity > 0.03
              ? `rgba(48, 8, 12, ${(calamityIntensity * 0.25).toFixed(3)})`
              : undefined,
          midground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>
              {/* Rear wall locked bedroom door (deadbolt clicks shut right at scene start!) */}
              <LockedRoomDoor
                x={195}
                bottomY={wallBaseY}
                width={215}
                height={475}
                lockProgress={doorLockProgress}
                underLight={0.42 * (1 - glassReveal * 0.4)}
              />

              {/* Rear wall window blinds + rolling dark blackout curtain trying to block outside sight */}
              <g>
                <ModernWindowBlinds
                  x={865}
                  y={845}
                  width={245}
                  height={315}
                  mode="nightRain"
                  timeSec={localSec}
                />
                {/* Rolling blackout shade descending down over the glass */}
                <rect
                  x={865 - 124}
                  y={845 - 159}
                  width={248}
                  height={(318 * shadeDrop).toFixed(1)}
                  rx="2"
                  fill="#0A0F1D"
                  fillOpacity="0.88"
                  stroke="#394B6B"
                  strokeWidth="1.8"
                />
                <line
                  x1={865 - 126}
                  y1={(845 - 159 + 318 * shadeDrop).toFixed(1)}
                  x2={865 + 126}
                  y2={(845 - 159 + 318 * shadeDrop).toFixed(1)}
                  stroke="#7D96BE"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                />
              </g>

              {/* Solid ceiling header -> dissolves into translucent wireframe glass unveiling the REAL skylight (clears top-right watermark!) */}
              <TranslucentRoofWireframe y={360} glassReveal={glassReveal} timeSec={localSec} />

              {/* Colossal Golden Zenith Light pouring STRAIGHT THROUGH the closed roof, walls & blinds! */}
              <CelestialWitnessBeam
                cx={540}
                topY={0}
                groundY={groundY}
                topWidth={255}
                bottomWidth={580}
                intensity={glassReveal * 0.92}
                tint={calamityIntensity > 0.5 ? 'crimsonGold' : 'gold'}
                showAstrolabe={true}
                astrolabeY={495}
                astrolabeRadius={142}
                rms={rms}
                timeSec={localSec}
              />

              {/* "مصيبة سودا!" dark ink shadow under feet + crimson overhead warning arc */}
              <CalamityOverheadRing
                cx={heroWalk.x}
                cy={groundY - 608}
                groundY={groundY}
                intensity={calamityIntensity}
                timeSec={localSec}
              />

              {/* Subtle dashed comparison ring during "بتستهين بنظره": giant golden shaft vs tiny red phone */}
              {localSec >= 5.2 && (
                <g
                  opacity={
                    interpolate(localSec, [5.2, 5.7], [0, 0.65], {
                      extrapolateLeft: 'clamp',
                      extrapolateRight: 'clamp',
                    })
                  }
                >
                  <circle
                    cx={phoneX}
                    cy={phoneY}
                    r={44 + Math.sin(localSec * 9) * 5}
                    fill="none"
                    stroke="#FF6B63"
                    strokeWidth="1.8"
                    strokeDasharray="8 6"
                  />
                </g>
              )}

              {/* Hero Believer in solitary midnight room (Raised Steady Ivory Thobe + crisp short steps) */}
              <SculptedSilhouette
                {...V9_THOBE_STYLE}
                pose={heroPose}
                viewAngle="threeQuarter"
                facing={1}
                headYaw={headYaw}
                x={heroWalk.x}
                y={groundY - heroWalk.bobOffsetPx}
                groundY={groundY}
                scale={heroScale}
                thobePreset="ivory"
                headwear="none"
                moodPreset={calamityIntensity > 0.4 ? 'awe' : 'sorrow'}
                rimHighlight={glassReveal > 0.25 ? '#FFF2C6' : '#8CB6F0'}
                innerHeartGlow={Math.max(0.04, 0.16 * (1 - calamityIntensity * 0.7))}
                timeSec={localSec}
              />

              {/* Held proportional glowing smartphone glued cleanly inside hero's right hand! */}
              {phoneAlpha > 0.02 && (
                <g opacity={phoneAlpha}>
                  <GlowingSmartphone
                    x={phoneX}
                    y={phoneY}
                    scale={phoneScale}
                    rotateDeg={localSec >= 3.5 && localSec < 5.0 ? 12 : 22}
                    screenGlow={localSec >= 5.2 ? 1.0 : 0.85}
                    glowFacing={-1}
                    screenColor={phoneColor}
                    timeSec={localSec}
                  />
                </g>
              )}
            </svg>
          ),
        };
      }}
    />
  );
};
