import React from 'react';
import { Easing } from 'remotion';
import {
  CinemaCameraShell,
  GlowingSmartphone,
  LivingPulsingHeart,
  ModernSeatingFurniture,
  ModernWallClock,
  ModernWindowBlinds,
  NotificationSwarm,
  OrganicStoneCrack,
  SculptedSilhouette,
  V3_POSES,
  WallCastShadow,
  applyMicroActing,
  computeBreathSigh,
  computeHeadShake,
  computeQuickPunchIn,
  computeStartleRecoil,
  getProportionalPropScale,
  lerpV3Pose,
} from '../../../shared';
import {
  SABEEL_HAET_ALSADD_CONFIG,
  V10_THOBE_STYLE,
  getSabeelHaetAlsaddRmsAtTime,
} from '../config';
import {
  SubtleBottomGroundingFade,
  smoothStep,
} from '../components/StoryVisuals';

/**
 * Scene 4 (31.37s – 43.70s · 370f · localSec 0..12.33s):
 * «لكن عايز أقولك ربنا فتحلك كل ده ليه؟ عشان اوعى بصّة حرام!
 *  لأنها ستضرك ضرراً بالغاً..
 *  كلام مع النساء في التليفون ده بيأثر عليك يا ابن الحلال نفسياً..»
 *
 * Entered via Official Transition `22 — Shadow Reveal` (diagonal dark shadow wedge).
 * Contemporary Night Apartment Chamber (`bg-03-night-chamber.jpg` matte gouache plate!):
 *  - Local 0.0–2.4s: brief warm amber remnant fades to cool midnight slate.
 *  - Local 2.65s (global 34.0s — «اوعى بصّة حرام!»): crimson-indigo fracture splits right behind hero + `LivingPulsingHeart` shifts to `wounded` with sharp Quick Punch-In!
 *  - Local 8.3s (global 39.7s — «كلام مع النساء في التليفون»): hero seated on modern bed-edge looking down into a glowing cold-blue `GlowingSmartphone (dir="rtl")` surrounded by `NotificationSwarm` while heart shifts to rapid `anxious` (112 bpm)!
 */
export const Scene04TheForbiddenGlance: React.FC = () => {
  const sceneStart = SABEEL_HAET_ALSADD_CONFIG.starts.s4 / 30; // 31.37s

  return (
    <CinemaCameraShell
      sceneIndex={4}
      sceneStartSec={sceneStart}
      getRms={getSabeelHaetAlsaddRmsAtTime}
      moodPreset="sorrow"
      bgImage={SABEEL_HAET_ALSADD_CONFIG.plates.nightRoom || undefined}
      bgImageOpacity={0.92}
      bgImageScale={1.16}
      bgImageFilter="brightness(0.84) contrast(1.06)"
      particleCount={24}
      foregroundDustCount={7}
      particleSpeed={0.58}
      filmGrainOpacity={0.056}
      showLightShafts={false}
      renderScene={({ localSec, rms }) => {
        const groundY = 1388;
        const heroScale = 2.02;

        // Phase transitions
        const glanceHit = smoothStep(localSec, 2.55, 3.05);
        const harmCrack = Easing.out(Easing.cubic)(Math.max(0, Math.min(1, (localSec - 2.62) / 0.85)));
        const phonePhase = smoothStep(localSec, 7.6, 8.75);
        const swarmInt = smoothStep(localSec, 8.6, 10.6);

        // Shot grammar: Medium Close-Up (1.36x) -> Shock Punch -> Brief pull back -> Close-Up on Phone & Anxious Heart (1.58x)
        const baseZoom =
          1.22 +
          smoothStep(localSec, 0.2, 2.4) * 0.16 -
          smoothStep(localSec, 4.4, 6.8) * 0.18 +
          smoothStep(localSec, 8.1, 11.4) * 0.34;
        const basePanX = -30 * (1 - phonePhase) - 52 * phonePhase + Math.sin(localSec * 0.9) * 3;
        const basePanY = -125 - phonePhase * 78 + Math.cos(localSec * 1.1) * 3;

        // Sharp dramatic punch on «اوعى بصّة حرام!» (global 34.0s -> local 2.63s)
        const punchHaram = computeQuickPunchIn(localSec, {
          atSec: 2.63,
          zoomBoost: 0.15,
          panX: -12,
          panY: -26,
          attackSec: 0.14,
          holdSec: 0.55,
          releaseSec: 1.35,
          vignetteBoost: 0.28,
          microShakePx: 5.5,
        });

        // Secondary punch on «ضرراً بالغاً» (global 38.2s -> local 6.83s)
        const punchHarm = computeQuickPunchIn(localSec, {
          atSec: 6.5,
          zoomBoost: 0.06,
          panY: -12,
          attackSec: 0.18,
          holdSec: 0.35,
          releaseSec: 0.9,
          vignetteBoost: 0.14,
          microShakePx: 2.5,
        });

        // Hero transitions from standing recoil -> seated phone scrolling on bed edge
        const standRecoil = lerpV3Pose(
          V3_POSES.dialogueExplain,
          V3_POSES.weepingHandsCover,
          glanceHit * 0.65
        );
        const seatedPhone = lerpV3Pose(standRecoil, V3_POSES.phoneScrollSit, phonePhase);
        const recoilAct = computeStartleRecoil(localSec, 2.63, -1, { durationSec: 0.85, strength: 1.1 });
        const shakeAct = computeHeadShake(localSec, 5.2, { cycles: 2, durationSec: 0.95, intensity: 0.55 });
        const sighAct = computeBreathSigh(localSec, 9.8, { durationSec: 1.25, strength: 0.9 });
        const heroPose = applyMicroActing(seatedPhone, recoilAct, shakeAct, sighAct);

        const heroX = 612 + (recoilAct.xOffsetPx ?? 0) * (1 - phonePhase);
        const heroY = groundY - phonePhase * 12;

        // Heart shifts from warm alive -> wounded (at 2.63s) -> rapid anxious blue-crimson (at 8.5s)
        const heartState =
          localSec < 2.6 ? 'alive' : localSec < 8.4 ? 'wounded' : 'anxious';
        const phoneScale = getProportionalPropScale(heroScale, 'handheldPhone') * 1.05;

        return {
          camera: {
            zoom: Math.max(1.0, baseZoom + punchHaram.zoomDelta + punchHarm.zoomDelta),
            panX: basePanX + punchHaram.panXDelta + punchHarm.panXDelta,
            panY: basePanY + punchHaram.panYDelta + punchHarm.panYDelta,
            shakeX: punchHaram.shakeX + punchHarm.shakeX,
            shakeY: punchHaram.shakeY + punchHarm.shakeY,
            hasOwnMotion: true,
          },
          vignetteBoost: Math.max(punchHaram.vignetteBoost, punchHarm.vignetteBoost) + phonePhase * 0.12,
          contrastBoost: glanceHit * 0.06,
          moodTint:
            localSec >= 2.6 && localSec < 5.0
              ? `rgba(180, 38, 46, ${(0.16 * (1 - smoothStep(localSec, 3.0, 5.0))).toFixed(3)})`
              : phonePhase > 0.05
                ? `rgba(40, 96, 175, ${(phonePhase * 0.12).toFixed(3)})`
                : undefined,
          background: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              {/* Wall fixtures anchored cleanly with feathered WallCastShadow */}
              <WallCastShadow shape="rect" x={156} y={480} width={220} height={310} offsetX={8} offsetY={14} opacity={0.46} />
              <ModernWindowBlinds
                x={266}
                y={635}
                width={220}
                height={310}
                mode="nightRain"
                beamSide="right"
                timeSec={localSec}
              />

              <WallCastShadow shape="circle" x={790} y={530} radius={54} offsetX={6} offsetY={10} opacity={0.44} />
              <ModernWallClock
                x={790}
                y={530}
                scale={0.62}
                speedMultiplier={1 + phonePhase * 45}
                accentColor={phonePhase > 0.3 ? '#8CB6F0' : '#E6C9A8'}
                timeSec={localSec}
              />

              {/* Floor hairline grounding */}
              <line x1={-120} y1={groundY} x2={1200} y2={groundY} stroke="#4C5D78" strokeWidth={1.6} opacity={0.25} />
            </svg>
          ),
          midground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              {/* Crimson-indigo fracture warning behind heart cleanly above hero's head */}
              <OrganicStoneCrack
                x={548}
                y={665}
                scale={1.08}
                progress={harmCrack}
                crackColor="#080A12"
                innerLight={0.55 * (1 - phonePhase * 0.6)}
                lightColor="#FF6B63"
              />

              {/* Symbolic Living Pulsing Heart suspended cleanly in open upper space */}
              <g opacity={0.94}>
                <LivingPulsingHeart
                  x={548}
                  y={660 - phonePhase * 12}
                  scale={1.0 + (localSec >= 2.6 ? 0.06 : 0)}
                  state={heartState}
                  bpm={heartState === 'anxious' ? 114 : heartState === 'wounded' ? 54 : 72}
                  showVitalWave={localSec >= 2.6}
                  timeSec={localSec}
                />
              </g>

              {/* Grounded modern bed edge fades in cleanly for the seated phone sequence */}
              {phonePhase > 0.02 && (
                <g opacity={phonePhase}>
                  <ModernSeatingFurniture
                    x={650}
                    groundY={groundY}
                    variant="bed"
                    scale={1.02}
                    facing={-1}
                  />
                </g>
              )}

              {/* Hero character — facing LEFT (-1) toward night window & smartphone */}
              <SculptedSilhouette
                {...V10_THOBE_STYLE}
                pose={heroPose}
                viewAngle="side"
                facing={-1}
                x={heroX}
                y={heroY}
                groundY={groundY}
                scale={heroScale}
                thobePreset="charcoal"
                moodPreset="sorrow"
                lightSide="left"
                gazeBounceColor={
                  phonePhase > 0.25 ? '#64B5FF' : glanceHit > 0.2 ? '#FF6B63' : '#FFE4A4'
                }
                gazeBounceIntensity={0.28 + phonePhase * 0.42 + rms * 0.14}
                timeSec={localSec}
              />

              {/* Handheld cold blue Arabic RTL smartphone resting directly inside his outstretched palms */}
              {phonePhase > 0.04 && (
                <g opacity={phonePhase}>
                  <GlowingSmartphone
                    x={heroX - 180}
                    y={groundY - 282}
                    scale={phoneScale}
                    rotateDeg={-20}
                    placement="handheld"
                    screenGlow={0.85 + Math.sin(localSec * 7.5) * 0.12}
                    glowFacing={1}
                    screenColor="#64B5FF"
                    dir="rtl"
                    timeSec={localSec}
                  />
                </g>
              )}

              {/* Distracting modern phone ping bubbles crowding the hero's head (ZERO text!) */}
              <NotificationSwarm
                centerX={heroX - 30}
                centerY={groundY - 375}
                intensity={swarmInt * 0.9}
                timeSec={localSec}
              />

              <SubtleBottomGroundingFade floorY={groundY + 6} topColor="#0B101D" bottomColor="#04070E" opacity={0.92} />
            </svg>
          ),
        };
      }}
    />
  );
};
