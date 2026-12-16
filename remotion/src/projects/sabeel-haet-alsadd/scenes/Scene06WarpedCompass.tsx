import React, { useId } from 'react';
import {
  CinemaCameraShell,
  OrganicStoneCrack,
  SculptedCompass,
  SculptedSilhouette,
  V3_POSES,
  applyMicroActing,
  computeQuickPunchIn,
  computeStartleRecoil,
  lerpV3Pose,
} from '../../../shared';
import {
  SABEEL_HAET_ALSADD_CONFIG,
  V10_THOBE_STYLE,
  getSabeelHaetAlsaddRmsAtTime,
} from '../config';
import {
  DarkLodestoneShard,
  SubtleBottomGroundingFade,
  smoothStep,
} from '../components/StoryVisuals';

/**
 * Scene 6 (54.70s – 60.60s · 197f · localSec 0..6.57s):
 * «الحرام يا إخوة بيحرّف الفطرة!
 *  بتحوّل فطرتك تفاجأ تلاقيه لازم يبص برّه، لازم!»
 *
 * Entered via Official Transition `26 — 3D Rotation` (`cardFlip` RTL — turning to expose inner heart!).
 * Centerpiece Parable («بوصلة الفطرة المنحرفة»):
 *  - Giant ornate brass `SculptedCompass` suspended in the dark obsidian hall (`bg-04-obsidian-hall.jpg`!).
 *  - A cold dark magnetic basalt shard (`DarkLodestoneShard`) slides in on the LEFT (`x = 248`), yanking the compass needle violently off True North (`0° -> -102°` pointing LEFT toward the hollow darkness!) with erratic tremble and subtle crimson fracture lines.
 *  - Below, the hero inside a warm golden rim outline involuntarily leans and turns his head sharply LEFT (`headTurnLeft`, `headYaw = -0.96`).
 */
export const Scene06WarpedCompass: React.FC = () => {
  const sceneStart = SABEEL_HAET_ALSADD_CONFIG.starts.s6 / 30; // 54.70s
  const auraId = `s6-aura-${useId().replace(/[^a-zA-Z0-9]/g, '')}`;

  return (
    <CinemaCameraShell
      sceneIndex={6}
      sceneStartSec={sceneStart}
      getRms={getSabeelHaetAlsaddRmsAtTime}
      moodPreset="awe"
      bgImage={SABEEL_HAET_ALSADD_CONFIG.plates.obsidianHall || undefined}
      bgImageOpacity={0.92}
      bgImageScale={1.16}
      bgImageFilter="brightness(0.86) contrast(1.08)"
      particleCount={28}
      foregroundDustCount={9}
      particleSpeed={0.92}
      filmGrainOpacity={0.058}
      showLightShafts={false}
      renderScene={({ localSec, rms }) => {
        const groundY = 1364;
        const heroScale = 1.94;

        // Intense macro focus on the warping compass -> pull slightly back to reveal hero turning outward
        const pullBack = smoothStep(localSec, 2.7, 4.8);
        const baseZoom = 1.34 - pullBack * 0.16 + smoothStep(localSec, 4.9, 6.2) * 0.1;
        const basePanY = 125 * (1 - pullBack) - 55 * pullBack;
        const basePanX = Math.sin(localSec * 2.1) * 4;

        // Peak at global 58.9s -> local 4.20s («لازم يبص برّه، لازم!»)
        const punchOutside = computeQuickPunchIn(localSec, {
          atSec: 4.2,
          zoomBoost: 0.14,
          panX: 28,
          panY: -18,
          attackSec: 0.14,
          holdSec: 0.45,
          releaseSec: 0.9,
          vignetteBoost: 0.26,
          microShakePx: 5.5,
        });

        const warpT = smoothStep(localSec, 0.35, 2.25);
        const fullDeviation = smoothStep(localSec, 2.4, 4.4);
        // True north is 0°; negative rotation swings needle LEFT toward the dark lodestone shard!
        const targetNeedleDeg =
          -warpT * 68 - fullDeviation * 34 + Math.sin(localSec * 13.5) * 9 * warpT;
        const lockProgress = 0.88 - warpT * 0.52;

        const recoil = computeStartleRecoil(localSec, 4.2, -1, { durationSec: 0.7, strength: 0.85 });
        const heroPose = applyMicroActing(
          lerpV3Pose(
            V3_POSES.idle,
            {
              ...V3_POSES.headTurnLeft,
              headYaw: -0.95,
              torsoLean: 11,
              headTilt: -3,
              rShoulder: 36,
              rElbow: 52,
              rHandGesture: 'openSpread',
              lShoulder: 16,
              lElbow: 30,
              lHandGesture: 'relaxed',
            },
            smoothStep(localSec, 0.8, 3.1)
          ),
          recoil
        );

        const shardX = 160 + warpT * 102; // slides inside safe band to x = 262
        const compassX = 590;
        const compassY = 648;

        return {
          camera: {
            zoom: Math.max(1.0, baseZoom + punchOutside.zoomDelta),
            panX: basePanX + punchOutside.panXDelta,
            panY: basePanY + punchOutside.panYDelta,
            shakeX: punchOutside.shakeX,
            shakeY: punchOutside.shakeY,
            rotateDeg: -warpT * 1.4,
            hasOwnMotion: true,
          },
          vignetteBoost: 0.12 + warpT * 0.12 + punchOutside.vignetteBoost,
          contrastBoost: 0.06 + warpT * 0.05,
          moodTint: `rgba(175, 42, 48, ${(warpT * 0.09 + punchOutside.vignetteBoost * 0.25).toFixed(3)})`,
          background: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              {/* Faint true-north golden reference axis showing how far the Fitrah needle bent! */}
              <line
                x1={compassX}
                y1={360}
                x2={compassX}
                y2={compassY - 195}
                stroke="#FFE4A4"
                strokeWidth={2.4}
                strokeDasharray="10 10"
                opacity={0.34}
              />
              {/* Curved angle-arc illustrating angular deviation from 0° */}
              {warpT > 0.05 && (
                <path
                  d={`M ${compassX} ${compassY - 210} A 210 210 0 0 0 ${compassX - 204 * Math.sin((Math.abs(targetNeedleDeg) * Math.PI) / 180)} ${compassY - 210 * Math.cos((Math.abs(targetNeedleDeg) * Math.PI) / 180)}`}
                  fill="none"
                  stroke="#FF6B63"
                  strokeWidth={4}
                  strokeLinecap="round"
                  opacity={warpT * 0.62}
                />
              )}
              <line x1={-120} y1={groundY} x2={1200} y2={groundY} stroke="#6E4A42" strokeWidth={1.8} opacity={0.3} />
            </svg>
          ),
          midground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              {/* Hairline fracture erupting behind the warped compass */}
              <OrganicStoneCrack
                x={compassX}
                y={compassY}
                scale={1.5}
                progress={warpT * 0.92}
                crackColor="#080405"
                innerLight={0.48}
                lightColor="#FF6B63"
              />

              {/* Giant Brass Compass of Fitrah yanked off-axis! (feathered crimson warning glow) */}
              <defs>
                <radialGradient id={auraId} cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#FF6B63" stopOpacity={0.24 * warpT} />
                  <stop offset="55%" stopColor="#FF6B63" stopOpacity={0.09 * warpT} />
                  <stop offset="100%" stopColor="#FF6B63" stopOpacity={0} />
                </radialGradient>
              </defs>
              <circle cx={compassX} cy={compassY} r={255} fill={`url(#${auraId})`} />
              <SculptedCompass
                x={compassX}
                y={compassY}
                scale={1.74}
                lockProgress={lockProgress}
                targetAngleDeg={targetNeedleDeg}
                timeSec={localSec}
              />

              {/* Dark cold basalt lodestone shard pulling the compass leftward */}
              <DarkLodestoneShard
                x={shardX}
                y={compassY + 18}
                targetX={compassX - 88}
                targetY={compassY + 6}
                pullStrength={warpT}
                timeSec={localSec}
              />

              {/* Minimal vertical sanctuary arch frame around hero — yet he cranes LEFT outside it! */}
              <path
                d={`M 490 ${groundY} L 490 1060 Q 490 960 618 925 Q 746 960 746 1060 L 746 ${groundY}`}
                fill="none"
                stroke="#E6C9A8"
                strokeWidth={3}
                opacity={0.38}
              />

              <SculptedSilhouette
                {...V10_THOBE_STYLE}
                pose={heroPose}
                viewAngle="side"
                facing={-1}
                x={612 + (recoil.xOffsetPx ?? 0)}
                y={groundY}
                groundY={groundY}
                scale={heroScale}
                thobePreset="midnight"
                moodPreset="awe"
                lightSide="left"
                gazeBounceColor="#FF7B6B"
                gazeBounceIntensity={0.38 + rms * 0.16}
                timeSec={localSec}
              />

              <SubtleBottomGroundingFade floorY={groundY + 6} topColor="#100607" bottomColor="#050304" opacity={0.92} />
            </svg>
          ),
        };
      }}
    />
  );
};
