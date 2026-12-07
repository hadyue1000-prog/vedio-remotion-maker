import React from 'react';
import { Easing, interpolate } from 'remotion';
import {
  CinemaCameraShell,
  KineticKeywordOverlay,
  SculptedSilhouette,
  SoftGroundShadow,
  V3_POSES,
  computePatternInterruptCamera,
  computeWalkLocomotion,
} from '../../../shared';
import { SABEEL_FULUSAK_CONFIG, getFulusakRmsAtTime } from '../config';
import { MinimalEstateBlueprint } from '../components/StoryVisuals';

/**
 * Scene 4 (12.60s – 18.80s | 198f @ 30fps) — «والعقار اللي باسمك النهارده.. بكره هيقسمه الورثة..»
 * - High-contrast `awe` lighting with dynamic Vignette tightening
 * - Single bespoke Flat Minimal Luminous Estate Blueprint (`MinimalEstateBlueprint`)
 * - Owner steps quietly away (`computeWalkLocomotion` — No Sliding!) and fades into twilight as estate cleanly splits into 3 shares for the heirs
 */
export const Scene04EstateDividedByHeirs: React.FC = () => {
  return (
    <CinemaCameraShell
      sceneIndex={4}
      sceneStartSec={SABEEL_FULUSAK_CONFIG.starts.s4 / SABEEL_FULUSAK_CONFIG.fps}
      getRms={getFulusakRmsAtTime}
      moodPreset="awe"
      bgImage={SABEEL_FULUSAK_CONFIG.plates.twilightHall}
      bgImageOpacity={0.8}
      bgImageScale={1.18}
      watermarkText="الوَرَثَة"
      watermarkOpacity={0.08}
      particleColor="#FFE0A3"
      particleSecondary="#FF7B6B"
      particleCount={20}
      particleSpeed={0.74}
      filmGrainOpacity={0.052}
      renderScene={({ localSec }) => {
        const groundY = 1525;

        // Pattern Interrupt Camera: slow push + twin Quick Punch-ins on "بكره هيقسمه" (2.65s) and "الورثة" (4.05s)!
        const cam = computePatternInterruptCamera({
          localSec,
          sceneDurationSec: 6.6,
          baseMove: 'slowZoomIn',
          zoomFrom: 1.0,
          zoomTo: 1.09,
          panYFrom: 16,
          panYTo: -18,
          punches: [
            {
              atSec: 2.65,
              zoomBoost: 0.08,
              attackSec: 0.16,
              holdSec: 0.4,
              releaseSec: 0.85,
              vignetteBoost: 0.18,
              microShakePx: 2.6,
            },
            {
              atSec: 4.05,
              zoomBoost: 0.11,
              attackSec: 0.16,
              holdSec: 0.65,
              releaseSec: 1.15,
              vignetteBoost: 0.24,
              microShakePx: 3.0,
            },
          ],
        });

        // Owner walks quietly back to the left edge (No Sliding!) and fades gently as time moves to "tomorrow"
        const ownerWalk = computeWalkLocomotion({
          localSec,
          startSec: 1.45,
          endSec: 3.05,
          fromX: 255,
          toX: 120,
          scale: 1.72,
          bobPercent: 0.04,
          restPose: { ...V3_POSES.idle, headYaw: 0.72 },
        });
        const ownerOpacity = 1 - Easing.inOut(Easing.cubic)(
          interpolate(localSec, [2.15, 3.25], [0, 0.92], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );

        // Estate slices & splits into 3 separate shares during "بكره هيقسمه الورثة" (2.65s -> 4.65s)
        const splitProgress = Easing.inOut(Easing.cubic)(
          interpolate(localSec, [2.65, 4.55], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );

        // 3 distant heir silhouettes emerge cleanly near each divided estate portion
        const heirsOpacity = Easing.out(Easing.cubic)(
          interpolate(localSec, [3.65, 4.45], [0, 0.88], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );

        return {
          camera: cam.camera,
          vignetteBoost: cam.vignetteBoost,
          contrastBoost: cam.contrastBoost,
          midground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>
              {/* Grounded horizon stage line */}
              <line
                x1="70"
                y1={groundY}
                x2="1010"
                y2={groundY}
                stroke="#BA855E"
                strokeOpacity="0.32"
                strokeWidth="2.2"
              />

              {/* Soft scene-lit Gaussian ground shadow beneath the estate blueprint plane */}
              <SoftGroundShadow
                cx={540}
                cy={1168}
                rx={245 + splitProgress * 75}
                ry={20}
                moodPreset="awe"
                intensity={0.54}
              />

              {/* Bespoke Flat Minimal Luminous Estate Blueprint elevated cleanly above the 3 heirs (generous breathing room, ZERO overlap!) */}
              <MinimalEstateBlueprint
                cx={540}
                groundY={1155}
                scale={1.2}
                splitProgress={splitProgress}
                glowIntensity={0.94}
              />

              {/* Subtle connecting vertical guide lines linking each divided share down to its heir */}
              {heirsOpacity > 0.05 && (
                <g opacity={heirsOpacity * 0.34}>
                  <line x1={250 - splitProgress * 30} y1="1165" x2={250 - splitProgress * 30} y2={groundY - 335} stroke="#E6C9A8" strokeWidth="1.6" strokeDasharray="6 8" />
                  <line x1="540" y1="1152" x2="540" y2={groundY - 345} stroke="#FFE49C" strokeWidth="1.6" strokeDasharray="6 8" />
                  <line x1={830 + splitProgress * 30} y1="1165" x2={830 + splitProgress * 30} y2={groundY - 335} stroke="#E6C9A8" strokeWidth="1.6" strokeDasharray="6 8" />
                </g>
              )}

              {/* Original Owner stepping away cleanly on the ground floor and fading into twilight */}
              {ownerOpacity > 0.02 && (
                <SculptedSilhouette
                  pose={ownerWalk.pose}
                  viewAngle="threeQuarter"
                  headYaw={localSec < 1.45 ? 0.72 : 0.4}
                  x={ownerWalk.x}
                  y={groundY}
                  groundY={groundY}
                  scale={1.74}
                  facing={localSec < 1.45 ? 1 : ownerWalk.facing}
                  thobePreset="ivory"
                  headwear="taqiyah"
                  moodPreset="awe"
                  opacity={ownerOpacity}
                  timeSec={localSec}
                />
              )}

              {/* 3 Solid Calm Heirs standing cleanly BELOW their 3 separated estate shares (ZERO wall overlap!) */}
              {heirsOpacity > 0.02 && (
                <g opacity={heirsOpacity}>
                  <SculptedSilhouette
                    pose={V3_POSES.frontStanding}
                    viewAngle="front"
                    x={250 - splitProgress * 30}
                    y={groundY}
                    groundY={groundY}
                    scale={1.34}
                    thobePreset="slate"
                    moodPreset="awe"
                    showReflection={false}
                    timeSec={localSec}
                  />
                  <SculptedSilhouette
                    pose={V3_POSES.frontStanding}
                    viewAngle="front"
                    x={540}
                    y={groundY}
                    groundY={groundY}
                    scale={1.38}
                    thobePreset="charcoal"
                    headwear="taqiyah"
                    moodPreset="awe"
                    showReflection={false}
                    timeSec={localSec}
                  />
                  <SculptedSilhouette
                    pose={V3_POSES.frontStanding}
                    viewAngle="front"
                    x={830 + splitProgress * 30}
                    y={groundY}
                    groundY={groundY}
                    scale={1.34}
                    thobePreset="sand"
                    moodPreset="awe"
                    showReflection={false}
                    timeSec={localSec}
                  />
                </g>
              )}
            </svg>
          ),
          overlay: (
            <KineticKeywordOverlay
              cues={[
                {
                  text: 'العَقَارُ بِاسْمِك',
                  startSec: 0.9,
                  durationSec: 1.4,
                  tone: 'gold',
                  position: 'upper',
                },
                {
                  text: 'يَقْسِمُهُ الوَرَثَة',
                  startSec: 3.65,
                  durationSec: 1.75,
                  tone: 'crimson',
                  position: 'upper',
                },
              ]}
              timeSec={localSec}
            />
          ),
        };
      }}
    />
  );
};
