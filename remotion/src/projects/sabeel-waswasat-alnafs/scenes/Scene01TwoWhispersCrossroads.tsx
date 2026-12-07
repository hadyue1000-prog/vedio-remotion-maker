import React from 'react';
import { Easing, interpolate } from 'remotion';
import {
  CinemaCameraShell,
  SculptedSilhouette,
  V3_POSES,
  computeDepthWalk,
  computePatternInterruptCamera,
  lerpV3Pose,
} from '../../../shared';
import {
  SABEEL_WASWASAT_ALNAFS_CONFIG,
  V9_THOBE_STYLE,
  getWaswasahRmsAtTime,
} from '../config';
import { MinimalNafsMagnetLure, MinimalShaytanChaosWheel } from '../components/StoryVisuals';

/**
 * Scene 1 (0.00s – 7.20s | 226f @ 30fps) — 100% Pure Visual (ZERO Text!)
 * Spoken: «إيه الفرق بين وسوسة الشيطان ووسوسة النفس؟ عارف إيه الفرق بينها؟ إن الشيطان عايز يلبّسك في أي حرام!»
 * v9.0 Flagship Showcase:
 * - Frame-0 Immediate 2.5D DEPTH WALK (`computeDepthWalk` + `viewAngle="front"`):
 *   Hero walks straight TOWARD camera down the modern evening promenade (`scale: 1.38 -> 2.02`, `groundY: 1455 -> 1565`)
 *   with crisp alternating forward steps visible beneath his steady raised Arabic Thobe!
 * - Left Side: Erratic Crimson `MinimalShaytanChaosWheel` rapidly switching traps every 0.5s («الشيطان عايز يلبّسك في أي حرام»).
 * - Right Side: Steady Hypnotic Rose-Gold `MinimalNafsMagnetLure` pulling stubbornly toward ONE fixed glowing phone.
 * - Hero looks clearly LEFT (`headYaw: -0.92`) inspecting the chaotic red wheel, then glances RIGHT (`headYaw: +0.92`)
 *   raising a subtle inquisitive open hand as the two opposing forces frame him cleanly!
 */
export const Scene01TwoWhispersCrossroads: React.FC = () => {
  return (
    <CinemaCameraShell
      sceneIndex={1}
      sceneStartSec={SABEEL_WASWASAT_ALNAFS_CONFIG.starts.s1 / SABEEL_WASWASAT_ALNAFS_CONFIG.fps}
      getRms={getWaswasahRmsAtTime}
      moodPreset="awe"
      bgImage={SABEEL_WASWASAT_ALNAFS_CONFIG.plates.twilightCrossroads}
      bgImageOpacity={0.9}
      bgImageScale={1.15}
      particleColor="#FFE49C"
      particleSecondary="#FF7B6B"
      particleCount={24}
      particleSpeed={0.88}
      filmGrainOpacity={0.05}
      renderScene={({ localSec }) => {
        // Pattern Interrupt Camera: slow push-in + Quick Punch-In at 4.35s ("الشيطان عايز يلبّسك في أي حرام")
        const cam = computePatternInterruptCamera({
          localSec,
          sceneDurationSec: 7.2,
          baseMove: 'slowZoomIn',
          zoomFrom: 1.01,
          zoomTo: 1.1,
          panYFrom: 16,
          panYTo: -14,
          interruptCadenceSec: 2.35,
          punches: [
            {
              atSec: 4.35,
              zoomBoost: 0.09,
              panX: 28, // Slight lean toward the chaotic red Shaytan wheel on Left!
              panY: -10,
              attackSec: 0.16,
              holdSec: 0.5,
              releaseSec: 1.0,
              vignetteBoost: 0.18,
              microShakePx: 2.2,
            },
          ],
        });

        // 1. 2.5D Perspective Depth Walk straight toward camera from Frame 0 (`startSec = -0.5`!)
        const depthWalk = computeDepthWalk({
          localSec,
          startSec: -0.5,
          endSec: 3.45,
          fromX: 540,
          toX: 540,
          fromGroundY: 1455,
          toGroundY: 1565,
          fromScale: 1.36,
          toScale: 2.02,
          direction: 'toward',
          stepsPerSec: 2.3,
          restPose: V3_POSES.frontStanding,
        });

        // 2. Expressive directional head turns: straight -> sharp look LEFT at Shaytan chaos (3.4s..5.8s) -> sharp look RIGHT at Nafs magnet (5.9s..7.2s)!
        const headYaw =
          localSec < 3.1
            ? interpolate(localSec, [0.4, 1.5, 3.1], [0, -0.45, -0.88], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
              })
            : localSec < 5.75
              ? -0.92
              : interpolate(localSec, [5.75, 6.45], [-0.92, 0.92], {
                  extrapolateLeft: 'clamp',
                  extrapolateRight: 'clamp',
                });

        // Subtle gesturing reaction when inspecting the red chaos wheel vs rose magnet
        const reactLeftT = Easing.inOut(Easing.cubic)(
          interpolate(localSec, [3.6, 4.5], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );
        const shiftRightT = Easing.inOut(Easing.cubic)(
          interpolate(localSec, [5.75, 6.6], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );
        const poseInspectLeft = lerpV3Pose(
          V3_POSES.frontStanding,
          { ...V3_POSES.frontStanding, lShoulder: 46, lElbow: 42, lHandGesture: 'openSpread' },
          reactLeftT
        );
        const activePose = lerpV3Pose(
          poseInspectLeft,
          { ...V3_POSES.frontStanding, rShoulder: 44, rElbow: 46, rHandGesture: 'openSpread' },
          shiftRightT
        );

        // Two contrasting parables reveal cleanly in rhythm with the question
        const shaytanReveal = Easing.out(Easing.cubic)(
          interpolate(localSec, [0.45, 1.35], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );
        const nafsReveal = Easing.out(Easing.cubic)(
          interpolate(localSec, [1.55, 2.45], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );

        return {
          camera: cam.camera,
          vignetteBoost: cam.vignetteBoost,
          contrastBoost: cam.contrastBoost,
          midground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>
              {/* Left Metaphor: Erratic Multi-Trap Crimson Shaytan Wheel */}
              <MinimalShaytanChaosWheel
                cx={235}
                cy={820}
                presence={shaytanReveal * (localSec > 3.6 && localSec < 5.9 ? 1.0 : 0.85)}
                timeSec={localSec}
              />

              {/* Right Metaphor: Single Steady Persistent Rose-Gold Nafs Magnet */}
              <MinimalNafsMagnetLure
                cx={845}
                cy={820}
                targetX={depthWalk.x + 48}
                targetY={depthWalk.groundY - 245 * (depthWalk.scale / 2.0)}
                presence={nafsReveal}
                timeSec={localSec}
              />

              {/* Hero walking straight forward in 2.5D depth with Raised Steady Thobe & Alternating Stepping Legs! */}
              <SculptedSilhouette
                {...V9_THOBE_STYLE}
                pose={activePose}
                viewAngle={depthWalk.viewAngle}
                depthWalkPhase={depthWalk.depthWalkPhase}
                depthWalkBlend={depthWalk.depthWalkBlend}
                headYaw={headYaw}
                x={depthWalk.x}
                y={depthWalk.groundY}
                groundY={depthWalk.groundY}
                scale={depthWalk.scale}
                thobePreset="ivory"
                headwear="none"
                moodPreset="awe"
                rimHighlight="#FFF4D2"
                innerHeartGlow={0.14}
                timeSec={localSec}
              />
            </svg>
          ),
        };
      }}
    />
  );
};
