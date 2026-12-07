import React from 'react';
import { Easing, interpolate } from 'remotion';
import {
  CinemaCameraShell,
  KineticKeywordOverlay,
  SculptedSilhouette,
  computePatternInterruptCamera,
  computeWalkLocomotion,
} from '../../../shared';
import { SABEEL_FULUSAK_CONFIG, getFulusakRmsAtTime } from '../config';
import { MinimalTransitArchway } from '../components/StoryVisuals';

/**
 * Scene 2 (5.20s – 8.40s | 106f @ 30fps) — «أنت جاي شوية وماشي..»
 * - True distance-locked No-Sliding Walk Cycle (`computeWalkLocomotion`) with opposite arm/leg swing & 4.2% vertical bobbing!
 * - Spatial Anti-Clipping: MinimalTransitArchway slides open cleanly BEFORE the hero crosses it!
 * - Cool twilight `sorrow` lighting reflecting transient passage (`الرحيل العابر`)
 */
export const Scene02FleetingTraveler: React.FC = () => {
  return (
    <CinemaCameraShell
      sceneIndex={2}
      sceneStartSec={SABEEL_FULUSAK_CONFIG.starts.s2 / SABEEL_FULUSAK_CONFIG.fps}
      getRms={getFulusakRmsAtTime}
      moodPreset="sorrow"
      bgImage={SABEEL_FULUSAK_CONFIG.plates.mistyCorridor}
      bgImageOpacity={0.88}
      bgImageScale={1.18}
      watermarkText="مَاشِي"
      watermarkOpacity={0.085}
      particleColor="#A8CCF5"
      particleSecondary="#6E94C4"
      particleCount={20}
      particleSpeed={0.85}
      filmGrainOpacity={0.048}
      renderScene={({ localSec }) => {
        const groundY = 1525;
        const heroScale = 1.94;

        // Archway barrier opens completely (0 -> 1) within first 0.75s BEFORE hero arrives at x=625 (Zero Clipping!)
        const archOpen = Easing.out(Easing.cubic)(
          interpolate(localSec, [0.0, 0.72], [0.25, 1.0], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          })
        );

        // True No-Sliding Distance-Locked Walk Cycle across corridor with 4.2% bobbing & obstacle guard
        const walk = computeWalkLocomotion({
          localSec,
          startSec: 0.0,
          endSec: 3.4,
          fromX: 195,
          toX: 885,
          scale: heroScale,
          bobPercent: 0.042,
          phaseOffset: 0.4,
          obstacle: {
            x: 625,
            halfWidth: 115,
            openProgress: archOpen,
          },
        });

        // Pattern Interrupt Camera: tracking gentle zoom-in + subtle punch on vocal peak "وماشي" (1.80s local = 7.00s global)
        const cam = computePatternInterruptCamera({
          localSec,
          sceneDurationSec: 3.53,
          baseMove: 'slowZoomIn',
          zoomFrom: 1.0,
          zoomTo: 1.08,
          panXFrom: 28,
          panXTo: -26,
          punches: [
            {
              atSec: 1.75,
              zoomBoost: 0.08,
              attackSec: 0.2,
              holdSec: 0.4,
              releaseSec: 0.85,
              vignetteBoost: 0.16,
              microShakePx: 1.6,
            },
          ],
        });

        // Hero gently fades into soft twilight mist as he passes beyond the archway
        const travelerOpacity = interpolate(localSec, [2.75, 3.45], [1, 0.45], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        });

        return {
          camera: cam.camera,
          vignetteBoost: cam.vignetteBoost,
          midground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>
              {/* Subtle glowing twilight ground path line */}
              <line
                x1="80"
                y1={groundY}
                x2="1000"
                y2={groundY}
                stroke="#8CB6F0"
                strokeOpacity="0.28"
                strokeWidth="2.2"
              />

              {/* Tall Monumental Transit Archway positioned BEHIND hero layer (generous headroom + opens BEFORE passing!) */}
              <MinimalTransitArchway
                x={630}
                groundY={groundY}
                width={290}
                height={660}
                openProgress={archOpen}
                glowColor="#8CB6F0"
              />

              {/* Subtle fleeting footsteps glowing and fading behind the traveler */}
              {[255, 365, 475, 585].map((fx, idx) => {
                const passed = walk.x - fx;
                if (passed < 28) return null;
                const op = Math.max(0, 1 - passed / 280) * 0.42;
                return (
                  <ellipse
                    key={idx}
                    cx={fx}
                    cy={groundY + 4}
                    rx="18"
                    ry="4.2"
                    fill="#A8CCF5"
                    opacity={op}
                  />
                );
              })}

              {/* Walking Hero in Ivory Arabic Thobe — Zero Foot Sliding, Opposite Arm/Leg Swing, 4.2% Bobbing */}
              <SculptedSilhouette
                pose={walk.pose}
                x={walk.x}
                y={groundY}
                groundY={groundY}
                scale={heroScale}
                facing={walk.facing}
                thobePreset="ivory"
                headwear="taqiyah"
                moodPreset="sorrow"
                opacity={travelerOpacity}
                rimHighlight="#D6ECFF"
                glowColor="#8CB6F0"
                timeSec={localSec}
              />
            </svg>
          ),
          overlay: (
            <KineticKeywordOverlay
              cues={[
                {
                  text: 'جَاي شْوَيَّة.. وَمَاشِي',
                  startSec: 1.35,
                  durationSec: 1.7,
                  tone: 'frost',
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
