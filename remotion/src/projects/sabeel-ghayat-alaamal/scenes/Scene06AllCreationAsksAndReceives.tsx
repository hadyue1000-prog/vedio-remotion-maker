import React from 'react';
import { Easing, interpolate } from 'remotion';
import {
  CinemaCameraShell,
  SculptedSilhouette,
  V3_POSES,
  computePatternInterruptCamera,
  computeWalkLocomotion,
  lerpV3Pose,
  type ThobePreset,
  type HeadwearStyle,
} from '../../../shared';
import {
  SABEEL_GHAYAT_ALAAMAL_CONFIG,
  STEADY_RAISED_THOBE_PROPS,
  getAamalRmsAtTime,
} from '../config';
import { MinimalCosmicGatheringGifts } from '../components/StoryVisuals';

interface GatheringMember {
  id: string;
  fromX: number;
  toX: number;
  startSec: number;
  endSec: number;
  groundY: number;
  scale: number;
  thobePreset: ThobePreset;
  headwear: HeadwearStyle;
  useKneel?: boolean;
  useFront?: boolean;
  phaseOffset: number;
}

const GATHERING: GatheringMember[] = [
  // Rear terrace row (2 distant figures striding in simultaneously)
  {
    id: 'rear-left',
    fromX: 80,
    toX: 355,
    startSec: -0.3,
    endSec: 3.65,
    groundY: 1470,
    scale: 1.42,
    thobePreset: 'slate',
    headwear: 'none',
    phaseOffset: 0.6,
  },
  {
    id: 'rear-right',
    fromX: 1005,
    toX: 730,
    startSec: -0.15,
    endSec: 3.85,
    groundY: 1470,
    scale: 1.42,
    thobePreset: 'charcoal',
    headwear: 'taqiyah',
    phaseOffset: 1.9,
  },
  // Foreground row (3 prominent believers walking in from left, right, and center-left!)
  {
    id: 'front-left',
    fromX: 45,
    toX: 255,
    startSec: 0.1,
    endSec: 4.15,
    groundY: 1565,
    scale: 1.84,
    thobePreset: 'sand',
    headwear: 'taqiyah',
    useKneel: true,
    phaseOffset: 0.2,
  },
  {
    id: 'front-right',
    fromX: 1040,
    toX: 825,
    startSec: 0.25,
    endSec: 4.35,
    groundY: 1565,
    scale: 1.84,
    thobePreset: 'midnight',
    headwear: 'ghutra',
    phaseOffset: 2.7,
  },
  {
    id: 'front-center',
    fromX: 330,
    toX: 540,
    startSec: -0.45,
    endSec: 3.45,
    groundY: 1585,
    scale: 1.96,
    thobePreset: 'ivory',
    headwear: 'ghutra',
    useFront: true,
    phaseOffset: 1.1,
  },
];

/**
 * Scene 6 (43.90s – 52.47s | 267f @ 30fps)
 * Spoken: «لو اجتمع أهل السماوات وأهل الأرض ثم سألوني مسألتهم وأعطيتهم جميعاً!»
 * Grand 5-Character Ensemble Choreography (ALL with Raised Steady Thobes & Visible Moving Legs):
 * - All 5 figures stride in simultaneously from left & right across the vast sandstone terrace (`0.00s..4.35s`)!
 * - Staggered organic wave of raised Du'a palms (`3.5s..5.8s`, «ثم سألوني مسألتهم»).
 * - At 6.20s (global 50.10s, synced to vocal climax peak 50.23s «وأعطيتهم جميعاً!»):
 *   Quick Punch-In + luminous golden gift-orbs cascade cleanly from the celestial canopy into EVERY single believer's hands,
 *   lifting all 5 into radiant open-armed gratitude (`radiantRelease`)!
 */
export const Scene06AllCreationAsksAndReceives: React.FC = () => {
  return (
    <CinemaCameraShell
      sceneIndex={6}
      sceneStartSec={SABEEL_GHAYAT_ALAAMAL_CONFIG.starts.s6 / SABEEL_GHAYAT_ALAAMAL_CONFIG.fps}
      getRms={getAamalRmsAtTime}
      moodPreset="serenity"
      bgImage={SABEEL_GHAYAT_ALAAMAL_CONFIG.plates.cosmicHorizonDawn}
      bgImageOpacity={0.9}
      bgImageScale={1.15}
      particleColor="#FFE49C"
      particleSecondary="#FFF4D2"
      particleCount={36}
      particleSpeed={1.0}
      filmGrainOpacity={0.048}
      renderScene={({ localSec }) => {
        // Pattern Interrupt Camera: grand slow pull-out revealing the vast assembly -> Quick Punch-in on "وأعطيتهم جميعاً!" (6.33s)
        const cam = computePatternInterruptCamera({
          localSec,
          sceneDurationSec: 8.57,
          baseMove: 'slowZoomOut',
          zoomFrom: 1.09,
          zoomTo: 1.0,
          panYFrom: 18,
          panYTo: -16,
          interruptCadenceSec: 2.5,
          punches: [
            {
              atSec: 6.33, // Global 50.23s vocal climax peak (0.754): «وأعطيتهم جميعاً!»
              zoomBoost: 0.11,
              panY: -22,
              attackSec: 0.17,
              holdSec: 0.65,
              releaseSec: 1.25,
              vignetteBoost: 0.18,
              microShakePx: 2.5,
            },
          ],
        });

        const giftRelease = Easing.out(Easing.cubic)(
          interpolate(localSec, [5.95, 7.65], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        );

        const resolvedMembers = GATHERING.map((m) => {
          const walk = computeWalkLocomotion({
            localSec,
            startSec: m.startSec,
            endSec: m.endSec,
            fromX: m.fromX,
            toX: m.toX,
            scale: m.scale,
            bobPercent: 0.043,
            phaseOffset: m.phaseOffset,
            restPose: m.useFront ? V3_POSES.frontStanding : V3_POSES.idle,
          });

          const askT = Easing.inOut(Easing.cubic)(
            interpolate(localSec, [m.endSec, m.endSec + 1.05], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            })
          );
          const receiveT = Easing.out(Easing.cubic)(
            interpolate(localSec, [6.45, 7.75], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            })
          );

          const askTarget = m.useFront
            ? V3_POSES.frontDua
            : m.useKneel
              ? V3_POSES.humbleDuaKneel
              : V3_POSES.dhikrPalms;

          const receiveTarget = m.useFront
            ? { ...V3_POSES.frontDua, lShoulder: 86, rShoulder: 86, lElbow: 46, rElbow: 46, headTilt: -14 }
            : m.useKneel
              ? { ...V3_POSES.humbleDuaKneel, lShoulder: 62, rShoulder: 68, headTilt: -22 }
              : V3_POSES.radiantRelease;

          let pose = walk.pose;
          if (localSec >= m.endSec) {
            const asked = lerpV3Pose(walk.pose, askTarget, askT);
            pose = lerpV3Pose(asked, receiveTarget, receiveT);
          }

          const handY = m.groundY - (m.useKneel ? 132 : 178) * m.scale;
          return {
            ...m,
            x: walk.x,
            facing: walk.facing,
            bob: walk.bobOffsetPx,
            pose,
            showFront: Boolean(m.useFront && localSec >= m.endSec + 0.25),
            handTarget: { x: walk.x, y: handY },
          };
        });

        return {
          camera: cam.camera,
          vignetteBoost: cam.vignetteBoost,
          contrastBoost: cam.contrastBoost,
          moodTint: `rgba(255, 224, 150, ${(0.04 + giftRelease * 0.16).toFixed(3)})`,
          midground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: 'absolute', inset: 0 }}>
              {/* Celestial Star Canopy + Golden Gift Orbs descending into ALL 5 believers' raised hands */}
              <MinimalCosmicGatheringGifts
                handTargets={resolvedMembers.map((m) => m.handTarget)}
                giftRelease={giftRelease}
                timeSec={localSec}
              />

              {/* All 5 Believers rendered cleanly back-to-front with Raised Steady Thobes & Visible Moving Legs */}
              {resolvedMembers.map((m, idx) => (
                <SculptedSilhouette
                  key={m.id}
                  {...STEADY_RAISED_THOBE_PROPS}
                  pose={m.pose}
                  viewAngle={m.showFront ? 'front' : 'threeQuarter'}
                  facing={m.facing}
                  x={m.x}
                  y={m.groundY - m.bob}
                  groundY={m.groundY}
                  scale={m.scale}
                  thobePreset={m.thobePreset}
                  headwear={m.headwear}
                  moodPreset="serenity"
                  rimHighlight="#FFF4D2"
                  innerHeartGlow={0.12 + giftRelease * 0.42}
                  timeSec={localSec + idx * 0.35}
                />
              ))}
            </svg>
          ),
        };
      }}
    />
  );
};
