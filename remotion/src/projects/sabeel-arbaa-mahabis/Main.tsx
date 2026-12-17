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
  paperCutTransition,
  punchZoomTransition,
  rotation3dTransition,
  whipPanOfficialTransition,
  type StudioSfxCue,
  type TransitionSfxSpec,
} from '../../shared';
import {
  SABEEL_ARBAA_MAHABIS_CONFIG,
  getArbaaMahabisRmsAtTime,
} from './config';
import { OfflineArabicFontFace } from './components/ComicPunchlineBanner';
import { Scene01OutOfThisPlanetSalon } from './scenes/Scene01OutOfThisPlanetSalon';
import { Scene02FourValvesFlood } from './scenes/Scene02FourValvesFlood';
import { Scene03FiveHundredTowelsEarth } from './scenes/Scene03FiveHundredTowelsEarth';
import { Scene04NicheGrandCafe } from './scenes/Scene04NicheGrandCafe';
import { Scene05NobodyCanCookFinale } from './scenes/Scene05NobodyCanCookFinale';

const HALAL = BRAND_THEME.assets.halalFoley;
const SFX = BRAND_THEME.assets.studioSfx;

const { starts, scenes, transitions, totalDurationInFrames, fps } =
  SABEEL_ARBAA_MAHABIS_CONFIG;

/**
 * Mandatory Audible Click-Free Halal Transition SFX (Official v10.2 Standard)
 * Pairs ALL 4 snappy comedy transitions (`08`, `06`, `26`, `14`) with crisp halal SFX!
 */
const TRANSITION_SFX_SPECS: readonly TransitionSfxSpec[] = [
  { id: 'tx-s1-s2-whip', atFrame: starts.s2, transition: '08' },
  { id: 'tx-s2-s3-punch', atFrame: starts.s3, transition: '06' },
  { id: 'tx-s3-s4-flip', atFrame: starts.s4, transition: '26' },
  { id: 'tx-s4-s5-paper', atFrame: starts.s5, transition: '14' },
];

/**
 * Beat-Synced 100% Instrument-Free Halal Comedy Foley (`ZERO ding.wav`, `ZERO musical instruments`)
 */
const STORY_SFX_CUES: readonly StudioSfxCue[] = [
  // Scene 1: Groom knocks/enters + Father levitates straight into Outer Space!
  {
    id: 's1-groom-knock',
    sec: 0.45,
    src: HALAL.doorKnockWood,
    durationFrames: 24,
    volume: 0.14,
    fadeInFrames: 1,
    fadeOutFrames: 6,
    duckStrength: 0.25,
  },
  {
    id: 's1-space-lift',
    sec: 5.35,
    src: SFX.shortRiser,
    durationFrames: 34,
    volume: 0.145,
    fadeInFrames: 3,
    fadeOutFrames: 10,
    duckStrength: 0.24,
  },
  {
    id: 's1-helmet-pop',
    sec: 5.65,
    src: SFX.pop,
    durationFrames: 12,
    volume: 0.18,
    fadeInFrames: 1,
    fadeOutFrames: 3,
    duckStrength: 0.15,
  },
  // Scene 2: 4 gold rings pop -> BURSTING WATER VALVES FLOOD!
  {
    id: 's2-rings-pop',
    sec: 9.75,
    src: SFX.pop,
    durationFrames: 14,
    volume: 0.17,
    fadeInFrames: 1,
    fadeOutFrames: 4,
    duckStrength: 0.18,
  },
  {
    id: 's2-valves-burst-hit',
    sec: 11.12,
    src: SFX.impactHit,
    durationFrames: 18,
    volume: 0.155,
    fadeInFrames: 1,
    fadeOutFrames: 6,
    duckStrength: 0.2,
  },
  {
    id: 's2-water-gush',
    sec: 11.25,
    src: HALAL.waterPouringStream,
    durationFrames: 62,
    volume: 0.14,
    fadeInFrames: 3,
    fadeOutFrames: 14,
    duckStrength: 0.28,
  },
  // Scene 3: 500 Towels heavy thud avalanche + Planet Earth pop!
  {
    id: 's3-towels-thud',
    sec: 13.95,
    src: SFX.heavyThud,
    durationFrames: 22,
    volume: 0.15,
    fadeInFrames: 1,
    fadeOutFrames: 7,
    duckStrength: 0.22,
  },
  {
    id: 's3-earth-pop',
    sec: 14.95,
    src: SFX.pop,
    durationFrames: 14,
    volume: 0.18,
    fadeInFrames: 1,
    fadeOutFrames: 4,
    duckStrength: 0.16,
  },
  // Scene 4: Glass Neesh clink + Café Awning swoosh & cup clink!
  {
    id: 's4-neesh-glass',
    sec: 17.35,
    src: SFX.glassChime,
    durationFrames: 24,
    volume: 0.145,
    fadeInFrames: 1,
    fadeOutFrames: 8,
    duckStrength: 0.22,
  },
  {
    id: 's4-cafe-awning',
    sec: 18.95,
    src: SFX.clothWhoosh,
    durationFrames: 22,
    volume: 0.16,
    fadeInFrames: 2,
    fadeOutFrames: 7,
    duckStrength: 0.2,
  },
  // Scene 5: Burnt kitchen stove fire crackle + burnt food thud knockout!
  {
    id: 's5-burnt-crackle',
    sec: 21.3,
    src: HALAL.fireEmbersCrackle,
    durationFrames: 64,
    volume: 0.135,
    fadeInFrames: 3,
    fadeOutFrames: 16,
    duckStrength: 0.28,
  },
  {
    id: 's5-knockout-thud',
    sec: 22.15,
    src: HALAL.dullHeavyThud,
    durationFrames: 24,
    volume: 0.165,
    fadeInFrames: 1,
    fadeOutFrames: 8,
    duckStrength: 0.18,
  },
];

const ALL_SFX_CUES: readonly StudioSfxCue[] = [
  ...buildTransitionSfxCues(TRANSITION_SFX_SPECS, fps),
  ...STORY_SFX_CUES,
];

/**
 * «طلبات الجواز.. 4 محابس و500 فوطة»
 * Sabeel Studio v10.2 Comedic Expressive Cinema (30fps Native · 100% Offline · Faceless · Halal Foley)
 */
export const SabeelArbaaMahabisMain: React.FC = () => {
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
      {/* 0. 100% Offline Local Arabic Font Registration (ZERO network requests during render!) */}
      <OfflineArabicFontFace />

      {/* 1. Primary Broadcast-Mastered Comedic Voice Track (starts instantaneously at frame 0) */}
      <Sequence from={0} durationInFrames={SABEEL_ARBAA_MAHABIS_CONFIG.audioDurationFrames}>
        <Audio src={staticFile(SABEEL_ARBAA_MAHABIS_CONFIG.audioSrc)} volume={0.96} />
      </Sequence>

      {/* 2. Ultra-Clean Voice-Ducked Warm Halal Organic Room Air Bed */}
      <DuckedAtmosphereBed
        src={SABEEL_ARBAA_MAHABIS_CONFIG.atmosphereBed}
        durationInFrames={totalDurationInFrames}
        baseVolume={0.014}
        getRms={getArbaaMahabisRmsAtTime}
        duckStrength={0.55}
        fadeInFrames={6}
        fadeOutFrames={18}
      />

      {/* 3. Mandatory Audible Halal Transition SFX + Beat-Synced Comedy Foley */}
      <FadedSfxTrack
        cues={ALL_SFX_CUES}
        getRms={getArbaaMahabisRmsAtTime}
        defaultDuckStrength={0.22}
        fps={fps}
      />

      {/* 4. 5-Scene Escalating Comedic Visual Parable Cinema with 4 Official Catalog Transitions */}
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={scenes.s1Frames}>
          <Scene01OutOfThisPlanetSalon />
        </TransitionSeries.Sequence>

        {/* T1->2: 08 Whip Pan RTL (Snappy cut from outer-space salon straight into "4 محابس!") */}
        <StudioSceneTransition
          presentation={whipPanOfficialTransition({
            direction: 'left',
          })}
          timing={linearTiming({ durationInFrames: transitions.s1ToS2Whip })}
        />

        <TransitionSeries.Sequence durationInFrames={scenes.s2Frames}>
          <Scene02FourValvesFlood />
        </TransitionSeries.Sequence>

        {/* T2->3: 06 Punch Zoom (Slamming from bursting water valves straight into "500 فوطة!") */}
        <StudioSceneTransition
          presentation={punchZoomTransition({
            focalX: 50,
            focalY: 46,
          })}
          timing={linearTiming({ durationInFrames: transitions.s2ToS3Punch })}
        />

        <TransitionSeries.Sequence durationInFrames={scenes.s3Frames}>
          <Scene03FiveHundredTowelsEarth />
        </TransitionSeries.Sequence>

        {/* T3->4: 26 3D Rotation (Flipping from folded Earth straight to the towering Neesh café!) */}
        <StudioSceneTransition
          presentation={rotation3dTransition({
            variant: 'cardFlip',
            axis: 'y',
            direction: 'rtl',
            backdropColor: '#170E0E',
            edgeColor: '#E5B24C',
          })}
          timing={linearTiming({ durationInFrames: transitions.s3ToS4Flip })}
        />

        <TransitionSeries.Sequence durationInFrames={scenes.s4Frames}>
          <Scene04NicheGrandCafe />
        </TransitionSeries.Sequence>

        {/* T4->5: 14 Paper Cut RTL (Comic paper-rip reveal straight to the burnt smoking kitchen twist!) */}
        <StudioSceneTransition
          presentation={paperCutTransition({
            direction: 'rtl',
          })}
          timing={linearTiming({ durationInFrames: transitions.s4ToS5Paper })}
        />

        <TransitionSeries.Sequence durationInFrames={scenes.s5Frames}>
          <Scene05NobodyCanCookFinale />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      {/* 5. Retention-Friendly 1.00s (30f) Luminous-Float Outro in Calm Upper Kitchen Ceiling */}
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
