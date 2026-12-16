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
  morphTransition,
  shadowRevealTransition,
  tiltRevealTransition,
  whipPanOfficialTransition,
  type StudioSfxCue,
  type TransitionSfxSpec,
} from '../../shared';
import {
  SABEEL_ANA_SANAATUK_CONFIG,
  getSabeelAnaSanaatukRmsAtTime,
} from './config';
import { Scene01ConfessionAndSpark } from './scenes/Scene01ConfessionAndSpark';
import { Scene02TheSacredBoundary } from './scenes/Scene02TheSacredBoundary';
import { Scene03FourFoesEncircling } from './scenes/Scene03FourFoesEncircling';
import { Scene04BitterCupOfSin } from './scenes/Scene04BitterCupOfSin';
import { Scene05ProstrateAtYourDoor } from './scenes/Scene05ProstrateAtYourDoor';
import { Scene06YourHandiwork } from './scenes/Scene06YourHandiwork';
import { Scene07AllNightWithYou } from './scenes/Scene07AllNightWithYou';

const HALAL = BRAND_THEME.assets.halalFoley;
const SFX = BRAND_THEME.assets.studioSfx;

const { starts, scenes, transitions, totalDurationInFrames, fps } = SABEEL_ANA_SANAATUK_CONFIG;

/**
 * Mandatory Audible Click-Free Halal Transition SFX (Official v10.1 Standard)
 * Automatically pairs ALL 6 scene cuts (`03`, `08`, `22`, `10`, `11`, `17`) with their calibrated halal SFX!
 */
const TRANSITION_SFX_SPECS: readonly TransitionSfxSpec[] = [
  { id: 'tx-s1-s2-doorway', atFrame: starts.s2, transition: '03' },
  { id: 'tx-s2-s3-whippan', atFrame: starts.s3, transition: '08' },
  { id: 'tx-s3-s4-shadow', atFrame: starts.s4, transition: '22' },
  { id: 'tx-s4-s5-tiltdown', atFrame: starts.s5, transition: '10' },
  { id: 'tx-s5-s6-morph', atFrame: starts.s6, transition: '11' },
  { id: 'tx-s6-s7-dawn', atFrame: starts.s7, transition: '17' },
];

/**
 * Beat-Synced 100% Instrument-Free Halal Story Foley (`ZERO ding.wav`, `ZERO musical instruments`)
 */
const STORY_SFX_CUES: readonly StudioSfxCue[] = [
  // Scene 1: Heavy dark guilt stone drops onto stone chamber floor (`1.80s`) + anxious heart pulse (`3.35s`)
  {
    id: 's1-stone-drop',
    sec: 1.8,
    src: HALAL.dullHeavyThud,
    durationFrames: 34,
    volume: 0.12,
    fadeInFrames: 2,
    fadeOutFrames: 10,
    duckStrength: 0.24,
  },
  {
    id: 's1-heart-pulse',
    sec: 3.35,
    src: HALAL.heartbeatLivingPulse,
    durationFrames: 68,
    volume: 0.11,
    fadeInFrames: 6,
    fadeOutFrames: 14,
    duckStrength: 0.3,
  },
  // Scene 2: Reverent warm sanctuary breath as hero halts before Allah's sacred limits
  {
    id: 's2-boundary-breath',
    sec: 6.95,
    src: HALAL.awakeningDawnBreeze,
    durationFrames: 54,
    volume: 0.052,
    fadeInFrames: 6,
    fadeOutFrames: 16,
    duckStrength: 0.36,
  },
  // Scene 3: Obsidian darts whoosh (`11.05s`) + Worldly monuments crumbling to dust (`11.82s`)
  {
    id: 's3-darts-whoosh',
    sec: 11.05,
    src: SFX.swooshShort,
    durationFrames: 24,
    volume: 0.14,
    fadeInFrames: 2,
    fadeOutFrames: 7,
    duckStrength: 0.24,
  },
  {
    id: 's3-dunya-crumble',
    sec: 11.82,
    src: HALAL.stonesDustCrumble,
    durationFrames: 44,
    volume: 0.092,
    fadeInFrames: 4,
    fadeOutFrames: 12,
    duckStrength: 0.3,
  },
  // Scene 4: Hammered iron bitter chalice strikes cold alcove floor (`14.55s` = local `1.22s`)
  {
    id: 's4-chalice-impact',
    sec: 14.55,
    src: HALAL.dullHeavyThud,
    durationFrames: 36,
    volume: 0.145,
    fadeInFrames: 2,
    fadeOutFrames: 11,
    duckStrength: 0.22,
  },
  // Scene 5: Monumental Portal Gate of Mercy cracking warmly open (`16.45s`)
  {
    id: 's5-portal-open',
    sec: 16.45,
    src: HALAL.sanctuaryDawnOpen,
    durationFrames: 58,
    volume: 0.072,
    fadeInFrames: 7,
    fadeOutFrames: 16,
    duckStrength: 0.34,
  },
  // Scene 6: Living healing heartbeat as golden Kintsugi veins fuse the clay vessel (`18.92s`)
  {
    id: 's6-kintsugi-heart',
    sec: 18.92,
    src: HALAL.heartbeatLivingPulse,
    durationFrames: 66,
    volume: 0.115,
    fadeInFrames: 6,
    fadeOutFrames: 16,
    duckStrength: 0.28,
  },
  // Scene 7: Crystal tear drops into golden WaterRippleMirror (`21.82s` = local `1.02s`) + quiet dawn breeze
  {
    id: 's7-tear-drop',
    sec: 21.82,
    src: SFX.waterDrop,
    durationFrames: 26,
    volume: 0.135,
    fadeInFrames: 1,
    fadeOutFrames: 8,
    duckStrength: 0.22,
  },
  {
    id: 's7-dawn-breeze',
    sec: 22.1,
    src: HALAL.awakeningDawnBreeze,
    durationFrames: 64,
    volume: 0.045,
    fadeInFrames: 8,
    fadeOutFrames: 18,
    duckStrength: 0.4,
  },
];

const ALL_SFX_CUES: readonly StudioSfxCue[] = [
  ...buildTransitionSfxCues(TRANSITION_SFX_SPECS, fps),
  ...STORY_SFX_CUES,
];

/**
 * «وإنما أنا صنعتُك يا سيدي» — الشيخ سمير مصطفى
 * Sabeel Studio v10.1 Pure Code 2.5D Stage-Lock (30fps Native · 100% Zero Text · 100% Faceless · Zero Raster)
 */
export const SabeelAnaSanaatukMain: React.FC = () => {
  return (
    <div
      dir="rtl"
      lang="ar"
      style={{
        width: '100%',
        height: '100%',
        position: 'relative',
        backgroundColor: '#0A0807',
        overflow: 'hidden',
      }}
    >
      {/* 1. Primary Broadcast-Mastered Voiceover (starts instantaneously at frame 0, first voice frame 1) */}
      <Sequence from={0} durationInFrames={SABEEL_ANA_SANAATUK_CONFIG.audioDurationFrames}>
        <Audio src={staticFile(SABEEL_ANA_SANAATUK_CONFIG.audioSrc)} volume={0.96} />
      </Sequence>

      {/* 2. Subtle Voice-Ducked Halal Atmospheric Room Bed (tucked gently so raw vocal hum stays clean) */}
      <DuckedAtmosphereBed
        src={SABEEL_ANA_SANAATUK_CONFIG.atmosphereBed}
        durationInFrames={totalDurationInFrames}
        baseVolume={0.018}
        getRms={getSabeelAnaSanaatukRmsAtTime}
        duckStrength={0.48}
        fadeInFrames={6}
        fadeOutFrames={18}
      />

      {/* 3. Mandatory Audible Halal Transition SFX + Beat-Synced Story Micro-Foley */}
      <FadedSfxTrack
        cues={ALL_SFX_CUES}
        getRms={getSabeelAnaSanaatukRmsAtTime}
        defaultDuckStrength={0.24}
        fps={fps}
      />

      {/* 4. 7-Scene Expressive Cinema Narrative with 6 Official 30-Catalog Transitions */}
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={scenes.s1Frames}>
          <Scene01ConfessionAndSpark />
        </TransitionSeries.Sequence>

        {/* T1->2: 03 Doorway (Islamic pointed arch threshold opening into Allah's Sacred Limits) */}
        <StudioSceneTransition
          presentation={doorwayTransition({
            archStyle: 'islamicPointed',
            centerX: 50,
            floorYPct: 79,
            frameColor: '#FFE4A6',
            jambColor: '#21160E',
            glowColor: '#FFF0C4',
          })}
          timing={linearTiming({ durationInFrames: transitions.s1ToS2Doorway })}
        />

        <TransitionSeries.Sequence durationInFrames={scenes.s2Frames}>
          <Scene02TheSacredBoundary />
        </TransitionSeries.Sequence>

        {/* T2->3: 08 Whip Pan (Arabic RTL forward push: next storm scene sweeps in from LEFT) */}
        <StudioSceneTransition
          presentation={whipPanOfficialTransition({
            direction: 'right',
            accentColor: '#C46874',
            blurStrength: 11,
          })}
          timing={linearTiming({ durationInFrames: transitions.s2ToS3WhipPan })}
        />

        <TransitionSeries.Sequence durationInFrames={scenes.s3Frames}>
          <Scene03FourFoesEncircling />
        </TransitionSeries.Sequence>

        {/* T3->4: 22 Shadow Reveal (Diagonal feathered shadow veil parting into intimate bitter alcove) */}
        <StudioSceneTransition
          presentation={shadowRevealTransition({
            direction: 'rtl',
            shadowColor: '#08080D',
            rimLightColor: '#8CB6F0',
          })}
          timing={linearTiming({ durationInFrames: transitions.s3ToS4Shadow })}
        />

        <TransitionSeries.Sequence durationInFrames={scenes.s4Frames}>
          <Scene04BitterCupOfSin />
        </TransitionSeries.Sequence>

        {/* T4->5: 10 Tilt Reveal (Earthward tilt downward into prostration at Allah's threshold door) */}
        <StudioSceneTransition
          presentation={tiltRevealTransition({
            tiltDirection: 'down',
            horizonColor: 'rgba(255, 226, 160, 0.5)',
          })}
          timing={linearTiming({ durationInFrames: transitions.s4ToS5TiltDown })}
        />

        <TransitionSeries.Sequence durationInFrames={scenes.s5Frames}>
          <Scene05ProstrateAtYourDoor />
        </TransitionSeries.Sequence>

        {/* T5->6: 11 Morph (Organic golden morph blooming from prostrate threshold into Kintsugi vessel) */}
        <StudioSceneTransition
          presentation={morphTransition({
            variant: 'seedToBloom',
            originX: 50,
            originY: 62,
            rimColor: '#FFE4A6',
            glowColor: '#FFF5D4',
          })}
          timing={linearTiming({ durationInFrames: transitions.s5ToS6Morph })}
        />

        <TransitionSeries.Sequence durationInFrames={scenes.s6Frames}>
          <Scene06YourHandiwork />
        </TransitionSeries.Sequence>

        {/* T6->7: 17 Day to Night (nightToDay Fajr dawn transition into starry night-to-dawn prayer) */}
        <StudioSceneTransition
          presentation={dayToNightTransition({
            mode: 'nightToDay',
            showCelestialArc: true,
          })}
          timing={linearTiming({ durationInFrames: transitions.s6ToS7Dawn })}
        />

        <TransitionSeries.Sequence durationInFrames={scenes.s7Frames}>
          <Scene07AllNightWithYou />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      {/* 5. Retention-Friendly 1.00s (30f) Luminous-Float Outro in Calm Upper Starry Vault */}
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
