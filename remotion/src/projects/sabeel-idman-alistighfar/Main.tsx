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
import { SABEEL_ISTIGHFAR_CONFIG } from './config';
import { Scene01AddictionHook } from './scenes/Scene01AddictionHook';
import { Scene02ThreeFoldPulse } from './scenes/Scene02ThreeFoldPulse';
import { Scene03LightYearsWarp } from './scenes/Scene03LightYearsWarp';
import { Scene04PropheticSeal } from './scenes/Scene04PropheticSeal';
import { Scene05WayOutBreakthrough } from './scenes/Scene05WayOutBreakthrough';
import { Scene06ReliefAndAbundance } from './scenes/Scene06ReliefAndAbundance';

const SFX = BRAND_THEME.assets.studioSfx;

interface SfxCue {
  id: string;
  sec: number;
  src: string;
  durationFrames: number;
  volume: number;
}

const SFX_CUES: SfxCue[] = [
  { id: 's1-frame0-deep', sec: 0.0, src: SFX.impactDeep, durationFrames: 54, volume: 0.22 },
  { id: 's1-frame0-air', sec: 0.02, src: SFX.swooshShort, durationFrames: 26, volume: 0.14 },
  { id: 's1-crowd-pull', sec: 2.55, src: SFX.swooshShort, durationFrames: 28, volume: 0.15 },
  { id: 's1-punch-in', sec: 5.55, src: SFX.impactSoft, durationFrames: 34, volume: 0.16 },

  { id: 't1-slice', sec: 8.17, src: SFX.sliceChop, durationFrames: 28, volume: 0.19 },

  { id: 's2-ring1', sec: 8.6, src: SFX.impactSoft, durationFrames: 32, volume: 0.15 },
  { id: 's2-ring2', sec: 10.8, src: SFX.impactHit, durationFrames: 42, volume: 0.16 },
  { id: 's2-ring3', sec: 12.35, src: SFX.impactHit, durationFrames: 44, volume: 0.17 },
  { id: 's2-ring3-ding', sec: 12.42, src: SFX.ding, durationFrames: 36, volume: 0.13 },
  { id: 's2-implode-riser', sec: 14.8, src: SFX.riser, durationFrames: 98, volume: 0.15 },

  { id: 't2-zoom', sec: 16.4, src: SFX.zoomThrough, durationFrames: 48, volume: 0.19 },
  {
    id: 's3-cosmic-warp-foley',
    sec: 16.5,
    src: staticFile(SABEEL_ISTIGHFAR_CONFIG.foley.cosmicWarp),
    durationFrames: 144,
    volume: 0.23,
  },

  { id: 's3-split-cut', sec: 19.95, src: SFX.sliceChop, durationFrames: 26, volume: 0.16 },
  { id: 's3-how-ding', sec: 22.38, src: SFX.ding, durationFrames: 44, volume: 0.17 },
  { id: 's3-how-hit', sec: 22.36, src: SFX.impactSoft, durationFrames: 30, volume: 0.14 },

  { id: 't3-stagger', sec: 24.17, src: SFX.swipe, durationFrames: 40, volume: 0.18 },

  {
    id: 's4-celestial-shimmer',
    sec: 24.35,
    src: staticFile(SABEEL_ISTIGHFAR_CONFIG.foley.celestialShimmer),
    durationFrames: 132,
    volume: 0.17,
  },
  { id: 's4-pullback', sec: 28.6, src: SFX.swooshShort, durationFrames: 28, volume: 0.14 },
  { id: 's4-path1', sec: 29.75, src: SFX.pop, durationFrames: 16, volume: 0.13 },
  { id: 's4-path2', sec: 30.25, src: SFX.pop, durationFrames: 16, volume: 0.13 },
  { id: 's4-path3', sec: 30.75, src: SFX.ding, durationFrames: 34, volume: 0.13 },

  { id: 't4-whip', sec: 32.07, src: SFX.whipPan, durationFrames: 36, volume: 0.19 },

  { id: 's5-crush-riser', sec: 32.45, src: SFX.riser, durationFrames: 128, volume: 0.14 },
  {
    id: 's5-stone-breakthrough',
    sec: 35.0,
    src: staticFile(SABEEL_ISTIGHFAR_CONFIG.foley.stoneBreakthrough),
    durationFrames: 90,
    volume: 0.25,
  },
  { id: 's5-burst-deep', sec: 35.0, src: SFX.impactDeep, durationFrames: 68, volume: 0.2 },
  { id: 's5-burst-ding', sec: 35.12, src: SFX.ding, durationFrames: 42, volume: 0.15 },

  { id: 't5-slice-h', sec: 36.3, src: SFX.sliceChop, durationFrames: 28, volume: 0.18 },

  { id: 's6-boulder-weight', sec: 36.6, src: SFX.impactDeep, durationFrames: 62, volume: 0.17 },
  { id: 's6-crack-riser', sec: 38.65, src: SFX.riser, durationFrames: 80, volume: 0.13 },
  {
    id: 's6-relief-shatter',
    sec: 40.08,
    src: staticFile(SABEEL_ISTIGHFAR_CONFIG.foley.stoneBreakthrough),
    durationFrames: 84,
    volume: 0.21,
  },
  {
    id: 's6-dawn-shimmer',
    sec: 40.12,
    src: staticFile(SABEEL_ISTIGHFAR_CONFIG.foley.celestialShimmer),
    durationFrames: 132,
    volume: 0.23,
  },
  { id: 's6-relief-ding', sec: 40.18, src: SFX.ding, durationFrames: 45, volume: 0.15 },
  { id: 's6-rizq-swoosh', sec: 41.55, src: SFX.swooshShort, durationFrames: 28, volume: 0.14 },
  { id: 's6-rizq-ding', sec: 41.68, src: SFX.ding, durationFrames: 42, volume: 0.14 },

  { id: 't6-outro-iris', sec: 43.95, src: SFX.swooshShort, durationFrames: 26, volume: 0.17 },
];

export const SabeelIdmanAlistighfarMain: React.FC = () => {
  const { scenes, transitions, starts, audioSrc, audioDurationFrames, foley, totalDurationInFrames, fps } =
    SABEEL_ISTIGHFAR_CONFIG;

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
      {/* 1. Mastered Narrative Voiceover (Zero-Silence Frame-0 Onset, -14.5 LUFS) */}
      <Sequence from={0} durationInFrames={audioDurationFrames}>
        <Audio src={staticFile(audioSrc)} volume={1.0} />
      </Sequence>

      {/* 2. Continuous 100% Instrument-Free Halal Atmospheric Air & Sub-Breath Bed */}
      <Sequence from={0} durationInFrames={totalDurationInFrames}>
        <Audio src={staticFile(foley.atmosphereBed)} volume={0.22} />
      </Sequence>

      {/* 3. Bespoke Narrative Foley + 16-SFX Studio Layer */}
      {SFX_CUES.map((cue) => (
        <Sequence
          key={cue.id}
          from={Math.max(0, Math.round(cue.sec * fps))}
          durationInFrames={cue.durationFrames}
        >
          <Audio src={cue.src} volume={cue.volume} />
        </Sequence>
      ))}

      {/* 4. 6 Pure Visual Storytelling Scenes (100% Zero On-Screen Text) + 1.25s SnappyStingOutro */}
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={scenes.s1Frames}>
          <Scene01AddictionHook />
        </TransitionSeries.Sequence>
        <StudioSceneTransition
          presentation={sliceTransition({ orientation: 'diagonal', accentColor: '#FFE49C' })}
          timing={linearTiming({ durationInFrames: transitions.t1Slice })}
        />

        <TransitionSeries.Sequence durationInFrames={scenes.s2Frames}>
          <Scene02ThreeFoldPulse />
        </TransitionSeries.Sequence>
        <StudioSceneTransition
          presentation={zoomThroughTransition({ focalX: 50, focalY: 60, glowColor: '#FFE49C' })}
          timing={linearTiming({ durationInFrames: transitions.t2Zoom })}
        />

        <TransitionSeries.Sequence durationInFrames={scenes.s3Frames}>
          <Scene03LightYearsWarp />
        </TransitionSeries.Sequence>
        <StudioSceneTransition
          presentation={staggerTransition({ direction: 'vertical', bars: 6, accentColor: '#FFE49C' })}
          timing={linearTiming({ durationInFrames: transitions.t3Stagger })}
        />

        <TransitionSeries.Sequence durationInFrames={scenes.s4Frames}>
          <Scene04PropheticSeal />
        </TransitionSeries.Sequence>
        <StudioSceneTransition
          presentation={whipPanTransition({ direction: 'left', accentColor: '#FFE49C' })}
          timing={linearTiming({ durationInFrames: transitions.t4Whip })}
        />

        <TransitionSeries.Sequence durationInFrames={scenes.s5Frames}>
          <Scene05WayOutBreakthrough />
        </TransitionSeries.Sequence>
        <StudioSceneTransition
          presentation={sliceTransition({ orientation: 'horizontal', accentColor: '#FFE49C' })}
          timing={linearTiming({ durationInFrames: transitions.t5SliceH })}
        />

        <TransitionSeries.Sequence durationInFrames={scenes.s6Frames}>
          <Scene06ReliefAndAbundance />
        </TransitionSeries.Sequence>
        <StudioSceneTransition
          presentation={maskRevealTransition({ shape: 'iris', originX: 50, originY: 48, ringColor: '#FFE49C' })}
          timing={linearTiming({ durationInFrames: transitions.t6Iris })}
        />

        <TransitionSeries.Sequence durationInFrames={scenes.outroFrames}>
          <SnappyStingOutro />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      {/* 5. Pure Visual Emblem Signature (Zero HTML Text) */}
      <TopCornerSignature top={136} outroStartFrame={starts.outro} />
    </div>
  );
};
