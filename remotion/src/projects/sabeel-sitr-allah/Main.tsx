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
import { SABEEL_SITR_CONFIG } from './config';
import { Scene01SecretSinAndMercyPause } from './scenes/Scene01SecretSinAndMercyPause';
import { Scene02VeilOfDivineSitr } from './scenes/Scene02VeilOfDivineSitr';
import { Scene03ShynessAndCastingSin } from './scenes/Scene03ShynessAndCastingSin';
import { Scene04EarthTightensAndRefugeOpens } from './scenes/Scene04EarthTightensAndRefugeOpens';
import { Scene05LeavingFilthForDawn } from './scenes/Scene05LeavingFilthForDawn';
import { Scene06ForgivingAndOmnipotentFinale } from './scenes/Scene06ForgivingAndOmnipotentFinale';

const SFX = BRAND_THEME.assets.studioSfx;

interface SfxCue {
  id: string;
  sec: number;
  src: string;
  durationFrames: number;
  volume: number;
}

// Balanced headroom volumes (0.09 - 0.16) using instant reusable `public/sfx/halal/` library!
const SFX_CUES: SfxCue[] = [
  // Act 1 (0.00s - 13.50s): Frame-0 dramatic onset + heartbeat tension + poised beam chime
  { id: 's1-open-deep', sec: 0.0, src: SFX.impactDeep, durationFrames: 24, volume: 0.14 },
  { id: 's1-heartbeat', sec: 1.5, src: staticFile(SABEEL_SITR_CONFIG.foley.heartbeat), durationFrames: 140, volume: 0.14 },
  { id: 's1-poise-soft', sec: 6.2, src: SFX.impactSoft, durationFrames: 20, volume: 0.11 },

  // Transition 1 (13.50s): Whip Down -> Plea & Golden Veil of Sitr
  { id: 't1-whip', sec: 13.42, src: SFX.whipPan, durationFrames: 18, volume: 0.11 },
  { id: 's2-panic-heart', sec: 14.5, src: staticFile(SABEEL_SITR_CONFIG.foley.heartbeat), durationFrames: 120, volume: 0.14 },
  { id: 's2-veil-breeze', sec: 18.2, src: staticFile(SABEEL_SITR_CONFIG.foley.dawnBreeze), durationFrames: 195, volume: 0.14 },
  { id: 's2-veil-ding', sec: 19.8, src: SFX.ding, durationFrames: 28, volume: 0.09 },

  // Transition 2 (26.00s): Diagonal Slice -> Shyness & Casting Off Sin
  { id: 't2-slice', sec: 25.92, src: SFX.sliceChop, durationFrames: 16, volume: 0.11 },
  { id: 's3-cast-soft', sec: 36.8, src: SFX.impactSoft, durationFrames: 20, volume: 0.12 },

  // Transition 3 (42.50s): Glitch Tear -> Closing Canyon Earth
  { id: 't3-glitch', sec: 42.42, src: SFX.glitchTrans, durationFrames: 18, volume: 0.12 },
  { id: 's4-squeeze-storm', sec: 49.0, src: staticFile(SABEEL_SITR_CONFIG.foley.chainsStorm), durationFrames: 185, volume: 0.15 },
  { id: 's4-tawbah-hit', sec: 54.15, src: SFX.impactHit, durationFrames: 24, volume: 0.14 },
  { id: 's4-tawbah-ding', sec: 54.4, src: SFX.ding, durationFrames: 26, volume: 0.10 },

  // Transition 4 (58.50s): Zoom Through -> Stepping Away From Filth
  { id: 't4-zoom', sec: 58.40, src: SFX.zoomThrough, durationFrames: 20, volume: 0.12 },
  { id: 's5-breeze', sec: 59.0, src: staticFile(SABEEL_SITR_CONFIG.foley.dawnBreeze), durationFrames: 190, volume: 0.13 },

  // Transition 5 (68.00s): Stagger Vertical -> Forgiving & Omnipotent Cosmic Finale
  { id: 't5-stagger', sec: 67.92, src: SFX.swooshShort, durationFrames: 16, volume: 0.11 },
  { id: 's6-dawn-gate', sec: 68.2, src: staticFile(SABEEL_SITR_CONFIG.foley.dawnGate), durationFrames: 110, volume: 0.14 },
  { id: 's6-majesty-soft', sec: 74.0, src: SFX.impactSoft, durationFrames: 22, volume: 0.11 },

  // Transition 6 (81.00s): Iris -> SnappyStingOutro
  { id: 't6-iris', sec: 80.90, src: SFX.swooshShort, durationFrames: 16, volume: 0.11 },
];

export const SabeelSitrAllahMain: React.FC = () => {
  const { scenes, transitions, starts, audioSrc, audioDurationFrames, foley, totalDurationInFrames, fps } =
    SABEEL_SITR_CONFIG;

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
        <Audio src={staticFile(foley.atmosphereBed)} volume={0.11} />
      </Sequence>

      {/* 3. Balanced Reusable Halal Foley & Studio SFX */}
      {SFX_CUES.map((cue) => (
        <Sequence
          key={cue.id}
          from={Math.max(0, Math.round(cue.sec * fps))}
          durationInFrames={cue.durationFrames}
        >
          <Audio src={cue.src} volume={cue.volume} />
        </Sequence>
      ))}

      {/* 4. 6-Act v6.2 Fast Pure Visual Cinema Short Film (30fps, 100% Zero Text) + SnappyStingOutro */}
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={scenes.s1Frames}>
          <Scene01SecretSinAndMercyPause />
        </TransitionSeries.Sequence>
        <StudioSceneTransition
          presentation={whipPanTransition({ direction: 'down', accentColor: '#FFE49C' })}
          timing={linearTiming({ durationInFrames: transitions.t1WhipDown })}
        />

        <TransitionSeries.Sequence durationInFrames={scenes.s2Frames}>
          <Scene02VeilOfDivineSitr />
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
          <Scene04EarthTightensAndRefugeOpens />
        </TransitionSeries.Sequence>
        <StudioSceneTransition
          presentation={zoomThroughTransition({ focalX: 50, focalY: 46, glowColor: '#FFE49C' })}
          timing={linearTiming({ durationInFrames: transitions.t4Zoom })}
        />

        <TransitionSeries.Sequence durationInFrames={scenes.s5Frames}>
          <Scene05LeavingFilthForDawn />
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
