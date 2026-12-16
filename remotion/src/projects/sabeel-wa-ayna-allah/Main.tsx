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
  lookAndRevealTransition,
  shadowRevealTransition,
  silhouetteFadeTransition,
  tiltRevealTransition,
  whipPanOfficialTransition,
  type StudioSfxCue,
  type TransitionSfxSpec,
} from '../../shared';
import {
  SABEEL_WA_AYNA_ALLAH_CONFIG,
  getSabeelWaAynaAllahRmsAtTime,
} from './config';
import { Scene01HeartOfTawheed } from './scenes/Scene01HeartOfTawheed';
import { Scene02PastureEncounter } from './scenes/Scene02PastureEncounter';
import { Scene03TheWolfTest } from './scenes/Scene03TheWolfTest';
import { Scene04TheTemptationWeight } from './scenes/Scene04TheTemptationWeight';
import { Scene05TurningHisBack } from './scenes/Scene05TurningHisBack';
import { Scene06WhereIsAllah } from './scenes/Scene06WhereIsAllah';
import { Scene07IbnUmarWeeping } from './scenes/Scene07IbnUmarWeeping';
import { Scene08DryBreadAndTawakkul } from './scenes/Scene08DryBreadAndTawakkul';

const HALAL = BRAND_THEME.assets.halalFoley;
const SFX = BRAND_THEME.assets.studioSfx;

const { starts, scenes, transitions, totalDurationInFrames, fps } = SABEEL_WA_AYNA_ALLAH_CONFIG;

/**
 * Mandatory Audible Click-Free Halal Transition SFX (Official v10.2 Standard)
 * Pairs ALL 7 official transitions (`03`, `05`, `22`, `08`, `10`, `24`, `17`) with calibrated halal SFX!
 */
const TRANSITION_SFX_SPECS: readonly TransitionSfxSpec[] = [
  { id: 'tx-s1-s2-doorway', atFrame: starts.s2, transition: '03' },
  { id: 'tx-s2-s3-look', atFrame: starts.s3, transition: '05' },
  { id: 'tx-s3-s4-shadow', atFrame: starts.s4, transition: '22' },
  { id: 'tx-s4-s5-whippan', atFrame: starts.s5, transition: '08' },
  { id: 'tx-s5-s6-tiltup', atFrame: starts.s6, transition: '10' },
  { id: 'tx-s6-s7-silhouette', atFrame: starts.s7, transition: '24' },
  { id: 'tx-s7-s8-dawn', atFrame: starts.s8, transition: '17' },
];

/**
 * Beat-Synced 100% Instrument-Free Halal Story Foley (`ZERO ding.wav`, `ZERO musical instruments`)
 */
const STORY_SFX_CUES: readonly StudioSfxCue[] = [
  // Scene 1: Quiet courtyard desert breeze on opening Tawheed heart & dismissive cloth turn
  {
    id: 's1-courtyard-breeze',
    sec: 0.4,
    src: HALAL.awakeningDawnBreeze,
    durationFrames: 54,
    volume: 0.055,
    fadeInFrames: 8,
    fadeOutFrames: 16,
    duckStrength: 0.36,
  },
  {
    id: 's1-ignore-cloth',
    sec: 6.75,
    src: SFX.clothWhoosh,
    durationFrames: 24,
    volume: 0.125,
    fadeInFrames: 2,
    fadeOutFrames: 7,
    duckStrength: 0.25,
  },
  // Scene 2: Firm earnest refusal ("مش بتاعتي") soft emphasis
  {
    id: 's2-earnest-stand',
    sec: 14.35,
    src: SFX.impactSoft,
    durationFrames: 22,
    volume: 0.12,
    fadeInFrames: 2,
    fadeOutFrames: 7,
    duckStrength: 0.25,
  },
  // Scene 3: Desert wolf shadow ominous rustle ("قل أكلها الذئب")
  {
    id: 's3-wolf-shadow',
    sec: 24.4,
    src: HALAL.dullHeavyThud,
    durationFrames: 30,
    volume: 0.125,
    fadeInFrames: 3,
    fadeOutFrames: 10,
    duckStrength: 0.24,
  },
  // Scene 4: Boiling indignation & balance scales settling toward Amanah
  {
    id: 's4-indignation-swell',
    sec: 37.8,
    src: SFX.shortRiser,
    durationFrames: 36,
    volume: 0.135,
    fadeInFrames: 4,
    fadeOutFrames: 10,
    duckStrength: 0.24,
  },
  // Scene 5: Sharp righteous back-turn & proud over-shoulder rejection ("راح مدّيله ضهره!")
  {
    id: 's5-turn-back-snap',
    sec: 41.95,
    src: SFX.impactHit,
    durationFrames: 26,
    volume: 0.145,
    fadeInFrames: 1,
    fadeOutFrames: 9,
    duckStrength: 0.2,
  },
  {
    id: 's5-talking-to-me',
    sec: 47.4,
    src: SFX.clothWhoosh,
    durationFrames: 24,
    volume: 0.13,
    fadeInFrames: 2,
    fadeOutFrames: 7,
    duckStrength: 0.24,
  },
  // Scene 6: Heavenly skylight bloom on BOTH cries of «وأين الله؟! وأين الله؟!»
  {
    id: 's6-heaven-open',
    sec: 52.55,
    src: HALAL.sanctuaryDawnOpen,
    durationFrames: 64,
    volume: 0.08,
    fadeInFrames: 8,
    fadeOutFrames: 18,
    duckStrength: 0.34,
  },
  {
    id: 's6-heartbeat-tawheed',
    sec: 53.85,
    src: HALAL.heartbeatLivingPulse,
    durationFrames: 58,
    volume: 0.11,
    fadeInFrames: 5,
    fadeOutFrames: 16,
    duckStrength: 0.28,
  },
  // Scene 7: Ibn Umar's falling crystalline tear drop into the quiet oasis water mirror
  {
    id: 's7-tear-ripple1',
    sec: 57.65,
    src: SFX.waterDrop,
    durationFrames: 22,
    volume: 0.145,
    fadeInFrames: 1,
    fadeOutFrames: 7,
    duckStrength: 0.22,
  },
  {
    id: 's7-tear-ripple2',
    sec: 59.75,
    src: SFX.waterDrop,
    durationFrames: 22,
    volume: 0.135,
    fadeInFrames: 1,
    fadeOutFrames: 7,
    duckStrength: 0.22,
  },
  // Scene 8: Dissolving worldly meat platter dust + warm golden dawn on «وكفى بالله وكيلا»
  {
    id: 's8-feast-dust',
    sec: 72.1,
    src: HALAL.stonesDustCrumble,
    durationFrames: 38,
    volume: 0.08,
    fadeInFrames: 5,
    fadeOutFrames: 12,
    duckStrength: 0.32,
  },
  {
    id: 's8-wakila-dawn',
    sec: 76.25,
    src: HALAL.dawnBirdsAwakening,
    durationFrames: 86,
    volume: 0.06,
    fadeInFrames: 12,
    fadeOutFrames: 22,
    duckStrength: 0.42,
  },
];

const ALL_SFX_CUES: readonly StudioSfxCue[] = [
  ...buildTransitionSfxCues(TRANSITION_SFX_SPECS, fps),
  ...STORY_SFX_CUES,
];

/**
 * «وأين الله؟ — قصة الغلام الراعي وعبد الله بن عمر» — الشيخ سمير مصطفى
 * Sabeel Studio v10.2 Official Expressive Emotions + Pure Code 2.5D Stage-Lock (30fps Native · Zero Text · Faceless)
 */
export const SabeelWaAynaAllahMain: React.FC = () => {
  return (
    <div
      dir="rtl"
      lang="ar"
      style={{
        width: '100%',
        height: '100%',
        position: 'relative',
        backgroundColor: '#0B0907',
        overflow: 'hidden',
      }}
    >
      {/* 1. Primary Broadcast-Mastered Voiceover (starts instantaneously at frame 0) */}
      <Sequence from={0} durationInFrames={SABEEL_WA_AYNA_ALLAH_CONFIG.audioDurationFrames}>
        <Audio src={staticFile(SABEEL_WA_AYNA_ALLAH_CONFIG.audioSrc)} volume={0.96} />
      </Sequence>

      {/* 2. Subtle Voice-Ducked Halal Organic Desert Air Bed (tucked gently under live sermon) */}
      <DuckedAtmosphereBed
        src={SABEEL_WA_AYNA_ALLAH_CONFIG.atmosphereBed}
        durationInFrames={totalDurationInFrames}
        baseVolume={0.015}
        getRms={getSabeelWaAynaAllahRmsAtTime}
        duckStrength={0.5}
        fadeInFrames={8}
        fadeOutFrames={20}
      />

      {/* 3. Mandatory Audible Halal Transition SFX + Beat-Synced Story Foley */}
      <FadedSfxTrack
        cues={ALL_SFX_CUES}
        getRms={getSabeelWaAynaAllahRmsAtTime}
        defaultDuckStrength={0.24}
        fps={fps}
      />

      {/* 4. 8-Scene Expressive Desert-Oasis Parable with 7 Official 30-Catalog Transitions */}
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={scenes.s1Frames}>
          <Scene01HeartOfTawheed />
        </TransitionSeries.Sequence>

        {/* T1->2: 03 Doorway (Stepping through sanctuary arch into the sunlit Arabian pasture!) */}
        <StudioSceneTransition
          presentation={doorwayTransition({
            archStyle: 'islamicPointed',
            centerX: 50,
            floorYPct: 79,
            frameColor: '#E5BE82',
            jambColor: '#261B13',
            glowColor: '#FFF0C6',
          })}
          timing={linearTiming({ durationInFrames: transitions.s1ToS2Doorway })}
        />

        <TransitionSeries.Sequence durationInFrames={scenes.s2Frames}>
          <Scene02PastureEncounter />
        </TransitionSeries.Sequence>

        {/* T2->3: 05 Look & Reveal (Gaze pivot tightening into the wolf-excuse test!) */}
        <StudioSceneTransition
          presentation={lookAndRevealTransition({
            lookDirection: 'left',
            focalX: 48,
            focalY: 56,
            vignetteColor: 'rgba(18, 12, 8, 0.64)',
          })}
          timing={linearTiming({ durationInFrames: transitions.s2ToS3Look })}
        />

        <TransitionSeries.Sequence durationInFrames={scenes.s3Frames}>
          <Scene03TheWolfTest />
        </TransitionSeries.Sequence>

        {/* T3->4: 22 Shadow Reveal (Veil of temptation shadow opening onto the Balance Scales!) */}
        <StudioSceneTransition
          presentation={shadowRevealTransition({
            direction: 'rtl',
            shadowColor: '#160E10',
            rimLightColor: '#E69B5C',
          })}
          timing={linearTiming({ durationInFrames: transitions.s3ToS4Shadow })}
        />

        <TransitionSeries.Sequence durationInFrames={scenes.s4Frames}>
          <Scene04TheTemptationWeight />
        </TransitionSeries.Sequence>

        {/* T4->5: 08 Whip Pan RTL (Electric snappy whip into the boy turning his back in righteous anger!) */}
        <StudioSceneTransition
          presentation={whipPanOfficialTransition({
            direction: 'left',
            accentColor: '#F0754A',
            blurStrength: 10,
          })}
          timing={linearTiming({ durationInFrames: transitions.s4ToS5WhipPan })}
        />

        <TransitionSeries.Sequence durationInFrames={scenes.s5Frames}>
          <Scene05TurningHisBack />
        </TransitionSeries.Sequence>

        {/* T5->6: 10 Tilt Reveal UP (Soaring vertical camera tilt skyward into «وأين الله؟!») */}
        <StudioSceneTransition
          presentation={tiltRevealTransition({
            tiltDirection: 'up',
            horizonColor: 'rgba(255, 232, 166, 0.55)',
          })}
          timing={linearTiming({ durationInFrames: transitions.s5ToS6TiltUp })}
        />

        <TransitionSeries.Sequence durationInFrames={scenes.s6Frames}>
          <Scene06WhereIsAllah />
        </TransitionSeries.Sequence>

        {/* T6->7: 24 Silhouette Fade (Reverent hushed dissolve into Ibn Umar weeping in awe!) */}
        <StudioSceneTransition
          presentation={silhouetteFadeTransition({
            espressoColor: '#0A1322',
            haloColor: 'rgba(196, 222, 250, 0.36)',
          })}
          timing={linearTiming({ durationInFrames: transitions.s6ToS7Silhouette })}
        />

        <TransitionSeries.Sequence durationInFrames={scenes.s7Frames}>
          <Scene07IbnUmarWeeping />
        </TransitionSeries.Sequence>

        {/* T7->8: 17 Day to Night -> nightToDay (Twilight awe blooming into golden dawn of Tawakkul!) */}
        <StudioSceneTransition
          presentation={dayToNightTransition({
            mode: 'nightToDay',
            showCelestialArc: true,
          })}
          timing={linearTiming({ durationInFrames: transitions.s7ToS8Dawn })}
        />

        <TransitionSeries.Sequence durationInFrames={scenes.s8Frames}>
          <Scene08DryBreadAndTawakkul />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      {/* 5. Retention-Friendly 1.00s (30f) Luminous-Float Outro in Calm Upper Golden Dawn Sky */}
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
