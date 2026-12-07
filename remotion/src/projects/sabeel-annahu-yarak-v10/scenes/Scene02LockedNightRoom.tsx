import React from 'react';
import { Easing } from 'remotion';
import {
  ArchitecturalSkylightShaft,
  CinemaCameraShell,
  GlowingSmartphone,
  LockedRoomDoor,
  ModernWallClock,
  ModernWindowBlinds,
  OrganicStoneCrack,
  STUDIO_DEFAULTS,
  SculptedSilhouette,
  V3_POSES,
  applyMicroActing,
  computeBallisticArc,
  computeBreathSigh,
  computeHeadNod,
  computeQuickPunchIn,
  computeStartleRecoil,
  computeV3Joints,
  computeWalkLocomotion,
  getProportionalPropScale,
  lerpV3Pose,
  type V3Pose,
} from '../../../shared';
import {
  SABEEL_ANNAHU_YARAK_V10_CONFIG,
  V10_THOBE_STYLE,
  getSabeelAnnahuYarakV10RmsAtTime,
} from '../config';
import {
  CeilingSkylightCrevice,
  LowNightSideTable,
  SubtleBottomGroundingFade,
} from '../components/StoryVisuals';

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

function smooth(t: number, a: number, b: number): number {
  return Easing.inOut(Easing.cubic)(clamp((t - a) / Math.max(0.01, b - a), 0, 1));
}

/**
 * Scene 2 (8.60s – 16.20s global · 0.00s – 7.87s local · 236f):
 * «قال له بتعصي ربنا وأنت لوحدك في البيت، أنت عارف إن ربنا بيشوفك؟ آه، قال له يبقى أنت عملت مصيبة سودا!
 *  لأنك عارف ربنا بيشوفك وبتستهين بنظره.»
 *
 * Bespoke Contemporary Parable (100% Arabic RTL):
 *  - Right wall: `LockedRoomDoor` (`x = 768, handleSide="left"`) bolted shut (`lockProgress: 0 -> 1`)
 *  - Hero walks RIGHT -> LEFT (`712 -> 495`, `facing = -1` RTL!) toward low night side table (`x = 345`)
 *  - Handheld `GlowingSmartphone` (`dir="rtl"` right-aligned feed!) throws cold blue `#64B5FF` onto his smooth face
 *  - At local `2.45s` (global `11.05s` «آه!»): guilty head nod up toward high golden skylight shaft
 *  - At local `3.15s` (global `11.75s` «مصيبة سودا!»): HARD CUT to tight 1.56x MCU + tosses phone onto table (`computeBallisticArc` -> `tabletopFaceDown`!) + `weepingHandsCover`
 *  - At local `4.90s..7.60s` (global `13.50s..16.20s`): slow pull-back revealing the tiny dimmed phone vs massive towering golden skylight!
 */
export const Scene02LockedNightRoom: React.FC = () => {
  const rtl = STUDIO_DEFAULTS.rtlVisualFlow;

  return (
    <CinemaCameraShell
      sceneIndex={2}
      sceneStartSec={SABEEL_ANNAHU_YARAK_V10_CONFIG.starts.s2 / SABEEL_ANNAHU_YARAK_V10_CONFIG.fps}
      getRms={getSabeelAnnahuYarakV10RmsAtTime}
      moodPreset="sorrow"
      bgImage={SABEEL_ANNAHU_YARAK_V10_CONFIG.plates.nightRoom}
      bgImageOpacity={0.96}
      bgImageScale={1.14}
      bgImageFilter="brightness(0.92) contrast(1.06)"
      particleCount={24}
      foregroundDustCount={7}
      particleSpeed={0.55}
      particleColor="#B8D4F8"
      filmGrainOpacity={0.055}
      showLightShafts={false}
      renderScene={({ localSec, rms }) => {
        const groundY = 1372;
        const heroScale = 2.0;
        const tableX = 338;
        const tableHeight = 104;
        const tableTopY = groundY - tableHeight - 2;

        // Key local timestamps synced to global speech RMS valleys/peaks (scene starts at 8.60s):
        // local 0.43s = 9.03s «قال له بتعصي...»
        // local 2.40s = 11.00s «عارف إن ربنا بيشوفك؟ آه»
        // local 3.15s = 11.75s «يبقى أنت عملت مصيبة سودا!» (HARD MCU CUT + Phone Drop!)
        // local 4.85s = 13.45s breath pause -> pull-back into «بتستهين بنظره» (5.47s = 14.07s)
        const isShockMcu = localSec >= 3.12 && localSec < 4.92;
        const pullbackT = smooth(localSec, 4.92, 7.25);
        const entryDriftT = smooth(localSec, 0, 3.12);

        // Deliberate 3-shot internal grammar (Medium -> Hard-Cut Tight MCU -> Pull-Back Awe!)
        let baseZoom = 1.12 + entryDriftT * 0.1;
        let basePanX = -28 + entryDriftT * 58;
        let basePanY = -74 - entryDriftT * 32;
        let tiltX = 0.2;

        if (isShockMcu) {
          const mcuPush = clamp((localSec - 3.12) / 1.8, 0, 1);
          baseZoom = 1.44 + mcuPush * 0.06;
          basePanX = 56; // Keeps hero at x=496 & table phone drop at x=338 inside dual safe zone [176, 904]
          basePanY = -196 - mcuPush * 16; // Keeps feet + shock crack cleanly ABOVE y = 1420!
          tiltX = 0.4;
        } else if (localSec >= 4.92) {
          // Dramatic pull-back exposing towering heavenly skylight over his tiny crouched form
          baseZoom = 1.42 - pullbackT * 0.34; // 1.42 -> 1.08
          basePanX = 52 * (1 - pullbackT);
          basePanY = -182 + pullbackT * 142; // lifts upward to unveil entire ceiling skylight coffer while feet stay safe!
          tiltX = 0.4 + pullbackT * 0.7;
        }

        const disasterPunch = computeQuickPunchIn(localSec, {
          atSec: 3.14,
          zoomBoost: 0.09,
          attackSec: 0.12,
          holdSec: 0.35,
          releaseSec: 0.9,
          vignetteBoost: 0.26,
          microShakePx: 4.8,
        });

        // Right door deadbolt clicks shut right in opening 0.55s
        const lockProgress = Easing.out(Easing.cubic)(clamp((localSec + 0.08) / 0.52, 0, 1));

        // Hero walks RIGHT -> LEFT (RTL entry!) away from locked door toward private phone glow
        const walk = computeWalkLocomotion({
          localSec,
          startSec: -0.25,
          endSec: 1.55,
          fromX: 696,
          toX: 496,
          scale: heroScale,
          weary: false,
          bobPercent: 0.032,
          restPose: V3_POSES.phoneScrollStand,
        });

        // Phone choreography: held in front -> tossed cleanly onto low walnut table via `computeBallisticArc` -> rests `tabletopFaceDown`!
        const throwStartSec = 3.12;
        const flightDur = 0.42;
        const phoneArc = computeBallisticArc({
          localSec,
          startSec: throwStartSec,
          flightDurationSec: flightDur,
          startX: 400,
          startY: groundY - 306,
          landX: tableX + 8,
          groundY: tableTopY,
          arcHeightPx: 54,
          bounces: 1,
          restitution: 0.24,
          spinDegPerSec: -220,
          restRotationDeg: 0,
        });
        const phoneIsHeld = localSec < throwStartSec;
        const phoneOnTable = localSec >= throwStartSec + flightDur + 0.14;
        const phoneGlow = phoneIsHeld
          ? 0.92 + 0.08 * Math.sin(localSec * 9)
          : phoneOnTable
            ? clamp(0.45 - (localSec - (throwStartSec + 0.56)) * 0.14, 0.08, 0.45)
            : 0.65;

        // Heavenly skylight silently opens & intensifies after «عارف إن ربنا بيشوفك؟» (2.1s -> 6.8s)
        const heavenReveal = smooth(localSec, 1.9, 6.4);
        const shockCrimson =
          smooth(localSec, 3.12, 3.45) * (1 - smooth(localSec, 4.95, 6.2));
        const crackProg = Easing.out(Easing.cubic)(clamp((localSec - 3.16) / 0.72, 0, 1));

        // Hero poses & faceless micro-acting
        const guiltyLookUpT =
          smooth(localSec, 2.05, 2.55) * (1 - smooth(localSec, 3.05, 3.25));
        const shockCoverT = smooth(localSec, 3.16, 3.68);
        const remorseKneelT = smooth(localSec, 5.1, 6.45);

        // Keep front arm cradled holding the smartphone while walking RTL so phone never floats off hand!
        let heroBase: V3Pose = {
          ...walk.pose,
          rShoulder: 36,
          rElbow: 64,
          rHandGesture: 'gripProp',
          headTilt: 10,
        };
        if (localSec > 1.35) {
          const scrollPose = lerpV3Pose(
            V3_POSES.phoneScrollStand,
            {
              ...V3_POSES.phoneScrollStand,
              headTilt: -20,
              headYaw: 0.35, // subtle guilty glance upward toward skylight
            },
            guiltyLookUpT
          );
          const coverPose = lerpV3Pose(scrollPose, V3_POSES.weepingHandsCover, shockCoverT);
          const kneelPose = lerpV3Pose(coverPose, V3_POSES.burdenedKneel, remorseKneelT);
          heroBase = lerpV3Pose(heroBase, kneelPose, smooth(localSec, 1.35, 1.75));
        }

        // «آه» affirmative guilty nod at local 2.58s (global 11.18s)
        const ahNod = computeHeadNod(localSec, 2.52, { count: 1, durationSec: 0.52, depthDeg: 13 });
        const shockRecoil = computeStartleRecoil(localSec, 3.14, rtl.forwardFacing, {
          durationSec: 0.78,
          strength: 1.12,
        });
        const remorseSigh = computeBreathSigh(localSec, 5.45, { durationSec: 1.45, strength: 0.95 });
        const heroPose = applyMicroActing(heroBase, ahNod, shockRecoil, remorseSigh);
        const heroX = walk.x + (shockRecoil.xOffsetPx ?? 0);
        // Lock handheld phone directly inside hero's sculpted front palm (`rHand`) every single frame!
        const rawHeroJ = computeV3Joints(heroPose, heroX, 0, heroScale, rtl.forwardFacing);
        const palmShiftY = groundY - walk.bobOffsetPx - rawHeroJ.lowestY;
        const phoneHandX = rawHeroJ.rHand.x - 4;
        const phoneHandY = rawHeroJ.rHand.y + palmShiftY - 8;

        // Front face plane color bounce shifts COLD BLUE (phone) -> CRIMSON (shock) -> WARM GOLD (skylight awareness!)
        const gazeBounceColor =
          shockCrimson > 0.3
            ? '#FF8A7A'
            : phoneIsHeld && guiltyLookUpT < 0.45
              ? '#64B5FF'
              : '#FFE4A2';
        const gazeBounceIntensity = phoneIsHeld
          ? 0.52 + rms * 0.1
          : 0.34 + heavenReveal * 0.24 + shockCrimson * 0.18;

        const phoneScale = getProportionalPropScale(heroScale, 'handheldPhone');

        return {
          camera: {
            zoom: Math.max(1.0, baseZoom + disasterPunch.zoomDelta),
            panX: basePanX + disasterPunch.panXDelta,
            panY: basePanY + disasterPunch.panYDelta,
            tiltX,
            shakeX: disasterPunch.shakeX,
            shakeY: disasterPunch.shakeY,
            hasOwnMotion: true,
          },
          vignetteBoost: clamp(0.1 + shockCrimson * 0.22 + disasterPunch.vignetteBoost * 0.6, 0, 0.42),
          contrastBoost: clamp(0.03 + shockCrimson * 0.06, 0, 0.1),
          moodTint:
            shockCrimson > 0.02
              ? `rgba(54, 12, 14, ${(shockCrimson * 0.36).toFixed(3)})`
              : `rgba(10, 18, 36, ${((1 - heavenReveal) * 0.18).toFixed(3)})`,
          background: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              {/* Rainy night apartment window (upper-left inside safe frame, wall shadow included!) */}
              <ModernWindowBlinds
                x={306}
                y={640}
                width={205}
                height={275}
                mode="nightRain"
                beamSide="right"
                timeSec={localSec}
              />

              {/* Analog minimalist wall clock (ZERO digits!) ticking in quiet night room */}
              <ModernWallClock
                x={540}
                y={545}
                scale={getProportionalPropScale(heroScale, 'wallClock') * 0.92}
                speedMultiplier={1}
                accentColor={heavenReveal > 0.45 ? '#FFE08A' : '#8CB6F0'}
                timeSec={localSec + 8.6}
              />

              {/* Right-wall locked bedroom door (`handleSide="left"` facing into the RTL room!) */}
              <LockedRoomDoor
                x={768}
                bottomY={groundY - 4}
                width={202}
                height={478}
                lockProgress={lockProgress}
                underLight={0.28 * (1 - lockProgress * 0.55)}
                handleSide="left"
              />

              {/* Quiet golden skylight coffer crevice piercing ABOVE the locked room (NO sci-fi wireframe!) */}
              <CeilingSkylightCrevice
                x={540}
                y={260}
                width={520 + heavenReveal * 180}
                intensity={0.32 + heavenReveal * 0.85}
                color="#FFE5A6"
              />
              <ArchitecturalSkylightShaft
                x={540}
                topY={0}
                floorY={groundY + 14}
                topWidth={200 + heavenReveal * 120}
                bottomWidth={440 + heavenReveal * 160}
                openProgress={0.24 + heavenReveal * 0.76}
                lightColor="#FFE4A6"
                rms={rms}
                timeSec={localSec}
              />
            </svg>
          ),
          midground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              {/* Mineral shock crack under hero on «مصيبة سودا!» */}
              <OrganicStoneCrack
                x={heroX - 10}
                y={groundY + 2}
                scale={0.86}
                progress={crackProg}
                crackColor="#070506"
                innerLight={0.48 * shockCrimson}
                lightColor="#FF6B63"
              />

              {/* Grounded low walnut side table (with cold blue screen bounce!) */}
              <LowNightSideTable
                x={tableX}
                groundY={groundY}
                width={150}
                height={tableHeight}
                screenGlowColor="#64B5FF"
                screenGlow={phoneOnTable ? phoneGlow : 0}
              />

              {/* Realistic face-down resting phone on table after toss (NEVER upright floating!) */}
              {phoneOnTable && (
                <GlowingSmartphone
                  x={tableX + 8}
                  y={tableTopY + 1}
                  scale={0.88}
                  placement="tabletopFaceDown"
                  screenGlow={phoneGlow}
                  screenColor="#64B5FF"
                  dir="rtl"
                  timeSec={localSec}
                />
              )}

              {/* Bottom safe-zone grounding fade */}
              <SubtleBottomGroundingFade startY={1406} color="#080A10" opacity={0.6} />

              {/* HERO — Walking RTL (Right -> Left, facing = -1) in ivory thobe */}
              <SculptedSilhouette
                {...V10_THOBE_STYLE}
                pose={heroPose}
                viewAngle="threeQuarter"
                facing={rtl.forwardFacing}
                x={heroX}
                y={groundY - walk.bobOffsetPx}
                groundY={groundY}
                scale={heroScale}
                thobePreset="ivory"
                moodPreset={shockCrimson > 0.35 ? 'awe' : heavenReveal > 0.62 ? 'serenity' : 'sorrow'}
                lightSide={phoneIsHeld ? 'left' : 'top'}
                gazeBounceColor={gazeBounceColor}
                gazeBounceIntensity={gazeBounceIntensity}
                timeSec={localSec}
              />

              {/* Handheld or airborne Arabic RTL smartphone (`dir="rtl"`, locked to exact palm `rHand`!) */}
              {phoneIsHeld && (
                <GlowingSmartphone
                  x={phoneHandX}
                  y={phoneHandY}
                  scale={phoneScale}
                  rotateDeg={20}
                  placement="handheld"
                  screenGlow={phoneGlow}
                  glowFacing={1}
                  screenColor="#64B5FF"
                  dir="rtl"
                  timeSec={localSec}
                />
              )}
              {!phoneIsHeld && !phoneOnTable && (
                <GlowingSmartphone
                  x={phoneArc.x}
                  y={phoneArc.y}
                  scale={phoneScale * 0.92}
                  rotateDeg={24 + phoneArc.rotationDeg}
                  placement="handheld"
                  screenGlow={phoneGlow}
                  glowFacing={1}
                  screenColor="#64B5FF"
                  dir="rtl"
                  timeSec={localSec}
                />
              )}
            </svg>
          ),
        };
      }}
    />
  );
};
