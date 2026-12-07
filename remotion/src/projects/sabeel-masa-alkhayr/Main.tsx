import React from 'react';
import { Audio, Sequence, staticFile } from 'remotion';
import { TransitionSeries, linearTiming } from '@remotion/transitions';
import {
  BRAND_THEME,
  SnappyStingOutro,
  StudioSceneTransition,
  TopCornerSignature,
  maskRevealTransition,
  sliceTransition,
  staggerTransition,
  whipPanTransition,
  zoomThroughTransition,
} from '../../shared';
import { SABEEL_MASA_ALKHAYR_CONFIG } from './config';
import { Scene01NewlywedPact } from './scenes/Scene01NewlywedPact';
import { Scene02ColdDaysAndConfusion } from './scenes/Scene02ColdDaysAndConfusion';
import { Scene03HerCleverPlan } from './scenes/Scene03HerCleverPlan';
import { Scene04FiqhPlotTwist } from './scenes/Scene04FiqhPlotTwist';
import { Scene05PunchlineFinale } from './scenes/Scene05PunchlineFinale';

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
 * Sabeel v7.1 Expanded Halal Foley & Tactile Story SFX Choreography (30fps Native)
 * Carefully balanced headroom (0.08–0.13) so the speaker's storytelling & warm audience laughter shine clearly
 * while hitting -14.5 LUFS and True Peak <= -1.5 dBFS cleanly.
 */
const SFX_CUES: SfxCue[] = [
  // Act 1 (0.00s–13.83s): Newlywed living room pact
  { id: 's1-home-amb', sec: 0.15, src: HALAL.roomApartmentLife, durationFrames: 165, volume: 0.08 },
  { id: 's1-frost-eve', sec: 3.6, src: SFX.clothWhoosh, durationFrames: 18, volume: 0.11 },
  { id: 's1-frost-morn', sec: 7.05, src: SFX.swooshShort, durationFrames: 16, volume: 0.1 },
  { id: 's1-salam-chime', sec: 9.15, src: SFX.glassChime, durationFrames: 20, volume: 0.1 },
  { id: 's1-salam-breeze', sec: 9.35, src: HALAL.awakeningDawnBreeze, durationFrames: 120, volume: 0.1 },

  // Transition 1 (13.83s) -> Act 2 (13.83s–23.23s): Cold days & bewildered shrug
  { id: 't1-whip', sec: 13.75, src: SFX.whipPan, durationFrames: 16, volume: 0.1 },
  { id: 's2-door-enter', sec: 16.0, src: HALAL.doorCloseWood, durationFrames: 42, volume: 0.12 },
  { id: 's2-frost-1', sec: 17.15, src: SFX.clothWhoosh, durationFrames: 16, volume: 0.11 },
  { id: 's2-day-flip', sec: 18.5, src: SFX.swipe, durationFrames: 16, volume: 0.1 },
  { id: 's2-shrug-pop', sec: 20.15, src: SFX.pop, durationFrames: 14, volume: 0.1 },

  // Transition 2 (23.23s) -> Act 3 (23.23s–36.80s): Aha! plan & golden dream rehearsal
  { id: 't2-slice', sec: 23.15, src: SFX.sliceChop, durationFrames: 16, volume: 0.1 },
  { id: 's3-aha-ding', sec: 24.15, src: SFX.ding, durationFrames: 22, volume: 0.12 },
  { id: 's3-dream-breeze', sec: 28.75, src: HALAL.awakeningDawnBreeze, durationFrames: 150, volume: 0.1 },
  { id: 's3-dream-chime', sec: 31.15, src: SFX.glassChime, durationFrames: 20, volume: 0.11 },

  // Transition 3 (36.80s) -> Act 4 (36.80s–44.33s): Fiqh plot twist!
  { id: 't3-stagger', sec: 36.72, src: SFX.swooshShort, durationFrames: 16, volume: 0.1 },
  { id: 's4-fard-hit', sec: 39.9, src: SFX.impactSoft, durationFrames: 22, volume: 0.12 },
  { id: 's4-fard-chime', sec: 40.0, src: SFX.glassChime, durationFrames: 20, volume: 0.11 },
  { id: 's4-left-dismiss', sec: 41.15, src: SFX.switchClick, durationFrames: 12, volume: 0.11 },

  // Transition 4 (44.33s) -> Act 5 (44.33s–53.00s): Legendary punchline finale!
  { id: 't4-zoom', sec: 44.23, src: SFX.zoomThrough, durationFrames: 18, volume: 0.1 },
  { id: 's5-right-salam', sec: 47.35, src: SFX.glassChime, durationFrames: 18, volume: 0.1 },
  { id: 's5-punch-hit', sec: 48.55, src: SFX.impactSoft, durationFrames: 20, volume: 0.13 },
  { id: 's5-punch-frost', sec: 48.62, src: SFX.clothWhoosh, durationFrames: 18, volume: 0.12 },

  // Transition 5 (53.00s) -> Outro
  { id: 't5-iris', sec: 52.9, src: SFX.swooshShort, durationFrames: 16, volume: 0.1 },
];

export const SabeelMasaAlkhayrMain: React.FC = () => {
  const { scenes, transitions, starts, audioSrc, audioDurationFrames, atmosphereBed, totalDurationInFrames, fps } =
    SABEEL_MASA_ALKHAYR_CONFIG;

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
      {/* 1. Mastered Narrative Audio (-14.5 LUFS) */}
      <Sequence from={0} durationInFrames={audioDurationFrames}>
        <Audio src={staticFile(audioSrc)} volume={0.96} />
      </Sequence>

      {/* 2. Subtle Instrument-Free Halal Atmospheric Air Bed */}
      <Sequence from={0} durationInFrames={totalDurationInFrames}>
        <Audio src={staticFile(atmosphereBed)} volume={0.08} />
      </Sequence>

      {/* 3. Story-Locked Halal Foley & Tactile Comic SFX */}
      {SFX_CUES.map((cue) => (
        <Sequence
          key={cue.id}
          from={Math.max(0, Math.round(cue.sec * fps))}
          durationInFrames={cue.durationFrames}
        >
          <Audio src={cue.src} volume={cue.volume} />
        </Sequence>
      ))}

      {/* 4. 5-Act v7.1 Focused Artisan Living Cinema Film (30fps Native, Thobe & Modest Abaya, Zero Text) + Outro */}
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={scenes.s1Frames}>
          <Scene01NewlywedPact />
        </TransitionSeries.Sequence>
        <StudioSceneTransition
          presentation={whipPanTransition({ direction: 'left', accentColor: '#FFE49C' })}
          timing={linearTiming({ durationInFrames: transitions.t1WhipLeft })}
        />

        <TransitionSeries.Sequence durationInFrames={scenes.s2Frames}>
          <Scene02ColdDaysAndConfusion />
        </TransitionSeries.Sequence>
        <StudioSceneTransition
          presentation={sliceTransition({ orientation: 'diagonal', accentColor: '#A8D0F5' })}
          timing={linearTiming({ durationInFrames: transitions.t2Slice })}
        />

        <TransitionSeries.Sequence durationInFrames={scenes.s3Frames}>
          <Scene03HerCleverPlan />
        </TransitionSeries.Sequence>
        <StudioSceneTransition
          presentation={staggerTransition({ direction: 'vertical', bars: 6, accentColor: '#FFE49C' })}
          timing={linearTiming({ durationInFrames: transitions.t3Stagger })}
        />

        <TransitionSeries.Sequence durationInFrames={scenes.s4Frames}>
          <Scene04FiqhPlotTwist />
        </TransitionSeries.Sequence>
        <StudioSceneTransition
          presentation={zoomThroughTransition({ focalX: 50, focalY: 54, glowColor: '#FFE49C' })}
          timing={linearTiming({ durationInFrames: transitions.t4Zoom })}
        />

        <TransitionSeries.Sequence durationInFrames={scenes.s5Frames}>
          <Scene05PunchlineFinale />
        </TransitionSeries.Sequence>
        <StudioSceneTransition
          presentation={maskRevealTransition({ shape: 'iris', originX: 50, originY: 50, ringColor: '#FFE49C' })}
          timing={linearTiming({ durationInFrames: transitions.t5Iris })}
        />

        <TransitionSeries.Sequence durationInFrames={scenes.outroFrames}>
          <SnappyStingOutro />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      {/* 5. Pure Graphic Sabeel Emblem (100% Zero On-Screen Text) */}
      <TopCornerSignature top={136} outroStartFrame={starts.outro} />
    </div>
  );
};
