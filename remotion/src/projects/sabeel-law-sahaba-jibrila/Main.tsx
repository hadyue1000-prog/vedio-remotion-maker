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
  dayToNightTransition,
  doorwayTransition,
  shadowRevealTransition,
  zoomOutTransition,
  type StudioSfxCue,
  type TransitionSfxSpec,
} from '../../shared';
import {
  SABEEL_LAW_SAHABA_JIBRILA_CONFIG,
  getLawSahabaJibrilaRmsAtTime,
} from './config';
import { Scene01WalkBesideLight } from './scenes/Scene01WalkBesideLight';
import { Scene02MushafSanctuary } from './scenes/Scene02MushafSanctuary';
import { Scene03SlanderVsHeavens } from './scenes/Scene03SlanderVsHeavens';
import { Scene04PerspectiveAndRelease } from './scenes/Scene04PerspectiveAndRelease';
import { Scene05UnbotheredDawnWalk } from './scenes/Scene05UnbotheredDawnWalk';

const HALAL = BRAND_THEME.assets.halalFoley;
const SFX = BRAND_THEME.assets.studioSfx;

const { starts, scenes, transitions, totalDurationInFrames, fps } = SABEEL_LAW_SAHABA_JIBRILA_CONFIG;

/**
 * Mandatory Audible Click-Free Halal Transition SFX (Official v10.2 Standard)
 * Pairs ALL 4 official transitions (`03`, `22`, `07`, `17`) with 4 distinct calibrated halal SFX!
 */
const TRANSITION_SFX_SPECS: readonly TransitionSfxSpec[] = [
  { id: 'tx-s1-s2-doorway', atFrame: starts.s2, transition: '03' },
  { id: 'tx-s2-s3-shadow', atFrame: starts.s3, transition: '22' },
  { id: 'tx-s3-s4-zoomout', atFrame: starts.s4, transition: '07' },
  { id: 'tx-s4-s5-dawn', atFrame: starts.s5, transition: '17' },
];

/**
 * Beat-Synced 100% Instrument-Free Halal Story Foley (`ZERO ding.wav`, `ZERO musical instruments`)
 */
const STORY_SFX_CUES: readonly StudioSfxCue[] = [
  // Scene 1: Soft dusk breeze beside pure light + whisper dart swoosh on «لم يخلص المرء من قال ومن قيلا»
  {
    id: 's1-light-breeze',
    sec: 0.25,
    src: HALAL.awakeningDawnBreeze,
    durationFrames: 50,
    volume: 0.055,
    fadeInFrames: 8,
    fadeOutFrames: 16,
    duckStrength: 0.36,
  },
  {
    id: 's1-gossip-dart',
    sec: 3.65,
    src: SFX.swooshShort,
    durationFrames: 20,
    volume: 0.12,
    fadeInFrames: 2,
    fadeOutFrames: 7,
    duckStrength: 0.24,
  },
  // Scene 2: Quiet RTL Mushaf page turn & serene recitation light bloom on «إذا رُتِّلَ القرآنُ ترتيلا»
  {
    id: 's2-mushaf-turn',
    sec: 10.75,
    src: SFX.clothWhoosh,
    durationFrames: 24,
    volume: 0.125,
    fadeInFrames: 2,
    fadeOutFrames: 8,
    duckStrength: 0.26,
  },
  {
    id: 's2-recitation-light',
    sec: 11.15,
    src: HALAL.sanctuaryDawnOpen,
    durationFrames: 56,
    volume: 0.075,
    fadeInFrames: 8,
    fadeOutFrames: 18,
    duckStrength: 0.34,
  },
  // Scene 3: Noble indignation stance + shattering slander shards crashing to stone floor («جوراً عليه وبهتاناً وتضليلا»)
  {
    id: 's3-indignation-stance',
    sec: 17.42,
    src: SFX.impactSoft,
    durationFrames: 22,
    volume: 0.135,
    fadeInFrames: 1,
    fadeOutFrames: 8,
    duckStrength: 0.22,
  },
  {
    id: 's3-shards-crumble',
    sec: 17.95,
    src: HALAL.stonesDustCrumble,
    durationFrames: 42,
    volume: 0.13,
    fadeInFrames: 2,
    fadeOutFrames: 14,
    duckStrength: 0.22,
  },
  // Scene 4: Quiet crystalline droplet & warm heartbeat as heart releases burden on «في الله خالقهم»
  {
    id: 's4-heart-perspective',
    sec: 22.8,
    src: HALAL.heartbeatLivingPulse,
    durationFrames: 46,
    volume: 0.095,
    fadeInFrames: 5,
    fadeOutFrames: 14,
    duckStrength: 0.32,
  },
  // Scene 5: Serene morning birds on the open dawn promenade («فكيف إن قيل فينا بعض ما قيلا»)
  {
    id: 's5-dawn-birds',
    sec: 25.15,
    src: HALAL.dawnBirdsAwakening,
    durationFrames: 68,
    volume: 0.06,
    fadeInFrames: 10,
    fadeOutFrames: 20,
    duckStrength: 0.38,
  },
];

const ALL_SFX_CUES: readonly StudioSfxCue[] = [
  ...buildTransitionSfxCues(TRANSITION_SFX_SPECS, fps),
  ...STORY_SFX_CUES,
];

/**
 * «واللهِ لو صاحَبَ الإنسانُ جبريلا»
 * Sabeel Studio v10.2 Official Expressive Emotions + Pure Code 2.5D Stage-Lock (30fps Native · Zero Text · Faceless)
 */
export const SabeelLawSahabaJibrilaMain: React.FC = () => {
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
      {/* 1. Primary Broadcast-Mastered Recitation (starts instantaneously at frame 0) */}
      <Sequence from={0} durationInFrames={SABEEL_LAW_SAHABA_JIBRILA_CONFIG.audioDurationFrames}>
        <Audio src={staticFile(SABEEL_LAW_SAHABA_JIBRILA_CONFIG.audioSrc)} volume={0.96} />
      </Sequence>

      {/* 2. Ultra-Clean Voice-Ducked Halal Organic Air Bed (kept light alongside the clip's soft vocal hum) */}
      <DuckedAtmosphereBed
        src={SABEEL_LAW_SAHABA_JIBRILA_CONFIG.atmosphereBed}
        durationInFrames={totalDurationInFrames}
        baseVolume={0.011}
        getRms={getLawSahabaJibrilaRmsAtTime}
        duckStrength={0.54}
        fadeInFrames={8}
        fadeOutFrames={20}
      />

      {/* 3. Mandatory Audible Halal Transition SFX + Beat-Synced Story Foley */}
      <FadedSfxTrack
        cues={ALL_SFX_CUES}
        getRms={getLawSahabaJibrilaRmsAtTime}
        defaultDuckStrength={0.24}
        fps={fps}
      />

      {/* 4. 5-Scene Pure Visual Poetry Cinema with 4 Official 30-Catalog Transitions */}
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={scenes.s1Frames}>
          <Scene01WalkBesideLight />
        </TransitionSeries.Sequence>

        {/* T1->2: 03 Doorway (Stepping through a pointed sanctuary arch into the candlelit Quranic Alcove!) */}
        <StudioSceneTransition
          presentation={doorwayTransition({
            archStyle: 'islamicPointed',
            centerX: 50,
            floorYPct: 79,
            frameColor: '#E8BE76',
            jambColor: '#1B1615',
            glowColor: '#FFF1C6',
          })}
          timing={linearTiming({ durationInFrames: transitions.s1ToS2Doorway })}
        />

        <TransitionSeries.Sequence durationInFrames={scenes.s2Frames}>
          <Scene02MushafSanctuary />
        </TransitionSeries.Sequence>

        {/* T2->3: 22 Shadow Reveal RTL (Midnight shadow veil opening onto the Starlit Observatory!) */}
        <StudioSceneTransition
          presentation={shadowRevealTransition({
            direction: 'rtl',
            shadowColor: '#0A0F1D',
            rimLightColor: '#8FB5E6',
          })}
          timing={linearTiming({ durationInFrames: transitions.s2ToS3Shadow })}
        />

        <TransitionSeries.Sequence durationInFrames={scenes.s3Frames}>
          <Scene03SlanderVsHeavens />
        </TransitionSeries.Sequence>

        {/* T3->4: 07 Zoom Out (Pulling back from earthly slander into wide Fajr cosmic perspective!) */}
        <StudioSceneTransition
          presentation={zoomOutTransition({
            focalX: 54,
            focalY: 50,
            frameColor: 'rgba(232, 190, 118, 0.48)',
          })}
          timing={linearTiming({ durationInFrames: transitions.s3ToS4ZoomOut })}
        />

        <TransitionSeries.Sequence durationInFrames={scenes.s4Frames}>
          <Scene04PerspectiveAndRelease />
        </TransitionSeries.Sequence>

        {/* T4->5: 17 Day to Night -> nightToDay (Fajr shadows blooming into radiant open Dawn!) */}
        <StudioSceneTransition
          presentation={dayToNightTransition({
            mode: 'nightToDay',
            showCelestialArc: true,
          })}
          timing={linearTiming({ durationInFrames: transitions.s4ToS5Dawn })}
        />

        <TransitionSeries.Sequence durationInFrames={scenes.s5Frames}>
          <Scene05UnbotheredDawnWalk />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      {/* 5. Retention-Friendly 1.00s (30f) Luminous-Float Outro in Calm Upper Dawn Sky */}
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
