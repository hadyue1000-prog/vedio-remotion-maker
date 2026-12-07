import React from 'react';
import { Audio, Sequence, staticFile } from 'remotion';
import { TransitionSeries, linearTiming } from '@remotion/transitions';
import {
  BRAND_THEME,
  DuckedAtmosphereBed,
  FadedSfxTrack,
  SnappyStingOutro,
  StudioSceneTransition,
  TopCornerSignature,
  dipToEspressoTransition,
  rtlForwardSlideTransition,
  type StudioSfxCue,
} from '../../shared';
import {
  SABEEL_ANNAHU_YARAK_V10_CONFIG,
  getSabeelAnnahuYarakV10RmsAtTime,
} from './config';
import { Scene01CounselCourtyard } from './scenes/Scene01CounselCourtyard';
import { Scene02LockedNightRoom } from './scenes/Scene02LockedNightRoom';
import { Scene03VeilOfDelusion } from './scenes/Scene03VeilOfDelusion';
import { Scene04ScalesAndAwakening } from './scenes/Scene04ScalesAndAwakening';

const HALAL = BRAND_THEME.assets.halalFoley;
const SFX = BRAND_THEME.assets.studioSfx;

/**
 * 100% Instrument-Free Halal Micro-Foley & Organic Ambience
 * Every cue passes through `<FadedSfxTrack />` (click-free raised-cosine fades + voice sidechain ducking).
 * Strictly ZERO musical instruments and ZERO `ding.wav`.
 */
const SFX_CUES: readonly StudioSfxCue[] = [
  // Scene 1: Soft sanctuary breeze on Frame 0 + water droplet ripple on «يراك» (3.28s) + stone crack on «أمرٍ عظيم» (5.80s)
  {
    id: 's1-open-breeze',
    sec: 0.02,
    src: HALAL.awakeningDawnBreeze,
    durationFrames: 75,
    volume: 0.055,
    fadeInFrames: 5,
    fadeOutFrames: 16,
    duckStrength: 0.4,
  },
  {
    id: 's1-basin-drop',
    sec: 3.26,
    src: SFX.waterDrop,
    durationFrames: 26,
    volume: 0.085,
    fadeInFrames: 2,
    fadeOutFrames: 8,
    duckStrength: 0.25,
  },
  {
    id: 's1-verdict-thud',
    sec: 5.78,
    src: HALAL.dullHeavyThud,
    durationFrames: 38,
    volume: 0.13,
    fadeInFrames: 2,
    fadeOutFrames: 10,
    duckStrength: 0.22,
  },
  {
    id: 's1-stone-crack',
    sec: 5.84,
    src: HALAL.stonesDustCrumble,
    durationFrames: 42,
    volume: 0.075,
    fadeInFrames: 3,
    fadeOutFrames: 12,
    duckStrength: 0.35,
  },
  // Scene 2: Locked bedroom door close (8.60s) + subtle clock ticking & night rain window + phone drop & shock (11.75s)
  {
    id: 's2-door-lock',
    sec: 8.62,
    src: HALAL.doorCloseWood,
    durationFrames: 34,
    volume: 0.14,
    fadeInFrames: 2,
    fadeOutFrames: 9,
    duckStrength: 0.2,
  },
  {
    id: 's2-clock-tick-bed',
    sec: 8.85,
    src: HALAL.clockTickingSteady,
    durationFrames: 185,
    volume: 0.028,
    fadeInFrames: 12,
    fadeOutFrames: 18,
    duckStrength: 0.45,
  },
  {
    id: 's2-rain-glass',
    sec: 8.75,
    src: HALAL.rainWindowGlass,
    durationFrames: 210,
    volume: 0.022,
    fadeInFrames: 14,
    fadeOutFrames: 20,
    duckStrength: 0.48,
  },
  {
    id: 's2-phone-shock',
    sec: 11.74,
    src: HALAL.dullHeavyThud,
    durationFrames: 36,
    volume: 0.145,
    fadeInFrames: 2,
    fadeOutFrames: 10,
    duckStrength: 0.18,
  },
  {
    id: 's2-phone-table-hit',
    sec: 12.14,
    src: SFX.impactSoft,
    durationFrames: 22,
    volume: 0.075,
    fadeInFrames: 2,
    fadeOutFrames: 7,
    duckStrength: 0.3,
  },
  // Scene 3: Cloth veil drawing shut (16.35s) + heartbeat suspense in silence (19.35s) + heavy basalt drop on «فقد كفرت» (20.30s)
  {
    id: 's3-veil-cloth',
    sec: 16.32,
    src: SFX.clothWhoosh,
    durationFrames: 42,
    volume: 0.085,
    fadeInFrames: 5,
    fadeOutFrames: 12,
    duckStrength: 0.35,
  },
  {
    id: 's3-silence-heartbeat',
    sec: 19.32,
    src: HALAL.heartbeatLivingPulse,
    durationFrames: 36,
    volume: 0.105,
    fadeInFrames: 4,
    fadeOutFrames: 8,
    duckStrength: 0.2,
  },
  {
    id: 's3-kufr-impact',
    sec: 20.28,
    src: HALAL.slammingGatesEcho,
    durationFrames: 54,
    volume: 0.125,
    fadeInFrames: 2,
    fadeOutFrames: 16,
    duckStrength: 0.28,
  },
  {
    id: 's3-kufr-crumble',
    sec: 20.34,
    src: HALAL.stonesDustCrumble,
    durationFrames: 48,
    volume: 0.08,
    fadeInFrames: 3,
    fadeOutFrames: 14,
    duckStrength: 0.34,
  },
  // Scene 4: RTL forward slide cloth breath (22.02s) + illusion dissolving to dust (26.22s) + serene dawn open (26.40s)
  {
    id: 's4-rtl-slide',
    sec: 22.02,
    src: SFX.clothWhoosh,
    durationFrames: 24,
    volume: 0.065,
    fadeInFrames: 3,
    fadeOutFrames: 8,
    duckStrength: 0.28,
  },
  {
    id: 's4-illusion-dust',
    sec: 26.22,
    src: HALAL.stonesDustCrumble,
    durationFrames: 44,
    volume: 0.072,
    fadeInFrames: 3,
    fadeOutFrames: 14,
    duckStrength: 0.35,
  },
  {
    id: 's4-dawn-open',
    sec: 26.42,
    src: HALAL.sanctuaryDawnOpen,
    durationFrames: 62,
    volume: 0.062,
    fadeInFrames: 8,
    fadeOutFrames: 18,
    duckStrength: 0.4,
  },
];

export const SabeelAnnahuYarakV10Main: React.FC = () => {
  const {
    audioSrc,
    audioDurationFrames,
    atmosphereBed,
    starts,
    scenes,
    transitions,
    totalDurationInFrames,
  } = SABEEL_ANNAHU_YARAK_V10_CONFIG;

  return (
    <div
      dir="rtl"
      lang="ar"
      style={{
        width: '100%',
        height: '100%',
        backgroundColor: BRAND_THEME.colors.backgroundDark,
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* 1. Primary Voiceover (two-pass EBU R128 mastered, voice polish --clean, Frame-1 0.03s onset!) */}
      <Sequence from={0} durationInFrames={audioDurationFrames}>
        <Audio src={staticFile(audioSrc)} volume={0.96} />
      </Sequence>

      {/* 2. Voice-Ducked 100% Halal Atmospheric Bed (mood=awe, mono-safe sub-bass, click-free raised-cosine drops) */}
      <DuckedAtmosphereBed
        src={atmosphereBed}
        durationInFrames={totalDurationInFrames}
        baseVolume={0.044}
        getRms={getSabeelAnnahuYarakV10RmsAtTime}
        duckStrength={0.4}
      />

      {/* 3. Click-Free Beat-Synced Halal Micro-Foley */}
      <FadedSfxTrack cues={SFX_CUES} getRms={getSabeelAnnahuYarakV10RmsAtTime} />

      {/* 4. Visual Scenes — Disciplined Hard Cut + 2 fast single-mount v10 transitions (ZERO blur!) */}
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={scenes.s1Frames}>
          <Scene01CounselCourtyard />
        </TransitionSeries.Sequence>

        {/* Clean Hard Cut (0f) right inside 7.97s..9.03s breath valley -> Contemporary Night Room! */}
        <TransitionSeries.Sequence durationInFrames={scenes.s2Frames}>
          <Scene02LockedNightRoom />
        </TransitionSeries.Sequence>

        <StudioSceneTransition
          presentation={dipToEspressoTransition({ color: '#090706' })}
          timing={linearTiming({ durationInFrames: transitions.s2ToS3Dip })}
        />

        <TransitionSeries.Sequence durationInFrames={scenes.s3Frames}>
          <Scene03VeilOfDelusion />
        </TransitionSeries.Sequence>

        <StudioSceneTransition
          presentation={rtlForwardSlideTransition({ accentColor: 'rgba(255, 224, 152, 0.45)' })}
          timing={linearTiming({ durationInFrames: transitions.s3ToS4RtlSlide })}
        />

        <TransitionSeries.Sequence durationInFrames={scenes.s4Frames}>
          <Scene04ScalesAndAwakening />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      {/* 5. Retention-Friendly v10 Luminous-Float Outro nestled in calm upper negative space (y=33%, RTL glint!) */}
      <Sequence from={starts.outro} durationInFrames={scenes.outroFrames}>
        <SnappyStingOutro
          mode="luminous-float"
          anchorYPercent={33}
          logoScale={0.96}
          soundVolume={0.3}
        />
      </Sequence>

      {/* 6. Calibrated Arabic RTL Top-Right Channel Watermark (top=188, progress thread fills Right -> Left!) */}
      <TopCornerSignature outroStartFrame={starts.outro} />
    </div>
  );
};
