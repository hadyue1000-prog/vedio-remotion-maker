import React from 'react';
import { Easing, interpolate } from 'remotion';
import {
  CinemaCameraShell,
  SculptedSilhouette,
  V3_POSES,
  computePatternInterruptCamera,
  computeWalkLocomotion,
  lerpV3Pose,
} from '../../../shared';
import {
  SABEEL_GHAYAT_ALAAMAL_CONFIG,
  STEADY_RAISED_THOBE_PROPS,
  getAamalRmsAtTime,
} from '../config';
import { MinimalEndlessBountyHalo } from '../components/StoryVisuals';

/**
 * Scene 5 (38.80s – 43.90s | 163f @ 30fps)
 * Spoken: «أبخيل أنا فيبخلني عبدي؟»
 * Intimate Medium-Close Character Acting (Raised Steady Thobe + Visible Moving Legs):
 * - Closer cinematic scale (`2.20`) showcases the raised steady Arabic Thobe & smooth stepping legs clearly.
 * - Hero (`sand` thobe, `taqiyah`) takes two hesitant humble steps toward center (`-0.20..1.75s`, visible legs!),
 *   cradles his heart in quiet remorse (`heartTouch`, `1.75..2.45s`), then kneels humbly (`humbleDuaKneel`, `2.45..3.85s`)
 *   and opens his cupped palms skyward as `MinimalEndlessBountyHalo` radiates warm endless generosity behind him!
 */
export const Scene05DivineGenerosity: React.FC = () => {
  return (
    <CinemaCameraShell
      sceneIndex={5}
      sceneStartSec={SABEEL_GHAYAT_ALAAMAL_CONFIG.starts.s5 / SABEEL_GHAYAT_ALAAMAL_CONFIG.fps}
      getRms={getAamalRmsAtTime}
      moodPreset="awe"
      bgImage={SABEEL_GHAYAT_ALAAMAL_CONFIG.plates.sanctuaryTreasures}
      bgImageOpacity={0.86}
      bgImageScale={1.2}
      particleColor="#FFE49C"
      particleSecondary="#BA855E"
      particleCount={24}
      particleSpeed={0.82}
      filmGrainOpacity={0.055}
      renderScene={({ localSec }) => {
        const groundY = 1565;
        const heroScale = 2.2;

        // Pattern Interrupt Camera: slow intimate push-in + gentle punch at 2.35s ("فيبخلني عبدي؟")
        const cam = computePatternInterruptCamera({
          localSec,
          sceneDurationSec: 5.1,
          baseMove: 'slowZoomIn',
          zoomFrom: 1.02,
          zoomTo: 1.12,
          panYFrom: 14,
          panYTo: -18,
          interruptCadenceSec: 2.3,
          punches: [
            {
              atSec: 2.35,
              zoomBoost: 0.08,
              panY: -12,
              attackSec: 0.18,
              holdSec: 0.55,
              releaseSec: 1.2,
              vignetteBoost: 0.16,
              microShakePx: 1.6,
            },
          ],
        });

        // 1. Hesitant humble steps forward (`-0.20s..1.80s`) -> Heart Touch -> Kneeling Du'a (`humbleDuaKneel`)
        const walk = computeWalkLocomotion({
          localSec,
          startSec: -0.2,
          endSec: 1.8,
          fromX: 375,
          toX: 540,
          scale: heroScale,
          weary: true,
          bobPercent: 0.04,
          restPose: V3_POSES.heartTouch,
        });

        const touchT = Easing.inOut(Easing.cubic)(
          interpolate(localSec, [1.75, 2.4], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );
        const kneelT = Easing.inOut(Easing.cubic)(
          interpolate(localSec, [2.45, 3.85], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );
        const openBountyT = Easing.out(Easing.cubic)(
          interpolate(localSec, [3.65, 4.9], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );

        let heroPose = walk.pose;
        if (localSec >= 1.75 && localSec < 2.45) {
          heroPose = lerpV3Pose(walk.pose, V3_POSES.heartTouch, touchT);
        } else if (localSec >= 2.45) {
          const knelt = lerpV3Pose(V3_POSES.heartTouch, V3_POSES.humbleDuaKneel, kneelT);
          heroPose = lerpV3Pose(
            knelt,
            {
              ...V3_POSES.humbleDuaKneel,
              headTilt: -22,
              lShoulder: 56,
              rShoulder: 64,
              lElbow: 74,
              rElbow: 72,
            },
            openBountyT
          );
        }

        const bountyBloom = Easing.out(Easing.cubic)(
          interpolate(localSec, [2.1, 4.5], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );

        return {
          camera: cam.camera,
          vignetteBoost: cam.vignetteBoost * (1 - bountyBloom * 0.45),
          contrastBoost: cam.contrastBoost,
          moodTint: `rgba(255, 220, 144, ${(bountyBloom * 0.14).toFixed(3)})`,
          midground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>
              {/* Expanding Concentric Rings of Infinite Divine Generosity */}
              <MinimalEndlessBountyHalo cx={540} cy={1120} bloom={bountyBloom} timeSec={localSec} />

              {/* Intimate Hero (`sand` -> warm sunlit rim): Raised Steady Thobe + Clear Moving Legs -> Humble Kneel */}
              <SculptedSilhouette
                {...STEADY_RAISED_THOBE_PROPS}
                pose={heroPose}
                viewAngle="threeQuarter"
                facing={1}
                headYaw={bountyBloom > 0.4 ? -0.15 * bountyBloom : 0.1}
                x={walk.x}
                y={groundY - walk.bobOffsetPx}
                groundY={groundY}
                scale={heroScale}
                thobePreset="sand"
                headwear="taqiyah"
                moodPreset={bountyBloom > 0.4 ? 'serenity' : 'awe'}
                rimHighlight="#FFF4D2"
                innerHeartGlow={0.14 + bountyBloom * 0.46}
                timeSec={localSec}
              />
            </svg>
          ),
        };
      }}
    />
  );
};
