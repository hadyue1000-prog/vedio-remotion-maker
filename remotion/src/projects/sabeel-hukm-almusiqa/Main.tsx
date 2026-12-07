import React from 'react';
import { Audio, Sequence, staticFile } from 'remotion';
import { TransitionSeries, linearTiming } from '@remotion/transitions';
import {
  BRAND_THEME,
  SnappyStingOutro,
  StudioSceneTransition,
  TopCornerSignature,
} from '../../shared';
import { HYBRID_SCENES, SABEEL_HUKM_CONFIG } from './config';
import { HybridScenePlate } from './components/HybridScenePlate';
import { HybridCaptionOverlay } from './components/HybridCaptionOverlay';
import { createHybridTransition } from './components/CinemaTransitions';

export interface SabeelHukmAlmusiqaProps {
  /**
   * Controls the Sabeel-styled animated Arabic Captions layer driven by `scenes.json`.
   * - `false` (default on canonical `sabeel-hukm-almusiqa`): 100% Pure Visual per `GEMINI.md` v9.0
   * - `true` (on `sabeel-hukm-almusiqa-captions`): Animated Dubai Arabic Captions per hybrid workflow test
   */
  showCaptions?: boolean;
  /** Internal fast hybrid compositor flag: renders only transparent Remotion overlays (no video decoding). */
  overlayOnly?: boolean;
}

const HALAL = BRAND_THEME.assets.halalFoley;
const SFX = BRAND_THEME.assets.studioSfx;

interface HalalSfxCue {
  id: string;
  sec: number;
  src: string;
  durationFrames: number;
  volume: number;
}

/**
 * Ultra-restrained, 100% instrument-free real-world halal micro-foley.
 * Strictly NO musical instruments and NO `ding.wav`.
 * Kept completely quiet after 41.2s so the authentic mosque interruption & laughter breathe naturally!
 */
const HALAL_SFX_CUES: HalalSfxCue[] = [
  // Opening gentle sanctuary breeze under scale settling
  { id: 's1-open-breeze', sec: 0.08, src: HALAL.awakeningDawnBreeze, durationFrames: 64, volume: 0.042 },
  // Subtle cloth/air transition into Hadith 1 silk & basalt corridor
  { id: 't1-cloth', sec: 4.68, src: SFX.clothWhoosh, durationFrames: 16, volume: 0.048 },
  // Soft low impact accent on "والخمرَ والمعازف"
  { id: 's2-warning-soft', sec: 9.88, src: SFX.impactSoft, durationFrames: 20, volume: 0.055 },
  // Transition into nocturnal rain-puddle basalt hall
  { id: 't2-cloth', sec: 11.88, src: SFX.clothWhoosh, durationFrames: 16, volume: 0.045 },
  { id: 's3-night-rain', sec: 12.2, src: HALAL.rainWindowGlass, durationFrames: 120, volume: 0.028 },
  // Transition into cracked dawn courtyard + subtle stone crack crumble
  { id: 's4-crack-stone', sec: 19.35, src: HALAL.stonesDustCrumble, durationFrames: 36, volume: 0.058 },
  { id: 's4-verdict-thud', sec: 20.98, src: HALAL.dullHeavyThud, durationFrames: 24, volume: 0.068 },
  // Warm relief breeze into Ibn al-Qayyim sunlit library
  { id: 't4-dawn-open', sec: 23.25, src: HALAL.sanctuaryDawnOpen, durationFrames: 54, volume: 0.045 },
  // Silky transition into duff comparison & macro study
  { id: 't5-cloth', sec: 30.18, src: SFX.clothWhoosh, durationFrames: 15, volume: 0.04 },
  { id: 't6-cloth', sec: 35.78, src: SFX.clothWhoosh, durationFrames: 15, volume: 0.036 },
  // Warm golden breeze into closing fellowship arch (over gentle laughter)
  { id: 's9-golden-breeze', sec: 47.75, src: HALAL.awakeningDawnBreeze, durationFrames: 72, volume: 0.035 },
];

export const SabeelHukmAlmusiqaMain: React.FC<SabeelHukmAlmusiqaProps> = ({
  showCaptions = false,
  overlayOnly = false,
}) => {
  const {
    masteredAudioSrc,
    atmosphereBedSrc,
    totalDurationInFrames,
    outro,
    fps,
  } = SABEEL_HUKM_CONFIG;

  if (overlayOnly) {
    return (
      <div
        dir="rtl"
        lang="ar"
        style={{
          width: '100%',
          height: '100%',
          backgroundColor: 'transparent',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {showCaptions && <HybridCaptionOverlay />}
        <Sequence from={outro.startFrame} durationInFrames={outro.durationFrames}>
          <SnappyStingOutro mode="overlay" soundVolume={0} />
        </Sequence>
        <TopCornerSignature
          top={136}
          outroStartFrame={outro.startFrame}
          showProgressThread={showCaptions}
        />
      </div>
    );
  }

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
      {/* 1. Primary Voiceover (EBU R128 mastered -14.5 LUFS, 0ms alignment with assets/voiceover.mp3) */}
      <Sequence from={0} durationInFrames={totalDurationInFrames}>
        <Audio src={staticFile(masteredAudioSrc)} volume={0.96} />
      </Sequence>

      {/* 2. Ultra-Subtle 100% Instrument-Free Halal Atmospheric Bed (with silence drops at key beats) */}
      <Sequence from={0} durationInFrames={totalDurationInFrames}>
        <Audio src={staticFile(atmosphereBedSrc)} volume={0.026} />
      </Sequence>

      {/* 3. Restrained 100% Halal Micro-Foley (zero musical instruments) */}
      {HALAL_SFX_CUES.map((cue) => (
        <Sequence
          key={cue.id}
          from={Math.max(0, Math.round(cue.sec * fps))}
          durationInFrames={cue.durationFrames}
        >
          <Audio src={cue.src} volume={cue.volume} />
        </Sequence>
      ))}

      {/* 4. Automated 9-Scene Hybrid Veo Timeline read straight from `scenes.json` (all clips muted) */}
      <TransitionSeries>
        {HYBRID_SCENES.map((scene) => (
          <React.Fragment key={scene.id}>
            <TransitionSeries.Sequence durationInFrames={scene.sequenceDurationFrames}>
              <HybridScenePlate scene={scene} captionsEnabled={showCaptions} />
            </TransitionSeries.Sequence>
            {scene.transitionAfter && (
              <StudioSceneTransition
                presentation={createHybridTransition(scene.transitionAfter.type)}
                timing={linearTiming({ durationInFrames: scene.transitionAfter.frames })}
              />
            )}
          </React.Fragment>
        ))}
      </TransitionSeries>

      {/* 5. Optional Sabeel-Branded Animated Arabic Captions (`scenes.json` driven) */}
      {showCaptions && <HybridCaptionOverlay />}

      {/* 6. Fast 1.00s (30f) Overlapping Overlay Outro with Silky Halal `logoSilkBloom` */}
      <Sequence from={outro.startFrame} durationInFrames={outro.durationFrames}>
        <SnappyStingOutro mode="overlay" soundVolume={0.28} />
      </Sequence>

      {/* 7. Clean Top-Right Sabeel Watermark Emblem */}
      <TopCornerSignature top={136} outroStartFrame={outro.startFrame} />
    </div>
  );
};
