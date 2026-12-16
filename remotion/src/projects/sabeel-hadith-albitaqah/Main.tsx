import React from 'react';
import { Audio, Sequence, staticFile } from 'remotion';
import {
  BRAND_THEME,
  DuckedAtmosphereBed,
  FadedSfxTrack,
  SnappyStingOutro,
  TopCornerSignature,
  buildTransitionSfxCues,
  type StudioSfxCue,
  type TransitionSfxSpec,
} from '../../shared';
import { SABEEL_HADITH_ALBITAQAH_CONFIG, getSabeelHadithAlbitaqahRmsAtTime } from './config';
import { Scene01Opening } from './scenes/Scene01Opening';

const HALAL = BRAND_THEME.assets.halalFoley;

/**
 * Official Mandatory Audible Transition SFX List (100% Halal, Click-Free):
 * Add one entry per scene cut inside `<TransitionSeries>` (e.g. `{ id: 't12', atFrame: starts.s2, transition: '27' }`)
 * so every scene transition automatically gets its calibrated audible halal sound effect!
 */
const TRANSITION_SFX_SPECS: readonly TransitionSfxSpec[] = [];

/**
 * 100% Instrument-Free Halal Story Micro-Foley (click-free raised-cosine fades via <FadedSfxTrack />)
 * Strictly NO musical instruments and NO `ding.wav`.
 */
const STORY_SFX_CUES: readonly StudioSfxCue[] = [
  {
    id: 's1-open-breeze',
    sec: 0.05,
    src: HALAL.awakeningDawnBreeze,
    durationFrames: 68,
    volume: 0.055,
    fadeInFrames: 6,
    fadeOutFrames: 12,
    duckStrength: 0.35,
  },
];

const ALL_SFX_CUES: readonly StudioSfxCue[] = [
  ...buildTransitionSfxCues(TRANSITION_SFX_SPECS, SABEEL_HADITH_ALBITAQAH_CONFIG.fps),
  ...STORY_SFX_CUES,
];

export const SabeelHadithAlbitaqahMain: React.FC = () => {
  const {
    audioSrc,
    audioDurationFrames,
    atmosphereBed,
    starts,
    scenes,
    totalDurationInFrames,
  } = SABEEL_HADITH_ALBITAQAH_CONFIG;

  return (
    <div
      dir="rtl"
      lang="ar"
      style={{
        width: '100%',
        height: '100%',
        backgroundColor: BRAND_THEME.colors.backgroundDark,
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* 1. Primary Voiceover (EBU R128 mastered -14.5 LUFS — run `node scripts/prepare-v4-audio.mjs` to create sermon.wav) */}
      <Sequence from={0} durationInFrames={audioDurationFrames}>
        <Audio src={staticFile(audioSrc)} volume={0.96} />
      </Sequence>

      {/* 2. Voice-Ducked 100% Halal Atmospheric Bed (mono-safe sub-bass, zero phase cancellation) */}
      <DuckedAtmosphereBed
        src={atmosphereBed}
        durationInFrames={totalDurationInFrames}
        baseVolume={0.036}
        getRms={getSabeelHadithAlbitaqahRmsAtTime}
        duckStrength={0.42}
      />

      {/* 3. Click-Free Beat-Synced Halal Foley + Mandatory Audible Transition SFX */}
      <FadedSfxTrack cues={ALL_SFX_CUES} getRms={getSabeelHadithAlbitaqahRmsAtTime} />

      {/* 4. Scenes (prefer clean Hard Cuts + 2–5 single-mount official transitions '01'..'30' paired with TRANSITION_SFX_SPECS) */}
      <Sequence from={starts.s1} durationInFrames={scenes.s1Frames}>
        <Scene01Opening />
      </Sequence>

      {/* 5. Retention-Friendly v10 Luminous-Float Outro in Upper Negative Space */}
      <Sequence from={starts.outro} durationInFrames={scenes.outroFrames}>
        <SnappyStingOutro mode="luminous-float" anchorYPercent={34} soundVolume={0.3} />
      </Sequence>

      {/* 6. Calibrated Top-Right Channel Watermark (default top=188 clears Shorts/Reels/TikTok chrome) */}
      <TopCornerSignature outroStartFrame={starts.outro} />
    </div>
  );
};
