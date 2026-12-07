import React from 'react';
import { Easing, interpolate } from 'remotion';
import {
  CinemaCameraShell,
  SculptedSilhouette,
  V3_POSES,
  computeDepthWalk,
  computePatternInterruptCamera,
} from '../../../shared';
import {
  SABEEL_WASWASAT_ALNAFS_CONFIG,
  V9_THOBE_STYLE,
  getWaswasahRmsAtTime,
} from '../config';
import { MinimalNafsMagnetLure, MinimalShaytanChaosWheel } from '../components/StoryVisuals';

/**
 * Scene 5 (41.20s – 45.67s | 134f @ 30fps; final 30f overlapped by SnappyStingOutro mode="overlay")
 * Spoken: «يخبطك في أي معصية! إنما النفس ليها هوى.»
 * v9.0 2.5D DEPTH WALK FINALE (`viewAngle="back"`):
 * - Hero walks steadily AWAY FROM CAMERA into the clear twilight horizon (`scale: 2.02 -> 1.48`, `groundY: 1565 -> 1470`)
 *   with crisp alternating rear-view steps visible under his steady raised Thobe!
 * - Behind him on Left, the erratic red Shaytan Chaos Wheel fades & breaks apart;
 *   on Right, the persistent single Rose-Gold Nafs Magnet fades away as he rises above both whispers!
 */
export const Scene05MasteringBothWhispers: React.FC = () => {
  return (
    <CinemaCameraShell
      sceneIndex={5}
      sceneStartSec={SABEEL_WASWASAT_ALNAFS_CONFIG.starts.s5 / SABEEL_WASWASAT_ALNAFS_CONFIG.fps}
      getRms={getWaswasahRmsAtTime}
      moodPreset="serenity"
      bgImage={SABEEL_WASWASAT_ALNAFS_CONFIG.plates.twilightCrossroads}
      bgImageOpacity={0.92}
      bgImageScale={1.16}
      particleColor="#FFE49C"
      particleSecondary="#E6C9A8"
      particleCount={28}
      particleSpeed={0.85}
      filmGrainOpacity={0.048}
      renderScene={({ localSec }) => {
        const cam = computePatternInterruptCamera({
          localSec,
          sceneDurationSec: 4.47,
          baseMove: 'slowZoomIn',
          zoomFrom: 1.0,
          zoomTo: 1.09,
          panYFrom: 12,
          panYTo: -16,
          interruptCadenceSec: 2.2,
          punches: [
            {
              atSec: 1.65, // «إنما النفس ليها هوى»
              zoomBoost: 0.06,
              panY: -8,
              attackSec: 0.16,
              holdSec: 0.4,
              releaseSec: 0.85,
              vignetteBoost: 0.12,
              microShakePx: 1.2,
            },
          ],
        });

        // 2.5D Depth Walk AWAY into the serene architectural horizon (`viewAngle="back"`)!
        const walkAway = computeDepthWalk({
          localSec,
          startSec: -0.35,
          endSec: 4.15,
          fromX: 540,
          toX: 540,
          fromGroundY: 1565,
          toGroundY: 1472,
          fromScale: 2.02,
          toScale: 1.46,
          direction: 'away',
          stepsPerSec: 2.25,
          restPose: V3_POSES.frontStanding,
        });

        // Left Shaytan wheel fades first ("يخبطك في أي معصية"), right Nafs lure lingers gently ("إنما النفس ليها هوى") then dissolves!
        const shaytanFade = 1 - Easing.inOut(Easing.cubic)(
          interpolate(localSec, [0.95, 2.35], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );
        const nafsFade = 1 - Easing.inOut(Easing.cubic)(
          interpolate(localSec, [2.15, 3.65], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );

        return {
          camera: cam.camera,
          vignetteBoost: cam.vignetteBoost,
          contrastBoost: cam.contrastBoost,
          moodTint: `rgba(255, 224, 150, ${(0.04 + walkAway.progress * 0.12).toFixed(3)})`,
          midground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>
              {/* Left Shaytan Chaos Wheel receding & dissolving behind Hero */}
              <MinimalShaytanChaosWheel cx={215} cy={900} presence={shaytanFade * 0.82} timeSec={localSec} />

              {/* Right Nafs Magnet Lure lingering briefly then dissolving behind Hero */}
              <MinimalNafsMagnetLure
                cx={865}
                cy={900}
                targetX={walkAway.x + 36}
                targetY={walkAway.groundY - 210 * (walkAway.scale / 2.0)}
                presence={nafsFade * 0.85}
                timeSec={localSec}
              />

              {/* Hero walking steadily AWAY into the serene 2.5D horizon (`viewAngle="back"`)! */}
              <SculptedSilhouette
                {...V9_THOBE_STYLE}
                pose={walkAway.pose}
                viewAngle={walkAway.viewAngle}
                depthWalkPhase={walkAway.depthWalkPhase}
                depthWalkBlend={walkAway.depthWalkBlend}
                x={walkAway.x}
                y={walkAway.groundY}
                groundY={walkAway.groundY}
                scale={walkAway.scale}
                thobePreset="ivory"
                headwear="none"
                moodPreset="serenity"
                rimHighlight="#FFFDF2"
                timeSec={localSec}
              />
            </svg>
          ),
        };
      }}
    />
  );
};
