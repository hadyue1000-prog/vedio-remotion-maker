import React from 'react';
import { Easing, interpolate } from 'remotion';
import {
  CinemaCameraShell,
  HookTitleBanner,
  KineticKeywordOverlay,
  SculptedSilhouette,
  V3_POSES,
  computeGravityDrop,
  computePatternInterruptCamera,
  getProportionalPropScale,
  lerpV3Pose,
} from '../../../shared';
import { SABEEL_FULUSAK_CONFIG, getFulusakRmsAtTime } from '../config';
import { MinimalDeedKey, MinimalGoldCoin } from '../components/StoryVisuals';

/**
 * Scene 1 (0.00s – 5.20s | 166f @ 30fps) — «لا الفلوس فلوسك.. ولا العقار عقارك.. ولا الدنيا دنيتك»
 * - Frame-0 immediate action + Upper-Third Safe Zone Hook Title (first 2.2s)
 * - Right hand drops golden coin via true Gravity Ease-in + Bounce (`computeGravityDrop`)
 * - Left property key dissolves into golden embers
 * - Quick Punch-In + Vignette boost at 3.05s ("ولا الدنيا دنيتك")
 */
export const Scene01WorldlyIllusions: React.FC = () => {
  return (
    <CinemaCameraShell
      sceneIndex={1}
      sceneStartSec={SABEEL_FULUSAK_CONFIG.starts.s1 / SABEEL_FULUSAK_CONFIG.fps}
      getRms={getFulusakRmsAtTime}
      moodPreset="awe"
      bgImage={SABEEL_FULUSAK_CONFIG.plates.twilightHall}
      bgImageOpacity={0.86}
      bgImageScale={1.16}
      watermarkText="عَابِرٌ"
      watermarkOpacity={0.075}
      particleColor="#FFE49C"
      particleSecondary="#BA855E"
      particleCount={22}
      particleSpeed={0.78}
      filmGrainOpacity={0.05}
      renderScene={({ localSec }) => {
        const groundY = 1525;
        const heroScale = 2.02;

        // Pattern Interrupt Camera: slow zoom-in + crisp Quick Punch-in on "ولا الدنيا دنيتك" (3.05s)
        const cam = computePatternInterruptCamera({
          localSec,
          sceneDurationSec: 5.2,
          baseMove: 'slowZoomIn',
          zoomFrom: 1.0,
          zoomTo: 1.08,
          panYFrom: 12,
          panYTo: -16,
          punches: [
            {
              atSec: 3.05,
              zoomBoost: 0.11,
              panY: -20,
              attackSec: 0.18,
              holdSec: 0.55,
              releaseSec: 1.1,
              vignetteBoost: 0.22,
              microShakePx: 2.6,
            },
          ],
        });

        // 1. Coin slips from hero's right hand immediately at 0.15s with true gravity Ease-in & subtle floor bounce
        const coinDrop = computeGravityDrop({
          localSec,
          startSec: 0.15,
          durationSec: 0.62,
          x: 635,
          driftX: 28,
          startY: 1185,
          groundY: groundY - 12,
          bounces: 2,
          restitution: 0.34,
          restRotationDeg: 18,
        });
        const coinFade = 1 - Easing.in(Easing.quad)(
          interpolate(localSec, [1.35, 1.95], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );

        // 2. Minimal Property Key appears at 1.45s and dissolves cleanly into embers during "ولا العقار عقارك"
        const keyEnter = Easing.out(Easing.cubic)(
          interpolate(localSec, [1.4, 1.75], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );
        const keyDissolve = Easing.inOut(Easing.quad)(
          interpolate(localSec, [2.05, 3.0], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );

        // 3. Worldly mirage horizon ring fades away on "ولا الدنيا دنيتك" (2.95s -> 4.35s)
        const worldFade = 1 - Easing.inOut(Easing.cubic)(
          interpolate(localSec, [3.05, 4.45], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );

        // Hero Pose Discipline: starts slightly gesturing toward falling coin, then glances left toward dissolving key,
        // then settles calmly into dignified reflective front standing (`frontStanding`)
        const headYaw =
          localSec < 1.45
            ? interpolate(localSec, [0, 0.4, 1.45], [0.55, 0.65, 0.1], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
              })
            : localSec < 3.0
              ? interpolate(localSec, [1.45, 2.0, 3.0], [0.1, -0.62, 0], {
                  extrapolateLeft: 'clamp',
                  extrapolateRight: 'clamp',
                })
              : 0;

        const settleT = Easing.inOut(Easing.cubic)(
          interpolate(localSec, [2.8, 3.7], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );
        const activePose = lerpV3Pose(
          {
            ...V3_POSES.frontStanding,
            rShoulder: localSec < 1.5 ? 36 : 8,
            lShoulder: localSec >= 1.5 && localSec < 3.0 ? 32 : -4,
            headTilt: 4,
          },
          { ...V3_POSES.frontStanding, headTilt: 10 },
          settleT
        );

        const coinScale = getProportionalPropScale(heroScale, 'notificationBadge') * 2.1; // Realistic pocket-coin ratio vs head

        return {
          camera: cam.camera,
          vignetteBoost: cam.vignetteBoost,
          contrastBoost: cam.contrastBoost,
          midground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>
              {/* Subtle minimalist worldly mirage halo behind hero — dissolves on "ولا الدنيا دنيتك" */}
              {worldFade > 0.02 && (
                <g opacity={worldFade * 0.55}>
                  <circle
                    cx="540"
                    cy="1180"
                    r={250 + (1 - worldFade) * 65}
                    fill="none"
                    stroke="#E6C9A8"
                    strokeWidth="2.2"
                    strokeDasharray="16 14"
                    strokeDashoffset={-localSec * 36}
                  />
                  <circle
                    cx="540"
                    cy="1180"
                    r={215 + (1 - worldFade) * 40}
                    fill="none"
                    stroke="#BA855E"
                    strokeWidth="1.4"
                    opacity="0.55"
                  />
                </g>
              )}

              {/* Front-view dignified Hero in Charcoal Arabic Thobe + soft scene-lit Gaussian ground shadow */}
              <SculptedSilhouette
                pose={activePose}
                viewAngle="front"
                headYaw={headYaw}
                x={540}
                y={groundY}
                groundY={groundY}
                scale={heroScale}
                thobePreset="charcoal"
                headwear="none"
                moodPreset="awe"
                rimHighlight="#FFE49C"
                innerHeartGlow={0.12 + settleT * 0.14}
                timeSec={localSec}
              />

              {/* Focal Element 1 (0.00s–1.95s): Dropping Gold Coin with true Gravity Ease-in + Bounce */}
              {coinFade > 0.02 && (
                <MinimalGoldCoin
                  x={coinDrop.x}
                  y={coinDrop.y}
                  scale={coinScale}
                  rotationDeg={coinDrop.rotationDeg}
                  scaleX={coinDrop.scaleX}
                  scaleY={coinDrop.scaleY}
                  opacity={coinFade}
                />
              )}

              {/* Focal Element 2 (1.40s–3.00s): Minimal Property Key dissolving cleanly into embers */}
              {keyEnter > 0.02 && (
                <g opacity={keyEnter}>
                  <MinimalDeedKey
                    x={352}
                    y={1145}
                    scale={getProportionalPropScale(heroScale, 'padlockOrCompass') * 1.45}
                    dissolve={keyDissolve}
                    timeSec={localSec}
                  />
                </g>
              )}
            </svg>
          ),
          overlay: (
            <>
              <HookTitleBanner
                title="لا الدُّنْيَا دُنْيَاك!"
                highlightWord="دُنْيَاك!"
                kicker="تَذْكِرَةٌ قَصِيرَة"
                startSec={0}
                durationSec={2.25}
                tone="gold"
                timeSec={localSec}
              />
              <KineticKeywordOverlay
                cues={[
                  {
                    text: 'وَلَا الدُّنْيَا دُنْيَتَك',
                    startSec: 3.05,
                    durationSec: 1.65,
                    tone: 'gold',
                    position: 'upper',
                  },
                ]}
                timeSec={localSec}
              />
            </>
          ),
        };
      }}
    />
  );
};
