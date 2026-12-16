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
  dayToNightTransition,
  lookAndRevealTransition,
  pageFlipTransition,
  shadowRevealTransition,
  speedRampTransition,
  type StudioSfxCue,
} from '../../shared';
import {
  SABEEL_HUKM_ALMUSIQA_V10_CONFIG,
  getSabeelHukmAlmusiqaV10RmsAtTime,
} from './config';
import { Scene01TheQuestionScale } from './scenes/Scene01TheQuestionScale';
import { Scene02FourForbiddenGates } from './scenes/Scene02FourForbiddenGates';
import { Scene03NightOfHeedlessness } from './scenes/Scene03NightOfHeedlessness';
import { Scene04BleakDawnOfRuin } from './scenes/Scene04BleakDawnOfRuin';
import { Scene05HallOfScholarship } from './scenes/Scene05HallOfScholarship';
import { Scene06TheSolidDuffDistinction } from './scenes/Scene06TheSolidDuffDistinction';
import { Scene07MosqueFellowshipAndUns } from './scenes/Scene07MosqueFellowshipAndUns';

const HALAL = BRAND_THEME.assets.halalFoley;
const SFX = BRAND_THEME.assets.studioSfx;

/**
 * 100% Instrument-Free Halal Micro-Foley & Transition Sound Design (`<FadedSfxTrack />`)
 * Strictly ZERO musical instruments and ZERO `ding.wav`.
 * Lightly mixed with sidechain voice-ducking so Sheikh Samir's live mosque voiceover & warm audience
 * reactions shine clearly without acoustic clutter.
 */
const SFX_CUES: readonly StudioSfxCue[] = [
  // Scene 1: Soft opening breeze + decisive scale settle on «حرام» (2.97s)
  {
    id: 's1-open-breeze',
    sec: 0.02,
    src: HALAL.awakeningDawnBreeze,
    durationFrames: 56,
    volume: 0.042,
    fadeInFrames: 5,
    fadeOutFrames: 14,
    duckStrength: 0.42,
  },
  {
    id: 's1-verdict-settle',
    sec: 2.95,
    src: SFX.impactSoft,
    durationFrames: 26,
    volume: 0.085,
    fadeInFrames: 2,
    fadeOutFrames: 9,
    duckStrength: 0.25,
  },
  // Transition 22 — Shadow Reveal (4.60s) -> Scene 2 Four Forbidden Alcoves
  {
    id: 't12-shadow-veil',
    sec: 4.56,
    src: SFX.clothWhoosh,
    durationFrames: 28,
    volume: 0.068,
    fadeInFrames: 3,
    fadeOutFrames: 9,
    duckStrength: 0.34,
  },
  {
    id: 's2-maazif-thud',
    sec: 10.32,
    src: HALAL.dullHeavyThud,
    durationFrames: 38,
    volume: 0.115,
    fadeInFrames: 2,
    fadeOutFrames: 12,
    duckStrength: 0.24,
  },
  // Transition 28 — Speed Ramp (11.80s) -> Scene 3 Nocturnal Storm Colonnade
  {
    id: 't23-speed-ramp',
    sec: 11.72,
    src: SFX.shortRiser,
    durationFrames: 24,
    volume: 0.065,
    fadeInFrames: 3,
    fadeOutFrames: 8,
    duckStrength: 0.32,
  },
  {
    id: 's3-night-rain',
    sec: 12.1,
    src: HALAL.rainWindowGlass,
    durationFrames: 195,
    volume: 0.024,
    fadeInFrames: 14,
    fadeOutFrames: 18,
    duckStrength: 0.5,
  },
  {
    id: 's3-eaves-pulse-1',
    sec: 15.8,
    src: HALAL.dullHeavyThud,
    durationFrames: 34,
    volume: 0.1,
    fadeInFrames: 2,
    fadeOutFrames: 10,
    duckStrength: 0.26,
  },
  // Scene 4 (Clean Hard Cut @ 19.00s): Bleak Dawn Monolith Crack & Shatter
  {
    id: 's4-crack-start',
    sec: 19.35,
    src: HALAL.stonesDustCrumble,
    durationFrames: 42,
    volume: 0.068,
    fadeInFrames: 4,
    fadeOutFrames: 12,
    duckStrength: 0.36,
  },
  {
    id: 's4-shatter-impact',
    sec: 21.08,
    src: HALAL.dullHeavyThud,
    durationFrames: 40,
    volume: 0.125,
    fadeInFrames: 2,
    fadeOutFrames: 12,
    duckStrength: 0.22,
  },
  {
    id: 's4-rubble-bounce',
    sec: 21.65,
    src: HALAL.stonesDustCrumble,
    durationFrames: 46,
    volume: 0.075,
    fadeInFrames: 3,
    fadeOutFrames: 14,
    duckStrength: 0.34,
  },
  // Transition 17 — Day to Night (nightToDay @ 23.20s) -> Scene 5 Classical Scholarly Library
  {
    id: 't45-dawn-open',
    sec: 23.16,
    src: HALAL.sanctuaryDawnOpen,
    durationFrames: 64,
    volume: 0.056,
    fadeInFrames: 8,
    fadeOutFrames: 18,
    duckStrength: 0.42,
  },
  {
    id: 's5-page-rustle',
    sec: 24.15,
    src: SFX.clothWhoosh,
    durationFrames: 24,
    volume: 0.048,
    fadeInFrames: 3,
    fadeOutFrames: 8,
    duckStrength: 0.4,
  },
  // Transition 27 — Page Flip RTL (30.20s) -> Scene 6 Solid Duff Distinction
  {
    id: 't56-page-flip',
    sec: 30.16,
    src: SFX.clothWhoosh,
    durationFrames: 26,
    volume: 0.066,
    fadeInFrames: 3,
    fadeOutFrames: 9,
    duckStrength: 0.32,
  },
  {
    id: 's6-jingles-drop',
    sec: 37.38,
    src: SFX.impactSoft,
    durationFrames: 24,
    volume: 0.072,
    fadeInFrames: 2,
    fadeOutFrames: 8,
    duckStrength: 0.3,
  },
  {
    id: 's6-solid-rim-trace',
    sec: 39.25,
    src: HALAL.awakeningDawnBreeze,
    durationFrames: 42,
    volume: 0.045,
    fadeInFrames: 6,
    fadeOutFrames: 14,
    duckStrength: 0.42,
  },
  // Transition 05 — Look & Reveal (41.20s) -> Scene 7 Mosque Fellowship & Uns
  {
    id: 't67-look-turn',
    sec: 41.16,
    src: SFX.clothWhoosh,
    durationFrames: 24,
    volume: 0.055,
    fadeInFrames: 3,
    fadeOutFrames: 8,
    duckStrength: 0.36,
  },
  {
    id: 's7-phone-tap-quiet',
    sec: 43.1,
    src: SFX.click,
    durationFrames: 16,
    volume: 0.058,
    fadeInFrames: 1,
    fadeOutFrames: 6,
    duckStrength: 0.32,
  },
  {
    id: 's7-uns-warm-bloom',
    sec: 48.0,
    src: HALAL.awakeningDawnBreeze,
    durationFrames: 64,
    volume: 0.042,
    fadeInFrames: 8,
    fadeOutFrames: 18,
    duckStrength: 0.48,
  },
];

export const SabeelHukmAlmusiqaV10Main: React.FC = () => {
  const {
    audioSrc,
    audioDurationFrames,
    atmosphereBed,
    starts,
    scenes,
    transitions,
    totalDurationInFrames,
  } = SABEEL_HUKM_ALMUSIQA_V10_CONFIG;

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
      {/* 1. Primary Voiceover (EBU R128 two-pass mastered -14.5 LUFS, --clean voice polish) */}
      <Sequence from={0} durationInFrames={audioDurationFrames}>
        <Audio src={staticFile(audioSrc)} volume={0.96} />
      </Sequence>

      {/* 2. Subtle Voice-Ducked 100% Halal Warm Atmospheric Bed (mono-safe sub-bass, zero clicks) */}
      <DuckedAtmosphereBed
        src={atmosphereBed}
        durationInFrames={totalDurationInFrames}
        baseVolume={0.026}
        getRms={getSabeelHukmAlmusiqaV10RmsAtTime}
        duckStrength={0.46}
      />

      {/* 3. Click-Free Beat-Synced Halal Foley */}
      <FadedSfxTrack cues={SFX_CUES} getRms={getSabeelHukmAlmusiqaV10RmsAtTime} />

      {/* 4. 7 Expressive Visual Scenes with 100% Code-Built Architectural Backdrops & Official Transitions (01–30) */}
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={scenes.s1Frames}>
          <Scene01TheQuestionScale />
        </TransitionSeries.Sequence>

        {/* 22 — Shadow Reveal (subtle, 14f, RTL): diagonal shadow sweeping into the Prophetic warning */}
        <StudioSceneTransition
          presentation={shadowRevealTransition({
            direction: 'rtl',
            shadowColor: '#0A0809',
            rimLightColor: '#D4A46A',
          })}
          timing={linearTiming({ durationInFrames: transitions.s1ToS2Shadow })}
        />

        <TransitionSeries.Sequence durationInFrames={scenes.s2Frames}>
          <Scene02FourForbiddenGates />
        </TransitionSeries.Sequence>

        {/* 28 — Speed Ramp (dynamic, 12f): single dramatic plunge into the nocturnal storm courtyard */}
        <StudioSceneTransition
          presentation={speedRampTransition({
            intensity: 0.92,
            focalX: 48,
            focalY: 50,
            accentColor: '#D9733C',
          })}
          timing={linearTiming({ durationInFrames: transitions.s2ToS3SpeedRamp })}
        />

        <TransitionSeries.Sequence durationInFrames={scenes.s3Frames}>
          <Scene03NightOfHeedlessness />
        </TransitionSeries.Sequence>

        {/* Clean Hard Cut (0f) at exact silence breath (19.00s) — stark jump from noisy night to dead-silent dawn! */}
        <TransitionSeries.Sequence durationInFrames={scenes.s4Frames}>
          <Scene04BleakDawnOfRuin />
        </TransitionSeries.Sequence>

        {/* 17 — Day to Night (subtle, 18f, nightToDay): golden morning breaking into Islamic scholarship */}
        <StudioSceneTransition
          presentation={dayToNightTransition({
            mode: 'nightToDay',
            showCelestialArc: true,
          })}
          timing={linearTiming({ durationInFrames: transitions.s4ToS5Dawn })}
        />

        <TransitionSeries.Sequence durationInFrames={scenes.s5Frames}>
          <Scene05HallOfScholarship />
        </TransitionSeries.Sequence>

        {/* 27 — Page Flip (subtle, 15f, RTL right-spine): manuscript page turning into solid Duff comparison */}
        <StudioSceneTransition
          presentation={pageFlipTransition({
            direction: 'rtl',
            pageEdgeColor: '#F6F1EA',
          })}
          timing={linearTiming({ durationInFrames: transitions.s5ToS6PageFlip })}
        />

        <TransitionSeries.Sequence durationInFrames={scenes.s6Frames}>
          <Scene06TheSolidDuffDistinction />
        </TransitionSeries.Sequence>

        {/* 05 — Look & Reveal (subtle, 12f, left): eyeline head-turn toward the sudden phone buzz in mosque */}
        <StudioSceneTransition
          presentation={lookAndRevealTransition({
            lookDirection: 'left',
            focalX: 46,
            focalY: 52,
          })}
          timing={linearTiming({ durationInFrames: transitions.s6ToS7LookReveal })}
        />

        <TransitionSeries.Sequence durationInFrames={scenes.s7Frames}>
          <Scene07MosqueFellowshipAndUns />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      {/* 5. Retention-Friendly v10 Luminous-Float Outro nestled in calm upper sandstone vault (y=34%) */}
      <Sequence from={starts.outro} durationInFrames={scenes.outroFrames}>
        <SnappyStingOutro
          mode="luminous-float"
          anchorYPercent={34}
          logoScale={0.96}
          soundVolume={0.28}
        />
      </Sequence>

      {/* 6. Calibrated Arabic RTL Top-Right Channel Watermark (top=188, progress fills Right -> Left) */}
      <TopCornerSignature outroStartFrame={starts.outro} />
    </div>
  );
};
