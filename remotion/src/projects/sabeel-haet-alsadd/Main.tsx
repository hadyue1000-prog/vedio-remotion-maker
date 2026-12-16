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
  doorwayTransition,
  graphicMatchCutTransition,
  pageFlipTransition,
  rotation3dTransition,
  shadowRevealTransition,
  type StudioSfxCue,
} from '../../shared';
import {
  SABEEL_HAET_ALSADD_CONFIG,
  getSabeelHaetAlsaddRmsAtTime,
} from './config';
import { Scene01TheBarrier } from './scenes/Scene01TheBarrier';
import { Scene02SanctuaryOfHalal } from './scenes/Scene02SanctuaryOfHalal';
import { Scene03TheFirstLantern } from './scenes/Scene03TheFirstLantern';
import { Scene04TheForbiddenGlance } from './scenes/Scene04TheForbiddenGlance';
import { Scene05FourEmptyVessels } from './scenes/Scene05FourEmptyVessels';
import { Scene06WarpedCompass } from './scenes/Scene06WarpedCompass';
import { Scene07PropheticRemedy } from './scenes/Scene07PropheticRemedy';
import { Scene08GuardYourFitrah } from './scenes/Scene08GuardYourFitrah';

const HALAL = BRAND_THEME.assets.halalFoley;
const SFX = BRAND_THEME.assets.studioSfx;

/**
 * 100% Instrument-Free Halal Micro-Foley & Transition Sound Design
 * Kept subtly mixed with heavy voice-sidechain ducking so it complements the live mosque voiceover & soft Adhan.
 * Strictly ZERO musical instruments and ZERO `ding.wav`.
 */
const SFX_CUES: readonly StudioSfxCue[] = [
  // Scene 1: Immediate opening breeze + firm barrier stone rise («حائط صد» @ 4.15s)
  {
    id: 's1-open-breeze',
    sec: 0.02,
    src: HALAL.awakeningDawnBreeze,
    durationFrames: 68,
    volume: 0.04,
    fadeInFrames: 5,
    fadeOutFrames: 16,
    duckStrength: 0.45,
  },
  {
    id: 's1-hook-impact',
    sec: 0.52,
    src: SFX.impactSoft,
    durationFrames: 24,
    volume: 0.085,
    fadeInFrames: 2,
    fadeOutFrames: 8,
    duckStrength: 0.25,
  },
  {
    id: 's1-wall-rise-thud',
    sec: 4.14,
    src: HALAL.dullHeavyThud,
    durationFrames: 42,
    volume: 0.135,
    fadeInFrames: 2,
    fadeOutFrames: 12,
    duckStrength: 0.22,
  },
  {
    id: 's1-wall-stone-crumble',
    sec: 4.2,
    src: HALAL.stonesDustCrumble,
    durationFrames: 52,
    volume: 0.08,
    fadeInFrames: 3,
    fadeOutFrames: 14,
    duckStrength: 0.35,
  },
  // Transition 03 — Doorway (10.60s) -> Scene 2 Sanctuary of Halal
  {
    id: 't12-doorway-open',
    sec: 10.52,
    src: HALAL.sanctuaryDawnOpen,
    durationFrames: 56,
    volume: 0.055,
    fadeInFrames: 6,
    fadeOutFrames: 16,
    duckStrength: 0.42,
  },
  {
    id: 's2-lantern-2',
    sec: 15.08,
    src: SFX.clothWhoosh,
    durationFrames: 22,
    volume: 0.045,
    fadeInFrames: 3,
    fadeOutFrames: 8,
    duckStrength: 0.38,
  },
  {
    id: 's2-lantern-3',
    sec: 16.58,
    src: SFX.clothWhoosh,
    durationFrames: 22,
    volume: 0.045,
    fadeInFrames: 3,
    fadeOutFrames: 8,
    duckStrength: 0.38,
  },
  {
    id: 's2-lantern-4',
    sec: 17.98,
    src: HALAL.awakeningDawnBreeze,
    durationFrames: 44,
    volume: 0.05,
    fadeInFrames: 5,
    fadeOutFrames: 14,
    duckStrength: 0.4,
  },
  // Transition 27 — Page Flip (19.50s) -> Scene 3 First Lantern
  {
    id: 't23-page-flip',
    sec: 19.44,
    src: SFX.clothWhoosh,
    durationFrames: 28,
    volume: 0.068,
    fadeInFrames: 3,
    fadeOutFrames: 9,
    duckStrength: 0.3,
  },
  {
    id: 's3-compass-calm',
    sec: 27.9,
    src: HALAL.awakeningDawnBreeze,
    durationFrames: 58,
    volume: 0.042,
    fadeInFrames: 8,
    fadeOutFrames: 16,
    duckStrength: 0.44,
  },
  // Transition 22 — Shadow Reveal (31.37s) -> Scene 4 Forbidden Glance & Night Phone
  {
    id: 't34-shadow-veil',
    sec: 31.3,
    src: SFX.clothWhoosh,
    durationFrames: 30,
    volume: 0.072,
    fadeInFrames: 4,
    fadeOutFrames: 10,
    duckStrength: 0.32,
  },
  {
    id: 's4-haram-glance-hit',
    sec: 33.98,
    src: HALAL.dullHeavyThud,
    durationFrames: 42,
    volume: 0.14,
    fadeInFrames: 2,
    fadeOutFrames: 12,
    duckStrength: 0.2,
  },
  {
    id: 's4-haram-crack',
    sec: 34.04,
    src: HALAL.stonesDustCrumble,
    durationFrames: 44,
    volume: 0.072,
    fadeInFrames: 3,
    fadeOutFrames: 12,
    duckStrength: 0.34,
  },
  {
    id: 's4-clock-night',
    sec: 35.0,
    src: HALAL.clockTickingSteady,
    durationFrames: 230,
    volume: 0.022,
    fadeInFrames: 14,
    fadeOutFrames: 22,
    duckStrength: 0.52,
  },
  {
    id: 's4-phone-notify',
    sec: 39.85,
    src: SFX.phoneNotify,
    durationFrames: 24,
    volume: 0.055,
    fadeInFrames: 2,
    fadeOutFrames: 8,
    duckStrength: 0.35,
  },
  {
    id: 's4-heart-anxious',
    sec: 40.3,
    src: HALAL.heartbeatLivingPulse,
    durationFrames: 90,
    volume: 0.068,
    fadeInFrames: 8,
    fadeOutFrames: 16,
    duckStrength: 0.4,
  },
  // Scene 5 (Hard Cut @ 43.70s): Rain window + cracked vessel drip
  {
    id: 's5-rain-soft',
    sec: 43.8,
    src: HALAL.rainWindowGlass,
    durationFrames: 300,
    volume: 0.02,
    fadeInFrames: 14,
    fadeOutFrames: 24,
    duckStrength: 0.52,
  },
  {
    id: 's5-vessel-drop-1',
    sec: 46.6,
    src: SFX.waterDrop,
    durationFrames: 24,
    volume: 0.062,
    fadeInFrames: 2,
    fadeOutFrames: 8,
    duckStrength: 0.35,
  },
  {
    id: 's5-vessel-drop-2',
    sec: 50.8,
    src: SFX.waterDrop,
    durationFrames: 24,
    volume: 0.068,
    fadeInFrames: 2,
    fadeOutFrames: 8,
    duckStrength: 0.3,
  },
  // Transition 26 — 3D Rotation (54.70s) -> Scene 6 Warped Compass
  {
    id: 't56-rot3d-swipe',
    sec: 54.62,
    src: SFX.swipe,
    durationFrames: 24,
    volume: 0.075,
    fadeInFrames: 2,
    fadeOutFrames: 8,
    duckStrength: 0.28,
  },
  {
    id: 's6-outside-impact',
    sec: 58.88,
    src: HALAL.dullHeavyThud,
    durationFrames: 34,
    volume: 0.12,
    fadeInFrames: 2,
    fadeOutFrames: 10,
    duckStrength: 0.22,
  },
  // Transition 17 — Day to Night (nightToDay @ 60.60s) -> Scene 7 Prophetic Remedy
  {
    id: 't67-dawn-breeze',
    sec: 60.52,
    src: HALAL.sanctuaryDawnOpen,
    durationFrames: 64,
    volume: 0.056,
    fadeInFrames: 8,
    fadeOutFrames: 18,
    duckStrength: 0.42,
  },
  {
    id: 's7-scale-settle',
    sec: 67.25,
    src: SFX.impactSoft,
    durationFrames: 22,
    volume: 0.055,
    fadeInFrames: 2,
    fadeOutFrames: 8,
    duckStrength: 0.35,
  },
  // Transition 30 — Graphic Match Cut (71.70s) -> Scene 8 Guard Your Fitrah
  {
    id: 't78-match-arch',
    sec: 71.64,
    src: HALAL.logoSilkBloom,
    durationFrames: 34,
    volume: 0.045,
    fadeInFrames: 4,
    fadeOutFrames: 12,
    duckStrength: 0.38,
  },
];

export const SabeelHaetAlsaddMain: React.FC = () => {
  const {
    audioSrc,
    audioDurationFrames,
    atmosphereBed,
    starts,
    scenes,
    transitions,
    totalDurationInFrames,
  } = SABEEL_HAET_ALSADD_CONFIG;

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
      {/* 1. Primary Voiceover (EBU R128 two-pass mastered -14.5 LUFS, --clean voice polish, f1 onset = 0.03s) */}
      <Sequence from={0} durationInFrames={audioDurationFrames}>
        <Audio src={staticFile(audioSrc)} volume={0.96} />
      </Sequence>

      {/* 2. Ultra-subtle Voice-Ducked 100% Halal Bed (respects natural live mosque Adhan in source!) */}
      <DuckedAtmosphereBed
        src={atmosphereBed}
        durationInFrames={totalDurationInFrames}
        baseVolume={0.024}
        getRms={getSabeelHaetAlsaddRmsAtTime}
        duckStrength={0.48}
      />

      {/* 3. Click-Free Beat-Synced Halal Micro-Foley */}
      <FadedSfxTrack cues={SFX_CUES} getRms={getSabeelHaetAlsaddRmsAtTime} />

      {/* 4. 8 Expressive Visual Scenes using Official 30-Transition Catalog (01–30, all 1× mount, RTL!) */}
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={scenes.s1Frames}>
          <Scene01TheBarrier />
        </TransitionSeries.Sequence>

        {/* 03 — Doorway (medium, 16f): stepping through Islamic arch into lawful marriage */}
        <StudioSceneTransition
          presentation={doorwayTransition({
            archStyle: 'islamicPointed',
            centerX: 52,
            floorYPct: 74,
            frameColor: '#FFE4A6',
            jambColor: '#21160E',
            glowColor: '#FFF0C4',
          })}
          timing={linearTiming({ durationInFrames: transitions.s1ToS2Doorway })}
        />

        <TransitionSeries.Sequence durationInFrames={scenes.s2Frames}>
          <Scene02SanctuaryOfHalal />
        </TransitionSeries.Sequence>

        {/* 27 — Page Flip (subtle, 16f): Arabic RTL right-spine page turn to warm conversation */}
        <StudioSceneTransition
          presentation={pageFlipTransition({
            direction: 'rtl',
            pageEdgeColor: '#F6F1EA',
          })}
          timing={linearTiming({ durationInFrames: transitions.s2ToS3PageFlip })}
        />

        <TransitionSeries.Sequence durationInFrames={scenes.s3Frames}>
          <Scene03TheFirstLantern />
        </TransitionSeries.Sequence>

        {/* 22 — Shadow Reveal (subtle, 15f): diagonal dark shadow warning for forbidden glance */}
        <StudioSceneTransition
          presentation={shadowRevealTransition({
            direction: 'rtl',
            shadowColor: '#070A14',
            rimLightColor: '#8CB6F0',
          })}
          timing={linearTiming({ durationInFrames: transitions.s3ToS4Shadow })}
        />

        <TransitionSeries.Sequence durationInFrames={scenes.s4Frames}>
          <Scene04TheForbiddenGlance />
        </TransitionSeries.Sequence>

        {/* Clean Hard Cut (0f) on exact breath valley 43.70s — disciplined editing restraint */}
        <TransitionSeries.Sequence durationInFrames={scenes.s5Frames}>
          <Scene05FourEmptyVessels />
        </TransitionSeries.Sequence>

        {/* 26 — 3D Rotation (dynamic, 14f): single centerpiece cubeTurn exposing inner warped Fitrah (zero edge-on blank frame!) */}
        <StudioSceneTransition
          presentation={rotation3dTransition({
            variant: 'cubeTurn',
            axis: 'y',
            direction: 'rtl',
            backdropColor: '#0B0607',
            edgeColor: 'rgba(255, 123, 107, 0.55)',
          })}
          timing={linearTiming({ durationInFrames: transitions.s5ToS6Rot3d })}
        />

        <TransitionSeries.Sequence durationInFrames={scenes.s6Frames}>
          <Scene06WarpedCompass />
        </TransitionSeries.Sequence>

        {/* 17 — Day to Night (subtle, 20f, nightToDay): Fajr dawn breaking for Prophetic guidance */}
        <StudioSceneTransition
          presentation={dayToNightTransition({
            mode: 'nightToDay',
            showCelestialArc: true,
          })}
          timing={linearTiming({ durationInFrames: transitions.s6ToS7Dawn })}
        />

        <TransitionSeries.Sequence durationInFrames={scenes.s7Frames}>
          <Scene07PropheticRemedy />
        </TransitionSeries.Sequence>

        {/* 30 — Graphic Match Cut (subtle, 12f, arch): aligning sanctuary arch into 2.5D closing walk */}
        <StudioSceneTransition
          presentation={graphicMatchCutTransition({
            motif: 'arch',
            originX: 50,
            originY: 54,
            radiusPx: 175,
            strokeColor: '#FFE4A6',
            glowColor: '#FFF3D1',
          })}
          timing={linearTiming({ durationInFrames: transitions.s7ToS8MatchArch })}
        />

        <TransitionSeries.Sequence durationInFrames={scenes.s8Frames}>
          <Scene08GuardYourFitrah />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      {/* 5. Retention-Friendly v10 Luminous-Float Outro nestled in calm upper negative space (y=34%) */}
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
