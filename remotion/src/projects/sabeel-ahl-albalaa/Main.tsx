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
import { SABEEL_AHL_ALBALAA_CONFIG } from './config';
import { Scene01MercyPouredOnAfflicted } from './scenes/Scene01MercyPouredOnAfflicted';
import { Scene02NeverTwoTorments } from './scenes/Scene02NeverTwoTorments';
import { Scene03MahsharGazeUponJannah } from './scenes/Scene03MahsharGazeUponJannah';
import { Scene04RegretAndShearsWish } from './scenes/Scene04RegretAndShearsWish';
import { Scene05WorldlySnipsToLight } from './scenes/Scene05WorldlySnipsToLight';
import { Scene06FeltEternalReward } from './scenes/Scene06FeltEternalReward';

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
 * Carefully balanced headroom (0.08–0.13) so mastered voiceover shines clearly at ~ -14.5 LUFS & True Peak <= -1.5 dBFS.
 */
const SFX_CUES: SfxCue[] = [
  // Scene 1 (0.00s–10.40s): Weary footsteps -> Abundant cascade of Golden Mercy ("فيصب الله عليهم الرحمات صباً")
  { id: 's1-mercy-open', sec: 5.08, src: HALAL.sanctuaryDawnOpen, durationFrames: 54, volume: 0.11 },
  { id: 's1-mercy-pour', sec: 5.35, src: HALAL.waterPouringStream, durationFrames: 110, volume: 0.1 },
  { id: 's1-mercy-breeze', sec: 6.4, src: HALAL.awakeningDawnBreeze, durationFrames: 95, volume: 0.09 },

  // Transition 1 (10.40s) -> Scene 2: Divine Oath & Second Torment Shattered on Aegis Dome
  { id: 't1-whip', sec: 10.32, src: SFX.whipPan, durationFrames: 14, volume: 0.09 },
  { id: 's2-shield-shatter', sec: 12.2, src: HALAL.vortexChainsShatter, durationFrames: 42, volume: 0.11 },
  { id: 's2-tear-drop', sec: 18.3, src: SFX.waterDrop, durationFrames: 22, volume: 0.11 },
  { id: 's2-lotus-chime', sec: 18.48, src: SFX.glassChime, durationFrames: 24, volume: 0.09 },

  // Transition 2 (21.00s) -> Scene 3: Gates of Jannah Open & Ahl Al-Mahshar Gaze in Wonder
  { id: 't2-slice', sec: 20.92, src: SFX.sliceChop, durationFrames: 14, volume: 0.09 },
  { id: 's3-jannah-gate', sec: 21.1, src: HALAL.sanctuaryDawnOpen, durationFrames: 55, volume: 0.11 },
  { id: 's3-jannah-breeze', sec: 22.0, src: HALAL.dawnBirdsAwakening, durationFrames: 105, volume: 0.08 },
  { id: 's3-medallion-reveal', sec: 31.05, src: SFX.swooshShort, durationFrames: 16, volume: 0.09 },

  // Transition 3 (35.10s) -> Scene 4: Regret of Mahshar & Symbolic Shears ("قرضتنا بالمقاريض")
  { id: 't3-whip', sec: 35.02, src: SFX.whipPan, durationFrames: 14, volume: 0.09 },
  { id: 's4-yarabb-impact', sec: 38.58, src: SFX.impactSoft, durationFrames: 20, volume: 0.11 },
  { id: 's4-snip-1', sec: 40.05, src: SFX.sliceChop, durationFrames: 14, volume: 0.1 },
  { id: 's4-snip-2', sec: 42.3, src: SFX.sliceChop, durationFrames: 14, volume: 0.1 },
  { id: 's4-station-glow', sec: 43.85, src: SFX.glassChime, durationFrames: 24, volume: 0.09 },

  // Transition 4 (46.80s) -> Scene 5: Worldly Snips Transmuted into Light
  { id: 't4-stagger', sec: 46.72, src: SFX.swooshShort, durationFrames: 14, volume: 0.09 },
  { id: 's5-snip-a', sec: 48.15, src: SFX.switchClick, durationFrames: 12, volume: 0.09 },
  { id: 's5-snip-b', sec: 49.1, src: SFX.switchClick, durationFrames: 12, volume: 0.09 },
  { id: 's5-snip-c', sec: 50.05, src: SFX.switchClick, durationFrames: 12, volume: 0.09 },
  { id: 's5-vista-open', sec: 51.4, src: HALAL.sanctuaryDawnOpen, durationFrames: 48, volume: 0.1 },

  // Transition 5 (54.30s) -> Scene 6: Fleeting Moment Dissolves into Felt Eternal Reward ("أصل الثواب بيتحس!")
  { id: 't5-zoom', sec: 54.22, src: SFX.zoomThrough, durationFrames: 16, volume: 0.1 },
  { id: 's6-moment-tick', sec: 54.6, src: HALAL.clockTickingSteady, durationFrames: 64, volume: 0.09 },
  { id: 's6-dawn-breeze', sec: 57.1, src: HALAL.awakeningDawnBreeze, durationFrames: 120, volume: 0.1 },
  { id: 's6-felt-heartbeat', sec: 58.15, src: HALAL.heartbeatLivingPulse, durationFrames: 95, volume: 0.12 },
];

export const SabeelAhlAlbalaaMain: React.FC = () => {
  const {
    scenes,
    transitions,
    starts,
    audioSrc,
    audioDurationFrames,
    atmosphereBed,
    totalDurationInFrames,
    fps,
  } = SABEEL_AHL_ALBALAA_CONFIG;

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
        <Audio src={staticFile(atmosphereBed)} volume={0.055} />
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

      {/* 4. 6-Act Pure Visual Expressive Sabeel v8.0 Film (30fps Native, 100% ZERO Written Text) */}
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={scenes.s1Frames}>
          <Scene01MercyPouredOnAfflicted />
        </TransitionSeries.Sequence>
        <StudioSceneTransition
          presentation={whipPanTransition({ direction: 'left', accentColor: '#FFE49C' })}
          timing={linearTiming({ durationInFrames: transitions.t1WhipLeft })}
        />

        <TransitionSeries.Sequence durationInFrames={scenes.s2Frames}>
          <Scene02NeverTwoTorments />
        </TransitionSeries.Sequence>
        <StudioSceneTransition
          presentation={sliceTransition({ orientation: 'diagonal', accentColor: '#FFE49C' })}
          timing={linearTiming({ durationInFrames: transitions.t2Slice })}
        />

        <TransitionSeries.Sequence durationInFrames={scenes.s3Frames}>
          <Scene03MahsharGazeUponJannah />
        </TransitionSeries.Sequence>
        <StudioSceneTransition
          presentation={whipPanTransition({ direction: 'right', accentColor: '#8CB6F0' })}
          timing={linearTiming({ durationInFrames: transitions.t3WhipRight })}
        />

        <TransitionSeries.Sequence durationInFrames={scenes.s4Frames}>
          <Scene04RegretAndShearsWish />
        </TransitionSeries.Sequence>
        <StudioSceneTransition
          presentation={staggerTransition({ direction: 'vertical', bars: 6, accentColor: '#FFE49C' })}
          timing={linearTiming({ durationInFrames: transitions.t4Stagger })}
        />

        <TransitionSeries.Sequence durationInFrames={scenes.s5Frames}>
          <Scene05WorldlySnipsToLight />
        </TransitionSeries.Sequence>
        <StudioSceneTransition
          presentation={zoomThroughTransition({ focalX: 50, focalY: 46, glowColor: '#FFE49C' })}
          timing={linearTiming({ durationInFrames: transitions.t5ZoomDawn })}
        />

        <TransitionSeries.Sequence durationInFrames={scenes.s6Frames}>
          <Scene06FeltEternalReward />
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
