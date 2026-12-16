import React from 'react';
import { Easing } from 'remotion';
import {
  CinemaCameraShell,
  GuidingLantern,
  SculptedSilhouette,
  V3_POSES,
  applyMicroActing,
  computeHeadNod,
  computeHeadShake,
  computeQuickPunchIn,
  lerpV3Pose,
  type V3Pose,
} from '../../../shared';
import { V10_THOBE_STYLE, getSabeelHukmAlmusiqaV10RmsAtTime } from '../config';
import {
  ArtisanStudyWallStage,
  ArtisanTabletopMidground,
  ForegroundArchPiers,
} from '../components/SceneBackdrops';
import {
  ArtisanSolidDuff,
  ShadowedInstrumentsTableGroup,
  smoothStep,
} from '../components/StoryVisuals';

/**
 * Scene 6 (30.20s – 41.60s · 342f):
 * «آلات المعازف والموسيقى لا تجوز. إنما رخّصوا في الدُّفِّ للنساء، دون الرجال.
 *  الدُّفّ ده اللي هو إيه؟ اللي ما فيهوش شخاليل. اللي هو مُصمَت ده. دون الرجال.»
 *
 * True 2.5D Stage-Lock Architecture:
 *  - Complete artisan study room (split-tone walls, arched plaster niche, hanging Mamluk lantern,
 *    standing hero behind table, sculpted walnut tabletop, shadowed left instruments, and solid Duff)
 *    ALL unified in 1.00× midground so the Macro push-in (`1.08× -> 1.54×`) moves every wall, lamp,
 *    tabletop, and prop together like a real 50mm cinema dolly — ZERO drift, ZERO floating!
 */
export const Scene06TheSolidDuffDistinction: React.FC = () => {
  return (
    <CinemaCameraShell
      sceneIndex={6}
      sceneStartSec={30.2}
      getRms={getSabeelHukmAlmusiqaV10RmsAtTime}
      moodPreset="serenity"
      particleColor="#FFE4A4"
      particleSecondary="#BA855E"
      particleCount={24}
      foregroundDustCount={8}
      particleSpeed={0.48}
      filmGrainOpacity={0.05}
      showLightShafts={false}
      renderScene={({ localSec, rms }) => {
        const tableTopY = 1175;
        const heroGroundY = 1412;
        const heroScale = 1.84;

        const rejectInstruments = smoothStep(localSec, 1.35, 3.15);
        const duffSpotlight = smoothStep(localSec, 2.9, 4.45);
        const macroPush = smoothStep(localSec, 5.75, 7.0);
        const macroPullBack = smoothStep(localSec, 10.1, 11.1);

        const rimTraceProgress = Easing.inOut(Easing.cubic)(
          Math.max(0, Math.min(1, (localSec - 9.05) / 1.25))
        );

        const activeMacro = macroPush * (1 - macroPullBack * 0.68);
        const baseZoom = 1.08 + duffSpotlight * 0.08 + activeMacro * 0.4;
        const basePanX = 24 * (1 - duffSpotlight) - activeMacro * 74 + macroPullBack * 24;
        const basePanY = -56 - duffSpotlight * 32 - activeMacro * 64;

        const jingleDropPunch = computeQuickPunchIn(localSec, {
          atSec: 7.22,
          zoomBoost: 0.06,
          panY: -10,
          attackSec: 0.14,
          holdSec: 0.35,
          releaseSec: 0.85,
          vignetteBoost: 0.14,
          microShakePx: 2.8,
        });

        const solidPunch = computeQuickPunchIn(localSec, {
          atSec: 9.45,
          zoomBoost: 0.05,
          attackSec: 0.16,
          holdSec: 0.38,
          releaseSec: 0.75,
          vignetteBoost: 0.1,
          microShakePx: 1.2,
        });

        const firmStopPose: V3Pose = {
          ...V3_POSES.idle,
          torsoLean: -2,
          headTilt: 2,
          rShoulder: 64,
          rElbow: 26,
          rHandGesture: 'palmStop',
          lShoulder: 16,
          lElbow: 46,
          lHandGesture: 'relaxed',
        };
        const presentPose: V3Pose = {
          ...V3_POSES.dialogueExplain,
          torsoLean: 4,
          headTilt: 6,
          rShoulder: 46,
          rElbow: 64,
          rHandGesture: 'openSpread',
          lShoulder: 14,
          lElbow: 44,
          lHandGesture: 'relaxed',
        };

        const p1 = lerpV3Pose(firmStopPose, presentPose, duffSpotlight);
        const p2 = lerpV3Pose(p1, V3_POSES.handsBehindBackWalk, macroPullBack);
        const rejectShake = computeHeadShake(localSec, 0.85, { cycles: 2, durationSec: 0.95, intensity: 0.54 });
        const politeNod = computeHeadNod(localSec, 10.35, { count: 1, durationSec: 0.65, depthDeg: 11 });
        const heroPose = applyMicroActing(p2, rejectShake, politeNod);

        const heroX = 774 + macroPullBack * 34;
        const duffX = 594;
        const duffY = tableTopY - 62;

        return {
          camera: {
            zoom: Math.max(1.0, baseZoom + jingleDropPunch.zoomDelta + solidPunch.zoomDelta),
            panX: basePanX + jingleDropPunch.panXDelta + solidPunch.panXDelta,
            panY: basePanY + jingleDropPunch.panYDelta + solidPunch.panYDelta,
            shakeX: jingleDropPunch.shakeX + solidPunch.shakeX,
            shakeY: jingleDropPunch.shakeY + solidPunch.shakeY,
            hasOwnMotion: true,
          },
          vignetteBoost: Math.max(
            activeMacro * 0.14,
            jingleDropPunch.vignetteBoost,
            solidPunch.vignetteBoost
          ),
          contrastBoost: 0.03 + activeMacro * 0.04,
          midground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              {/* 1.0x Unified Study Wall & Recessed Arched Niche (moves seamlessly with camera!) */}
              <ArtisanStudyWallStage tableTopY={tableTopY} duffSpotlight={duffSpotlight} />

              {/* Overhead hanging brass lantern centered cleanly inside the arched niche */}
              <line
                x1={duffX}
                y1={-160}
                x2={duffX}
                y2={642}
                stroke="#9E7855"
                strokeWidth={2.6}
                strokeDasharray="8 5"
                opacity={0.72}
              />
              <GuidingLantern
                x={duffX}
                y={640}
                scale={1.08}
                swingDeg={Math.sin(localSec * 1.45) * 2.5}
                glowIntensity={0.76 + duffSpotlight * 0.3 + rms * 0.1}
                glowColor="#FFE4A4"
                timeSec={localSec}
              />

              {/* Hero standing BEHIND the walnut study table */}
              <SculptedSilhouette
                {...V10_THOBE_STYLE}
                pose={heroPose}
                viewAngle="threeQuarter"
                facing={-1}
                x={heroX}
                y={heroGroundY}
                groundY={heroGroundY}
                scale={heroScale}
                thobePreset="ivory"
                moodPreset="serenity"
                lightSide="left"
                gazeBounceColor="#FFE4A6"
                gazeBounceIntensity={0.36 + duffSpotlight * 0.16}
                opacity={1 - activeMacro * 0.42}
                timeSec={localSec}
              />

              {/* 1.0x Sculpted Dark-Walnut Tabletop */}
              <ArtisanTabletopMidground
                tableTopY={tableTopY}
                duffSpotlight={duffSpotlight}
                timeSec={localSec}
              />

              {/* LEFT side of table inside safe band (`x=330`): shadowed forbidden lute + headphones */}
              <ShadowedInstrumentsTableGroup
                x={330}
                y={tableTopY + 48}
                fadeAwayProgress={rejectInstruments}
                timeSec={localSec}
              />

              {/* RIGHT/CENTER centerpiece: 100% Solid Plain Wooden Duff (jingles detach & drop at 7.20s!) */}
              <ArtisanSolidDuff
                x={duffX}
                y={duffY}
                scale={1.05}
                localSec={localSec}
                jingleShowStartSec={5.65}
                jingleDropSec={7.2}
                rimTraceProgress={rimTraceProgress}
                tableBounceY={tableTopY + 122}
                glowIntensity={0.44 + duffSpotlight * 0.56}
              />
            </svg>
          ),
          foreground: <ForegroundArchPiers color="#0B0705" rimColor="#BA855E" opacity={0.64} />,
          foregroundBlurPx: 4,
        };
      }}
    />
  );
};
