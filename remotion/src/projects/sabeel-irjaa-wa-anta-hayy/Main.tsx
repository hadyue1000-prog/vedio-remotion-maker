import React from 'react';
import { Audio, Sequence, staticFile } from 'remotion';
import { TransitionSeries, linearTiming } from '@remotion/transitions';
import {
  BRAND_THEME,
  SnappyStingOutro,
  StudioSceneTransition,
  TopCornerSignature,
  maskRevealTransition,
  whipPanTransition,
} from '../../shared';
import { SABEEL_IRJAA_CONFIG } from './config';
import { Scene01ProcessionAndLivingHeartbeat } from './scenes/Scene01ProcessionAndLivingHeartbeat';
import { Scene02SealedChapterAndFadingWorld } from './scenes/Scene02SealedChapterAndFadingWorld';
import { Scene03AwakeningHandoffAndTurnBack } from './scenes/Scene03AwakeningHandoffAndTurnBack';
import { Scene04LivingReturnAndShadowMirror } from './scenes/Scene04LivingReturnAndShadowMirror';

const SFX = BRAND_THEME.assets.studioSfx;

interface SfxCue {
  id: string;
  sec: number;
  src: string;
  durationFrames: number;
  volume: number;
}

const SFX_CUES: SfxCue[] = [
  // Scene 1 (0.00s - 6.20s): Frame-0 Janazah Procession Hook + Solemn Gravel Footsteps + Living Heartbeat
  { id: 's1-open-deep', sec: 0.0, src: SFX.impactDeep, durationFrames: 48, volume: 0.17 },
  { id: 's1-open-swoosh', sec: 0.02, src: SFX.swooshShort, durationFrames: 26, volume: 0.12 },
  {
    id: 's1-procession-steps',
    sec: 0.0,
    src: staticFile(SABEEL_IRJAA_CONFIG.foley.processionFootsteps),
    durationFrames: 698, // Spans Scene 1 + Scene 2 uninterrupted procession march (0.00s -> 11.63s)!
    volume: 0.2,
  },
  {
    id: 's1-living-heartbeat',
    sec: 3.65,
    src: staticFile(SABEEL_IRJAA_CONFIG.foley.heartbeatPulse),
    durationFrames: 155,
    volume: 0.24,
  },

  // Transition 1 (6.20s): Whip Pan Left -> Sealed Chapter & Falling Worldly Relics
  { id: 't1-whip-left', sec: 6.1, src: SFX.whipPan, durationFrames: 32, volume: 0.15 },

  // Scene 2 (6.20s - 11.65s): Book Seal Shut (7.38s) + Coins Bouncing Off Shroud Into Dust
  {
    id: 's2-book-coins',
    sec: 6.22,
    src: staticFile(SABEEL_IRJAA_CONFIG.foley.bookSealCoins),
    durationFrames: 332,
    volume: 0.23,
  },
  { id: 's2-seal-soft', sec: 7.36, src: SFX.impactSoft, durationFrames: 34, volume: 0.14 },

  // Transition 2 (11.65s): Clean Slice -> Hand-off & Living Awakening ("طب أنت حي!")
  { id: 't2-slice', sec: 11.56, src: SFX.sliceChop, durationFrames: 30, volume: 0.14 },

  // Scene 3 (11.65s - 16.75s): Heartbeat Shockwave (13.78s) + Dawn Awakening Breeze & Brisk Return Footsteps
  {
    id: 's3-awakening-heartbeat',
    sec: 12.15,
    src: staticFile(SABEEL_IRJAA_CONFIG.foley.heartbeatPulse),
    durationFrames: 190,
    volume: 0.25,
  },
  { id: 's3-shockwave-hit', sec: 13.74, src: SFX.impactHit, durationFrames: 42, volume: 0.17 },
  { id: 's3-book-open-ding', sec: 13.86, src: SFX.ding, durationFrames: 44, volume: 0.13 },
  {
    id: 's3-dawn-breeze',
    sec: 14.7,
    src: staticFile(SABEEL_IRJAA_CONFIG.foley.awakeningBreeze),
    durationFrames: 345,
    volume: 0.2,
  },

  // Transition 3 (16.75s): Diagonal Golden Wipe -> Living Return & Shadow Janazah Mirror
  { id: 't3-dawn-wipe', sec: 16.65, src: SFX.swooshShort, durationFrames: 28, volume: 0.15 },
  { id: 's4-mirror-deep', sec: 17.24, src: SFX.impactSoft, durationFrames: 38, volume: 0.14 },

  // Transition 4 (20.43s): Golden Iris -> 1.25s SnappyStingOutro
  { id: 't4-outro-iris', sec: 20.34, src: SFX.swooshShort, durationFrames: 26, volume: 0.15 },
];

export const SabeelIrjaaWaAntaHayyMain: React.FC = () => {
  const { scenes, transitions, starts, audioSrc, audioDurationFrames, foley, totalDurationInFrames, fps } =
    SABEEL_IRJAA_CONFIG;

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
      {/* 1. Mastered Voiceover (-14.5 LUFS, 0.00s immediate Frame-0 voice onset) */}
      <Sequence from={0} durationInFrames={audioDurationFrames}>
        <Audio src={staticFile(audioSrc)} volume={1.0} />
      </Sequence>

      {/* 2. Subtle Instrument-Free Halal Atmospheric Bed (gently balanced with source vocal resonance) */}
      <Sequence from={0} durationInFrames={totalDurationInFrames}>
        <Audio src={staticFile(foley.atmosphereBed)} volume={0.14} />
      </Sequence>

      {/* 3. Bespoke Narrative Foley & CC0 Studio SFX */}
      {SFX_CUES.map((cue) => (
        <Sequence
          key={cue.id}
          from={Math.max(0, Math.round(cue.sec * fps))}
          durationInFrames={cue.durationFrames}
        >
          <Audio src={cue.src} volume={cue.volume} />
        </Sequence>
      ))}

      {/* 4. 4-Act v7.0 Smooth Biomechanical IK Animated Film (100% Zero Text) + 1.25s SnappyStingOutro */}
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={scenes.s1Frames}>
          <Scene01ProcessionAndLivingHeartbeat />
        </TransitionSeries.Sequence>
        <StudioSceneTransition
          presentation={whipPanTransition({ direction: 'left', accentColor: '#E6C9A8' })}
          timing={linearTiming({ durationInFrames: transitions.t1WhipLeft })}
        />

        <TransitionSeries.Sequence durationInFrames={scenes.s2Frames}>
          <Scene02SealedChapterAndFadingWorld />
        </TransitionSeries.Sequence>
        <StudioSceneTransition
          presentation={maskRevealTransition({ shape: 'diamond', originX: 52, originY: 62, ringColor: '#FFE49C' })}
          timing={linearTiming({ durationInFrames: transitions.t2Slice })}
        />

        <TransitionSeries.Sequence durationInFrames={scenes.s3Frames}>
          <Scene03AwakeningHandoffAndTurnBack />
        </TransitionSeries.Sequence>
        <StudioSceneTransition
          presentation={maskRevealTransition({ shape: 'diagonalWipe', originX: 50, originY: 50, ringColor: '#FFE49C' })}
          timing={linearTiming({ durationInFrames: transitions.t3Wipe })}
        />

        <TransitionSeries.Sequence durationInFrames={scenes.s4Frames}>
          <Scene04LivingReturnAndShadowMirror />
        </TransitionSeries.Sequence>
        <StudioSceneTransition
          presentation={maskRevealTransition({ shape: 'iris', originX: 66, originY: 54, ringColor: '#FFE49C' })}
          timing={linearTiming({ durationInFrames: transitions.t4Iris })}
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
