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
  pageFlipTransition,
  paperCutTransition,
  punchZoomTransition,
  whipPanOfficialTransition,
  type StudioSfxCue,
  type TransitionSfxSpec,
} from '../../shared';
import {
  SABEEL_UQDAT_ALHABL_CONFIG,
  getSabeelUqdatAlhablRmsAtTime,
} from './config';
import { Scene01DoYouLoveMe } from './scenes/Scene01DoYouLoveMe';
import { Scene02SwearingOnMushaf } from './scenes/Scene02SwearingOnMushaf';
import { Scene03ComicExplosion } from './scenes/Scene03ComicExplosion';
import { Scene04KnotOfTheRope } from './scenes/Scene04KnotOfTheRope';
import { Scene05TheUnbreakableSalabah } from './scenes/Scene05TheUnbreakableSalabah';
import { Scene06StillAsItWas } from './scenes/Scene06StillAsItWas';
import { Scene07PressureAndSugar } from './scenes/Scene07PressureAndSugar';
import { Scene08FrontRowBachelors } from './scenes/Scene08FrontRowBachelors';

const HALAL = BRAND_THEME.assets.halalFoley;
const SFX = BRAND_THEME.assets.studioSfx;

const { starts, scenes, transitions, totalDurationInFrames, fps } = SABEEL_UQDAT_ALHABL_CONFIG;

/**
 * Mandatory Audible Click-Free Halal Transition SFX (Official v10.1 Standard)
 * Automatically pairs ALL 7 scene transitions (`06`, `05`, `27`, `08`, `17`, `14`, `03`) with calibrated halal SFX!
 */
const TRANSITION_SFX_SPECS: readonly TransitionSfxSpec[] = [
  { id: 'tx-s1-s2-punch', atFrame: starts.s2, transition: '06' },
  { id: 'tx-s2-s3-look', atFrame: starts.s3, transition: '05' },
  { id: 'tx-s3-s4-pageflip', atFrame: starts.s4, transition: '27' },
  { id: 'tx-s4-s5-whippan', atFrame: starts.s5, transition: '08' },
  { id: 'tx-s5-s6-daynight', atFrame: starts.s6, transition: '17' },
  { id: 'tx-s6-s7-papercut', atFrame: starts.s7, transition: '14' },
  { id: 'tx-s7-s8-doorway', atFrame: starts.s8, transition: '03' },
];

/**
 * Beat-Synced 100% Instrument-Free Halal Story Foley (`ZERO ding.wav`, `ZERO musical instruments`)
 */
const STORY_SFX_CUES: readonly StudioSfxCue[] = [
  // Scene 1: Playful doubt pop ("يا راجل؟!") & earnest oath cloth flourish ("والله العظيم!")
  {
    id: 's1-yaragel-pop',
    sec: 5.42,
    src: SFX.pop,
    durationFrames: 18,
    volume: 0.14,
    fadeInFrames: 1,
    fadeOutFrames: 6,
    duckStrength: 0.22,
  },
  {
    id: 's1-oath-whoosh',
    sec: 7.92,
    src: SFX.clothWhoosh,
    durationFrames: 24,
    volume: 0.13,
    fadeInFrames: 2,
    fadeOutFrames: 7,
    duckStrength: 0.24,
  },
  // Scene 3: Comedic Anger Explosion ("أنا بكرهك وبكره اللي وراكي كمان!")
  {
    id: 's3-anger-burst',
    sec: 17.42,
    src: SFX.impactHit,
    durationFrames: 28,
    volume: 0.15,
    fadeInFrames: 1,
    fadeOutFrames: 9,
    duckStrength: 0.2,
  },
  // Scene 4: Serene Madinan breeze + living heartbeat as the Golden Knot cinches ("كعقدة الحبل")
  {
    id: 's4-courtyard-breeze',
    sec: 21.1,
    src: HALAL.awakeningDawnBreeze,
    durationFrames: 56,
    volume: 0.055,
    fadeInFrames: 8,
    fadeOutFrames: 16,
    duckStrength: 0.36,
  },
  {
    id: 's4-knot-heart',
    sec: 27.35,
    src: HALAL.heartbeatLivingPulse,
    durationFrames: 62,
    volume: 0.105,
    fadeInFrames: 6,
    fadeOutFrames: 16,
    duckStrength: 0.3,
  },
  // Scene 5: Comedic Salabah rope tug-of-war heaves & elastic rebound
  {
    id: 's5-tug-heave1',
    sec: 30.65,
    src: SFX.swooshShort,
    durationFrames: 22,
    volume: 0.13,
    fadeInFrames: 2,
    fadeOutFrames: 6,
    duckStrength: 0.24,
  },
  {
    id: 's5-tug-heave2',
    sec: 32.68,
    src: SFX.impactSoft,
    durationFrames: 24,
    volume: 0.14,
    fadeInFrames: 1,
    fadeOutFrames: 8,
    duckStrength: 0.22,
  },
  // Scene 6: Warm golden dawn bloom on "فيبتسم ويقول: هي كحالها"
  {
    id: 's6-dawn-smile',
    sec: 42.42,
    src: HALAL.sanctuaryDawnOpen,
    durationFrames: 58,
    volume: 0.068,
    fadeInFrames: 8,
    fadeOutFrames: 16,
    duckStrength: 0.36,
  },
  // Scene 7: Pressure gauge redline pop + two sugar cubes splashing into teacup ("ضغط وسكر!")
  {
    id: 's7-gauge-pop',
    sec: 46.72,
    src: SFX.pop,
    durationFrames: 18,
    volume: 0.145,
    fadeInFrames: 1,
    fadeOutFrames: 6,
    duckStrength: 0.22,
  },
  {
    id: 's7-sugar-splash1',
    sec: 47.82,
    src: SFX.waterDrop,
    durationFrames: 20,
    volume: 0.15,
    fadeInFrames: 1,
    fadeOutFrames: 6,
    duckStrength: 0.2,
  },
  {
    id: 's7-sugar-splash2',
    sec: 48.28,
    src: SFX.waterDrop,
    durationFrames: 20,
    volume: 0.145,
    fadeInFrames: 1,
    fadeOutFrames: 6,
    duckStrength: 0.2,
  },
  // Scene 8: Right pressure gauge pop ("تجيب الضغط دلوقتي") + Parachute crate swoop & landing ("تستورده يعني!")
  {
    id: 's8-gauge-pop',
    sec: 59.95,
    src: SFX.pop,
    durationFrames: 18,
    volume: 0.145,
    fadeInFrames: 1,
    fadeOutFrames: 6,
    duckStrength: 0.22,
  },
  {
    id: 's8-parachute-whoosh',
    sec: 61.18,
    src: SFX.clothWhoosh,
    durationFrames: 28,
    volume: 0.135,
    fadeInFrames: 3,
    fadeOutFrames: 8,
    duckStrength: 0.24,
  },
  {
    id: 's8-crate-settle',
    sec: 62.52,
    src: HALAL.dullHeavyThud,
    durationFrames: 26,
    volume: 0.115,
    fadeInFrames: 2,
    fadeOutFrames: 9,
    duckStrength: 0.25,
  },
];

const ALL_SFX_CUES: readonly StudioSfxCue[] = [
  ...buildTransitionSfxCues(TRANSITION_SFX_SPECS, fps),
  ...STORY_SFX_CUES,
];

/**
 * «كيف حبك لي؟ كعقدة الحبل» — الشيخ سمير مصطفى
 * Sabeel Studio v10.1 Pure Code 2.5D Stage-Lock (30fps Native · 100% Zero Text · 100% Faceless · Zero Raster)
 */
export const SabeelUqdatAlhablMain: React.FC = () => {
  return (
    <div
      dir="rtl"
      lang="ar"
      style={{
        width: '100%',
        height: '100%',
        position: 'relative',
        backgroundColor: '#0E0A07',
        overflow: 'hidden',
      }}
    >
      {/* 1. Primary Broadcast-Mastered Voiceover (starts instantaneously at frame 0, first voice frame 1) */}
      <Sequence from={0} durationInFrames={SABEEL_UQDAT_ALHABL_CONFIG.audioDurationFrames}>
        <Audio src={staticFile(SABEEL_UQDAT_ALHABL_CONFIG.audioSrc)} volume={0.96} />
      </Sequence>

      {/* 2. Subtle Voice-Ducked Halal Warm Room Air Bed (tucked gently under live audience audio) */}
      <DuckedAtmosphereBed
        src={SABEEL_UQDAT_ALHABL_CONFIG.atmosphereBed}
        durationInFrames={totalDurationInFrames}
        baseVolume={0.016}
        getRms={getSabeelUqdatAlhablRmsAtTime}
        duckStrength={0.48}
        fadeInFrames={6}
        fadeOutFrames={18}
      />

      {/* 3. Mandatory Audible Halal Transition SFX + Beat-Synced Comedic & Story Micro-Foley */}
      <FadedSfxTrack
        cues={ALL_SFX_CUES}
        getRms={getSabeelUqdatAlhablRmsAtTime}
        defaultDuckStrength={0.24}
        fps={fps}
      />

      {/* 4. 8-Scene Comedic & Prophetic Expressive Cinema with 7 Official 30-Catalog Transitions */}
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={scenes.s1Frames}>
          <Scene01DoYouLoveMe />
        </TransitionSeries.Sequence>

        {/* T1->2: 06 Punch Zoom (Dynamic comedic punch into swearing by the Mushaf) */}
        <StudioSceneTransition
          presentation={punchZoomTransition({
            focalX: 54,
            focalY: 54,
            strength: 0.24,
            shakePx: 5,
            vignetteTint: 'rgba(18, 12, 8, 0.72)',
          })}
          timing={linearTiming({ durationInFrames: transitions.s1ToS2Punch })}
        />

        <TransitionSeries.Sequence durationInFrames={scenes.s2Frames}>
          <Scene02SwearingOnMushaf />
        </TransitionSeries.Sequence>

        {/* T2->3: 05 Look & Reveal (Subtle gaze pivot into Wife's persistent "بجد؟ طب بس مش باين") */}
        <StudioSceneTransition
          presentation={lookAndRevealTransition({
            lookDirection: 'left',
            focalX: 48,
            focalY: 56,
            vignetteColor: 'rgba(16, 11, 8, 0.64)',
          })}
          timing={linearTiming({ durationInFrames: transitions.s2ToS3Look })}
        />

        <TransitionSeries.Sequence durationInFrames={scenes.s3Frames}>
          <Scene03ComicExplosion />
        </TransitionSeries.Sequence>

        {/* T3->4: 27 Page Flip RTL (Turning a serene heritage page into the Prophetic Sunnah story!) */}
        <StudioSceneTransition
          presentation={pageFlipTransition({
            direction: 'rtl',
            pageEdgeColor: '#EFE0C4',
            spineShadowColor: 'rgba(18, 12, 8, 0.72)',
          })}
          timing={linearTiming({ durationInFrames: transitions.s3ToS4PageFlip })}
        />

        <TransitionSeries.Sequence durationInFrames={scenes.s4Frames}>
          <Scene04KnotOfTheRope />
        </TransitionSeries.Sequence>

        {/* T4->5: 08 Whip Pan RTL (Snappy comedic whip into pulling the unbreakable Salabah!) */}
        <StudioSceneTransition
          presentation={whipPanOfficialTransition({
            direction: 'right',
            accentColor: '#E8BE6E',
            blurStrength: 10,
          })}
          timing={linearTiming({ durationInFrames: transitions.s4ToS5WhipPan })}
        />

        <TransitionSeries.Sequence durationInFrames={scenes.s5Frames}>
          <Scene05TheUnbreakableSalabah />
        </TransitionSeries.Sequence>

        {/* T5->6: 17 Day to Night (Serene passing-time bridge into "كيف حال العقدة؟ هي كحالها") */}
        <StudioSceneTransition
          presentation={dayToNightTransition({
            mode: 'nightToDay',
            showCelestialArc: true,
          })}
          timing={linearTiming({ durationInFrames: transitions.s5ToS6DayNight })}
        />

        <TransitionSeries.Sequence durationInFrames={scenes.s6Frames}>
          <Scene06StillAsItWas />
        </TransitionSeries.Sequence>

        {/* T6->7: 14 Paper Cut (Crisp playful editorial return to the contemporary salon!) */}
        <StudioSceneTransition
          presentation={paperCutTransition({
            direction: 'rtl',
            orientation: 'vertical',
            layerColors: ['#2E4F51', '#A46A49', '#F0DFC6'],
            tearAmplitudePx: 22,
          })}
          timing={linearTiming({ durationInFrames: transitions.s6ToS7PaperCut })}
        />

        <TransitionSeries.Sequence durationInFrames={scenes.s7Frames}>
          <Scene07PressureAndSugar />
        </TransitionSeries.Sequence>

        {/* T7->8: 03 Doorway (Pointed Islamic arch opening into the mosque study riwaq for front-row bachelors) */}
        <StudioSceneTransition
          presentation={doorwayTransition({
            archStyle: 'islamicPointed',
            centerX: 50,
            floorYPct: 79,
            frameColor: '#E8C58E',
            jambColor: '#261C15',
            glowColor: '#FFF0C6',
          })}
          timing={linearTiming({ durationInFrames: transitions.s7ToS8Doorway })}
        />

        <TransitionSeries.Sequence durationInFrames={scenes.s8Frames}>
          <Scene08FrontRowBachelors />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      {/* 5. Retention-Friendly 1.00s (30f) Luminous-Float Outro in Calm Upper Mosque Dome */}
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
