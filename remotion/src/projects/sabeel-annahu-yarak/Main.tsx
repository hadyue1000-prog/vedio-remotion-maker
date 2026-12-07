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
import { SABEEL_ANNAHU_YARAK_CONFIG } from './config';
import { Scene01SageAdmonition } from './scenes/Scene01SageAdmonition';
import { Scene02LockedRoomIllusion } from './scenes/Scene02LockedRoomIllusion';
import { Scene03BlindDomeVerdict } from './scenes/Scene03BlindDomeVerdict';
import { Scene04TruthRevealedHorizon } from './scenes/Scene04TruthRevealedHorizon';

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
 * Sabeel v9.0 100% Instrument-Free Halal Foley & Cinema SFX Choreography (30fps Native)
 * Strictly NO musical instruments and NO `ding.wav`.
 */
const SFX_CUES: SfxCue[] = [
  // Scene 1 (0.00s–8.50s): Stone Sanctuary Dialogue -> Zenith Beam -> Heavy Audacity Weight Drop!
  { id: 's1-seeker-step-cloth', sec: 0.15, src: SFX.clothWhoosh, durationFrames: 16, volume: 0.075 },
  { id: 's1-beam-open-breeze', sec: 1.65, src: HALAL.awakeningDawnBreeze, durationFrames: 75, volume: 0.07 },
  { id: 's1-weight-drop-whoosh', sec: 5.7, src: SFX.swooshShort, durationFrames: 12, volume: 0.09 },
  { id: 's1-weight-impact-thud', sec: 6.1, src: HALAL.dullHeavyThud, durationFrames: 24, volume: 0.14 },
  { id: 's1-weight-stones-crack', sec: 6.12, src: HALAL.stonesDustCrumble, durationFrames: 26, volume: 0.1 },

  // Transition 1 (8.50s) -> Scene 2: Locked Bedroom Door + Night Rain + Glass Roof + "مصيبة سودا!"
  { id: 't1-slice', sec: 8.42, src: SFX.sliceChop, durationFrames: 14, volume: 0.085 },
  { id: 's2-door-lock-close', sec: 8.65, src: HALAL.doorCloseWood, durationFrames: 18, volume: 0.095 },
  { id: 's2-deadbolt-click', sec: 8.92, src: SFX.switchClick, durationFrames: 10, volume: 0.11 },
  { id: 's2-night-rain-amb', sec: 9.0, src: HALAL.rainWindowGlass, durationFrames: 95, volume: 0.045 },
  { id: 's2-phone-glow', sec: 9.75, src: SFX.phoneScroll, durationFrames: 16, volume: 0.065 },
  { id: 's2-glass-roof-reveal', sec: 10.4, src: HALAL.sanctuaryDawnOpen, durationFrames: 42, volume: 0.075 },
  { id: 's2-calamity-impact', sec: 12.05, src: SFX.impactDeep, durationFrames: 24, volume: 0.135 },
  { id: 's2-dismiss-cloth', sec: 13.75, src: SFX.clothWhoosh, durationFrames: 14, volume: 0.075 },

  // Transition 2 (16.00s) -> Scene 3: 2.5D Obsidian Hall + Blind Dome Closing + Cord SNAP & SHATTER!
  { id: 't2-whip', sec: 15.92, src: SFX.whipPan, durationFrames: 14, volume: 0.085 },
  { id: 's3-shutter-close', sec: 17.65, src: HALAL.slammingGatesEcho, durationFrames: 36, volume: 0.075 },
  { id: 's3-tether-heartbeat', sec: 19.05, src: HALAL.heartbeatLivingPulse, durationFrames: 34, volume: 0.095 },
  { id: 's3-verdict-shatter', sec: 20.32, src: HALAL.vortexChainsShatter, durationFrames: 32, volume: 0.13 },
  { id: 's3-shards-land', sec: 20.88, src: HALAL.stonesDustCrumble, durationFrames: 24, volume: 0.095 },

  // Transition 3 (22.00s) -> Scene 4: Dual-Verdict Arch + Box Dissolve + 2.5D Horizon Walk Away
  { id: 't3-zoom', sec: 21.92, src: SFX.zoomThrough, durationFrames: 14, volume: 0.085 },
  { id: 's4-box-dissolve-hit', sec: 26.24, src: SFX.impactSoft, durationFrames: 20, volume: 0.115 },
  { id: 's4-box-dust-fall', sec: 26.3, src: HALAL.stonesDustCrumble, durationFrames: 24, volume: 0.085 },
  { id: 's4-horizon-breeze', sec: 26.55, src: HALAL.awakeningDawnBreeze, durationFrames: 55, volume: 0.075 },
];

export const SabeelAnnahuYarakMain: React.FC = () => {
  const {
    scenes,
    transitions,
    starts,
    audioSrc,
    audioDurationFrames,
    atmosphereBed,
    totalDurationInFrames,
    fps,
  } = SABEEL_ANNAHU_YARAK_CONFIG;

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
      {/* 1. Mastered Narrative Voiceover (-14.5 LUFS, onset at frame 1 = 0.03s) */}
      <Sequence from={0} durationInFrames={audioDurationFrames}>
        <Audio src={staticFile(audioSrc)} volume={0.96} />
      </Sequence>

      {/* 2. Subtle 100% Instrument-Free Halal Atmospheric Bed (with dramatic silence drops at 5.65s, 20.25s, 26.18s) */}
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

      {/* 4. 4-Act Pure Visual Sabeel v9.0 Film (30fps Native, 100% ZERO On-Screen Text!) */}
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={scenes.s1Frames}>
          <Scene01SageAdmonition />
        </TransitionSeries.Sequence>
        <StudioSceneTransition
          presentation={sliceTransition({ orientation: 'diagonal', accentColor: '#FFE49C' })}
          timing={linearTiming({ durationInFrames: transitions.t1SliceDiag })}
        />

        <TransitionSeries.Sequence durationInFrames={scenes.s2Frames}>
          <Scene02LockedRoomIllusion />
        </TransitionSeries.Sequence>
        <StudioSceneTransition
          presentation={whipPanTransition({ direction: 'left', accentColor: '#FF6B63' })}
          timing={linearTiming({ durationInFrames: transitions.t2WhipLeft })}
        />

        <TransitionSeries.Sequence durationInFrames={scenes.s3Frames}>
          <Scene03BlindDomeVerdict />
        </TransitionSeries.Sequence>
        <StudioSceneTransition
          presentation={zoomThroughTransition({ focalX: 50, focalY: 50, glowColor: '#FFE49C' })}
          timing={linearTiming({ durationInFrames: transitions.t3ZoomHorizon })}
        />

        <TransitionSeries.Sequence durationInFrames={scenes.s4Frames}>
          <Scene04TruthRevealedHorizon />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      {/* 5. Fast 1.00s (30f) Overlapping Overlay Outro with Unclipped Golden Glow & Silky Halal logoSilkBloom */}
      <Sequence from={starts.outro} durationInFrames={scenes.outroFrames}>
        <SnappyStingOutro mode="overlay" soundVolume={0.34} />
      </Sequence>

      {/* 6. Clean Top-Right Sabeel Watermark Emblem */}
      <TopCornerSignature top={136} outroStartFrame={starts.outro} />
    </div>
  );
};
