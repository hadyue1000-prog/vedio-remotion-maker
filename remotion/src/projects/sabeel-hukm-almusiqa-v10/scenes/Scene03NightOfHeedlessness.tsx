import React from 'react';
import {
  CinemaCameraShell,
  SculptedSilhouette,
  V3_POSES,
  WaterRippleMirror,
  applyMicroActing,
  computeGravityDrop,
  computeHeadShake,
  computeQuickPunchIn,
  computeStartleRecoil,
  lerpV3Pose,
  transitionBetweenShots,
  type V3Pose,
} from '../../../shared';
import { V10_THOBE_STYLE, getSabeelHukmAlmusiqaV10RmsAtTime } from '../config';
import {
  ForegroundArchPiers,
  NocturnalStormCourtyardStage,
  NocturnalStormFarSky,
} from '../components/SceneBackdrops';
import {
  AcousticEavesPulse,
  SubtleBottomGroundingFade,
  smoothStep,
} from '../components/StoryVisuals';

/**
 * Scene 3 (11.80s – 19.00s · 216f):
 * «وقال عليه الصلاة والسلام: لينزلنَّ قومٌ من أمتي فيبيتون تضرب على رؤوسهم القِيانُ»
 *
 * True 2.5D Stage-Lock Architecture:
 *  - `background` (0.32×): Deep midnight storm sky & drifting painterly cloud strata.
 *  - `midground` (1.00×): Basalt colonnade columns, ember-lit Mashrabiya pavilion, raised pavilion step,
 *    wet basalt floor, reflecting rainwater puddle, vibrating ripples, AND grounded hero (`x = 708`,
 *    dignified planted stance with BOTH feet cleanly inside dual-UI safe band!)
 */
export const Scene03NightOfHeedlessness: React.FC = () => {
  return (
    <CinemaCameraShell
      sceneIndex={3}
      sceneStartSec={11.8}
      getRms={getSabeelHukmAlmusiqaV10RmsAtTime}
      moodPreset="sorrow"
      particleColor="#8CB6F0"
      particleSecondary="#D9733C"
      particleCount={30}
      foregroundDustCount={10}
      particleSpeed={0.88}
      filmGrainOpacity={0.06}
      showLightShafts={false}
      renderScene={({ localSec, rms }) => {
        const groundY = 1365;
        const heroScale = 1.9;

        const shot = transitionBetweenShots({
          localSec,
          from: { zoom: 1.06, panX: 0, panY: 36, tiltX: 0.9, vignetteBoost: 0.08 },
          to: { zoom: 1.18, panX: -12, panY: -128, tiltX: -0.8, vignetteBoost: 0.16 },
          startSec: 0.3,
          endSec: 5.8,
        });

        const acousticStorm = smoothStep(localSec, 3.2, 4.3);

        const beat1 = computeQuickPunchIn(localSec, {
          atSec: 4.03,
          zoomBoost: 0.07,
          panY: -14,
          attackSec: 0.14,
          holdSec: 0.32,
          releaseSec: 0.85,
          vignetteBoost: 0.18,
          microShakePx: 4.0,
        });
        const beat2 = computeQuickPunchIn(localSec, {
          atSec: 6.45,
          zoomBoost: 0.06,
          panY: -12,
          attackSec: 0.14,
          holdSec: 0.25,
          releaseSec: 0.55,
          vignetteBoost: 0.16,
          microShakePx: 3.4,
        });

        // Dignified, firmly planted storm-bracing stance (BOTH feet stay securely grounded inside safe zone!)
        const groundedBracePose: V3Pose = {
          ...V3_POSES.idle,
          torsoLean: 12,
          spineCurve: 10,
          headTilt: 16,
          lShoulder: 54,
          lElbow: 94,
          rShoulder: 74,
          rElbow: 90,
          lHip: -9,
          lKnee: -6,
          rHip: 11,
          rKnee: -7,
          pelvisDrop: 2,
          lHandGesture: 'palmStop',
          rHandGesture: 'palmStop',
        };

        const braceBlend = smoothStep(localSec, 3.4, 4.35);
        const baseHero = lerpV3Pose(V3_POSES.aweLookUp, groundedBracePose, braceBlend);
        const recoil1 = computeStartleRecoil(localSec, 4.03, -1, { durationSec: 0.72, strength: 0.72 });
        const sorrowShake = computeHeadShake(localSec, 5.2, { cycles: 2, durationSec: 0.9, intensity: 0.48 });
        const heroPose = applyMicroActing(baseHero, recoil1, sorrowShake);

        const pebbles = [
          { x: 325, t0: 3.85, dx: -14, r: 4.2 },
          { x: 555, t0: 4.45, dx: 12, r: 3.8 },
          { x: 425, t0: 5.35, dx: -18, r: 4.6 },
          { x: 635, t0: 6.1, dx: 10, r: 3.6 },
        ];

        const swayDeg = Math.sin(localSec * 4.2) * 4 * (0.4 + acousticStorm * 0.6);

        return {
          camera: {
            zoom: Math.max(1.0, (shot.camera.zoom ?? 1.06) + beat1.zoomDelta + beat2.zoomDelta),
            panX: (shot.camera.panX ?? 0) + beat1.panXDelta + beat2.panXDelta,
            panY: (shot.camera.panY ?? 0) + beat1.panYDelta + beat2.panYDelta,
            tiltX: shot.camera.tiltX,
            shakeX: beat1.shakeX + beat2.shakeX,
            shakeY: beat1.shakeY + beat2.shakeY,
            hasOwnMotion: true,
          },
          vignetteBoost: Math.max(shot.vignetteBoost, beat1.vignetteBoost, beat2.vignetteBoost),
          contrastBoost: 0.04 + acousticStorm * 0.05,
          background: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              <NocturnalStormFarSky timeSec={localSec} />
            </svg>
          ),
          midground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              {/* 1.0x Unified Nocturnal Basalt Colonnade, Pavilion, Wet Floor & Reflecting Puddle */}
              <NocturnalStormCourtyardStage floorY={groundY} timeSec={localSec} rms={rms} />

              {/* Downward-pulsing acoustic pressure arcs from overhead stone cornice */}
              <AcousticEavesPulse
                cx={490}
                topY={170}
                timeSec={localSec}
                rms={rms}
                intensity={0.38 + acousticStorm * 0.62}
              />

              {/* Two distant midnight-thobed figures seated solidly on the raised pavilion stone step */}
              <SculptedSilhouette
                {...V10_THOBE_STYLE}
                headCueMode="lightPlane"
                pose={{ ...V3_POSES.seatedContemplation, torsoLean: 8 + swayDeg }}
                viewAngle="side"
                facing={1}
                x={338}
                y={1284}
                groundY={1284}
                scale={1.12}
                thobePreset="midnight"
                moodPreset="sorrow"
                opacity={0.56}
                depthHaze={0.34}
                showFootContactAO={false}
                timeSec={localSec}
              />
              <SculptedSilhouette
                {...V10_THOBE_STYLE}
                headCueMode="lightPlane"
                pose={{ ...V3_POSES.seatedContemplation, torsoLean: 6 - swayDeg }}
                viewAngle="side"
                facing={-1}
                x={468}
                y={1286}
                groundY={1286}
                scale={1.14}
                thobePreset="midnight"
                moodPreset="sorrow"
                opacity={0.54}
                depthHaze={0.34}
                showFootContactAO={false}
                timeSec={localSec}
              />

              {/* Vibrating rainwater ripples locked directly onto the courtyard puddle surface */}
              <WaterRippleMirror
                cx={455}
                cy={groundY + 30}
                maxRx={240}
                aspect={0.21}
                ringColor={acousticStorm > 0.35 ? '#D98B68' : '#7CAEFF'}
                rings={5}
                timeSec={localSec * (1.1 + acousticStorm * 0.9)}
                intensity={0.6 + acousticStorm * 0.32}
              />

              {/* Falling stone chips jarring loose onto the wet stone floor */}
              {pebbles.map((p, idx) => {
                const drop = computeGravityDrop({
                  localSec,
                  startSec: p.t0,
                  durationSec: 0.72,
                  x: p.x,
                  driftX: p.dx,
                  startY: 220,
                  groundY: groundY + 22,
                  bounces: 2,
                  restitution: 0.3,
                });
                if (!drop.isActive) return null;
                return (
                  <circle key={idx} cx={drop.x} cy={drop.y - p.r} r={p.r} fill="#5C6C8A" opacity={0.78} />
                );
              })}

              {/* Hero firmly grounded on the RIGHT stone slab inside dual-UI safe band */}
              <SculptedSilhouette
                {...V10_THOBE_STYLE}
                pose={heroPose}
                viewAngle="threeQuarter"
                facing={-1}
                x={708 + (recoil1.xOffsetPx ?? 0)}
                y={groundY}
                groundY={groundY}
                scale={heroScale}
                thobePreset="ivory"
                moodPreset="sorrow"
                lightSide="left"
                gazeBounceColor={acousticStorm > 0.4 ? '#D9733C' : '#8CB6F0'}
                gazeBounceIntensity={0.34 + rms * 0.16}
                tremor={acousticStorm * 0.16}
                timeSec={localSec}
              />

              <SubtleBottomGroundingFade floorY={groundY + 14} topColor="#0A0F1A" bottomColor="#04060B" />
            </svg>
          ),
          foreground: <ForegroundArchPiers color="#050810" rimColor="#3E5278" opacity={0.76} />,
          foregroundBlurPx: 4,
        };
      }}
    />
  );
};
