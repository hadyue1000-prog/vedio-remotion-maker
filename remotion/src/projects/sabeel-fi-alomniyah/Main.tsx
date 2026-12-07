import React from 'react';
import { Audio, Sequence, staticFile } from 'remotion';
import { TransitionSeries, linearTiming } from '@remotion/transitions';
import {
  BRAND_THEME,
  SnappyStingOutro,
  StudioSceneTransition,
  TopCornerSignature,
  glitchTearTransition,
  maskRevealTransition,
  sliceTransition,
  staggerTransition,
  whipPanTransition,
  zoomThroughTransition,
} from '../../shared';
import { SABEEL_OMNIYAH_CONFIG } from './config';
import { Scene01IfIWereAmongThem } from './scenes/Scene01IfIWereAmongThem';
import { Scene02AwakeningAndDigging } from './scenes/Scene02AwakeningAndDigging';
import { Scene03BuriedHeartbeat } from './scenes/Scene03BuriedHeartbeat';
import { Scene04CryFromThePit } from './scenes/Scene04CryFromThePit';
import { Scene05ShatterCoverConfrontSoul } from './scenes/Scene05ShatterCoverConfrontSoul';
import { Scene06OneSubhanAllahJewel } from './scenes/Scene06OneSubhanAllahJewel';
import { Scene07ShatteringFleetingMirages } from './scenes/Scene07ShatteringFleetingMirages';
import { Scene08GiftOfTheNewDay } from './scenes/Scene08GiftOfTheNewDay';

const SFX = BRAND_THEME.assets.studioSfx;

interface SfxCue {
  id: string;
  sec: number;
  src: string;
  durationFrames: number;
  volume: number;
}

const SFX_CUES: SfxCue[] = [
  // Scene 1: Twilight Graves -> Underground Plunge -> Pounding on Stone Slabs ("طلعوني بس يوم واحد!")
  { id: 's1-open-deep', sec: 0.0, src: SFX.impactDeep, durationFrames: 54, volume: 0.2 },
  { id: 's1-open-air', sec: 0.03, src: SFX.swooshShort, durationFrames: 28, volume: 0.13 },
  { id: 's1-plunge', sec: 4.2, src: SFX.zoomThrough, durationFrames: 46, volume: 0.17 },
  { id: 's1-pound-1', sec: 7.95, src: SFX.impactHit, durationFrames: 38, volume: 0.17 },
  { id: 's1-pound-2', sec: 9.15, src: SFX.impactDeep, durationFrames: 52, volume: 0.19 },

  // Transition 1 (10.45s): Whip Pan Up -> Reality Snap ("في الأمنية!")
  { id: 't1-whip-up', sec: 10.35, src: SFX.whipPan, durationFrames: 34, volume: 0.18 },
  { id: 's2-wake-ding', sec: 11.95, src: SFX.ding, durationFrames: 42, volume: 0.14 },

  // Scene 2: Digging Grave Trench in Room Floor & Sliding 5 Cedar Planks Shut
  {
    id: 's2-dig-and-planks',
    sec: 14.8,
    src: staticFile(SABEEL_OMNIYAH_CONFIG.foley.earthDigPlanks),
    durationFrames: 288,
    volume: 0.24,
  },

  // Transition 2 (19.85s): Diamond Mask -> Subterranean Pit & Accelerating Heartbeat
  { id: 't2-diamond', sec: 19.75, src: SFX.swooshShort, durationFrames: 28, volume: 0.15 },
  {
    id: 's3-heartbeat-sub',
    sec: 21.55,
    src: staticFile(SABEEL_OMNIYAH_CONFIG.foley.heartbeatSub),
    durationFrames: 372,
    volume: 0.26,
  },

  // Transition 3 (27.75s): Glitch Tear -> 3 Desperate Cries of "رب ارجعون!"
  { id: 't3-glitch', sec: 27.65, src: SFX.glitchTrans, durationFrames: 28, volume: 0.15 },
  { id: 's4-cry-1', sec: 27.97, src: SFX.impactSoft, durationFrames: 36, volume: 0.15 },
  { id: 's4-cry-2', sec: 31.6, src: SFX.impactSoft, durationFrames: 36, volume: 0.16 },
  { id: 's4-cry-3', sec: 34.23, src: SFX.impactHit, durationFrames: 40, volume: 0.17 },
  { id: 's4-smash-riser', sec: 34.65, src: SFX.riser, durationFrames: 92, volume: 0.15 },

  // Scene 5 (36.20s): EXPLOSIVE WOOD COVER SMASH INTO SUNLIT COURTYARD!
  {
    id: 's5-wood-smash',
    sec: 36.2,
    src: staticFile(SABEEL_OMNIYAH_CONFIG.foley.woodCoverSmash),
    durationFrames: 132,
    volume: 0.27,
  },
  { id: 's5-smash-deep', sec: 36.2, src: SFX.impactDeep, durationFrames: 64, volume: 0.22 },
  { id: 's5-soul-awaken', sec: 43.1, src: SFX.ding, durationFrames: 44, volume: 0.15 },

  // Transition 5 (48.78s): Zoom Through -> Cosmic Barzakh Scale
  { id: 't5-zoom', sec: 48.68, src: SFX.zoomThrough, durationFrames: 44, volume: 0.17 },
  { id: 's6-pearl-ding', sec: 52.7, src: SFX.ding, durationFrames: 48, volume: 0.17 },
  { id: 's6-scale-tip', sec: 52.85, src: SFX.impactSoft, durationFrames: 36, volume: 0.15 },
  {
    id: 's6-iron-gate-seal',
    sec: 57.35,
    src: staticFile(SABEEL_OMNIYAH_CONFIG.foley.ironGateSeal),
    durationFrames: 96,
    volume: 0.25,
  },
  { id: 's6-seal-deep', sec: 57.4, src: SFX.impactDeep, durationFrames: 56, volume: 0.18 },

  // Transition 6 (59.65s): Stagger Vertical -> Crimson Mirage Canyon
  { id: 't6-stagger', sec: 59.55, src: SFX.swipe, durationFrames: 38, volume: 0.17 },
  { id: 's7-hourglass-tick', sec: 61.2, src: SFX.tick, durationFrames: 18, volume: 0.13 },
  { id: 's7-hourglass-tick2', sec: 63.0, src: SFX.tick, durationFrames: 18, volume: 0.13 },
  {
    id: 's7-mirage-shatter',
    sec: 65.5,
    src: staticFile(SABEEL_OMNIYAH_CONFIG.foley.glassMirageShatter),
    durationFrames: 90,
    volume: 0.25,
  },
  { id: 's7-shatter-hit', sec: 65.5, src: SFX.impactHit, durationFrames: 42, volume: 0.18 },

  // Transition 7 (70.90s): Diagonal Razor Slice -> Grand Sunrise Finale ("إحنا عشنا النهاردة!")
  { id: 't7-slice-dawn', sec: 70.8, src: SFX.sliceChop, durationFrames: 32, volume: 0.18 },
  { id: 's8-portal-ding', sec: 71.35, src: SFX.ding, durationFrames: 46, volume: 0.15 },
  { id: 's8-sujood-soft', sec: 78.2, src: SFX.impactSoft, durationFrames: 34, volume: 0.13 },
  { id: 's8-lived-riser', sec: 81.1, src: SFX.riser, durationFrames: 82, volume: 0.13 },
  { id: 's8-lived-ding', sec: 82.45, src: SFX.ding, durationFrames: 48, volume: 0.17 },
  { id: 's8-birds-swoosh', sec: 82.5, src: SFX.swooshShort, durationFrames: 30, volume: 0.14 },

  // Transition 8 (85.26s): Golden Iris -> 1.25s SnappyStingOutro
  { id: 't8-outro-iris', sec: 85.18, src: SFX.swooshShort, durationFrames: 26, volume: 0.16 },
];

export const SabeelFiAlomniyahMain: React.FC = () => {
  const { scenes, transitions, starts, audioSrc, audioDurationFrames, foley, totalDurationInFrames, fps } =
    SABEEL_OMNIYAH_CONFIG;

  return (
    <div
      dir="rtl"
      lang="ar"
      style={{
        width: '100%',
        height: '100%',
        backgroundColor: BRAND_THEME.colors.backgroundDark,
        position: 'relative',
      }}
    >
      {/* 1. Mastered Narrative Voiceover (-14.5 LUFS, 0.03s instant voice onset) */}
      <Sequence from={0} durationInFrames={audioDurationFrames}>
        <Audio src={staticFile(audioSrc)} volume={1.0} />
      </Sequence>

      {/* 2. Subtle Instrument-Free Halal Atmospheric Air Bed (with silence drops at 36.2s, 57.5s, 71.2s) */}
      <Sequence from={0} durationInFrames={totalDurationInFrames}>
        <Audio src={staticFile(foley.atmosphereBed)} volume={0.14} />
      </Sequence>

      {/* 3. Bespoke Physical Foley + 16-SFX Studio Layer */}
      {SFX_CUES.map((cue) => (
        <Sequence
          key={cue.id}
          from={Math.max(0, Math.round(cue.sec * fps))}
          durationInFrames={cue.durationFrames}
        >
          <Audio src={cue.src} volume={cue.volume} />
        </Sequence>
      ))}

      {/* 4. 8-Act Pure Visual Animated Short Film (100% Zero On-Screen Text) + 1.25s SnappyStingOutro */}
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={scenes.s1Frames}>
          <Scene01IfIWereAmongThem />
        </TransitionSeries.Sequence>
        <StudioSceneTransition
          presentation={whipPanTransition({ direction: 'up', accentColor: '#FFE49C' })}
          timing={linearTiming({ durationInFrames: transitions.t1WhipUp })}
        />

        <TransitionSeries.Sequence durationInFrames={scenes.s2Frames}>
          <Scene02AwakeningAndDigging />
        </TransitionSeries.Sequence>
        <StudioSceneTransition
          presentation={maskRevealTransition({ shape: 'diamond', originX: 52, originY: 82, ringColor: '#BA855E' })}
          timing={linearTiming({ durationInFrames: transitions.t2Diamond })}
        />

        <TransitionSeries.Sequence durationInFrames={scenes.s3Frames}>
          <Scene03BuriedHeartbeat />
        </TransitionSeries.Sequence>
        <StudioSceneTransition
          presentation={glitchTearTransition({ accentColor: '#FF6B63' })}
          timing={linearTiming({ durationInFrames: transitions.t3Glitch })}
        />

        <TransitionSeries.Sequence durationInFrames={scenes.s4Frames}>
          <Scene04CryFromThePit />
        </TransitionSeries.Sequence>
        <StudioSceneTransition
          presentation={sliceTransition({ orientation: 'horizontal', accentColor: '#FFFDF5' })}
          timing={linearTiming({ durationInFrames: transitions.t4SliceH })}
        />

        <TransitionSeries.Sequence durationInFrames={scenes.s5Frames}>
          <Scene05ShatterCoverConfrontSoul />
        </TransitionSeries.Sequence>
        <StudioSceneTransition
          presentation={zoomThroughTransition({ focalX: 50, focalY: 58, glowColor: '#FFE49C' })}
          timing={linearTiming({ durationInFrames: transitions.t5Zoom })}
        />

        <TransitionSeries.Sequence durationInFrames={scenes.s6Frames}>
          <Scene06OneSubhanAllahJewel />
        </TransitionSeries.Sequence>
        <StudioSceneTransition
          presentation={staggerTransition({ direction: 'vertical', bars: 6, accentColor: '#8CB6F0' })}
          timing={linearTiming({ durationInFrames: transitions.t6Stagger })}
        />

        <TransitionSeries.Sequence durationInFrames={scenes.s7Frames}>
          <Scene07ShatteringFleetingMirages />
        </TransitionSeries.Sequence>
        <StudioSceneTransition
          presentation={sliceTransition({ orientation: 'diagonal', accentColor: '#FFE49C' })}
          timing={linearTiming({ durationInFrames: transitions.t7SliceD })}
        />

        <TransitionSeries.Sequence durationInFrames={scenes.s8Frames}>
          <Scene08GiftOfTheNewDay />
        </TransitionSeries.Sequence>
        <StudioSceneTransition
          presentation={maskRevealTransition({ shape: 'iris', originX: 55, originY: 42, ringColor: '#FFE49C' })}
          timing={linearTiming({ durationInFrames: transitions.t8Iris })}
        />

        <TransitionSeries.Sequence durationInFrames={scenes.outroFrames}>
          <SnappyStingOutro />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      {/* 5. Pure Visual Emblem Signature (Zero HTML Text) */}
      <TopCornerSignature top={136} outroStartFrame={starts.outro} />
    </div>
  );
};
