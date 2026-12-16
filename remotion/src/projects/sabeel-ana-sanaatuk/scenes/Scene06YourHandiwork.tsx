import React from 'react';
import {
  ArchitecturalSkylightShaft,
  CinemaCameraShell,
  LivingPulsingHeart,
  computeQuickPunchIn,
  type HeartEmotionalState,
} from '../../../shared';
import { getSabeelAnaSanaatukRmsAtTime } from '../config';
import {
  ForegroundArchPiers,
  KintsugiFarSky,
  KintsugiVesselStage,
} from '../components/SceneBackdrops';
import {
  KintsugiClayVessel,
  SubtleBottomGroundingFade,
  smoothStep,
} from '../components/StoryVisuals';

/**
 * Scene 6 (18.47s – 21.20s · 82f):
 * «وإنما أنا صنعتُك يا سيدي»
 *
 * Poetic Visual Parable Macro Close-Up (`1.20x -> 1.34x`, ZERO character repetition!):
 *  - Handcrafted earthen clay amphora (`KintsugiClayVessel`) resting on a carved travertine potter's plinth
 *    beneath an oculus `ArchitecturalSkylightShaft`.
 *  - On «صنعتُك» (vocal emphasis peak `18.97s` = local `0.50s`), molten gold Kintsugi veins race along every
 *    clay fracture (`healProgress: 0.06 -> 1.0`) while a `LivingPulsingHeart` above the vessel rim heals from
 *    `'wounded'` -> `'healing'` -> `'illuminated'`, radiating serene restoration!
 */
export const Scene06YourHandiwork: React.FC = () => {
  return (
    <CinemaCameraShell
      sceneIndex={6}
      sceneStartSec={18.47}
      getRms={getSabeelAnaSanaatukRmsAtTime}
      moodPreset="serenity"
      particleCount={36}
      foregroundDustCount={12}
      particleSpeed={0.55}
      filmGrainOpacity={0.048}
      showLightShafts={false}
      renderScene={({ localSec, rms }) => {
        const floorY = 1522;
        const healProgress = 0.06 + smoothStep(localSec, 0.36, 2.38) * 0.94;
        const heartState: HeartEmotionalState =
          healProgress < 0.34 ? 'wounded' : healProgress < 0.72 ? 'healing' : 'illuminated';

        // Macro Close-Up creeping tenderly closer as molten gold seams fuse the clay
        const pushIn = smoothStep(localSec, 0.0, 2.65);
        const baseZoom = 1.2 + pushIn * 0.14;
        const basePanY = -152 - pushIn * 44;

        const craftPunch = computeQuickPunchIn(localSec, {
          atSec: 0.5, // Vocal emphasis peak `18.97s` («وإنما أنا صنعتُك»)
          zoomBoost: 0.08,
          panY: -18,
          attackSec: 0.18,
          holdSec: 0.45,
          releaseSec: 1.1,
          vignetteBoost: 0.14,
          microShakePx: 1.6,
        });

        const heartFloatY = 1046 - Math.sin(localSec * 2.4) * 7 - healProgress * 12;

        return {
          camera: {
            zoom: Math.max(1.0, baseZoom + craftPunch.zoomDelta),
            panX: Math.sin(localSec * 1.4) * 8 + craftPunch.panXDelta,
            panY: basePanY + craftPunch.panYDelta,
            shakeX: craftPunch.shakeX,
            shakeY: craftPunch.shakeY,
            hasOwnMotion: true,
          },
          vignetteBoost: craftPunch.vignetteBoost,
          contrastBoost: 0.03 + healProgress * 0.05,
          moodTint: `rgba(255, 222, 152, ${(healProgress * 0.14).toFixed(3)})`,
          background: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              <KintsugiFarSky rms={rms} />
            </svg>
          ),
          midground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              {/* 1.0x Stage-Locked Travertine Potter's Sanctuary Niche */}
              <KintsugiVesselStage floorY={floorY} healProgress={healProgress} />
              <SubtleBottomGroundingFade
                floorY={floorY + 12}
                topColor="#211710"
                bottomColor="#0A0705"
                opacity={0.76}
              />

              {/* Warm Volumetric Oculus Skylight Shaft bathing the vessel & healing heart */}
              <ArchitecturalSkylightShaft
                x={540}
                topY={0}
                floorY={floorY + 24}
                topWidth={220}
                bottomWidth={510}
                openProgress={0.55 + healProgress * 0.45}
                lightColor="#FFE6A8"
                rms={rms}
                timeSec={localSec}
              />

              {/* Sculpted Terracotta Amphora mended progressively with luminous golden Kintsugi veins */}
              <KintsugiClayVessel
                x={540}
                floorY={floorY}
                healProgress={healProgress}
                timeSec={localSec}
              />

              {/* Living Pulsing Heart healing from Wounded -> Healing -> Illuminated above vessel rim */}
              <LivingPulsingHeart
                x={540}
                y={heartFloatY}
                scale={0.54}
                state={heartState}
                vitality={0.35 + healProgress * 0.65}
                showVitalWave={healProgress > 0.42}
                timeSec={localSec}
              />
            </svg>
          ),
          foreground: <ForegroundArchPiers color="#120C08" rimColor="#D4A66E" opacity={0.64} />,
        };
      }}
    />
  );
};
