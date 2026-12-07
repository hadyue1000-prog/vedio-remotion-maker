import React from 'react';
import { Easing, interpolate } from 'remotion';
import { CinemaCameraShell } from '../../../shared';
import { getIrjaaRmsAtTime, SABEEL_IRJAA_CONFIG } from '../config';
import { clampVal, lerpVal, smootherStep } from '../FluidCharacterRig';
import {
  GroundStoneTrack,
  JanazahProcessionRig,
  computeProcessionTelemetry,
} from '../JanazahProcessionRig';

/**
 * Scene 1 (0.00s - 6.20s) — The Janazah Procession & The Living Heartbeat (100% Zero Text)
 * Spoken (internal sync only):
 *   0.00s - 1.55s: "ارجع وأنت حي.."
 *   1.55s - 3.55s: "يعني لما تروح تشيّع جنازة.."
 *   3.55s - 6.20s: "أنت أفضل حالاً من اللي أنت شايله!" (Peak at 3.95s)
 *
 * Visual Craft:
 * - Frame-0 Action Hook (0.00s): Opens immediately mid-stride in tight medium-close shot
 *   right on the front pallbearer's shoulder bearing the carved wooden Janazah pole, fingers wrapped
 *   around the timber, smooth zero-slide 2-Bone IK steps kicking up subtle dust wisps.
 * - Pull-Back Reveal (1.25s - 3.55s): Smooth camera pullback unveils all 4 pallbearers in 3/4 depth
 *   carrying the gently rocking wooden bier, 5 swinging tassels, and trailing mourners with a swinging brass lantern.
 * - Living Heart vs Silent Shroud Contrast (3.55s - 6.20s): Camera pushes vertically onto hero & bier above him —
 *   hero lifts free hand toward his chest and glances upward toward the shrouded bier as a vivid golden double heartbeat
 *   (`lub-dub` wave + concentric warmth) contrasts with a cold, completely flat silver line hovering over the still shroud.
 */
export const Scene01ProcessionAndLivingHeartbeat: React.FC = () => {
  return (
    <CinemaCameraShell
      sceneIndex={1}
      sceneStartSec={SABEEL_IRJAA_CONFIG.starts.s1 / 60}
      getRms={getIrjaaRmsAtTime}
      themeMode="dark"
      bgImage={SABEEL_IRJAA_CONFIG.plates.duskRoad}
      bgImageOpacity={0.86}
      bgImageScale={1.16}
      skyGradient="radial-gradient(ellipse at 52% 38%, #26232D 0%, #141216 58%, #09080A 100%)"
      horizonGlowColor="rgba(222, 168, 108, 0.24)"
      particleColor="#F7D9A4"
      particleSecondary="#8A9BB8"
      particleCount={24}
      particleSpeed={0.85}
      filmGrainOpacity={0.055}
      vignetteStrength={0.82}
      showLightShafts={false}
      renderScene={({ frame, localSec, rms }) => {
        // Steady solemn procession velocity: 92 px/sec -> exact 0px foot-slide!
        const walkSpeedPx = 92;
        const walkDistancePx = localSec * walkSpeedPx;

        // Smooth framing choreography:
        // 0.00 - 1.35s: Tight Frame-0 Hook on front pallbearer & wooden pole
        // 1.35 - 3.45s: Pull back to full majestic 4-pallbearer + trailing mourners procession
        // 3.45 - 6.20s: Push in vertically onto Hero's living heartbeat vs still shrouded bier above his shoulder!
        const pullbackT = Easing.inOut(Easing.cubic)(
          interpolate(localSec, [0.95, 2.55], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );
        const contrastPushT = Easing.inOut(Easing.cubic)(
          interpolate(localSec, [3.45, 4.45], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );

        const zoom =
          localSec < 3.45
            ? lerpVal(1.42, 1.06, pullbackT)
            : lerpVal(1.06, 1.36, contrastPushT);

        // Procession commands the 9:16 canvas boldly while ground scrolls underneath at exact 1:1 speed!
        const groundY = 1485;
        const procScale = 1.38;
        const centerX = lerpVal(645, 560, pullbackT) + lerpVal(0, 74, contrastPushT);

        const panX =
          localSec < 3.45
            ? lerpVal(135, 0, pullbackT)
            : lerpVal(0, 92, contrastPushT);
        const panY =
          localSec < 3.45
            ? lerpVal(-130, -72, pullbackT)
            : lerpVal(-72, -148, contrastPushT);

        // Hero subtly glances upward toward the shrouded bier on his shoulder at 3.55s ("أنت أفضل حالاً من اللي أنت شايله!")
        const glanceUpT = smootherStep(
          interpolate(localSec, [3.55, 4.35], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );
        const heroHeadTilt = lerpVal(5, -15, glanceUpT);
        const heroHeartHandBlend = smootherStep(
          interpolate(localSec, [3.75, 4.55], [0, 0.9], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );

        // Organic double-beat heartbeat (`lub-dub` every 0.92s) surging brightly on 3.95s vocal peak!
        const hbPhase = (localSec % 0.92) / 0.92;
        const lub = Math.exp(-Math.pow((hbPhase - 0.08) / 0.055, 2));
        const dub = Math.exp(-Math.pow((hbPhase - 0.30) / 0.065, 2)) * 0.72;
        const hbSpike = Math.min(1, lub + dub);
        const heartAwaken = smootherStep(
          interpolate(localSec, [3.45, 4.15], [0.22, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );
        const heroHeartGlow = clampVal(heartAwaken * (0.52 + hbSpike * 0.48 + rms * 0.14), 0.18, 1);

        // Read exact coupled positions of hero chest & bier shroud for overlay storytelling cues!
        const telemetry = computeProcessionTelemetry({
          centerX,
          groundY,
          scale: procScale,
          facing: -1,
          walkDistancePx,
          strideCycleDist: 114,
          gaitAmp: 1,
          heroHeadTilt,
          rearHeadTilt: 11,
          heroHeartHandBlend,
          frame,
        });

        const contrastVis = smootherStep(
          interpolate(localSec, [3.65, 4.25], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );

        // Build clean scrolling living golden heartbeat waveform curve cleanly in front of hero's chest (ZERO text!)
        const heartCx = telemetry.heroState.chest.x;
        const heartCy = telemetry.heroState.chest.y;
        const wavePts: string[] = [];
        const waveW = 195;
        for (let i = 0; i <= 44; i++) {
          const frac = i / 44;
          const wx = heartCx - 222 + frac * waveW;
          const uWave = ((frac * 1.6 - localSec * 1.08) % 1 + 1) % 1;
          // Crisp biological QRS heartbeat spike followed by soft T wave
          let dy = 0;
          if (uWave > 0.42 && uWave < 0.48) {
            dy = Math.sin(((uWave - 0.42) / 0.06) * Math.PI) * 10;
          } else if (uWave >= 0.48 && uWave < 0.54) {
            dy = -Math.sin(((uWave - 0.48) / 0.06) * Math.PI) * 36;
          } else if (uWave >= 0.54 && uWave < 0.60) {
            dy = Math.sin(((uWave - 0.54) / 0.06) * Math.PI) * 14;
          } else if (uWave >= 0.66 && uWave < 0.78) {
            dy = -Math.sin(((uWave - 0.66) / 0.12) * Math.PI) * 9;
          }
          const envelope = Math.sin(frac * Math.PI);
          wavePts.push(`${wx.toFixed(1)},${(heartCy + dy * envelope).toFixed(1)}`);
        }

        // Cold silent flatline hovering quietly above the shrouded bier
        const flatX0 = telemetry.bierMid.x - 108;
        const flatX1 = telemetry.bierMid.x + 108;
        const flatY = telemetry.bierMid.y - 102 * procScale;

        return {
          camera: { zoom, panX, panY },
          moodTint: `rgba(14, 12, 16, ${(0.18 - contrastVis * 0.04).toFixed(3)})`,
          midground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>
              <defs>
                <radialGradient id="s1HeroWarmPool" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#FFE49C" stopOpacity={0.34 + hbSpike * 0.22} />
                  <stop offset="52%" stopColor="#D68E49" stopOpacity={0.12} />
                  <stop offset="100%" stopColor="#D68E49" stopOpacity="0" />
                </radialGradient>
                <radialGradient id="s1BierColdAura" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#B8CEE8" stopOpacity="0.22" />
                  <stop offset="100%" stopColor="#7C96B8" stopOpacity="0" />
                </radialGradient>
              </defs>

              {/* Scrolling ground paving track locked 1:1 to walkDistancePx -> visually proves 0px foot-sliding! */}
              <GroundStoneTrack
                groundY={groundY}
                walkDistancePx={walkDistancePx}
                facing={-1}
                tint="rgba(16, 13, 11, 0.56)"
                highlight="rgba(224, 190, 148, 0.24)"
              />

              {/* Subtle cool moonlight halo around the silent shrouded bier above */}
              <ellipse
                cx={telemetry.bierMid.x}
                cy={telemetry.bierMid.y - 45 * procScale}
                rx={210 * procScale}
                ry={92 * procScale}
                fill="url(#s1BierColdAura)"
                opacity={0.55 + contrastVis * 0.45}
              />

              {/* Warm golden life halo radiating softly around the living hero pallbearer */}
              <circle
                cx={heartCx}
                cy={heartCy}
                r={(145 + hbSpike * 42) * procScale}
                fill="url(#s1HeroWarmPool)"
                opacity={0.4 + contrastVis * 0.6}
              />

              {/* === HERO CENTERPIECE: FULL 4-PALLBEARER JANAZAH PROCESSION + SWINGING LANTERN MOURNERS === */}
              <JanazahProcessionRig
                centerX={centerX}
                groundY={groundY}
                scale={procScale}
                facing={-1}
                walkDistancePx={walkDistancePx}
                strideCycleDist={114}
                gaitAmp={1}
                heroHeadTilt={heroHeadTilt}
                rearHeadTilt={11}
                heroHeartGlow={heroHeartGlow}
                heroHeartHandBlend={heroHeartHandBlend}
                showBreathMist
                showTrailingMourners
                shroudMoonGlow={0.45 + contrastVis * 0.45}
                frame={frame}
              />

              {/* === ACT 1C VISUAL CONTRAST (3.65s - 6.20s): LIVING HEARTBEAT PULSE vs COLD STILLNESS LINE === */}
              {contrastVis > 0.02 && (
                <g opacity={contrastVis}>
                  {/* Expanding golden heartbeat rings radiating from hero's chest */}
                  {[0, 1].map((ri) => {
                    const p = ((localSec * 1.09 + ri * 0.5) % 1);
                    return (
                      <circle
                        key={ri}
                        cx={heartCx}
                        cy={heartCy}
                        r={18 + p * 128}
                        fill="none"
                        stroke="#FFE49C"
                        strokeWidth={3.2 * (1 - p)}
                        opacity={(1 - p) * 0.68}
                      />
                    );
                  })}

                  {/* Living golden rhythmic pulse thread beside hero's chest */}
                  <polyline
                    points={wavePts.join(' ')}
                    fill="none"
                    stroke="#FFE6A3"
                    strokeWidth={3.4}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    opacity={0.86}
                  />
                  {/* Glowing leading spark dot connecting pulse directly to hero's living chest */}
                  <circle
                    cx={heartCx - 26}
                    cy={heartCy}
                    r={5.5 + hbSpike * 4}
                    fill="#FFFDF5"
                    opacity={0.92}
                  />

                  {/* Silent, motionless pale-blue flatline fading quietly above the still shrouded bier */}
                  <line
                    x1={flatX0}
                    y1={flatY}
                    x2={flatX1}
                    y2={flatY}
                    stroke="#B8CCE3"
                    strokeWidth={2.4}
                    strokeLinecap="round"
                    strokeDasharray="6 0"
                    opacity={0.52}
                  />
                  {/* Tiny motionless pale dot resting in total stillness at center of the silent line */}
                  <circle cx={telemetry.bierMid.x} cy={flatY} r={4} fill="#D9E6F5" opacity={0.62} />
                </g>
              )}
            </svg>
          ),
        };
      }}
    />
  );
};
