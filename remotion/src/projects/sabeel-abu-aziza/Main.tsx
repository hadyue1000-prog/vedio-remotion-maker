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
  pageFlipTransition,
  paperCutTransition,
  punchZoomTransition,
  rotation3dTransition,
  whipPanOfficialTransition,
  type StudioSfxCue,
  type TransitionSfxSpec,
} from '../../shared';
import {
  SABEEL_ABU_AZIZA_CONFIG,
  getAbuAzizaRmsAtTime,
} from './config';
import { Scene01ScrollOfImpossibleWishes } from './scenes/Scene01ScrollOfImpossibleWishes';
import { Scene02ScrollThatMakesYouCryAndLaugh } from './scenes/Scene02ScrollThatMakesYouCryAndLaugh';
import { Scene03CheckListOfPerfection } from './scenes/Scene03CheckListOfPerfection';
import { Scene04RainingMoneyAndCutOffFamily } from './scenes/Scene04RainingMoneyAndCutOffFamily';
import { Scene05SheikhReadsAndPreparesTheBurn } from './scenes/Scene05SheikhReadsAndPreparesTheBurn';
import { Scene06DivorceUmmAzizaKnockout } from './scenes/Scene06DivorceUmmAzizaKnockout';

const HALAL = BRAND_THEME.assets.halalFoley;
const SFX = BRAND_THEME.assets.studioSfx;

const { starts, scenes, transitions, totalDurationInFrames, fps } = SABEEL_ABU_AZIZA_CONFIG;

/**
 * Mandatory Audible Click-Free Halal Transition SFX (Official v10.3 Standard)
 * Pairs ALL 5 official transitions (`27`, `08`, `06`, `26`, `14`) with crisp halal SFX!
 */
const TRANSITION_SFX_SPECS: readonly TransitionSfxSpec[] = [
  { id: 'tx-s1-s2-page', atFrame: starts.s2, transition: '27' },
  { id: 'tx-s2-s3-whip', atFrame: starts.s3, transition: '08' },
  { id: 'tx-s3-s4-punch', atFrame: starts.s4, transition: '06' },
  { id: 'tx-s4-s5-flip', atFrame: starts.s5, transition: '26' },
  { id: 'tx-s5-s6-paper', atFrame: starts.s6, transition: '14' },
];

/**
 * Beat-Synced 100% Instrument-Free Halal Comedy Foley (`ZERO ding.wav`, `ZERO musical instruments`)
 */
const STORY_SFX_CUES: readonly StudioSfxCue[] = [
  // Scene 1: Wish bubble pop + flying scroll swoosh
  {
    id: 's1-wish-pop',
    sec: 3.85,
    src: SFX.pop,
    durationFrames: 12,
    volume: 0.16,
    fadeInFrames: 1,
    fadeOutFrames: 4,
    duckStrength: 0.18,
  },
  {
    id: 's1-scroll-fly',
    sec: 7.75,
    src: SFX.swooshShort,
    durationFrames: 20,
    volume: 0.15,
    fadeInFrames: 2,
    fadeOutFrames: 6,
    duckStrength: 0.22,
  },
  // Scene 2: Giant floor scroll unrolling + playful tear droplet
  {
    id: 's2-scroll-unroll',
    sec: 13.35,
    src: SFX.clothWhoosh,
    durationFrames: 24,
    volume: 0.13,
    fadeInFrames: 2,
    fadeOutFrames: 8,
    duckStrength: 0.26,
  },
  {
    id: 's2-cry-drop',
    sec: 17.3,
    src: SFX.waterDrop,
    durationFrames: 18,
    volume: 0.14,
    fadeInFrames: 1,
    fadeOutFrames: 6,
    duckStrength: 0.22,
  },
  // Scene 3: Checklist tick pops (1..5!)
  {
    id: 's3-tick-1',
    sec: 21.15,
    src: SFX.pop,
    durationFrames: 12,
    volume: 0.15,
    fadeInFrames: 1,
    fadeOutFrames: 3,
    duckStrength: 0.2,
  },
  {
    id: 's3-tick-2',
    sec: 23.05,
    src: SFX.pop,
    durationFrames: 12,
    volume: 0.15,
    fadeInFrames: 1,
    fadeOutFrames: 3,
    duckStrength: 0.2,
  },
  {
    id: 's3-tick-3',
    sec: 27.15,
    src: SFX.pop,
    durationFrames: 14,
    volume: 0.16,
    fadeInFrames: 1,
    fadeOutFrames: 4,
    duckStrength: 0.18,
  },
  // Scene 4: Raining gold coins + slammed family door thud!
  {
    id: 's4-gold-shower',
    sec: 30.85,
    src: HALAL.coinsWealthDrop,
    durationFrames: 56,
    volume: 0.145,
    fadeInFrames: 3,
    fadeOutFrames: 14,
    duckStrength: 0.28,
  },
  {
    id: 's4-crown-pop',
    sec: 35.65,
    src: SFX.pop,
    durationFrames: 12,
    volume: 0.165,
    fadeInFrames: 1,
    fadeOutFrames: 3,
    duckStrength: 0.18,
  },
  {
    id: 's4-family-door-slam',
    sec: 37.35,
    src: HALAL.doorCloseWood,
    durationFrames: 26,
    volume: 0.16,
    fadeInFrames: 1,
    fadeOutFrames: 8,
    duckStrength: 0.2,
  },
  // Scene 5: Dramatic subtle suspense pulse before the knockout roast!
  {
    id: 's5-suspense-riser',
    sec: 44.3,
    src: SFX.shortRiser,
    durationFrames: 36,
    volume: 0.125,
    fadeInFrames: 4,
    fadeOutFrames: 10,
    duckStrength: 0.28,
  },
  // Scene 6: Spyglass drop + NUCLEAR COMEDY PUNCHLINE HIT!
  {
    id: 's6-knockout-hit',
    sec: 48.98,
    src: SFX.impactHit,
    durationFrames: 22,
    volume: 0.175,
    fadeInFrames: 1,
    fadeOutFrames: 7,
    duckStrength: 0.16,
  },
];

const ALL_SFX_CUES: readonly StudioSfxCue[] = [
  ...buildTransitionSfxCues(TRANSITION_SFX_SPECS, fps),
  ...STORY_SFX_CUES,
];

/**
 * «رسالة لأبي عزيزة.. طلبات العروسة المستحيلة»
 * Sabeel Studio v10.3 Comedic Expressive Cinema (30fps Native · 100% Offline · Faceless · Halal Foley)
 */
export const SabeelAbuAzizaMain: React.FC = () => {
  return (
    <div
      dir="rtl"
      lang="ar"
      style={{
        width: '100%',
        height: '100%',
        position: 'relative',
        backgroundColor: '#0E0B0A',
        overflow: 'hidden',
      }}
    >
      {/* 1. Primary Broadcast-Mastered Comedic Lecture & Audience Laughter */}
      <Sequence from={0} durationInFrames={SABEEL_ABU_AZIZA_CONFIG.audioDurationFrames}>
        <Audio src={staticFile(SABEEL_ABU_AZIZA_CONFIG.audioSrc)} volume={0.96} />
      </Sequence>

      {/* 2. Ultra-Clean Voice-Ducked Warm Halal Organic Room Bed */}
      <DuckedAtmosphereBed
        src={SABEEL_ABU_AZIZA_CONFIG.atmosphereBed}
        durationInFrames={totalDurationInFrames}
        baseVolume={0.011}
        getRms={getAbuAzizaRmsAtTime}
        duckStrength={0.58}
        fadeInFrames={6}
        fadeOutFrames={18}
      />

      {/* 3. Mandatory Audible Halal Transition SFX + Beat-Synced Comedy Foley */}
      <FadedSfxTrack
        cues={ALL_SFX_CUES}
        getRms={getAbuAzizaRmsAtTime}
        defaultDuckStrength={0.22}
        fps={fps}
      />

      {/* 4. 6-Scene Escalating Storybook Comedy with 5 Official Catalog Transitions */}
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={scenes.s1Frames}>
          <Scene01ScrollOfImpossibleWishes />
        </TransitionSeries.Sequence>

        {/* T1->2: 27 Page Flip RTL (Turning straight to Abu Aziza's poetic scroll!) */}
        <StudioSceneTransition
          presentation={pageFlipTransition({
            direction: 'rtl',
          })}
          timing={linearTiming({ durationInFrames: transitions.s1ToS2Page })}
        />

        <TransitionSeries.Sequence durationInFrames={scenes.s2Frames}>
          <Scene02ScrollThatMakesYouCryAndLaugh />
        </TransitionSeries.Sequence>

        {/* T2->3: 08 Whip Pan left (RTL snappy jump into the 5-star fantasy checklist!) */}
        <StudioSceneTransition
          presentation={whipPanOfficialTransition({
            direction: 'left',
          })}
          timing={linearTiming({ durationInFrames: transitions.s2ToS3Whip })}
        />

        <TransitionSeries.Sequence durationInFrames={scenes.s3Frames}>
          <Scene03CheckListOfPerfection />
        </TransitionSeries.Sequence>

        {/* T3->4: 06 Punch Zoom (Slamming into raining gold coins & money sacks!) */}
        <StudioSceneTransition
          presentation={punchZoomTransition({
            focalX: 50,
            focalY: 48,
          })}
          timing={linearTiming({ durationInFrames: transitions.s3ToS4Punch })}
        />

        <TransitionSeries.Sequence durationInFrames={scenes.s4Frames}>
          <Scene04RainingMoneyAndCutOffFamily />
        </TransitionSeries.Sequence>

        {/* T4->5: 26 3D Rotation (Flipping the tables to Sheikh Abu Aziza's reply!) */}
        <StudioSceneTransition
          presentation={rotation3dTransition({
            variant: 'cardFlip',
            axis: 'y',
            direction: 'rtl',
            backdropColor: '#0C221F',
            edgeColor: '#E5B869',
          })}
          timing={linearTiming({ durationInFrames: transitions.s4ToS5Flip })}
        />

        <TransitionSeries.Sequence durationInFrames={scenes.s5Frames}>
          <Scene05SheikhReadsAndPreparesTheBurn />
        </TransitionSeries.Sequence>

        {/* T5->6: 14 Paper Cut RTL (Ripping straight into «طلّقت أم عزيزة وأخذتها!!») */}
        <StudioSceneTransition
          presentation={paperCutTransition({
            direction: 'rtl',
          })}
          timing={linearTiming({ durationInFrames: transitions.s5ToS6Paper })}
        />

        <TransitionSeries.Sequence durationInFrames={scenes.s6Frames}>
          <Scene06DivorceUmmAzizaKnockout />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      {/* 5. Retention-Friendly 1.00s (30f) Luminous-Float Outro in Calm Upper Dome */}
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
