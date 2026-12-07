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
  whipPanTransition,
  zoomThroughTransition,
} from '../../shared';
import { SABEEL_TAIBAN_CONFIG } from './config';
import { Scene01RainHookDropToKnees } from './scenes/Scene01RainHookDropToKnees';
import { Scene02TearOfRemorseAndPardon } from './scenes/Scene02TearOfRemorseAndPardon';
import { Scene03VortexOfDesiresAndRescue } from './scenes/Scene03VortexOfDesiresAndRescue';
import { Scene04EveryWorldlyDoorSlams } from './scenes/Scene04EveryWorldlyDoorSlams';
import { Scene05OpenGateOfForgiveness } from './scenes/Scene05OpenGateOfForgiveness';

const SFX = BRAND_THEME.assets.studioSfx;

interface SfxCue {
  id: string;
  sec: number;
  src: string;
  durationFrames: number;
  volume: number;
}

const SFX_CUES: SfxCue[] = [
  // Frame-0 Instant Visual & Audio Hook ("يا ربِّ!"): Shackle drop + puddle splash + rain sheet
  { id: 's1-open-deep', sec: 0.0, src: SFX.impactDeep, durationFrames: 46, volume: 0.22 },
  { id: 's1-open-swoosh', sec: 0.02, src: SFX.swooshShort, durationFrames: 26, volume: 0.14 },
  {
    id: 's1-s2-rain-splash',
    sec: 0.0,
    src: staticFile(SABEEL_TAIBAN_CONFIG.foley.rainSplash),
    durationFrames: 446, // Covers Act 1 + Act 2 midnight rain, kneel impact & luminous tear drop at 5.65s!
    volume: 0.22,
  },

  // Transition 1 (3.70s): Whip Pan Up into Candlelit Sanctuary Arch
  { id: 't1-whip-up', sec: 3.60, src: SFX.whipPan, durationFrames: 30, volume: 0.15 },

  // Scene 2 (5.65s): Soft luminous shimmer when tear lands in cupped dua palms
  { id: 's2-tear-shimmer', sec: 5.64, src: SFX.ding, durationFrames: 48, volume: 0.13 },

  // Transition 2 (7.30s): Glitch Tear Contrast Shock -> Crimson Vortex of Desires
  { id: 't2-glitch-tear', sec: 7.20, src: SFX.glitchTrans, durationFrames: 30, volume: 0.16 },

  // Scene 3 (7.30s - 13.45s): Swirling storm + iron chains + 12.55s Climax Chain Shatter!
  {
    id: 's3-vortex-chains',
    sec: 7.30,
    src: staticFile(SABEEL_TAIBAN_CONFIG.foley.vortexChains),
    durationFrames: 374,
    volume: 0.24,
  },
  { id: 's3-riser-pre-break', sec: 11.45, src: SFX.riser, durationFrames: 66, volume: 0.13 },
  { id: 's3-climax-hit', sec: 12.52, src: SFX.impactHit, durationFrames: 44, volume: 0.20 },

  // Transition 3 (13.45s): Diagonal Razor Slice -> Corridor of Closing Doors
  { id: 't3-slice-diag', sec: 13.36, src: SFX.sliceChop, durationFrames: 28, volume: 0.15 },

  // Scene 4 (13.45s - 16.70s): 4 Sequential Colossal Door Slams (14.15, 14.75, 15.35, 15.95s)
  {
    id: 's4-slamming-gates',
    sec: 13.45,
    src: staticFile(SABEEL_TAIBAN_CONFIG.foley.slammingGates),
    durationFrames: 204,
    volume: 0.28,
  },
  { id: 's4-final-door-thud', sec: 15.94, src: SFX.impactSoft, durationFrames: 36, volume: 0.16 },

  // Transition 4 (16.70s): Zoom Through Hairline Dawn Crack -> Golden Sanctuary Dawn Shock!
  { id: 't4-zoom-through', sec: 16.60, src: SFX.zoomThrough, durationFrames: 34, volume: 0.16 },

  // Scene 5 (16.70s - 20.29s): Monumental Portal Opening + Dawn Breeze + Soaring Birds at 19.28s
  {
    id: 's5-dawn-gate-open',
    sec: 16.70,
    src: staticFile(SABEEL_TAIBAN_CONFIG.foley.dawnGateOpen),
    durationFrames: 222,
    volume: 0.22,
  },
  { id: 's5-forgiveness-chime', sec: 19.26, src: SFX.ding, durationFrames: 48, volume: 0.12 },

  // Transition 5 (20.30s): Golden Iris -> 1.25s SnappyStingOutro
  { id: 't5-outro-iris', sec: 20.20, src: SFX.swooshShort, durationFrames: 26, volume: 0.14 },
];

export const SabeelAtaytukaTaibanMain: React.FC = () => {
  const { scenes, transitions, starts, audioSrc, audioDurationFrames, foley, totalDurationInFrames, fps } =
    SABEEL_TAIBAN_CONFIG;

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
      {/* 1. Mastered Vocal Track (-14.5 LUFS, 0.03s instant Frame-0 voice onset) */}
      <Sequence from={0} durationInFrames={audioDurationFrames}>
        <Audio src={staticFile(audioSrc)} volume={1.0} />
      </Sequence>

      {/* 2. Subtle Instrument-Free Halal Atmospheric Bed (balanced cleanly with original vocal hum) */}
      <Sequence from={0} durationInFrames={totalDurationInFrames}>
        <Audio src={staticFile(foley.atmosphereBed)} volume={0.14} />
      </Sequence>

      {/* 3. Bespoke Physical Narrative Foley & CC0 Studio SFX */}
      {SFX_CUES.map((cue) => (
        <Sequence
          key={cue.id}
          from={Math.max(0, Math.round(cue.sec * fps))}
          durationInFrames={cue.durationFrames}
        >
          <Audio src={cue.src} volume={cue.volume} />
        </Sequence>
      ))}

      {/* 4. 5-Act Pure Visual Cinema Short Film (100% Zero On-Screen Text) + 1.25s SnappyStingOutro */}
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={scenes.s1Frames}>
          <Scene01RainHookDropToKnees />
        </TransitionSeries.Sequence>
        <StudioSceneTransition
          presentation={whipPanTransition({ direction: 'up', accentColor: '#FFE49C' })}
          timing={linearTiming({ durationInFrames: transitions.t1WhipUp })}
        />

        <TransitionSeries.Sequence durationInFrames={scenes.s2Frames}>
          <Scene02TearOfRemorseAndPardon />
        </TransitionSeries.Sequence>
        <StudioSceneTransition
          presentation={glitchTearTransition({ accentColor: '#FF6B63' })}
          timing={linearTiming({ durationInFrames: transitions.t2Glitch })}
        />

        <TransitionSeries.Sequence durationInFrames={scenes.s3Frames}>
          <Scene03VortexOfDesiresAndRescue />
        </TransitionSeries.Sequence>
        <StudioSceneTransition
          presentation={sliceTransition({ orientation: 'diagonal', accentColor: '#E6C9A8' })}
          timing={linearTiming({ durationInFrames: transitions.t3Slice })}
        />

        <TransitionSeries.Sequence durationInFrames={scenes.s4Frames}>
          <Scene04EveryWorldlyDoorSlams />
        </TransitionSeries.Sequence>
        <StudioSceneTransition
          presentation={zoomThroughTransition({ focalX: 50, focalY: 46, glowColor: '#FFE49C' })}
          timing={linearTiming({ durationInFrames: transitions.t4Zoom })}
        />

        <TransitionSeries.Sequence durationInFrames={scenes.s5Frames}>
          <Scene05OpenGateOfForgiveness />
        </TransitionSeries.Sequence>
        <StudioSceneTransition
          presentation={maskRevealTransition({ shape: 'iris', originX: 50, originY: 46, ringColor: '#FFE49C' })}
          timing={linearTiming({ durationInFrames: transitions.t5Iris })}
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
