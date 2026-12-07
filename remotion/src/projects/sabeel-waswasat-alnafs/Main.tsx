import React from 'react';
import { Audio, Sequence, staticFile } from 'remotion';
import { TransitionSeries, linearTiming } from '@remotion/transitions';
import {
  BRAND_THEME,
  SnappyStingOutro,
  StudioSceneTransition,
  TopCornerSignature,
  sliceTransition,
  whipPanTransition,
  zoomThroughTransition,
} from '../../shared';
import { SABEEL_WASWASAT_ALNAFS_CONFIG } from './config';
import { Scene01TwoWhispersCrossroads } from './scenes/Scene01TwoWhispersCrossroads';
import { Scene02NafsFirstAttempt } from './scenes/Scene02NafsFirstAttempt';
import { Scene03NafsSneaksBack } from './scenes/Scene03NafsSneaksBack';
import { Scene04ShaytanStreetTraps } from './scenes/Scene04ShaytanStreetTraps';
import { Scene05MasteringBothWhispers } from './scenes/Scene05MasteringBothWhispers';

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
 * Sabeel v9.0 100% Halal Foley & Comedic-Realistic Beat SFX Choreography (30fps Native)
 */
const SFX_CUES: SfxCue[] = [
  // Scene 1 (0.00s–7.20s): 2.5D Courtyard Walk -> Two Contrasting Whispers Revealed
  { id: 's1-shaytan-pop', sec: 0.5, src: SFX.swooshShort, durationFrames: 14, volume: 0.085 },
  { id: 's1-nafs-chime', sec: 1.6, src: SFX.glassChime, durationFrames: 22, volume: 0.08 },
  { id: 's1-chaos-hit', sec: 4.35, src: SFX.impactSoft, durationFrames: 18, volume: 0.1 },

  // Transition 1 (7.20s) -> Scene 2: Night Room, Glowing Phone & "يا ستي تُبت!"
  { id: 't1-whip', sec: 7.12, src: SFX.whipPan, durationFrames: 14, volume: 0.085 },
  { id: 's2-phone-ring', sec: 10.0, src: SFX.phoneNotify, durationFrames: 20, volume: 0.1 },
  { id: 's2-phone-flip-reject', sec: 14.4, src: SFX.switchClick, durationFrames: 12, volume: 0.11 },
  { id: 's2-nafs-recoil', sec: 14.55, src: SFX.clothWhoosh, durationFrames: 16, volume: 0.085 },

  // Transition 2 (16.43s) -> Scene 3: Quiet Ticking -> Sneaky Return -> Ballistic Phone Toss -> Warning Embers!
  { id: 't2-slice', sec: 16.35, src: SFX.sliceChop, durationFrames: 14, volume: 0.085 },
  { id: 's3-quiet-clock', sec: 16.55, src: HALAL.clockTickingSteady, durationFrames: 48, volume: 0.095 },
  { id: 's3-phone-relight', sec: 18.1, src: SFX.phoneNotify, durationFrames: 22, volume: 0.1 },
  { id: 's3-phone-toss-whoosh', sec: 25.75, src: SFX.swooshShort, durationFrames: 16, volume: 0.1 },
  { id: 's3-phone-land-thud', sec: 26.42, src: HALAL.dullHeavyThud, durationFrames: 18, volume: 0.1 },
  { id: 's3-warning-embers', sec: 28.25, src: HALAL.fireEmbersCrackle, durationFrames: 60, volume: 0.085 },

  // Transition 3 (30.40s) -> Scene 4: Shaytan Street Parable (Insult -> Ballistic Stone Drop -> Kick -> Carousel Sweep!)
  { id: 't3-whip', sec: 30.32, src: SFX.whipPan, durationFrames: 14, volume: 0.085 },
  { id: 's4-insult-pop', sec: 31.95, src: SFX.pop, durationFrames: 14, volume: 0.095 },
  { id: 's4-stone-drop', sec: 35.42, src: HALAL.stonesDustCrumble, durationFrames: 26, volume: 0.11 },
  { id: 's4-stone-kick', sec: 36.65, src: SFX.swipe, durationFrames: 14, volume: 0.09 },
  { id: 's4-carousel-sweep', sec: 39.75, src: SFX.clothWhoosh, durationFrames: 18, volume: 0.1 },

  // Transition 4 (41.20s) -> Scene 5: 2.5D Horizon Finale
  { id: 't4-zoom', sec: 41.12, src: SFX.zoomThrough, durationFrames: 14, volume: 0.09 },
  { id: 's5-dawn-breeze', sec: 41.4, src: HALAL.awakeningDawnBreeze, durationFrames: 90, volume: 0.085 },
];

export const SabeelWaswasatAlnafsMain: React.FC = () => {
  const {
    scenes,
    transitions,
    starts,
    audioSrc,
    audioDurationFrames,
    atmosphereBed,
    totalDurationInFrames,
    fps,
  } = SABEEL_WASWASAT_ALNAFS_CONFIG;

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
      {/* 1. Mastered Narrative Voiceover (-14.5 LUFS) */}
      <Sequence from={0} durationInFrames={audioDurationFrames}>
        <Audio src={staticFile(audioSrc)} volume={0.96} />
      </Sequence>

      {/* 2. Subtle Instrument-Free Halal Atmospheric Bed */}
      <Sequence from={0} durationInFrames={totalDurationInFrames}>
        <Audio src={staticFile(atmosphereBed)} volume={0.048} />
      </Sequence>

      {/* 3. Beat-Synced 100% Halal Foley & Studio SFX */}
      {SFX_CUES.map((cue) => (
        <Sequence
          key={cue.id}
          from={Math.max(0, Math.round(cue.sec * fps))}
          durationInFrames={cue.durationFrames}
        >
          <Audio src={cue.src} volume={cue.volume} />
        </Sequence>
      ))}

      {/* 4. 5-Act Pure Visual Sabeel v9.0 Film (30fps Native, 100% ZERO On-Screen Text!) */}
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={scenes.s1Frames}>
          <Scene01TwoWhispersCrossroads />
        </TransitionSeries.Sequence>
        <StudioSceneTransition
          presentation={whipPanTransition({ direction: 'left', accentColor: '#F3A2BA' })}
          timing={linearTiming({ durationInFrames: transitions.t1WhipLeft })}
        />

        <TransitionSeries.Sequence durationInFrames={scenes.s2Frames}>
          <Scene02NafsFirstAttempt />
        </TransitionSeries.Sequence>
        <StudioSceneTransition
          presentation={sliceTransition({ orientation: 'diagonal', accentColor: '#FFE49C' })}
          timing={linearTiming({ durationInFrames: transitions.t2SliceDiag })}
        />

        <TransitionSeries.Sequence durationInFrames={scenes.s3Frames}>
          <Scene03NafsSneaksBack />
        </TransitionSeries.Sequence>
        <StudioSceneTransition
          presentation={whipPanTransition({ direction: 'right', accentColor: '#FF6B63' })}
          timing={linearTiming({ durationInFrames: transitions.t3WhipRight })}
        />

        <TransitionSeries.Sequence durationInFrames={scenes.s4Frames}>
          <Scene04ShaytanStreetTraps />
        </TransitionSeries.Sequence>
        <StudioSceneTransition
          presentation={zoomThroughTransition({ focalX: 50, focalY: 48, glowColor: '#FFE49C' })}
          timing={linearTiming({ durationInFrames: transitions.t4ZoomHorizon })}
        />

        <TransitionSeries.Sequence durationInFrames={scenes.s5Frames}>
          <Scene05MasteringBothWhispers />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      {/* 5. Fast 1.00s (30f) Overlapping Overlay Outro with Unclipped Golden Glow & Silky Halal Sound */}
      <Sequence from={starts.outro} durationInFrames={scenes.outroFrames}>
        <SnappyStingOutro mode="overlay" soundVolume={0.34} />
      </Sequence>

      {/* 6. Clean Top-Right Sabeel Watermark Emblem */}
      <TopCornerSignature top={136} outroStartFrame={starts.outro} />
    </div>
  );
};
