import React from 'react';
import {
  CinemaCameraShell,
  SculptedSilhouette,
  V3_POSES,
  applyMicroActing,
  computeDepthWalk,
  computeHeadShake,
  computeQuickPunchIn,
  computeStartleRecoil,
  computeWalkLocomotion,
  lerpV3Pose,
  type V3Pose,
} from '../../../shared';
import { V10_THOBE_STYLE, getSabeelHukmAlmusiqaV10RmsAtTime } from '../config';
import {
  BasaltCloisterFarSky,
  BasaltCloisterGalleryStage,
  ForegroundArchPiers,
  S2_ALCOVE_XS,
} from '../components/SceneBackdrops';
import {
  BrokenBondRingProp,
  DrapedSilkFabricProp,
  ShadowedLuteProp,
  SubtleBottomGroundingFade,
  TiltedGobletProp,
  smoothStep,
} from '../components/StoryVisuals';

/**
 * Scene 2 (4.60s – 12.20s · 228f):
 * «النبي ﷺ قال: ليكوننَّ من أمتي أقوامٌ يستحلّون الحِرَ والحريرَ والخمرَ والمعازف.»
 *
 * True 2.5D Stage-Lock Architecture:
 *  - `background` (0.32×): Twilight sky glowing behind the 4 pierced high clerestory lancets.
 *  - `midground` (1.00×): Basalt gallery wall, ALL 4 recessed pointed alcoves (`x = 766, 614, 462, 310`,
 *    100% inside dual-UI safe band!), stone display shelves at `shelfY = 1148`, all 4 symbolic props seated
 *    FLUSH on their shelves (ZERO floating!), basalt floor, 2.5D depth spirit, and hero walking RTL!
 */
export const Scene02FourForbiddenGates: React.FC = () => {
  return (
    <CinemaCameraShell
      sceneIndex={2}
      sceneStartSec={4.6}
      getRms={getSabeelHukmAlmusiqaV10RmsAtTime}
      moodPreset="awe"
      particleCount={28}
      foregroundDustCount={8}
      particleSpeed={0.55}
      filmGrainOpacity={0.056}
      showLightShafts={false}
      renderScene={({ localSec, rms }) => {
        const groundY = 1365;
        const shelfY = 1148;
        const heroScale = 1.9;

        const lit1 = smoothStep(localSec, 3.25, 3.85); // الحِرَ
        const lit2 = smoothStep(localSec, 4.1, 4.65); // والحريرَ
        const lit3 = smoothStep(localSec, 5.05, 5.55); // والخمرَ
        const lit4 = smoothStep(localSec, 5.6, 6.15); // والمعازف

        // Smooth wide-to-medium push keeping ALL 4 alcoves & hero cleanly inside dual safe zones!
        const trackSweep = smoothStep(localSec, 0.4, 5.5);
        const luteZoom = smoothStep(localSec, 5.55, 6.45);
        const baseZoom = 1.02 + trackSweep * 0.08 + luteZoom * 0.14;
        const basePanX = -16 + trackSweep * 38 + luteZoom * 42;
        const basePanY = -28 - trackSweep * 42 - luteZoom * 55;

        const maazifPunch = computeQuickPunchIn(localSec, {
          atSec: 5.75,
          zoomBoost: 0.09,
          panX: 20,
          panY: -18,
          attackSec: 0.16,
          holdSec: 0.6,
          releaseSec: 1.1,
          vignetteBoost: 0.24,
          microShakePx: 4.2,
        });

        // Distant translucent figure drifting deeper into heedlessness via true 1/z `computeDepthWalk`
        const depthSpirit = computeDepthWalk({
          localSec,
          startSec: 0.0,
          endSec: 6.8,
          fromX: 525,
          toX: 438,
          fromGroundY: 1352,
          toGroundY: 1278,
          fromScale: 1.44,
          toScale: 0.92,
          direction: 'away',
          stepsPerSec: 1.85,
          restPose: V3_POSES.heavyTrudge,
        });

        // Hero walks RTL (`782 -> 558`, facing -1) pausing cleanly facing Alcove 4 («والمعازف»)
        const walk = computeWalkLocomotion({
          localSec,
          startSec: -0.25,
          endSec: 5.2,
          fromX: 782,
          toX: 558,
          scale: heroScale,
          weary: false,
          bobPercent: 0.035,
          restPose: V3_POSES.handsBehindBackWalk,
        });

        const rejectPose: V3Pose = {
          ...V3_POSES.idle,
          torsoLean: -3,
          headTilt: -2,
          rShoulder: 68,
          rElbow: 24,
          rHandGesture: 'palmStop',
          lShoulder: 16,
          lElbow: 46,
          lHandGesture: 'heartRest',
        };

        const rejectBlend = smoothStep(localSec, 5.45, 6.05);
        const basePose = lerpV3Pose(walk.pose, rejectPose, rejectBlend);
        const recoil = computeStartleRecoil(localSec, 5.72, -1, { durationSec: 0.72, strength: 0.8 });
        const firmShake = computeHeadShake(localSec, 6.15, { cycles: 2, durationSec: 0.95, intensity: 0.56 });
        const heroPose = applyMicroActing(basePose, recoil, firmShake);

        return {
          camera: {
            zoom: Math.max(1.0, baseZoom + maazifPunch.zoomDelta),
            panX: basePanX + maazifPunch.panXDelta,
            panY: basePanY + maazifPunch.panYDelta,
            shakeX: maazifPunch.shakeX,
            shakeY: maazifPunch.shakeY,
            hasOwnMotion: true,
          },
          vignetteBoost: maazifPunch.vignetteBoost,
          contrastBoost: 0.05 + lit4 * 0.04,
          moodTint: `rgba(22, 8, 12, ${(0.08 + lit4 * 0.12).toFixed(3)})`,
          background: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              <BasaltCloisterFarSky />
            </svg>
          ),
          midground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              {/* 1.0x Unified Basalt Cloister Wall, 4 Alcoves, Display Shelves & Flagstone Floor */}
              <BasaltCloisterGalleryStage
                floorY={groundY}
                shelfY={shelfY}
                alcoveGlows={[lit1, lit2, lit3, lit4]}
                timeSec={localSec}
              />

              {/* 4 Chaste Symbolic Props seated 100% FLUSH on their exact basalt shelves (`y = shelfY`)! */}
              <BrokenBondRingProp x={S2_ALCOVE_XS[0]} y={shelfY} lit={lit1} />
              <DrapedSilkFabricProp x={S2_ALCOVE_XS[1]} y={shelfY} lit={lit2} timeSec={localSec} />
              <TiltedGobletProp x={S2_ALCOVE_XS[2]} y={shelfY} lit={lit3} />
              <ShadowedLuteProp x={S2_ALCOVE_XS[3]} y={shelfY + 4} scale={0.92} lit={lit4} timeSec={localSec} />

              {/* True 2.5D Depth-Walking Translucent Shadow Figure receding into the dark corridor */}
              <SculptedSilhouette
                {...V10_THOBE_STYLE}
                headCueMode="lightPlane"
                pose={depthSpirit.pose}
                viewAngle="back"
                depthWalkPhase={depthSpirit.depthWalkPhase}
                depthWalkBlend={depthSpirit.depthWalkBlend}
                depthHaze={depthSpirit.depthHaze}
                x={depthSpirit.x}
                y={depthSpirit.groundY}
                groundY={depthSpirit.groundY}
                scale={depthSpirit.scale}
                thobePreset="midnight"
                moodPreset="awe"
                opacity={0.44 * (1 - lit4 * 0.25)}
                showFootContactAO={false}
                timeSec={localSec}
              />

              {/* Hero character grounded solidly on the basalt floor facing LEFT (-1) */}
              <SculptedSilhouette
                {...V10_THOBE_STYLE}
                pose={heroPose}
                viewAngle="side"
                facing={-1}
                x={walk.x + (recoil.xOffsetPx ?? 0)}
                y={groundY - walk.bobOffsetPx}
                groundY={groundY}
                scale={heroScale}
                thobePreset="ivory"
                moodPreset="awe"
                lightSide="right"
                gazeBounceColor={lit4 > 0.3 ? '#FF7B6B' : '#E6C9A8'}
                gazeBounceIntensity={0.32 + rms * 0.14}
                timeSec={localSec}
              />

              <SubtleBottomGroundingFade floorY={groundY + 12} topColor="#110D0E" bottomColor="#050405" />
            </svg>
          ),
          foreground: <ForegroundArchPiers color="#070607" rimColor="#6E4E3E" opacity={0.76} />,
          foregroundBlurPx: 4.5,
        };
      }}
    />
  );
};
