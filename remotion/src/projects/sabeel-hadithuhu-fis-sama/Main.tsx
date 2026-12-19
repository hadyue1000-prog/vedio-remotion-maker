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
  environmentalSweepTransition,
  flyThroughTransition,
  tiltRevealTransition,
  type StudioSfxCue,
  type TransitionSfxSpec,
} from '../../shared';
import {
  SABEEL_HADITHUHU_FIS_SAMA_CONFIG,
  getSamaRmsAtTime,
} from './config';
import { Scene01SalawatFromDeepHeart } from './scenes/Scene01SalawatFromDeepHeart';
import { Scene02SpeechlessInWonder } from './scenes/Scene02SpeechlessInWonder';
import { Scene03FragrantNameAcrossSkies } from './scenes/Scene03FragrantNameAcrossSkies';
import { Scene04MentionInHeavenOverEarth } from './scenes/Scene04MentionInHeavenOverEarth';

const SFX = BRAND_THEME.assets.studioSfx;
const { starts, scenes, transitions, totalDurationInFrames, fps } =
  SABEEL_HADITHUHU_FIS_SAMA_CONFIG;

/**
 * Mandatory Audible Click-Free Halal Transition SFX (Official v10.4 Standard)
 * Pairs ALL 3 official transitions (`29`, `20`, `10`) with crisp instrument-free halal SFX!
 */
const TRANSITION_SFX_SPECS: readonly TransitionSfxSpec[] = [
  { id: 'tx-s1-s2-fly', atFrame: starts.s2, transition: '29' },
  { id: 'tx-s2-s3-sweep', atFrame: starts.s3, transition: '20' },
  { id: 'tx-s3-s4-tilt', atFrame: starts.s4, transition: '10' },
];

/**
 * Subtle Beat-Synced 100% Instrument-Free Halal Spiritual Foley (`ZERO ding.wav`, `ZERO instruments`)
 */
const STORY_SFX_CUES: readonly StudioSfxCue[] = [
  // Scene 1: Soft heart-ripple air breath on «من أعماقِ عمقِك»
  {
    id: 's1-heart-pulse',
    sec: 2.95,
    src: SFX.clothWhoosh,
    durationFrames: 20,
    volume: 0.11,
    fadeInFrames: 3,
    fadeOutFrames: 8,
    duckStrength: 0.3,
  },
  // Scene 3: Delicate fragrant breeze swell on «صِيتُهُ عِطرٌ»
  {
    id: 's3-fragrant-breeze',
    sec: 15.1,
    src: SFX.swooshShort,
    durationFrames: 22,
    volume: 0.115,
    fadeInFrames: 3,
    fadeOutFrames: 8,
    duckStrength: 0.28,
  },
  // Scene 4: Gentle majestic atmospheric lift on «حديثُهُ في السماء أكثرُ من الأرض»
  {
    id: 's4-celestial-lift',
    sec: 18.85,
    src: SFX.shortRiser,
    durationFrames: 32,
    volume: 0.11,
    fadeInFrames: 5,
    fadeOutFrames: 10,
    duckStrength: 0.3,
  },
];

const ALL_SFX_CUES: readonly StudioSfxCue[] = [
  ...buildTransitionSfxCues(TRANSITION_SFX_SPECS, fps),
  ...STORY_SFX_CUES,
];

/**
 * «يا سيدي صلِّ عليه.. حديثه في السماء أكثر من الأرض»
 * Sabeel Studio v10.4 Spiritual Expressive Cinema (30fps Native · 100% Offline · Faceless · Halal Foley)
 */
export const SabeelHadithuhuFisSamaMain: React.FC = () => {
  return (
    <div
      dir="rtl"
      lang="ar"
      style={{
        width: '100%',
        height: '100%',
        position: 'relative',
        backgroundColor: '#070A14',
        overflow: 'hidden',
      }}
    >
      {/* 1. Primary Broadcast-Mastered Spiritual Speech */}
      <Sequence from={0} durationInFrames={SABEEL_HADITHUHU_FIS_SAMA_CONFIG.audioDurationFrames}>
        <Audio src={staticFile(SABEEL_HADITHUHU_FIS_SAMA_CONFIG.audioSrc)} volume={0.96} />
      </Sequence>

      {/* 2. Ultra-Subtle Voice-Ducked Halal Room Bed (gentle level to stay clean with source audio) */}
      <DuckedAtmosphereBed
        src={SABEEL_HADITHUHU_FIS_SAMA_CONFIG.atmosphereBed}
        durationInFrames={totalDurationInFrames}
        baseVolume={0.008}
        getRms={getSamaRmsAtTime}
        duckStrength={0.62}
        fadeInFrames={6}
        fadeOutFrames={18}
      />

      {/* 3. Mandatory Audible Halal Transition SFX + Delicate Spiritual Foley */}
      <FadedSfxTrack
        cues={ALL_SFX_CUES}
        getRms={getSamaRmsAtTime}
        defaultDuckStrength={0.25}
        fps={fps}
      />

      {/* 4. 4-Scene Ascending Spiritual Journey with 3 Official Catalog Transitions */}
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={scenes.s1Frames}>
          <Scene01SalawatFromDeepHeart />
        </TransitionSeries.Sequence>

        {/* T1->2: 29 Fly Through (Soaring from Twilight Mihrab into the Moonlit Chamber of Wonder!) */}
        <StudioSceneTransition
          presentation={flyThroughTransition({
            focalX: 48,
            focalY: 42,
            glowColor: '#FFE89C',
          })}
          timing={linearTiming({ durationInFrames: transitions.s1ToS2Fly })}
        />

        <TransitionSeries.Sequence durationInFrames={scenes.s2Frames}>
          <Scene02SpeechlessInWonder />
        </TransitionSeries.Sequence>

        {/* T2->3: 20 Environmental Sweep RTL (Fragrant golden mist sweeping right -> left onto horizon!) */}
        <StudioSceneTransition
          presentation={environmentalSweepTransition({
            direction: 'rtl',
            tintColor: '#E5B869',
          })}
          timing={linearTiming({ durationInFrames: transitions.s2ToS3Sweep })}
        />

        <TransitionSeries.Sequence durationInFrames={scenes.s3Frames}>
          <Scene03FragrantNameAcrossSkies />
        </TransitionSeries.Sequence>

        {/* T3->4: 10 Tilt Reveal UP (Gliding skyward from Earth's fragrant terrace into the Celestial Vault!) */}
        <StudioSceneTransition
          presentation={tiltRevealTransition({
            tiltDirection: 'up',
            horizonColor: '#13244A',
          })}
          timing={linearTiming({ durationInFrames: transitions.s3ToS4Tilt })}
        />

        <TransitionSeries.Sequence durationInFrames={scenes.s4Frames}>
          <Scene04MentionInHeavenOverEarth />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      {/* 5. Retention-Friendly 1.00s (30f) Luminous-Float Outro in Calm Celestial Upper Dome */}
      <Sequence from={starts.outro} durationInFrames={scenes.outroFrames}>
        <SnappyStingOutro
          mode="luminous-float"
          anchorYPercent={34}
          logoScale={0.96}
          soundVolume={0.28}
        />
      </Sequence>

      {/* 6. Top-Right Minimal Sabeel Watermark */}
      <TopCornerSignature outroStartFrame={starts.outro} />
    </div>
  );
};
