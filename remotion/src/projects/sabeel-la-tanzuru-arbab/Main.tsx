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
  buildTransitionSfxCues,
  doorwayTransition,
  rotation3dTransition,
  splitScreenTransition,
  type StudioSfxCue,
  type TransitionSfxSpec,
} from '../../shared';
import {
  SABEEL_LA_TANZURU_ARBAB_CONFIG,
  getLaTanzuruArbabRmsAtTime,
} from './config';
import { Scene01PedestalOfPride } from './scenes/Scene01PedestalOfPride';
import { Scene02MirrorOfTheServant } from './scenes/Scene02MirrorOfTheServant';
import { Scene03TrialAndMercyBridge } from './scenes/Scene03TrialAndMercyBridge';
import { Scene04RighteousScaleAndHumility } from './scenes/Scene04RighteousScaleAndHumility';

const HALAL = BRAND_THEME.assets.halalFoley;
const SFX = BRAND_THEME.assets.studioSfx;

const { starts, scenes, transitions, totalDurationInFrames, fps } =
  SABEEL_LA_TANZURU_ARBAB_CONFIG;

/**
 * Mandatory Audible Click-Free Halal Transition SFX (Official v10.2 Standard)
 * Pairs ALL 3 official transitions (`26` 3D Flip, `25` Split Screen, `03` Doorway) with audible halal SFX!
 */
const TRANSITION_SFX_SPECS: readonly TransitionSfxSpec[] = [
  { id: 'tx-s1-s2-flip', atFrame: starts.s2, transition: '26' },
  { id: 'tx-s2-s3-split', atFrame: starts.s3, transition: '25' },
  { id: 'tx-s3-s4-doorway', atFrame: starts.s4, transition: '03' },
];

/**
 * Beat-Synced 100% Instrument-Free Halal Story Foley (`ZERO ding.wav`, `ZERO musical instruments`)
 */
const STORY_SFX_CUES: readonly StudioSfxCue[] = [
  // Scene 1: Stone pedestal cracking & limestone chips crumbling on «كأنكم أرباب»
  {
    id: 's1-pedestal-crack',
    sec: 1.92,
    src: HALAL.stonesDustCrumble,
    durationFrames: 42,
    volume: 0.145,
    fadeInFrames: 2,
    fadeOutFrames: 12,
    duckStrength: 0.22,
  },
  // Scene 2: Awakening heartbeat + brass magnifying lens dropping onto stone tiles on «إلى ذنوبكم»
  {
    id: 's2-mirror-shock',
    sec: 4.62,
    src: SFX.impactSoft,
    durationFrames: 24,
    volume: 0.145,
    fadeInFrames: 1,
    fadeOutFrames: 8,
    duckStrength: 0.22,
  },
  {
    id: 's2-lens-bounce-drop',
    sec: 5.05,
    src: SFX.waterDrop,
    durationFrames: 20,
    volume: 0.11,
    fadeInFrames: 1,
    fadeOutFrames: 7,
    duckStrength: 0.28,
  },
  // Scene 3: Stepping out of shelter into the storm + dawn relief opening on «واحمدوا الله على العافية»
  {
    id: 's3-mercy-step',
    sec: 10.45,
    src: SFX.clothWhoosh,
    durationFrames: 26,
    volume: 0.125,
    fadeInFrames: 3,
    fadeOutFrames: 9,
    duckStrength: 0.26,
  },
  {
    id: 's3-gratitude-dawn',
    sec: 12.95,
    src: HALAL.awakeningDawnBreeze,
    durationFrames: 54,
    volume: 0.085,
    fadeInFrames: 8,
    fadeOutFrames: 16,
    duckStrength: 0.34,
  },
  // Scene 4: Sincere tear hitting the brass balance scale + hushed heartbeat of servitude
  {
    id: 's4-tear-on-scale',
    sec: 18.12,
    src: SFX.waterDrop,
    durationFrames: 22,
    volume: 0.12,
    fadeInFrames: 1,
    fadeOutFrames: 8,
    duckStrength: 0.28,
  },
  {
    id: 's4-humility-pulse',
    sec: 20.6,
    src: HALAL.heartbeatLivingPulse,
    durationFrames: 46,
    volume: 0.095,
    fadeInFrames: 6,
    fadeOutFrames: 14,
    duckStrength: 0.32,
  },
];

const ALL_SFX_CUES: readonly StudioSfxCue[] = [
  ...buildTransitionSfxCues(TRANSITION_SFX_SPECS, fps),
  ...STORY_SFX_CUES,
];

/**
 * «لا تنظروا إلى ذنوب الناس كأنكم أرباب»
 * Sabeel Studio v10.2 Pure Visual Expressive Cinema (30fps Native · True 2.5D Stage-Lock · Zero Text · Faceless)
 */
export const SabeelLaTanzuruArbabMain: React.FC = () => {
  return (
    <div
      dir="rtl"
      lang="ar"
      style={{
        width: '100%',
        height: '100%',
        position: 'relative',
        backgroundColor: '#0A0B0E',
        overflow: 'hidden',
      }}
    >
      {/* 1. Primary Broadcast-Mastered Sermon Audio (starts instantaneously at frame 0) */}
      <Sequence from={0} durationInFrames={SABEEL_LA_TANZURU_ARBAB_CONFIG.audioDurationFrames}>
        <Audio src={staticFile(SABEEL_LA_TANZURU_ARBAB_CONFIG.audioSrc)} volume={0.96} />
      </Sequence>

      {/* 2. Subtle Voice-Ducked Halal Organic Air Bed (kept very gentle alongside the clip's soft vocal hum) */}
      <DuckedAtmosphereBed
        src={SABEEL_LA_TANZURU_ARBAB_CONFIG.atmosphereBed}
        durationInFrames={totalDurationInFrames}
        baseVolume={0.01}
        getRms={getLaTanzuruArbabRmsAtTime}
        duckStrength={0.56}
        fadeInFrames={8}
        fadeOutFrames={20}
      />

      {/* 3. Mandatory Audible Halal Transition SFX + Beat-Synced Tangible Story Foley */}
      <FadedSfxTrack
        cues={ALL_SFX_CUES}
        getRms={getLaTanzuruArbabRmsAtTime}
        defaultDuckStrength={0.24}
        fps={fps}
      />

      {/* 4. 4-Scene Concrete Visual Parable Cinema with 3 Official 30-Catalog Transitions */}
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={scenes.s1Frames}>
          <Scene01PedestalOfPride />
        </TransitionSeries.Sequence>

        {/* T1->2: 26 3D Rotation (cardFlip Y — flipping perspective 180° from people's faults to one's own mirror!) */}
        <StudioSceneTransition
          presentation={rotation3dTransition({
            variant: 'cardFlip',
            axis: 'y',
            direction: 'rtl',
            backdropColor: '#120F0E',
            edgeColor: '#D9AE62',
          })}
          timing={linearTiming({ durationInFrames: transitions.s1ToS2Flip })}
        />

        <TransitionSeries.Sequence durationInFrames={scenes.s2Frames}>
          <Scene02MirrorOfTheServant />
        </TransitionSeries.Sequence>

        {/* T2->3: 25 Split Screen (RTL 50/50 hold — physically expressing «فإنما الناس مبتلى ومعافى»!) */}
        <StudioSceneTransition
          presentation={splitScreenTransition({
            layout: 'vertical',
            direction: 'rtl',
            holdCenter: 0.28,
            dividerColor: '#E5BE76',
            dividerWidthPx: 5,
          })}
          timing={linearTiming({ durationInFrames: transitions.s2ToS3Split })}
        />

        <TransitionSeries.Sequence durationInFrames={scenes.s3Frames}>
          <Scene03TrialAndMercyBridge />
        </TransitionSeries.Sequence>

        {/* T3->4: 03 Doorway (pointed sanctuary arch into the Fajr Mihrab of the righteous!) */}
        <StudioSceneTransition
          presentation={doorwayTransition({
            archStyle: 'islamicPointed',
            centerX: 50,
            floorYPct: 79,
            frameColor: '#D9AE62',
            jambColor: '#122428',
            glowColor: '#FFF0C4',
          })}
          timing={linearTiming({ durationInFrames: transitions.s3ToS4Doorway })}
        />

        <TransitionSeries.Sequence durationInFrames={scenes.s4Frames}>
          <Scene04RighteousScaleAndHumility />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      {/* 5. Retention-Friendly 1.00s (30f) Luminous-Float Outro in Calm Upper Fajr Dome */}
      <Sequence from={starts.outro} durationInFrames={scenes.outroFrames}>
        <SnappyStingOutro
          mode="luminous-float"
          anchorYPercent={34}
          logoScale={0.96}
          soundVolume={0.28}
        />
      </Sequence>

      {/* 6. Top-Right Minimal Sabeel Watermark (fades smoothly before Luminous-Float Outro) */}
      <TopCornerSignature outroStartFrame={starts.outro} />
    </div>
  );
};
