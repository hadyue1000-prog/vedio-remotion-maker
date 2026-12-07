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
  whipPanTransition,
  zoomThroughTransition,
} from '../../shared';
import { SABEEL_TAHLU_CONFIG } from './config';
import { Scene01SweetnessInBitternessAndSalah } from './scenes/Scene01SweetnessInBitternessAndSalah';
import { Scene02RidaSanctuaryAmidFireAndWrath } from './scenes/Scene02RidaSanctuaryAmidFireAndWrath';
import { Scene03FlourishingSkyBridgeVsRuinedWorld } from './scenes/Scene03FlourishingSkyBridgeVsRuinedWorld';
import { Scene04IntimatePleaOfLove } from './scenes/Scene04IntimatePleaOfLove';
import { Scene05AllAboveDustIsDust } from './scenes/Scene05AllAboveDustIsDust';

const SFX = BRAND_THEME.assets.studioSfx;

interface SfxCue {
  id: string;
  sec: number;
  src: string;
  durationFrames: number;
  volume: number;
}

const SFX_CUES: SfxCue[] = [
  // Scene 1 (0.00s - 6.45s): Thorny Rain Hook -> Mihrab Salah & Sujood
  { id: 's1-open-deep', sec: 0.0, src: SFX.impactDeep, durationFrames: 52, volume: 0.19 },
  { id: 's1-open-swoosh', sec: 0.02, src: SFX.swooshShort, durationFrames: 28, volume: 0.13 },
  {
    id: 's1-rain-wind',
    sec: 0.0,
    src: staticFile(SABEEL_TAHLU_CONFIG.foley.rainThornsWind),
    durationFrames: 175,
    volume: 0.2,
  },
  { id: 's1-mihrab-ding', sec: 2.8, src: SFX.ding, durationFrames: 44, volume: 0.13 },
  { id: 's1-sujood-soft', sec: 5.25, src: SFX.impactSoft, durationFrames: 36, volume: 0.13 },

  // Transition 1 (6.45s): Whip Pan Up -> Sanctuary of Rida
  { id: 't1-whip-up', sec: 6.35, src: SFX.whipPan, durationFrames: 34, volume: 0.17 },

  // Scene 2 (6.45s - 13.10s): "وقفت في موضع رضاه.. تولع الدنيا بقى! وليتك ترضى والأنام غضاب"
  { id: 's2-rida-ding', sec: 6.95, src: SFX.ding, durationFrames: 44, volume: 0.13 },
  { id: 's2-fire-hit', sec: 8.15, src: SFX.impactHit, durationFrames: 42, volume: 0.19 },
  {
    id: 's2-ember-fire-roar',
    sec: 8.12,
    src: staticFile(SABEEL_TAHLU_CONFIG.foley.emberFireRoar),
    durationFrames: 235,
    volume: 0.22,
  },

  // Transition 2 (13.10s): Diagonal Slice -> Flourishing Sky Bridge vs Ruined World
  { id: 't2-slice-d', sec: 13.0, src: SFX.sliceChop, durationFrames: 32, volume: 0.17 },
  { id: 's3-bridge-ding', sec: 14.7, src: SFX.ding, durationFrames: 44, volume: 0.14 },
  {
    id: 's3-world-crumble',
    sec: 17.35,
    src: staticFile(SABEEL_TAHLU_CONFIG.foley.stoneBridgeCrumble),
    durationFrames: 165,
    volume: 0.24,
  },
  { id: 's3-crumble-deep', sec: 17.55, src: SFX.impactDeep, durationFrames: 54, volume: 0.18 },

  // Transition 3 (19.65s): Zoom Through -> Intimate Starlit Plea ("بس تحبني بس!")
  { id: 't3-zoom', sec: 19.55, src: SFX.zoomThrough, durationFrames: 42, volume: 0.16 },
  { id: 's4-kneel-soft', sec: 22.35, src: SFX.impactSoft, durationFrames: 34, volume: 0.12 },
  { id: 's4-wudd-ding', sec: 26.55, src: SFX.ding, durationFrames: 48, volume: 0.16 },

  // Transition 4 (28.65s): Diamond Reveal -> Dawn Desert ("وكل الذي فوق التراب تراب!")
  { id: 't4-diamond', sec: 28.55, src: SFX.swooshShort, durationFrames: 28, volume: 0.16 },
  { id: 's5-chains-snap', sec: 28.85, src: SFX.impactHit, durationFrames: 40, volume: 0.18 },
  {
    id: 's5-sand-dissolve',
    sec: 32.6,
    src: staticFile(SABEEL_TAHLU_CONFIG.foley.desertSandDissolve),
    durationFrames: 310,
    volume: 0.22,
  },
  { id: 's5-turab-soft', sec: 36.6, src: SFX.swooshShort, durationFrames: 30, volume: 0.14 },

  // Transition 5 (38.18s): Golden Iris -> 1.25s SnappyStingOutro
  { id: 't5-outro-iris', sec: 38.1, src: SFX.swooshShort, durationFrames: 26, volume: 0.16 },
];

export const SabeelFalaytakaTahluMain: React.FC = () => {
  const { scenes, transitions, starts, audioSrc, audioDurationFrames, foley, totalDurationInFrames, fps } =
    SABEEL_TAHLU_CONFIG;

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
      {/* 1. Mastered Voiceover (-14.5 LUFS, 0.02s instant Frame-1 onset) */}
      <Sequence from={0} durationInFrames={audioDurationFrames}>
        <Audio src={staticFile(audioSrc)} volume={1.0} />
      </Sequence>

      {/* 2. Subtle Instrument-Free Halal Atmospheric Bed (lowered gently since source audio has warm ambient vocal resonance) */}
      <Sequence from={0} durationInFrames={totalDurationInFrames}>
        <Audio src={staticFile(foley.atmosphereBed)} volume={0.14} />
      </Sequence>

      {/* 3. Bespoke Physical Foley + CC0 Studio SFX */}
      {SFX_CUES.map((cue) => (
        <Sequence
          key={cue.id}
          from={Math.max(0, Math.round(cue.sec * fps))}
          durationInFrames={cue.durationFrames}
        >
          <Audio src={cue.src} volume={cue.volume} />
        </Sequence>
      ))}

      {/* 4. 5-Act v6.1 Expressive Animated Film (100% Zero On-Screen Text) + 1.25s SnappyStingOutro */}
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={scenes.s1Frames}>
          <Scene01SweetnessInBitternessAndSalah />
        </TransitionSeries.Sequence>
        <StudioSceneTransition
          presentation={whipPanTransition({ direction: 'up', accentColor: '#FFE49C' })}
          timing={linearTiming({ durationInFrames: transitions.t1WhipUp })}
        />

        <TransitionSeries.Sequence durationInFrames={scenes.s2Frames}>
          <Scene02RidaSanctuaryAmidFireAndWrath />
        </TransitionSeries.Sequence>
        <StudioSceneTransition
          presentation={sliceTransition({ orientation: 'diagonal', accentColor: '#FFE49C' })}
          timing={linearTiming({ durationInFrames: transitions.t2SliceD })}
        />

        <TransitionSeries.Sequence durationInFrames={scenes.s3Frames}>
          <Scene03FlourishingSkyBridgeVsRuinedWorld />
        </TransitionSeries.Sequence>
        <StudioSceneTransition
          presentation={zoomThroughTransition({ focalX: 52, focalY: 36, glowColor: '#FFE49C' })}
          timing={linearTiming({ durationInFrames: transitions.t3Zoom })}
        />

        <TransitionSeries.Sequence durationInFrames={scenes.s4Frames}>
          <Scene04IntimatePleaOfLove />
        </TransitionSeries.Sequence>
        <StudioSceneTransition
          presentation={maskRevealTransition({ shape: 'diamond', originX: 52, originY: 64, ringColor: '#FFE49C' })}
          timing={linearTiming({ durationInFrames: transitions.t4Diamond })}
        />

        <TransitionSeries.Sequence durationInFrames={scenes.s5Frames}>
          <Scene05AllAboveDustIsDust />
        </TransitionSeries.Sequence>
        <StudioSceneTransition
          presentation={maskRevealTransition({ shape: 'iris', originX: 47, originY: 42, ringColor: '#FFE49C' })}
          timing={linearTiming({ durationInFrames: transitions.t5Iris })}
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
