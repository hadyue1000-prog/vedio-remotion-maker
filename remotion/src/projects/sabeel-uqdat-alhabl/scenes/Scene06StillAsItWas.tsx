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
  PassingSeasonsSky,
  SanctuaryPavilionStage,
} from '../components/SceneBackdrops';
import {
  CharacterEmotionAura,
  SculptedRopeKnot,
  SubtleBottomGroundingFade,
  smoothStep,
} from '../components/StoryVisuals';

/**
 * Scene 6 (35.50s – 45.23s · 292f):
 * «فكانت تقول له في كل حين: كيف حال العقدة؟ خلاص بقى في بينا سيم بقى، تعدّي تقول له: العقدة عاملة إيه يا رسول الله؟ فيبتسم ويقول: هي كحالها.»
 *
 * 100% REVERENT SERENE MASTERPIECE (ZERO depiction of Prophet ﷺ or Sayyidah Aisha RA!):
 *  - Panoramic Sanctuary Pavilion Arch (`1.00×`) framing a live time-lapse sky (`0.32×`) smoothly cycling
 *    Golden Noon -> Coral Sunset -> Starry Sapphire Night -> Radiant Golden Dawn!
 *  - The Eternal Golden Rope Knot (`SculptedRopeKnot`) sits unchanging on the carved travertine plinth;
 *    warm inquiry sparks rise at 2.1s ("كيف حال العقدة؟") & 5.0s ("العقدة عاملة إيه؟"),
 *    culminating in a radiant dawn bloom & golden joy aura at 6.9s ("فيبتسم ويقول: هي كحالها")!
 */
export const Scene06StillAsItWas: React.FC = () => {
  const sceneStartSec = SABEEL_UQDAT_ALHABL_CONFIG.starts.s6 / SABEEL_UQDAT_ALHABL_CONFIG.fps;

  return (
    <CinemaCameraShell
      sceneIndex={6}
      sceneStartSec={sceneStartSec}
      getRms={getSabeelUqdatAlhablRmsAtTime}
      moodPreset="serenity"
      particleColor="#FFEBB4"
      particleSecondary="#D9A86A"
      particleCount={36}
      foregroundDustCount={10}
      particleSpeed={0.5}
      filmGrainOpacity={0.044}
      showLightShafts={false}
      renderScene={({ localSec, rms }) => {
        const floorY = 1525;
        const knotY = floorY - 348; // Floats serenely above carved plinth (`plinth top = floorY - 244`)

        // 1. Living Passing-Time Sky Progression: Noon (0) -> Sunset (0.35) -> Starry Night (0.66) -> Golden Dawn (1.0)
        const cycleProgress = smoothStep(localSec, 0.2, 8.8);
        const dawnBloom = smoothStep(localSec, 6.45, 7.85); // "فيبتسم ويقول: هي كحالها"

        // Gentle golden inquiry ripples at "كيف حال العقدة؟" (`2.15s`) & "العقدة عاملة إيه؟" (`5.05s`)
        const askPulse1 =
          smoothStep(localSec, 1.85, 2.35) * (1 - smoothStep(localSec, 3.25, 3.85));
        const askPulse2 =
          smoothStep(localSec, 4.75, 5.25) * (1 - smoothStep(localSec, 6.15, 6.75));
        const askTotal = Math.max(askPulse1, askPulse2);

        // 2. Smooth Contemplative Shot Progression (`wideEstablishing` -> warm centered `mediumHero`)
        const shot = transitionBetweenShots({
          localSec,
          from: 'wideEstablishing',
          to: { zoom: 1.24, panX: 0, panY: -88, tiltX: 0.35, vignetteBoost: 0.08 },
          startSec: 0.5,
          endSec: 8.6,
        });

        const smileBloomPunch = computeQuickPunchIn(localSec, {
          atSec: 6.95,
          zoomBoost: 0.07,
          panY: -16,
          attackSec: 0.26,
          holdSec: 0.85,
          releaseSec: 1.4,
          vignetteBoost: 0.06,
          microShakePx: 0.8,
        });

        return {
          camera: {
            ...shot.camera,
            zoom: (shot.camera.zoom ?? 1.02) + smileBloomPunch.zoomDelta,
            panX: (shot.camera.panX ?? 0) + smileBloomPunch.panXDelta,
            panY: (shot.camera.panY ?? 0) + smileBloomPunch.panYDelta,
            hasOwnMotion: true,
          },
          vignetteBoost: Math.max(shot.vignetteBoost, smileBloomPunch.vignetteBoost),
          contrastBoost: 0.02 + dawnBloom * 0.05,
          moodTint:
            dawnBloom > 0.05
              ? `rgba(255, 224, 150, ${(dawnBloom * 0.08).toFixed(3)})`
              : undefined,
          background: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              <PassingSeasonsSky cycleProgress={cycleProgress} timeSec={localSec} />
            </svg>
          ),
          midground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              <SanctuaryPavilionStage floorY={floorY} dawnGlow={0.3 + dawnBloom * 0.7} />

              {/* Warm Golden Dawn Sunbeam flooding the Sanctuary Pavilion on "هي كحالها" */}
              <g opacity={0.38 + dawnBloom * 0.62}>
                <ArchitecturalSkylightShaft
                  x={540}
                  floorY={floorY}
                  topWidth={250}
                  bottomWidth={610}
                  lightColor="#FFE9B5"
                  rms={rms}
                  timeSec={localSec}
                />
              </g>

              {/* Soft Inquiry Ripples ascending when asking "كيف حال العقدة؟" */}
              {askTotal > 0.02 && (
                <g opacity={askTotal} pointerEvents="none">
                  {[0, 1, 2].map((i) => {
                    const ringU = (localSec * 0.68 + i * 0.33) % 1;
                    return (
                      <circle
                        key={i}
                        cx={540}
                        cy={knotY}
                        r={62 + ringU * 235}
                        fill="none"
                        stroke={i % 2 === 0 ? '#FFE6AA' : '#F4B6A4'}
                        strokeWidth={2.5 * (1 - ringU)}
                        opacity={(1 - ringU) * 0.75}
                      />
                    );
                  })}
                </g>
              )}

              {/* The Unchanging, Steadfast Eternal Golden Knot («هي كحالها!») */}
              <SculptedRopeKnot
                x={540}
                y={knotY}
                scale={1.18}
                tieProgress={1}
                radiance={0.55 + askTotal * 0.25 + dawnBloom * 0.45}
                showHeartCore={true}
                leftLength={215}
                rightLength={215}
                timeSec={localSec}
              />

              {/* Warm Joyful Golden Hearts & Sparkles blooming purely as light around the Knot on "فيبتسم ويقول: هي كحالها" */}
              <CharacterEmotionAura
                x={540}
                y={knotY - 76}
                emotion="joy"
                intensity={dawnBloom}
                timeSec={localSec}
                scale={1.25}
              />

              <SubtleBottomGroundingFade floorY={floorY + 14} topColor="#241911" bottomColor="#0C0806" />
            </svg>
          ),
          foreground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              <ForegroundFramingPiers color="#140E0A" trimColor="#C99E6B" opacity={0.76} />
            </svg>
          ),
        };
      }}
    />
  );
};
