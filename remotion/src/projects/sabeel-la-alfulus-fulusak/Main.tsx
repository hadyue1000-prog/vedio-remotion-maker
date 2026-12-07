import React from 'react';
import { Audio, Sequence, staticFile } from 'remotion';
import { TransitionSeries, linearTiming } from '@remotion/transitions';
import {
  BRAND_THEME,
  SnappyStingOutro,
  StudioSceneTransition,
  TopCornerSignature,
  sliceTransition,
  staggerTransition,
  whipPanTransition,
  zoomThroughTransition,
} from '../../shared';
import { SABEEL_FULUSAK_CONFIG } from './config';
import { Scene01WorldlyIllusions } from './scenes/Scene01WorldlyIllusions';
import { Scene02FleetingTraveler } from './scenes/Scene02FleetingTraveler';
import { Scene03CoinsPassToAnother } from './scenes/Scene03CoinsPassToAnother';
import { Scene04EstateDividedByHeirs } from './scenes/Scene04EstateDividedByHeirs';
import { Scene05AwakeningDawn } from './scenes/Scene05AwakeningDawn';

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
 * Sabeel v8.0 100% Halal Foley & Tactile Story SFX Choreography (30fps Native)
 * Carefully balanced headroom (0.08–0.14) so voiceover shines clearly at ~ -14.5 LUFS & True Peak <= -1.5 dBFS.
 */
const SFX_CUES: SfxCue[] = [
  // Act 1 (0.00s–5.20s): Coin drops with gravity bounce, key dissolves, subtle awe resonance
  { id: 's1-coin-drop', sec: 0.72, src: HALAL.coinsWealthDrop, durationFrames: 36, volume: 0.12 },
  { id: 's1-key-dust', sec: 2.05, src: HALAL.stonesDustCrumble, durationFrames: 42, volume: 0.1 },
  { id: 's1-world-punch', sec: 3.05, src: SFX.impactSoft, durationFrames: 18, volume: 0.11 },

  // Transition 1 (5.20s) -> Act 2: Traveler walking through opening archway
  { id: 't1-whip', sec: 5.12, src: SFX.whipPan, durationFrames: 14, volume: 0.09 },
  { id: 's2-arch-open', sec: 5.28, src: HALAL.sanctuaryDawnOpen, durationFrames: 45, volume: 0.1 },
  { id: 's2-breeze', sec: 5.4, src: HALAL.awakeningDawnBreeze, durationFrames: 90, volume: 0.09 },

  // Transition 2 (8.40s) -> Act 3: Coin arcs from Today's pocket to Tomorrow's stranger
  { id: 't2-slice', sec: 8.32, src: SFX.sliceChop, durationFrames: 14, volume: 0.09 },
  { id: 's3-coin-whoosh', sec: 9.55, src: SFX.clothWhoosh, durationFrames: 16, volume: 0.11 },
  { id: 's3-coin-catch', sec: 10.3, src: HALAL.coinsWealthDrop, durationFrames: 26, volume: 0.11 },

  // Transition 3 (12.60s) -> Act 4: Estate sliced & divided by heirs
  { id: 't3-stagger', sec: 12.52, src: SFX.swooshShort, durationFrames: 14, volume: 0.09 },
  { id: 's4-estate-split', sec: 15.25, src: SFX.sliceChop, durationFrames: 16, volume: 0.11 },
  { id: 's4-heirs-impact', sec: 16.65, src: SFX.impactSoft, durationFrames: 18, volume: 0.11 },

  // Transition 4 (18.80s) -> Act 5: Fajr Awakening ("فاصحى كده وفوق")
  { id: 't4-zoom', sec: 18.72, src: SFX.zoomThrough, durationFrames: 16, volume: 0.1 },
  { id: 's5-dawn-breeze', sec: 19.55, src: HALAL.awakeningDawnBreeze, durationFrames: 125, volume: 0.12 },
  { id: 's5-dawn-chime', sec: 19.65, src: SFX.glassChime, durationFrames: 18, volume: 0.09 },
];

export const SabeelLaAlfulusFulusakMain: React.FC = () => {
  const {
    scenes,
    transitions,
    starts,
    audioSrc,
    audioDurationFrames,
    atmosphereBed,
    totalDurationInFrames,
    fps,
  } = SABEEL_FULUSAK_CONFIG;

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
        <Audio src={staticFile(atmosphereBed)} volume={0.07} />
      </Sequence>

      {/* 3. Story-Locked 100% Halal Foley & Studio SFX */}
      {SFX_CUES.map((cue) => (
        <Sequence
          key={cue.id}
          from={Math.max(0, Math.round(cue.sec * fps))}
          durationInFrames={cue.durationFrames}
        >
          <Audio src={cue.src} volume={cue.volume} />
        </Sequence>
      ))}

      {/* 4. 5-Act Sabeel v8.0 Minimalist Cinematic Film (30fps Native) */}
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={scenes.s1Frames}>
          <Scene01WorldlyIllusions />
        </TransitionSeries.Sequence>
        <StudioSceneTransition
          presentation={whipPanTransition({ direction: 'left', accentColor: '#FFE49C' })}
          timing={linearTiming({ durationInFrames: transitions.t1WhipLeft })}
        />

        <TransitionSeries.Sequence durationInFrames={scenes.s2Frames}>
          <Scene02FleetingTraveler />
        </TransitionSeries.Sequence>
        <StudioSceneTransition
          presentation={sliceTransition({ orientation: 'diagonal', accentColor: '#8CB6F0' })}
          timing={linearTiming({ durationInFrames: transitions.t2Slice })}
        />

        <TransitionSeries.Sequence durationInFrames={scenes.s3Frames}>
          <Scene03CoinsPassToAnother />
        </TransitionSeries.Sequence>
        <StudioSceneTransition
          presentation={staggerTransition({ direction: 'vertical', bars: 6, accentColor: '#FFE49C' })}
          timing={linearTiming({ durationInFrames: transitions.t3Stagger })}
        />

        <TransitionSeries.Sequence durationInFrames={scenes.s4Frames}>
          <Scene04EstateDividedByHeirs />
        </TransitionSeries.Sequence>
        <StudioSceneTransition
          presentation={zoomThroughTransition({ focalX: 50, focalY: 50, glowColor: '#FFE49C' })}
          timing={linearTiming({ durationInFrames: transitions.t4Zoom })}
        />

        <TransitionSeries.Sequence durationInFrames={scenes.s5Frames}>
          <Scene05AwakeningDawn />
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
