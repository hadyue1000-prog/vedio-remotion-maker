import React from 'react';
import { Audio, Sequence, staticFile } from 'remotion';
import { TransitionSeries, linearTiming } from '@remotion/transitions';
import {
  BRAND_THEME,
  SnappyStingOutro,
  StudioSceneTransition,
  TopCornerSignature,
  glitchTearTransition,
  maskRevealTransition,
  sliceTransition,
  staggerTransition,
  whipPanTransition,
  zoomThroughTransition,
} from '../../shared';
import { SABEEL_SITR_V7_CONFIG } from './config';
import { Scene01NightRoomTemptation } from './scenes/Scene01NightRoomTemptation';
import { Scene02PleaAndVeilOfSitr } from './scenes/Scene02PleaAndVeilOfSitr';
import { Scene03ShynessAndCastingSin } from './scenes/Scene03ShynessAndCastingSin';
import { Scene04EarthTightensAndSujoodRefuge } from './scenes/Scene04EarthTightensAndSujoodRefuge';
import { Scene05DawnAwakeningAndMushaf } from './scenes/Scene05DawnAwakeningAndMushaf';
import { Scene06ForgivingAndOmnipotentFinale } from './scenes/Scene06ForgivingAndOmnipotentFinale';

const HALAL = BRAND_THEME.assets.halalFoley;
const SFX = BRAND_THEME.assets.studioSfx;

interface SfxCue {
  id: string;
  sec: number;
  src: string;
  durationFrames: number;
  volume: number;
}

/**
 * Sabeel v7.0 Expanded Real-World Halal Foley & Studio SFX Choreography (30fps Native)
 * Balanced headroom volumes (0.08 - 0.15) so final mix lands cleanly near -14.5 LUFS & True Peak <= -1.5 dBFS.
 */
const SFX_CUES: SfxCue[] = [
  // Act 1 (0.00s - 13.50s): Locked bedroom at night, rain on glass, subtle phone scroll
  { id: 's1-door-close', sec: 0.05, src: HALAL.doorCloseWood, durationFrames: 48, volume: 0.13 },
  { id: 's1-rain-glass', sec: 0.2, src: HALAL.rainWindowGlass, durationFrames: 280, volume: 0.12 },
  { id: 's1-phone-scroll', sec: 3.6, src: SFX.phoneScroll, durationFrames: 28, volume: 0.1 },
  { id: 's1-poised-heart', sec: 5.8, src: HALAL.heartbeatLivingPulse, durationFrames: 115, volume: 0.12 },
  { id: 's1-poised-soft', sec: 6.2, src: SFX.impactSoft, durationFrames: 20, volume: 0.11 },

  // Transition 1 (13.50s): Whip Down -> Plea "يا رب استرني" & Golden Silk Veil of Sitr
  { id: 't1-whip', sec: 13.42, src: SFX.whipPan, durationFrames: 16, volume: 0.1 },
  { id: 's2-room-night', sec: 13.6, src: HALAL.roomBedroomNight, durationFrames: 140, volume: 0.11 },
  { id: 's2-panic-heart', sec: 14.3, src: HALAL.heartbeatLivingPulse, durationFrames: 115, volume: 0.13 },
  { id: 's2-veil-breeze', sec: 18.2, src: HALAL.awakeningDawnBreeze, durationFrames: 195, volume: 0.14 },
  { id: 's2-veil-glass', sec: 19.35, src: SFX.glassChime, durationFrames: 18, volume: 0.1 },

  // Transition 2 (26.00s): Diagonal Slice -> Hayaa', Living Tear & Dropping Phone
  { id: 't2-slice', sec: 25.92, src: SFX.sliceChop, durationFrames: 16, volume: 0.1 },
  { id: 's3-tear-drop', sec: 31.35, src: SFX.waterDrop, durationFrames: 16, volume: 0.14 },
  { id: 's3-phone-drop', sec: 36.6, src: HALAL.dullHeavyThud, durationFrames: 18, volume: 0.14 },
  { id: 's3-switch-off', sec: 36.8, src: SFX.switchClick, durationFrames: 10, volume: 0.11 },
  { id: 's3-cloth-turn', sec: 38.0, src: SFX.clothWhoosh, durationFrames: 16, volume: 0.11 },

  // Transition 3 (42.50s): Glitch Tear -> Narrowing Canyon & Sujood Climax Breakthrough
  { id: 't3-glitch', sec: 42.42, src: SFX.glitchTrans, durationFrames: 18, volume: 0.11 },
  { id: 's4-squeeze-chains', sec: 48.2, src: HALAL.vortexChainsShatter, durationFrames: 175, volume: 0.13 },
  { id: 's4-tawbah-hit', sec: 54.15, src: SFX.impactHit, durationFrames: 24, volume: 0.13 },
  { id: 's4-tawbah-chime', sec: 54.4, src: SFX.glassChime, durationFrames: 20, volume: 0.1 },

  // Transition 4 (58.50s): Zoom Through -> Fajr Dawn Blinds, Leaving Sin Stain Behind
  { id: 't4-zoom', sec: 58.4, src: SFX.zoomThrough, durationFrames: 18, volume: 0.11 },
  { id: 's5-dawn-birds', sec: 58.8, src: HALAL.dawnBirdsAwakening, durationFrames: 260, volume: 0.13 },
  { id: 's5-stones-crumble', sec: 60.5, src: HALAL.stonesDustCrumble, durationFrames: 75, volume: 0.11 },

  // Transition 5 (68.00s): Stagger Vertical -> Forgiving & Omnipotent Cosmic Finale
  { id: 't5-stagger', sec: 67.92, src: SFX.swooshShort, durationFrames: 16, volume: 0.1 },
  { id: 's6-dawn-gate', sec: 68.2, src: HALAL.sanctuaryDawnOpen, durationFrames: 115, volume: 0.14 },
  { id: 's6-breeze', sec: 72.5, src: HALAL.awakeningDawnBreeze, durationFrames: 220, volume: 0.12 },
  { id: 's6-majesty-soft', sec: 74.2, src: SFX.impactSoft, durationFrames: 22, volume: 0.1 },

  // Transition 6 (81.00s): Iris -> SnappyStingOutro
  { id: 't6-iris', sec: 80.9, src: SFX.swooshShort, durationFrames: 16, volume: 0.1 },
];

export const SabeelSitrAllahV7Main: React.FC = () => {
  const { scenes, transitions, starts, audioSrc, audioDurationFrames, atmosphereBed, totalDurationInFrames, fps } =
    SABEEL_SITR_V7_CONFIG;

  return (
    <div
      dir="rtl"
      lang="ar"
      style={{
        width: '100%',
        height: '100%',
        backgroundColor: BRAND_THEME.colors.backgroundDark,
        position: 'relative',
      }}
    >
      {/* 1. Mastered Sermon Audio (-14.5 LUFS) */}
      <Sequence from={0} durationInFrames={audioDurationFrames}>
        <Audio src={staticFile(audioSrc)} volume={0.96} />
      </Sequence>

      {/* 2. Subtle Instrument-Free Halal Atmospheric Bed */}
      <Sequence from={0} durationInFrames={totalDurationInFrames}>
        <Audio src={staticFile(atmosphereBed)} volume={0.1} />
      </Sequence>

      {/* 3. Expanded v7.0 Real-World Halal Foley & Studio SFX */}
      {SFX_CUES.map((cue) => (
        <Sequence
          key={cue.id}
          from={Math.max(0, Math.round(cue.sec * fps))}
          durationInFrames={cue.durationFrames}
        >
          <Audio src={cue.src} volume={cue.volume} />
        </Sequence>
      ))}

      {/* 4. 6-Act v7.0 Artisan Living Cinema Film (30fps Native, Thobe Hero, Zero Text) + SnappyStingOutro */}
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={scenes.s1Frames}>
          <Scene01NightRoomTemptation />
        </TransitionSeries.Sequence>
        <StudioSceneTransition
          presentation={whipPanTransition({ direction: 'down', accentColor: '#FFE49C' })}
          timing={linearTiming({ durationInFrames: transitions.t1WhipDown })}
        />

        <TransitionSeries.Sequence durationInFrames={scenes.s2Frames}>
          <Scene02PleaAndVeilOfSitr />
        </TransitionSeries.Sequence>
        <StudioSceneTransition
          presentation={sliceTransition({ orientation: 'diagonal', accentColor: '#E6C9A8' })}
          timing={linearTiming({ durationInFrames: transitions.t2Slice })}
        />

        <TransitionSeries.Sequence durationInFrames={scenes.s3Frames}>
          <Scene03ShynessAndCastingSin />
        </TransitionSeries.Sequence>
        <StudioSceneTransition
          presentation={glitchTearTransition({ accentColor: '#FF6B63' })}
          timing={linearTiming({ durationInFrames: transitions.t3Glitch })}
        />

        <TransitionSeries.Sequence durationInFrames={scenes.s4Frames}>
          <Scene04EarthTightensAndSujoodRefuge />
        </TransitionSeries.Sequence>
        <StudioSceneTransition
          presentation={zoomThroughTransition({ focalX: 50, focalY: 46, glowColor: '#FFE49C' })}
          timing={linearTiming({ durationInFrames: transitions.t4Zoom })}
        />

        <TransitionSeries.Sequence durationInFrames={scenes.s5Frames}>
          <Scene05DawnAwakeningAndMushaf />
        </TransitionSeries.Sequence>
        <StudioSceneTransition
          presentation={staggerTransition({ direction: 'vertical', bars: 6, accentColor: '#FFE49C' })}
          timing={linearTiming({ durationInFrames: transitions.t5Stagger })}
        />

        <TransitionSeries.Sequence durationInFrames={scenes.s6Frames}>
          <Scene06ForgivingAndOmnipotentFinale />
        </TransitionSeries.Sequence>
        <StudioSceneTransition
          presentation={maskRevealTransition({ shape: 'iris', originX: 50, originY: 48, ringColor: '#FFE49C' })}
          timing={linearTiming({ durationInFrames: transitions.t6Iris })}
        />

        <TransitionSeries.Sequence durationInFrames={scenes.outroFrames}>
          <SnappyStingOutro />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      {/* 5. Pure Visual Sabeel Corner Emblem (100% Zero HTML Text) */}
      <TopCornerSignature top={136} outroStartFrame={starts.outro} />
    </div>
  );
};
