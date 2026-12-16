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
  punchZoomTransition,
  silhouetteFadeTransition,
  type StudioSfxCue,
  type TransitionSfxSpec,
} from '../../shared';
import {
  SABEEL_TOOL_ALAMAL_CONFIG,
  getToolAlamalRmsAtTime,
} from './config';
import { Scene01HeartAndHourglass } from './scenes/Scene01HeartAndHourglass';
import { Scene02MosqueCongregation } from './scenes/Scene02MosqueCongregation';
import { Scene03ImamDhuhrCondition } from './scenes/Scene03ImamDhuhrCondition';
import { Scene04MarufRebukeAwe } from './scenes/Scene04MarufRebukeAwe';
import { Scene05TheSingleBreath } from './scenes/Scene05TheSingleBreath';
import { Scene06ObjectiveDawnPrayer } from './scenes/Scene06ObjectiveDawnPrayer';

const HALAL = BRAND_THEME.assets.halalFoley;
const SFX = BRAND_THEME.assets.studioSfx;

const { starts, scenes, transitions, totalDurationInFrames, fps } = SABEEL_TOOL_ALAMAL_CONFIG;

/**
 * Mandatory Audible Click-Free Halal Transition SFX (Official v10.2 Standard)
 * Pairs ALL 5 official transitions (`03`, `05`, `06`, `24`, `17`) with calibrated halal SFX!
 */
const TRANSITION_SFX_SPECS: readonly TransitionSfxSpec[] = [
  { id: 'tx-s1-s2-doorway', atFrame: starts.s2, transition: '03' },
  { id: 'tx-s2-s3-look', atFrame: starts.s3, transition: '05' },
  { id: 'tx-s3-s4-punch', atFrame: starts.s4, transition: '06' },
  { id: 'tx-s4-s5-silhouette', atFrame: starts.s5, transition: '24' },
  { id: 'tx-s5-s6-dawn', atFrame: starts.s6, transition: '17' },
];

/**
 * Beat-Synced 100% Instrument-Free Halal Story Foley (`ZERO ding.wav`, `ZERO musical instruments`)
 */
const STORY_SFX_CUES: readonly StudioSfxCue[] = [
  // Scene 1: Living heartbeat on opening + dull thud as dark mist shrouds the heart ("فسد قلبي!")
  {
    id: 's1-heart-pulse',
    sec: 0.35,
    src: HALAL.heartbeatLivingPulse,
    durationFrames: 54,
    volume: 0.1,
    fadeInFrames: 4,
    fadeOutFrames: 14,
    duckStrength: 0.32,
  },
  {
    id: 's1-heart-corrupt-thud',
    sec: 4.35,
    src: HALAL.dullHeavyThud,
    durationFrames: 28,
    volume: 0.135,
    fadeInFrames: 2,
    fadeOutFrames: 10,
    duckStrength: 0.24,
  },
  // Scene 2: Polite back-and-forth cloth rustle + gentle step into Mihrab
  {
    id: 's2-imam-refuse-cloth',
    sec: 12.15,
    src: SFX.clothWhoosh,
    durationFrames: 22,
    volume: 0.12,
    fadeInFrames: 2,
    fadeOutFrames: 7,
    duckStrength: 0.26,
  },
  {
    id: 's2-mihrab-settle',
    sec: 14.85,
    src: SFX.impactSoft,
    durationFrames: 20,
    volume: 0.11,
    fadeInFrames: 2,
    fadeOutFrames: 7,
    duckStrength: 0.26,
  },
  // Scene 3: Imam waves off Asr prayer + Ma'ruf startled intake
  {
    id: 's3-asr-wave',
    sec: 23.25,
    src: SFX.swooshShort,
    durationFrames: 20,
    volume: 0.125,
    fadeInFrames: 2,
    fadeOutFrames: 7,
    duckStrength: 0.24,
  },
  // Scene 4: Shattering of Long Hope mirage bridge + soaring mosque dome skylight ("نعوذ بالله من طول الأمل!")
  {
    id: 's4-mirage-shatter',
    sec: 29.55,
    src: HALAL.stonesDustCrumble,
    durationFrames: 42,
    volume: 0.13,
    fadeInFrames: 2,
    fadeOutFrames: 14,
    duckStrength: 0.22,
  },
  {
    id: 's4-dome-refuge-bloom',
    sec: 30.15,
    src: HALAL.sanctuaryDawnOpen,
    durationFrames: 64,
    volume: 0.085,
    fadeInFrames: 8,
    fadeOutFrames: 18,
    duckStrength: 0.34,
  },
  // Scene 5: Fragile breath air ribbon + quiet suspended droplet stillness ("لا أضمن أن يعود!")
  {
    id: 's5-exhale-breeze',
    sec: 39.65,
    src: HALAL.awakeningDawnBreeze,
    durationFrames: 52,
    volume: 0.075,
    fadeInFrames: 8,
    fadeOutFrames: 16,
    duckStrength: 0.34,
  },
  {
    id: 's5-no-return-drop',
    sec: 41.85,
    src: SFX.waterDrop,
    durationFrames: 22,
    volume: 0.135,
    fadeInFrames: 1,
    fadeOutFrames: 7,
    duckStrength: 0.22,
  },
  // Scene 6: Quiet serene dawn birds outside the unified Mosque Hall
  {
    id: 's6-dawn-clarity',
    sec: 46.8,
    src: HALAL.dawnBirdsAwakening,
    durationFrames: 76,
    volume: 0.055,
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
 * «نعوذ بالله من طول الأمل — قصة معروف الكرخي في المسجد»
 * Sabeel Studio v10.2 Official Expressive Emotions + Pure Code 2.5D Stage-Lock (30fps Native · Zero Text · Faceless)
 */
export const SabeelToolAlamalMain: React.FC = () => {
  return (
    <div
      dir="rtl"
      lang="ar"
      style={{
        width: '100%',
        height: '100%',
        position: 'relative',
        backgroundColor: '#0A0D10',
        overflow: 'hidden',
      }}
    >
      {/* 1. Primary Broadcast-Mastered Voiceover (starts instantaneously at frame 0) */}
      <Sequence from={0} durationInFrames={SABEEL_TOOL_ALAMAL_CONFIG.audioDurationFrames}>
        <Audio src={staticFile(SABEEL_TOOL_ALAMAL_CONFIG.audioSrc)} volume={0.96} />
      </Sequence>

      {/* 2. Subtle Voice-Ducked Halal Organic Mosque Air Bed (tucked gently under live sermon) */}
      <DuckedAtmosphereBed
        src={SABEEL_TOOL_ALAMAL_CONFIG.atmosphereBed}
        durationInFrames={totalDurationInFrames}
        baseVolume={0.014}
        getRms={getToolAlamalRmsAtTime}
        duckStrength={0.52}
        fadeInFrames={8}
        fadeOutFrames={20}
      />

      {/* 3. Mandatory Audible Halal Transition SFX + Beat-Synced Story Foley */}
      <FadedSfxTrack
        cues={ALL_SFX_CUES}
        getRms={getToolAlamalRmsAtTime}
        defaultDuckStrength={0.24}
        fps={fps}
      />

      {/* 4. 6-Scene Grand Mosque Parable with 5 Official 30-Catalog Transitions */}
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={scenes.s1Frames}>
          <Scene01HeartAndHourglass />
        </TransitionSeries.Sequence>

        {/* T1->2: 03 Doorway (Stepping through Islamic pointed sanctuary arch into the Grand Dhuhr Mosque Hall!) */}
        <StudioSceneTransition
          presentation={doorwayTransition({
            archStyle: 'islamicPointed',
            centerX: 50,
            floorYPct: 79,
            frameColor: '#E8BE78',
            jambColor: '#231811',
            glowColor: '#FFF1C8',
          })}
          timing={linearTiming({ durationInFrames: transitions.s1ToS2Doorway })}
        />

        <TransitionSeries.Sequence durationInFrames={scenes.s2Frames}>
          <Scene02MosqueCongregation />
        </TransitionSeries.Sequence>

        {/* T2->3: 05 Look & Reveal (Following the Imam's pivot from the Mihrab to face the congregation!) */}
        <StudioSceneTransition
          presentation={lookAndRevealTransition({
            lookDirection: 'right',
            focalX: 46,
            focalY: 56,
            vignetteColor: 'rgba(16, 12, 9, 0.62)',
          })}
          timing={linearTiming({ durationInFrames: transitions.s2ToS3Look })}
        />

        <TransitionSeries.Sequence durationInFrames={scenes.s3Frames}>
          <Scene03ImamDhuhrCondition />
        </TransitionSeries.Sequence>

        {/* T3->4: 06 Punch Zoom (Electric dramatic punch right into Ma'ruf al-Karkhi's awakening rebuke!) */}
        <StudioSceneTransition
          presentation={punchZoomTransition({
            focalX: 58,
            focalY: 56,
            strength: 0.24,
            shakePx: 5,
            vignetteTint: 'rgba(12, 18, 34, 0.72)',
          })}
          timing={linearTiming({ durationInFrames: transitions.s3ToS4Punch })}
        />

        <TransitionSeries.Sequence durationInFrames={scenes.s4Frames}>
          <Scene04MarufRebukeAwe />
        </TransitionSeries.Sequence>

        {/* T4->5: 24 Silhouette Fade (Reverent hushed dissolve into the candlelit Scholar's alcove!) */}
        <StudioSceneTransition
          presentation={silhouetteFadeTransition({
            espressoColor: '#08101E',
            haloColor: 'rgba(196, 222, 250, 0.34)',
          })}
          timing={linearTiming({ durationInFrames: transitions.s4ToS5Silhouette })}
        />

        <TransitionSeries.Sequence durationInFrames={scenes.s5Frames}>
          <Scene05TheSingleBreath />
        </TransitionSeries.Sequence>

        {/* T5->6: 17 Day to Night -> nightToDay (Night stillness blooming into golden Dawn clarity in the Mosque!) */}
        <StudioSceneTransition
          presentation={dayToNightTransition({
            mode: 'nightToDay',
            showCelestialArc: true,
          })}
          timing={linearTiming({ durationInFrames: transitions.s5ToS6Dawn })}
        />

        <TransitionSeries.Sequence durationInFrames={scenes.s6Frames}>
          <Scene06ObjectiveDawnPrayer />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      {/* 5. Retention-Friendly 1.00s (30f) Luminous-Float Outro in Calm Upper Dawn Dome Sky */}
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
