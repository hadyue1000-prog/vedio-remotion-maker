import React from 'react';
import {
  ArchitecturalSkylightShaft,
  CinemaCameraShell,
  STUDIO_DEFAULTS,
  SculptedSilhouette,
  V3_POSES,
  applyMicroActing,
  computeBreathSigh,
  computeWalkLocomotion,
  transitionBetweenShots,
} from '../../../shared';
import { V10_THOBE_STYLE, getSabeelHadithAlbitaqahRmsAtTime } from '../config';
import { OpeningFarSky, OpeningHallStage } from '../components/SceneBackdrops';
import { SubtleBottomGroundingFade } from '../components/StoryVisuals';

/**
 * Opening Scene — 100% Pure Visual · 100% Code-Built True 2.5D Stage-Lock Architecture (ZERO Text · ZERO Faces)
 * Replace timing, poses, bespoke code backdrops & parable visuals after running `prepare-v4-audio.mjs`.
 */
export const Scene01Opening: React.FC = () => {
  return (
    <CinemaCameraShell
      sceneIndex={1}
      sceneStartSec={0}
      getRms={getSabeelHadithAlbitaqahRmsAtTime}
      moodPreset="awe"
      particleCount={26}
      foregroundDustCount={8}
      filmGrainOpacity={0.052}
      showLightShafts={false}
      renderScene={({ localSec, rms }) => {
        // Reduced bottom safe inset: feet sit comfortably above y = 1580 (1920 - 340)
        const groundY = 1545;
        const heroScale = 2.05;

        const shot = transitionBetweenShots({
          localSec,
          from: 'wideEstablishing',
          to: 'mediumHero',
          startSec: 0,
          endSec: 4.5,
        });

        // Frame-0 immediate Arabic RTL forward entry (Right -> Left inside dual-UI safe band x ∈ [176, 904])
        const rtl = STUDIO_DEFAULTS.rtlVisualFlow;
        const walk = computeWalkLocomotion({
          localSec,
          startSec: -0.35,
          endSec: 2.8,
          fromX: rtl.entryX,
          toX: rtl.centerX,
          scale: heroScale,
          restPose: V3_POSES.handsBehindBackWalk,
        });

        const sigh = computeBreathSigh(localSec, 3.2, { durationSec: 1.5, strength: 0.9 });
        const heroPose = applyMicroActing(walk.pose, sigh);

        return {
          camera: shot.camera,
          vignetteBoost: shot.vignetteBoost,
          contrastBoost: shot.contrastBoost,
          background: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              {/* 0.32x Distant sky visible through the open arch cutout */}
              <OpeningFarSky />
            </svg>
          ),
          midground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              {/* 1.00x Unified Architectural Walls & Floor locked directly to character feet */}
              <OpeningHallStage floorY={groundY} />
              <ArchitecturalSkylightShaft
                x={540}
                floorY={groundY}
                topWidth={210}
                bottomWidth={520}
                rms={rms}
                timeSec={localSec}
              />
              <SculptedSilhouette
                {...V10_THOBE_STYLE}
                pose={heroPose}
                viewAngle="threeQuarter"
                facing={walk.facing}
                x={walk.x}
                y={groundY - walk.bobOffsetPx}
                groundY={groundY}
                scale={heroScale}
                thobePreset="ivory"
                moodPreset="awe"
                lightSide="top"
                gazeBounceColor="#FFE6AA"
                gazeBounceIntensity={0.28 + rms * 0.14}
                timeSec={localSec}
              />
              <SubtleBottomGroundingFade floorY={groundY + 12} />
            </svg>
          ),
        };
      }}
    />
  );
};
