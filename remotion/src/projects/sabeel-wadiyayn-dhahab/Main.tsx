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
  flashTransition,
  flyThroughTransition,
  paperCutTransition,
  punchZoomTransition,
  rotation3dTransition,
  whipPanOfficialTransition,
  type StudioSfxCue,
  type TransitionSfxSpec,
} from '../../shared';
import {
  SABEEL_WADIYAYN_DHAHAB_CONFIG,
  getWadiRmsAtTime,
} from './config';
import { Scene01MirageFinishLine } from './scenes/Scene01MirageFinishLine';
import { Scene02EndlessChaseAndHadith } from './scenes/Scene02EndlessChaseAndHadith';
import { Scene03TwinValleysOfGold } from './scenes/Scene03TwinValleysOfGold';
import { Scene04HourglassImpossibleSpend } from './scenes/Scene04HourglassImpossibleSpend';
import { Scene05MujahadahAndGuidedPaths } from './scenes/Scene05MujahadahAndGuidedPaths';
import { Scene06FalseContentmentReversal } from './scenes/Scene06FalseContentmentReversal';
import { Scene07PhantomThirdValleyFinale } from './scenes/Scene07PhantomThirdValleyFinale';

const HALAL = BRAND_THEME.assets.halalFoley;
const SFX = BRAND_THEME.assets.studioSfx;

const { starts, scenes, transitions, totalDurationInFrames, fps } =
  SABEEL_WADIYAYN_DHAHAB_CONFIG;

/**
 * Mandatory Audible Click-Free Halal Transition SFX (Official v10.4 Standard)
 * Pairs ALL 6 official transitions (`08`, `29`, `06`, `26`, `14`, `21`) with crisp halal SFX!
 */
const TRANSITION_SFX_SPECS: readonly TransitionSfxSpec[] = [
  { id: 'tx-s1-s2-whip', atFrame: starts.s2, transition: '08' },
  { id: 'tx-s2-s3-fly', atFrame: starts.s3, transition: '29' },
  { id: 'tx-s3-s4-punch', atFrame: starts.s4, transition: '06' },
  { id: 'tx-s4-s5-flip', atFrame: starts.s5, transition: '26' },
  { id: 'tx-s5-s6-paper', atFrame: starts.s6, transition: '14' },
  { id: 'tx-s6-s7-flash', atFrame: starts.s7, transition: '21' },
];

/**
 * Theatrical Beat-Synced 100% Instrument-Free Halal Sound Design (`ZERO ding.wav`, `ZERO instruments`)
 */
const STORY_SFX_CUES: readonly StudioSfxCue[] = [
  // Scene 1: Warning hit on «اوعى تفتكر!» + mirage shift swoosh
  {
    id: 's1-warn-impact',
    sec: 1.2,
    src: SFX.impactSoft,
    durationFrames: 20,
    volume: 0.14,
    fadeInFrames: 1,
    fadeOutFrames: 6,
    duckStrength: 0.22,
  },
  {
    id: 's1-mirage-shift',
    sec: 3.9,
    src: SFX.swooshShort,
    durationFrames: 20,
    volume: 0.13,
    fadeInFrames: 2,
    fadeOutFrames: 7,
    duckStrength: 0.24,
  },
  // Scene 2: Reverent sanctuary dawn breeze when Prophet's Hadith enters
  {
    id: 's2-sanctuary-open',
    sec: 12.6,
    src: HALAL.awakeningDawnBreeze,
    durationFrames: 42,
    volume: 0.12,
    fadeInFrames: 6,
    fadeOutFrames: 14,
    duckStrength: 0.34,
  },
  // Scene 3: Shimmering bullion gold coins cascade on Wadi 1 & Wadi 2!
  {
    id: 's3-wadi1-coins',
    sec: 19.6,
    src: HALAL.coinsWealthDrop,
    durationFrames: 48,
    volume: 0.135,
    fadeInFrames: 3,
    fadeOutFrames: 14,
    duckStrength: 0.3,
  },
  {
    id: 's3-wadi2-coins',
    sec: 24.4,
    src: HALAL.coinsWealthDrop,
    durationFrames: 48,
    volume: 0.145,
    fadeInFrames: 3,
    fadeOutFrames: 14,
    duckStrength: 0.28,
  },
  // Scene 4: Steady hourglass clock ticks + dramatic slam on «مستحيل!»
  {
    id: 's4-hourglass-tick',
    sec: 28.5,
    src: HALAL.clockTickingSteady,
    durationFrames: 95,
    volume: 0.125,
    fadeInFrames: 5,
    fadeOutFrames: 12,
    duckStrength: 0.32,
  },
  {
    id: 's4-impossible-hit',
    sec: 31.9,
    src: SFX.impactDeep,
    durationFrames: 24,
    volume: 0.17,
    fadeInFrames: 1,
    fadeOutFrames: 8,
    duckStrength: 0.18,
  },
  // Scene 5: Heartbeat struggle -> shattering chains of desire -> sanctuary dawn open!
  {
    id: 's5-struggle-pulse',
    sec: 35.4,
    src: HALAL.heartbeatLivingPulse,
    durationFrames: 75,
    volume: 0.13,
    fadeInFrames: 6,
    fadeOutFrames: 14,
    duckStrength: 0.32,
  },
  {
    id: 's5-chains-shatter',
    sec: 39.8,
    src: HALAL.vortexChainsShatter,
    durationFrames: 34,
    volume: 0.15,
    fadeInFrames: 2,
    fadeOutFrames: 10,
    duckStrength: 0.24,
  },
  {
    id: 's5-dawn-paths',
    sec: 41.2,
    src: HALAL.sanctuaryDawnOpen,
    durationFrames: 54,
    volume: 0.12,
    fadeInFrames: 6,
    fadeOutFrames: 16,
    duckStrength: 0.34,
  },
  // Scene 6: Sharp punchline slam on «خالص!!»
  {
    id: 's6-nope-slam',
    sec: 49.8,
    src: SFX.impactHit,
    durationFrames: 20,
    volume: 0.175,
    fadeInFrames: 1,
    fadeOutFrames: 6,
    duckStrength: 0.16,
  },
  // Scene 7: Eerie mirage riser -> final haunting impact on «عاوز الثالث!!»
  {
    id: 's7-mirage-riser',
    sec: 55.2,
    src: SFX.shortRiser,
    durationFrames: 34,
    volume: 0.125,
    fadeInFrames: 4,
    fadeOutFrames: 8,
    duckStrength: 0.28,
  },
  {
    id: 's7-third-impact',
    sec: 56.92,
    src: SFX.impactDeep,
    durationFrames: 26,
    volume: 0.17,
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
 * «لو ليك واديين من ذهب.. عاوز الثالث!»
 * Sabeel Studio v10.4 Flagship Max-Craft 2.5D Cinema (30fps Native · 100% Offline · Faceless · Halal Foley)
 */
export const SabeelWadiyaynDhahabMain: React.FC = () => {
  return (
    <div
      dir="rtl"
      lang="ar"
      style={{
        width: '100%',
        height: '100%',
        position: 'relative',
        backgroundColor: '#070914',
        overflow: 'hidden',
      }}
    >
      {/* 1. Primary Broadcast-Mastered Voiceover */}
      <Sequence from={0} durationInFrames={SABEEL_WADIYAYN_DHAHAB_CONFIG.audioDurationFrames}>
        <Audio src={staticFile(SABEEL_WADIYAYN_DHAHAB_CONFIG.audioSrc)} volume={0.96} />
      </Sequence>

      {/* 2. Ultra-Clean Voice-Ducked Halal Organic Room Bed */}
      <DuckedAtmosphereBed
        src={SABEEL_WADIYAYN_DHAHAB_CONFIG.atmosphereBed}
        durationInFrames={totalDurationInFrames}
        baseVolume={0.008}
        getRms={getWadiRmsAtTime}
        duckStrength={0.62}
        fadeInFrames={6}
        fadeOutFrames={18}
      />

      {/* 3. Mandatory Audible Halal Transition SFX + Theatrical Beat-Synced Foley */}
      <FadedSfxTrack
        cues={ALL_SFX_CUES}
        getRms={getWadiRmsAtTime}
        defaultDuckStrength={0.24}
        fps={fps}
      />

      {/* 4. 7-Scene Cinematic Visual Parable with 6 Official Catalog Transitions */}
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={scenes.s1Frames}>
          <Scene01MirageFinishLine />
        </TransitionSeries.Sequence>

        {/* T1->2: 08 Whip Pan left (RTL snappy chase transition!) */}
        <StudioSceneTransition
          presentation={whipPanOfficialTransition({
            direction: 'left',
          })}
          timing={linearTiming({ durationInFrames: transitions.s1ToS2Whip })}
        />

        <TransitionSeries.Sequence durationInFrames={scenes.s2Frames}>
          <Scene02EndlessChaseAndHadith />
        </TransitionSeries.Sequence>

        {/* T2->3: 29 Fly Through (Soaring into the Twin Valleys of Gold!) */}
        <StudioSceneTransition
          presentation={flyThroughTransition({
            focalX: 50,
            focalY: 46,
            glowColor: '#FFE894',
          })}
          timing={linearTiming({ durationInFrames: transitions.s2ToS3Fly })}
        />

        <TransitionSeries.Sequence durationInFrames={scenes.s3Frames}>
          <Scene03TwinValleysOfGold />
        </TransitionSeries.Sequence>

        {/* T3->4: 06 Punch Zoom (Slamming into the Hourglass & Overflowing Vault!) */}
        <StudioSceneTransition
          presentation={punchZoomTransition({
            focalX: 50,
            focalY: 50,
          })}
          timing={linearTiming({ durationInFrames: transitions.s3ToS4Punch })}
        />

        <TransitionSeries.Sequence durationInFrames={scenes.s4Frames}>
          <Scene04HourglassImpossibleSpend />
        </TransitionSeries.Sequence>

        {/* T4->5: 26 3D Rotation Y (Flipping into the Inner Mujahadah & Dawn Paths!) */}
        <StudioSceneTransition
          presentation={rotation3dTransition({
            variant: 'cardFlip',
            axis: 'y',
            direction: 'rtl',
            backdropColor: '#0A1A1A',
            edgeColor: '#8EF2D4',
          })}
          timing={linearTiming({ durationInFrames: transitions.s4ToS5Flip })}
        />

        <TransitionSeries.Sequence durationInFrames={scenes.s5Frames}>
          <Scene05MujahadahAndGuidedPaths />
        </TransitionSeries.Sequence>

        {/* T5->6: 14 Paper Cut RTL (Tearing straight back to the Two Valleys reversal!) */}
        <StudioSceneTransition
          presentation={paperCutTransition({
            direction: 'rtl',
          })}
          timing={linearTiming({ durationInFrames: transitions.s5ToS6Paper })}
        />

        <TransitionSeries.Sequence durationInFrames={scenes.s6Frames}>
          <Scene06FalseContentmentReversal />
        </TransitionSeries.Sequence>

        {/* T6->7: 21 Flash Amber (Dramatic golden bloom unveiling the Phantom 3rd Valley!) */}
        <StudioSceneTransition
          presentation={flashTransition({
            tone: 'amber',
            originX: 36,
            originY: 56,
            intensity: 0.78,
          })}
          timing={linearTiming({ durationInFrames: transitions.s6ToS7Flash })}
        />

        <TransitionSeries.Sequence durationInFrames={scenes.s7Frames}>
          <Scene07PhantomThirdValleyFinale />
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
