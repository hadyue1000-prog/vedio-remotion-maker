import React from 'react';
import {
  ArchitecturalSkylightShaft,
  CinemaCameraShell,
  computeQuickPunchIn,
  transitionBetweenShots,
} from '../../../shared';
import {
  SABEEL_UQDAT_ALHABL_CONFIG,
  getSabeelUqdatAlhablRmsAtTime,
} from '../config';
import {
  ForegroundFramingPiers,
  MadinanCourtyardFarSky,
  MadinanCourtyardStage,
} from '../components/SceneBackdrops';
import {
  SculptedRopeKnot,
  SubtleBottomGroundingFade,
  smoothStep,
} from '../components/StoryVisuals';

/**
 * Scene 4 (20.50s – 30.27s · 293f):
 * «إنما السؤال ده على فكرة سؤال سلفي.. سؤال قديم.. السيدة عائشة رضي الله عنها كانت تقول للنبي ﷺ: كيف حبك لي؟ فكان يقول لها: كعقدة الحبل.»
 *
 * 100% REVERENT PROPHETIC VISUAL PARABLE (ZERO human figures depicting the Prophet ﷺ or Sayyidah Aisha RA!):
 *  - Opens via RTL Page Flip into a sunlit Madinan limestone courtyard & dusty turquoise morning sky
 *  - Delicate rose-gold inquiry ripples float upward ("كيف حبك لي؟", local 3.4s–6.5s)
 *  - Twin braided golden cords glide from right & left and cinch tightly in Macro Close-Up into
 *    an unbreakable radiant `SculptedRopeKnot` ("كعقدة الحبل", local 6.8s–9.77s) with a blooming golden heart!
 */
export const Scene04KnotOfTheRope: React.FC = () => {
  const sceneStartSec = SABEEL_UQDAT_ALHABL_CONFIG.starts.s4 / SABEEL_UQDAT_ALHABL_CONFIG.fps;

  return (
    <CinemaCameraShell
      sceneIndex={4}
      sceneStartSec={sceneStartSec}
      getRms={getSabeelUqdatAlhablRmsAtTime}
      moodPreset="serenity"
      particleColor="#FFE8B0"
      particleSecondary="#6DA3AC"
      particleCount={34}
      foregroundDustCount={10}
      particleSpeed={0.55}
      filmGrainOpacity={0.044}
      showLightShafts={false}
      renderScene={({ localSec, rms }) => {
        const floorY = 1525;

        // 1. Visual Parable Progression synced to narration
        const inquiryPulse = smoothStep(localSec, 3.25, 4.4) * (1 - smoothStep(localSec, 6.7, 7.6) * 0.55);
        // Cords appear gently at 2.8s, approach through 6.5s, then cinch tightly on "كعقدة الحبل" (6.75s–7.85s)!
        const cordFade = smoothStep(localSec, 2.3, 3.5);
        const tieApproach = smoothStep(localSec, 3.4, 6.55) * 0.42;
        const tieCinch = smoothStep(localSec, 6.65, 7.85) * 0.58;
        const tieProgress = tieApproach + tieCinch;
        const knotBloom = smoothStep(localSec, 7.1, 8.4);

        // 2. Shot Grammar: Wide Heritage Arch -> Macro Close-Up (`closeupHands` scale) on the Golden Knot!
        const shot = transitionBetweenShots({
          localSec,
          from: 'wideEstablishing',
          to: { zoom: 1.38, panX: 0, panY: -98, tiltX: 0.25, vignetteBoost: 0.1 },
          startSec: 2.8,
          endSec: 8.2,
        });

        const knotPunch = computeQuickPunchIn(localSec, {
          atSec: 7.25,
          zoomBoost: 0.08,
          panY: -12,
          attackSec: 0.22,
          holdSec: 0.65,
          releaseSec: 1.4,
          vignetteBoost: 0.12,
          microShakePx: 1.4,
        });

        const knotCenterY = 1045;

        return {
          camera: {
            ...shot.camera,
            zoom: (shot.camera.zoom ?? 1.02) + knotPunch.zoomDelta,
            panX: (shot.camera.panX ?? 0) + knotPunch.panXDelta,
            panY: (shot.camera.panY ?? 0) + knotPunch.panYDelta,
            shakeX: knotPunch.shakeX,
            shakeY: knotPunch.shakeY,
            hasOwnMotion: true,
          },
          vignetteBoost: Math.max(shot.vignetteBoost, knotPunch.vignetteBoost),
          contrastBoost: 0.02 + knotBloom * 0.05,
          background: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              <MadinanCourtyardFarSky timeSec={localSec} bloom={knotBloom} />
            </svg>
          ),
          midground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              <MadinanCourtyardStage floorY={floorY} glow={0.45 + knotBloom * 0.55} />

              {/* Serene Architectural Sunbeam descending through the Madinan pointed arch */}
              <ArchitecturalSkylightShaft
                x={540}
                floorY={floorY}
                topWidth={220}
                bottomWidth={560}
                lightColor="#FFE8B2"
                rms={rms}
                timeSec={localSec}
              />

              {/* Delicate Golden-Rose Inquiry Ripples rising serenely during "كيف حبك لي؟" */}
              {inquiryPulse > 0.02 && (
                <g opacity={inquiryPulse} pointerEvents="none">
                  {[0, 1, 2].map((i) => {
                    const ringU = (localSec * 0.52 + i * 0.33) % 1;
                    return (
                      <circle
                        key={i}
                        cx={540}
                        cy={knotCenterY}
                        r={45 + ringU * 240}
                        fill="none"
                        stroke={i % 2 === 0 ? '#FFE7B0' : '#F2B8A2'}
                        strokeWidth={2.6 * (1 - ringU)}
                        opacity={(1 - ringU) * 0.72}
                      />
                    );
                  })}
                  {/* Soft floating golden light petals symbolizing warm affection */}
                  {[
                    { ox: -145, oy: 75, ph: 0.3 },
                    { ox: 152, oy: 55, ph: 1.4 },
                    { ox: -95, oy: -95, ph: 2.5 },
                    { ox: 108, oy: -82, ph: 3.7 },
                  ].map((pt, i) => {
                    const driftY = Math.sin(localSec * 2.2 + pt.ph) * 16;
                    const driftX = Math.cos(localSec * 1.8 + pt.ph) * 12;
                    return (
                      <circle
                        key={i}
                        cx={540 + pt.ox + driftX}
                        cy={knotCenterY + pt.oy + driftY}
                        r={5.5 + Math.sin(localSec * 4 + pt.ph) * 2}
                        fill="#FFF1CC"
                        opacity={0.78}
                      />
                    );
                  })}
                </g>
              )}

              {/* Hero Visual Parable: Twin Braided Golden Cords tying into the Eternal Golden Reef Knot! */}
              {cordFade > 0.02 && (
                <g opacity={cordFade}>
                  <SculptedRopeKnot
                    x={540}
                    y={knotCenterY}
                    scale={1.36}
                    tieProgress={tieProgress}
                    radiance={0.35 + knotBloom * 0.65}
                    showHeartCore={true}
                    leftLength={290}
                    rightLength={290}
                    timeSec={localSec}
                  />
                </g>
              )}

              <SubtleBottomGroundingFade floorY={floorY + 14} topColor="#2E2218" bottomColor="#120D09" />
            </svg>
          ),
          foreground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              <ForegroundFramingPiers color="#1B130D" trimColor="#C99E6E" opacity={0.74} />
            </svg>
          ),
        };
      }}
    />
  );
};
