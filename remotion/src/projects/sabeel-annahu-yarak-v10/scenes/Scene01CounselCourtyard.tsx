import React from 'react';
import { Easing, interpolate } from 'remotion';
import {
  ArchitecturalSkylightShaft,
  CinemaCameraShell,
  LivingTearDrop,
  OrganicStoneCrack,
  STUDIO_DEFAULTS,
  SculptedSilhouette,
  V3_POSES,
  WaterRippleMirror,
  applyMicroActing,
  computeBreathSigh,
  computeHeadNod,
  computeQuickPunchIn,
  computeStartleRecoil,
  computeWalkLocomotion,
  lerpV3Pose,
  type V3Pose,
} from '../../../shared';
import {
  SABEEL_ANNAHU_YARAK_V10_CONFIG,
  V10_THOBE_STYLE,
  getSabeelAnnahuYarakV10RmsAtTime,
} from '../config';
import { CourtyardStoneBasin, SubtleBottomGroundingFade } from '../components/StoryVisuals';

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

function smooth(t: number, a: number, b: number): number {
  return Easing.inOut(Easing.cubic)(clamp((t - a) / Math.max(0.01, b - a), 0, 1));
}

/**
 * Scene 1 (0.00s – 8.60s · 258f): «قال عِظني، قال: لئن كنتَ إذا عصيتَ الله خالياً ظننتَ أنه يراك... لقد اجترأتَ على أمرٍ عظيم»
 *
 * Arabic RTL Staging:
 *  - Elder Mentor (الشيخ الحكيم, charcoal thobe + tilted white Taqiyah) stands grounded on the RIGHT (`x = 700, facing = -1`)
 *  - Seeker (السائل, ivory thobe + dark sculptedCap) enters toward him on the LEFT (`x = 320 -> 392, facing = +1`)
 *  - Sacred Parable: Quiet stone water basin + vertical skylight shaft + single luminous drop + fracturing stone on 5.80s verdict
 *  - Shot Progression: wideEstablishing (1.02x) -> mediumTwoShot (1.18x) -> breathless MCU (1.46x) + Quick Punch-In (5.80s)
 *  - 100% ZERO Text · 100% Faceless · ZERO HUD crosshairs
 */
export const Scene01CounselCourtyard: React.FC = () => {
  const rtl = STUDIO_DEFAULTS.rtlVisualFlow;

  return (
    <CinemaCameraShell
      sceneIndex={1}
      sceneStartSec={0}
      getRms={getSabeelAnnahuYarakV10RmsAtTime}
      moodPreset="serenity"
      bgImage={SABEEL_ANNAHU_YARAK_V10_CONFIG.plates.courtyard}
      bgImageOpacity={0.92}
      bgImageScale={1.16}
      bgImageFilter="brightness(0.64) contrast(1.06) saturate(0.92)"
      particleCount={30}
      foregroundDustCount={9}
      particleSpeed={0.72}
      filmGrainOpacity={0.052}
      showLightShafts={false}
      renderScene={({ localSec, rms }) => {
        const groundY = 1380;
        const mentorScale = 2.08;
        const seekerScale = 2.02;

        // 1. REAL SHOT-SIZE PROGRESSION (never stagnant > 3s!)
        const twoShotT = smooth(localSec, 0.2, 3.1);
        const mcuT = smooth(localSec, 4.45, 5.75);
        const settleBackT = smooth(localSec, 7.25, 8.55);

        const baseZoom =
          1.02 + twoShotT * 0.16 + mcuT * 0.28 - settleBackT * 0.12;
        const basePanX =
          mcuT * 195 - settleBackT * 85 + Math.sin(localSec * 1.1) * 3.5;
        const basePanY =
          -twoShotT * 92 - mcuT * 106 + settleBackT * 38 + Math.cos(localSec * 0.9) * 2.5;

        // Sharp Quick Punch-In right on «لقد اجترأتَ على أمرٍ عظيم» (5.80s!)
        const verdictPunch = computeQuickPunchIn(localSec, {
          atSec: 5.78,
          zoomBoost: 0.09,
          panX: 18,
          panY: -28,
          attackSec: 0.15,
          holdSec: 0.55,
          releaseSec: 1.4,
          vignetteBoost: 0.24,
          microShakePx: 4.0,
        });

        // Dramatic mood darkening & awe crimson-amber shift after 4.8s silence into 5.8s verdict
        const aweShift = smooth(localSec, 4.85, 6.2);
        const dropImpactT = smooth(localSec, 3.25, 3.6);
        const crackProg = Easing.out(Easing.cubic)(clamp((localSec - 5.82) / 0.85, 0, 1));

        // 2. SEEKER CHOREOGRAPHY (Frame-0 immediate action: startSec = -0.35!)
        const seekerApproach = computeWalkLocomotion({
          localSec,
          startSec: -0.35,
          endSec: 1.55,
          fromX: 298,
          toX: rtl.listenerX + 12, // 392 — squarely inside dual safe zone [176, 904]
          scale: seekerScale,
          bobPercent: 0.034,
          restPose: V3_POSES.dialogueListen,
        });

        // Seeker tilts head UP in wonder toward skylight during «ظننت أنه يراك» (2.4s..4.8s)
        const lookUpT = smooth(localSec, 2.35, 3.35) * (1 - smooth(localSec, 5.6, 5.95));
        const humbledT = smooth(localSec, 5.85, 7.15);

        let seekerBase = seekerApproach.pose;
        if (localSec > 1.35) {
          const listenPose = lerpV3Pose(
            V3_POSES.dialogueListen,
            V3_POSES.aweLookUp,
            lookUpT * 0.82
          );
          const verdictPose = lerpV3Pose(
            listenPose,
            {
              ...V3_POSES.heartTouch,
              headTilt: 22,
              torsoLean: 10,
              lShoulder: 26,
              rShoulder: 46,
              lElbow: 52,
              rElbow: 92,
              lHandGesture: 'relaxed',
              rHandGesture: 'openSpread',
            },
            humbledT * 0.85
          );
          seekerBase = lerpV3Pose(seekerApproach.pose, verdictPose, smooth(localSec, 1.35, 1.85));
        }

        // Layered faceless micro-acting on Seeker
        const askNod = computeHeadNod(localSec, 0.35, { count: 1, durationSec: 0.65, depthDeg: 11 });
        const silenceSigh = computeBreathSigh(localSec, 4.78, { durationSec: 1.05, strength: 1.05 });
        const verdictRecoil = computeStartleRecoil(localSec, 5.80, 1, {
          durationSec: 0.9,
          strength: 1.15,
        });
        const seekerPose = applyMicroActing(seekerBase, askNod, silenceSigh, verdictRecoil);
        const seekerX = seekerApproach.x + (verdictRecoil.xOffsetPx ?? 0);

        // 3. ELDER MENTOR CHOREOGRAPHY (RIGHT Arabic RTL anchor x = 700, facing = -1)
        const raiseHandT = smooth(localSec, 1.4, 2.35) * (1 - smooth(localSec, 5.3, 5.85));
        const mentorVerdictT = smooth(localSec, 5.75, 6.45);
        const mentorExplain: V3Pose = {
          ...V3_POSES.dialogueExplain,
          rHandGesture: 'openSpread',
          lHandGesture: 'relaxed',
        };
        // NOTE: In Sabeel rig coordinates, POSITIVE shoulder/elbow angles swing FORWARD & UP!
        const mentorSkyPoint: V3Pose = {
          ...V3_POSES.pointingHorizon,
          torsoLean: 2,
          headTilt: -14,
          lShoulder: 10,
          lElbow: 24,
          rShoulder: 132,
          rElbow: 18,
          rHandGesture: 'indexPoint',
          lHandGesture: 'relaxed',
        };
        const mentorSolemn: V3Pose = {
          ...V3_POSES.dialogueExplain,
          torsoLean: 6,
          headTilt: 4,
          lShoulder: 18,
          lElbow: 30,
          rShoulder: 76,
          rElbow: 26,
          rHandGesture: 'palmStop',
          lHandGesture: 'relaxed',
        };

        let mentorBase = lerpV3Pose(mentorExplain, mentorSkyPoint, raiseHandT);
        mentorBase = lerpV3Pose(mentorBase, mentorSolemn, mentorVerdictT);
        const mentorNod = computeHeadNod(localSec, 1.1, { count: 1, durationSec: 0.55, depthDeg: 8 });
        const mentorSpeakLift = {
          rElbowDelta: -Math.sin(localSec * 5.2) * rms * 8,
          headTiltDelta: -rms * 2.4,
        };
        const mentorPose = applyMicroActing(mentorBase, mentorNod, mentorSpeakLift);

        // Single falling luminous droplet from overhead skylight landing into courtyard water basin at t=3.28s
        const dropFallU = clamp((localSec - 2.32) / 0.96, 0, 1);
        const dropY = interpolate(dropFallU * dropFallU, [0, 1], [340, groundY - 4]);
        const dropVisible = localSec >= 2.32 && localSec <= 3.95;
        const dropSplash = clamp((localSec - 3.28) / 0.65, 0, 1);

        // Gaze light bounce on Seeker's smooth front plane shifts warm gold -> deep awe amber-crimson
        const seekerBounceColor = aweShift > 0.45 ? '#FFB69A' : '#FFE7AC';
        const skylightColor = aweShift > 0.5 ? '#FFD4A3' : '#FFE8B4';

        return {
          camera: {
            zoom: Math.max(1.0, baseZoom + verdictPunch.zoomDelta),
            panX: basePanX + verdictPunch.panXDelta,
            panY: basePanY + verdictPunch.panYDelta,
            tiltX: aweShift * 0.45,
            shakeX: verdictPunch.shakeX,
            shakeY: verdictPunch.shakeY,
            hasOwnMotion: true,
          },
          vignetteBoost: clamp(0.06 + aweShift * 0.2 + verdictPunch.vignetteBoost, 0, 0.42),
          contrastBoost: clamp(aweShift * 0.05 + verdictPunch.vignetteBoost * 0.2, 0, 0.1),
          moodTint: aweShift > 0.02 ? `rgba(38, 12, 10, ${(aweShift * 0.34).toFixed(3)})` : undefined,
          background: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              {/* Towering sacred architectural skylight pouring from the gouache arch apex */}
              <ArchitecturalSkylightShaft
                x={540}
                topY={110}
                floorY={groundY + 12}
                topWidth={165 + rms * 24}
                bottomWidth={490}
                openProgress={0.86 + (1 - aweShift) * 0.14}
                lightColor={skylightColor}
                rms={rms}
                timeSec={localSec}
                angleOffsetX={-18 * (1 - dropImpactT)}
              />
            </svg>
          ),
          midground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              {/* Quiet stone water basin reflecting overhead skylight */}
              <CourtyardStoneBasin
                cx={540}
                cy={groundY - 2}
                rx={102}
                ry={18}
                lightIntensity={0.85 - aweShift * 0.25 + rms * 0.18}
              />

              {/* Ambient serene ripples + one-shot impact ripple on «يراك» (3.28s) */}
              <WaterRippleMirror
                cx={540}
                cy={groundY - 2}
                maxRx={94}
                aspect={0.18}
                ringColor="#FFE6AE"
                rings={3}
                timeSec={localSec}
                intensity={0.34}
              />
              <WaterRippleMirror
                cx={540}
                cy={groundY - 2}
                maxRx={220}
                aspect={0.19}
                ringColor="#FFF4D4"
                rings={4}
                timeSec={localSec}
                dropAtSec={3.28}
                intensity={0.78}
              />

              {/* Single luminous falling droplet (pure organic metaphor — ZERO radar HUD!) */}
              {dropVisible && (
                <LivingTearDrop
                  x={540}
                  y={dropY}
                  scale={0.38}
                  splashProgress={dropSplash}
                  tint="#FFE8B0"
                  timeSec={localSec}
                />
              )}

              {/* Organic mineral stone crack splitting beneath Seeker's feet on 5.80s verdict */}
              <OrganicStoneCrack
                x={seekerX + 18}
                y={groundY + 2}
                scale={0.92}
                progress={crackProg}
                crackColor="#120806"
                innerLight={0.58 * crackProg}
                lightColor="#FF8A65"
              />

              {/* Soft bottom grounding shadow clearing bottom UI band (y >= 1420) */}
              <SubtleBottomGroundingFade startY={1405} color="#0D0806" opacity={0.58} />

              {/* ELDER MENTOR — Right Arabic RTL anchor (x = 700, facing = -1, charcoal thobe + tilted white Taqiyah) */}
              <SculptedSilhouette
                {...V10_THOBE_STYLE}
                pose={mentorPose}
                viewAngle="threeQuarter"
                facing={rtl.forwardFacing}
                x={rtl.speakerX}
                y={groundY}
                groundY={groundY}
                scale={mentorScale}
                thobePreset="charcoal"
                headwear="taqiyah"
                moodPreset={aweShift > 0.55 ? 'awe' : 'serenity'}
                lightSide="left"
                gazeBounceColor="#FFE5A8"
                gazeBounceIntensity={0.34 + rms * 0.12}
                timeSec={localSec}
              />

              {/* SEEKER — Left dialogue partner (ivory thobe + dark sculptedCap for effortless head-direction reading) */}
              <SculptedSilhouette
                {...V10_THOBE_STYLE}
                pose={seekerPose}
                viewAngle="threeQuarter"
                facing={1}
                x={seekerX}
                y={groundY - seekerApproach.bobOffsetPx}
                groundY={groundY}
                scale={seekerScale}
                thobePreset="ivory"
                moodPreset={aweShift > 0.55 ? 'awe' : 'serenity'}
                lightSide="right"
                gazeBounceColor={seekerBounceColor}
                gazeBounceIntensity={0.32 + lookUpT * 0.28 + rms * 0.12}
                timeSec={localSec}
              />
            </svg>
          ),
        };
      }}
    />
  );
};
