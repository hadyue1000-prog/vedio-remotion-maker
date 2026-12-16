import React from 'react';
import { Easing } from 'remotion';
import {
  CinemaCameraShell,
  OrganicStoneCrack,
  SculptedSilhouette,
  V3_POSES,
  applyMicroActing,
  computeBreathSigh,
  computeQuickPunchIn,
  computeStartleRecoil,
  lerpV3Pose,
} from '../../../shared';
import { V10_THOBE_STYLE, getSabeelHukmAlmusiqaV10RmsAtTime } from '../config';
import {
  BleakDawnFarSky,
  BleakDawnRuinsStage,
  ForegroundArchPiers,
} from '../components/SceneBackdrops';
import {
  CrackedDignityMonolith,
  SubtleBottomGroundingFade,
  smoothStep,
} from '../components/StoryVisuals';

/**
 * Scene 4 (19.00s – 23.80s · 144f):
 * «فيصبحون وقد مُسِخوا قردةً وخنازير.»
 *
 * True 2.5D Stage-Lock Architecture:
 *  - `background` (0.32×): Bleak ash-grey overcast sky + distant crimson horizon slit.
 *  - `midground` (1.00×): Ruined parapet, broken basalt columns, slate floor, raised stone dais,
 *    carved rectangular basalt monolith (clean architectural capital — zero accidental organic shape!),
 *    fracture cracks, tumbling shards, AND hero firmly inside dual-UI safe band (`x = 706`)!
 */
export const Scene04BleakDawnOfRuin: React.FC = () => {
  return (
    <CinemaCameraShell
      sceneIndex={4}
      sceneStartSec={19.0}
      getRms={getSabeelHukmAlmusiqaV10RmsAtTime}
      moodPreset="awe"
      particleColor="#A8ABB8"
      particleSecondary="#9E2B30"
      particleCount={24}
      foregroundDustCount={8}
      particleSpeed={0.44}
      filmGrainOpacity={0.062}
      showLightShafts={false}
      renderScene={({ localSec, rms }) => {
        const groundY = 1356;
        const heroScale = 1.9;
        const shatterSec = 2.08;

        const crackProgress = Easing.out(Easing.cubic)(
          Math.max(0, Math.min(1, (localSec - 0.25) / 1.65))
        );
        const postShatter = smoothStep(localSec, 2.55, 4.6);

        // Tight balanced framing keeping BOTH fracturing monolith & hero cleanly inside x ∈ [176, 904]!
        const baseZoom = 1.24 - postShatter * 0.18;
        const basePanX = 8 * (1 - postShatter);
        const basePanY = -132 + postShatter * 72;

        const shatterPunch = computeQuickPunchIn(localSec, {
          atSec: shatterSec,
          zoomBoost: 0.1,
          panX: 10,
          panY: -18,
          attackSec: 0.14,
          holdSec: 0.42,
          releaseSec: 1.05,
          vignetteBoost: 0.26,
          microShakePx: 5.2,
        });

        const fearBlend = smoothStep(localSec, 1.95, 2.85);
        const baseHero = lerpV3Pose(V3_POSES.heartTouch, V3_POSES.weepingHandsCover, fearBlend);
        const recoil = computeStartleRecoil(localSec, shatterSec, -1, { durationSec: 0.72, strength: 0.85 });
        const heavySigh = computeBreathSigh(localSec, 3.05, { durationSec: 1.35, strength: 0.95 });
        const heroPose = applyMicroActing(baseHero, recoil, heavySigh);

        return {
          camera: {
            zoom: Math.max(1.0, baseZoom + shatterPunch.zoomDelta),
            panX: basePanX + shatterPunch.panXDelta,
            panY: basePanY + shatterPunch.panYDelta,
            shakeX: shatterPunch.shakeX,
            shakeY: shatterPunch.shakeY,
            hasOwnMotion: true,
          },
          vignetteBoost: 0.1 + shatterPunch.vignetteBoost,
          contrastBoost: 0.07,
          background: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              <BleakDawnFarSky fractureIntensity={crackProgress} />
            </svg>
          ),
          midground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              {/* 1.0x Unified Ruined Parapet, Broken Columns, Slate Floor & Raised Monolith Dais */}
              <BleakDawnRuinsStage
                floorY={groundY}
                fractureIntensity={crackProgress}
                timeSec={localSec}
              />

              <OrganicStoneCrack
                x={476}
                y={groundY - 315}
                scale={0.78}
                progress={crackProgress}
                crackColor="#0A0A0D"
                innerLight={0.62 * (1 - postShatter * 0.55)}
                lightColor="#D94A44"
              />
              <OrganicStoneCrack
                x={476}
                y={groundY + 2}
                scale={0.9}
                progress={smoothStep(localSec, 2.25, 3.1)}
                crackColor="#070709"
                innerLight={0.22}
                lightColor="#9E2B30"
              />

              {/* Monolith anchored directly onto the raised dais on the exact `groundY` floor! */}
              <CrackedDignityMonolith
                x={476}
                floorY={groundY}
                localSec={localSec}
                crackProgress={crackProgress}
                shatterStartSec={shatterSec}
              />

              {/* Hero standing cleanly inside dual-UI safe band (`x = 702`, zero right-bar collision!) */}
              <SculptedSilhouette
                {...V10_THOBE_STYLE}
                pose={heroPose}
                viewAngle="side"
                facing={-1}
                x={702 + (recoil.xOffsetPx ?? 0)}
                y={groundY}
                groundY={groundY}
                scale={heroScale}
                thobePreset="ivory"
                moodPreset="awe"
                lightSide="left"
                gazeBounceColor="#C94B46"
                gazeBounceIntensity={0.26 + rms * 0.12}
                timeSec={localSec}
              />

              <SubtleBottomGroundingFade floorY={groundY + 14} topColor="#121318" bottomColor="#060608" />
            </svg>
          ),
          foreground: <ForegroundArchPiers color="#08090C" rimColor="#5E464B" opacity={0.72} />,
          foregroundBlurPx: 3.5,
        };
      }}
    />
  );
};
