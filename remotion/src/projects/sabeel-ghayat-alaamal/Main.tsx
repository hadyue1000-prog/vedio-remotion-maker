import React from 'react';
import { Audio, Sequence, staticFile } from 'remotion';
import { TransitionSeries, linearTiming } from '@remotion/transitions';
import {
  BRAND_THEME,
  SnappyStingOutro,
  StudioSceneTransition,
  TopCornerSignature,
  sliceTransition,
  staggerTransition,
  whipPanTransition,
  zoomThroughTransition,
} from '../../shared';
import { SABEEL_GHAYAT_ALAAMAL_CONFIG } from './config';
import { Scene01HardshipsInMyHand } from './scenes/Scene01HardshipsInMyHand';
import { Scene02MortalDoorAndTreasuryKeys } from './scenes/Scene02MortalDoorAndTreasuryKeys';
import { Scene03ThreeDivinePromises } from './scenes/Scene03ThreeDivinePromises';
import { Scene04GhayatAlAamal } from './scenes/Scene04GhayatAlAamal';
import { Scene05DivineGenerosity } from './scenes/Scene05DivineGenerosity';
import { Scene06AllCreationAsksAndReceives } from './scenes/Scene06AllCreationAsksAndReceives';
import { Scene07MosquitoLegOceanMetaphor } from './scenes/Scene07MosquitoLegOceanMetaphor';
import { Scene08LamentOfThoseWhoTurnedAway } from './scenes/Scene08LamentOfThoseWhoTurnedAway';

const HALAL = BRAND_THEME.assets.halalFoley;
const SFX = BRAND_THEME.assets.studioSfx;

interface SfxCue {
  id: string;
  sec: number;
  src: string;
  durationFrames: number;
  volume: number;
}

/**
 * Sabeel v8.0 100% Halal Foley & Tactile Story SFX Choreography (30fps Native)
 * Carefully balanced headroom (0.075–0.115) so mastered voiceover shines clearly at ~ -14.5 LUFS & True Peak <= -1.5 dBFS.
 */
const SFX_CUES: SfxCue[] = [
  // Scene 1 (0.00s–9.47s): Storm corridor stride -> Sovereign Golden Ring calms hardships
  { id: 's1-storm-steps', sec: 0.15, src: HALAL.rainThunderFootsteps, durationFrames: 95, volume: 0.075 },
  { id: 's1-sovereign-open', sec: 4.7, src: HALAL.sanctuaryDawnOpen, durationFrames: 54, volume: 0.1 },
  { id: 's1-hayy-breeze', sec: 6.8, src: HALAL.awakeningDawnBreeze, durationFrames: 85, volume: 0.085 },

  // Transition 1 (9.47s) -> Scene 2: Three Knocks on Locked Mortal Door -> Radiant Golden Treasury Keys
  { id: 't1-whip', sec: 9.38, src: SFX.whipPan, durationFrames: 14, volume: 0.085 },
  { id: 's2-knock-1', sec: 11.52, src: HALAL.doorKnockerBrass, durationFrames: 18, volume: 0.11 },
  { id: 's2-knock-2', sec: 12.07, src: HALAL.doorKnockerBrass, durationFrames: 18, volume: 0.11 },
  { id: 's2-knock-3', sec: 12.62, src: HALAL.doorKnockerBrass, durationFrames: 18, volume: 0.11 },
  { id: 's2-keys-reveal', sec: 13.52, src: HALAL.sanctuaryDawnOpen, durationFrames: 52, volume: 0.11 },
  { id: 's2-keys-chime', sec: 13.8, src: SFX.glassChime, durationFrames: 24, volume: 0.085 },

  // Transition 2 (16.87s) -> Scene 3: Three Divine Promises (Du'a Answered, Portal Opens Wide, Victory Shield!)
  { id: 't2-slice', sec: 16.78, src: SFX.sliceChop, durationFrames: 14, volume: 0.085 },
  { id: 's3-dua-pour', sec: 19.02, src: HALAL.waterPouringStream, durationFrames: 60, volume: 0.085 },
  { id: 's3-portal-knock', sec: 22.67, src: HALAL.doorKnockWood, durationFrames: 14, volume: 0.1 },
  { id: 's3-portal-open', sec: 22.79, src: HALAL.sanctuaryDawnOpen, durationFrames: 54, volume: 0.11 },
  { id: 's3-victory-shatter', sec: 25.82, src: HALAL.vortexChainsShatter, durationFrames: 42, volume: 0.11 },
  { id: 's3-victory-impact', sec: 25.82, src: SFX.impactSoft, durationFrames: 20, volume: 0.1 },

  // Transition 3 (28.30s) -> Scene 4: Ghayat Al-Aamal Beacon & Three Seekers Returning
  { id: 't3-zoom', sec: 28.22, src: SFX.zoomThrough, durationFrames: 14, volume: 0.09 },
  { id: 's4-beacon-breeze', sec: 28.95, src: HALAL.awakeningDawnBreeze, durationFrames: 95, volume: 0.085 },
  { id: 's4-return-whoosh', sec: 33.25, src: SFX.clothWhoosh, durationFrames: 18, volume: 0.085 },
  { id: 's4-threads-chime', sec: 35.6, src: SFX.glassChime, durationFrames: 24, volume: 0.08 },

  // Transition 4 (38.80s) -> Scene 5: Intimate Generosity ("أبخيل أنا فيبخلني عبدي؟")
  { id: 't4-whip', sec: 38.72, src: SFX.whipPan, durationFrames: 14, volume: 0.085 },
  { id: 's5-heart-pulse', sec: 41.15, src: HALAL.heartbeatLivingPulse, durationFrames: 72, volume: 0.1 },

  // Transition 5 (43.90s) -> Scene 6: Five-Character Cosmic Gathering & Gifts Descending
  { id: 't5-stagger', sec: 43.82, src: SFX.swooshShort, durationFrames: 14, volume: 0.085 },
  { id: 's6-gather-breeze', sec: 44.3, src: HALAL.awakeningDawnBreeze, durationFrames: 95, volume: 0.08 },
  { id: 's6-gifts-open', sec: 50.1, src: HALAL.sanctuaryDawnOpen, durationFrames: 60, volume: 0.11 },
  { id: 's6-gifts-chime', sec: 50.3, src: SFX.glassChime, durationFrames: 26, volume: 0.09 },

  // Transition 6 (52.47s) -> Scene 7: Infinite Ocean & Mosquito Needle-Tip Droplet
  { id: 't6-slice', sec: 52.38, src: SFX.sliceChop, durationFrames: 14, volume: 0.085 },
  { id: 's7-droplet-kiss', sec: 58.37, src: SFX.waterDrop, durationFrames: 22, volume: 0.11 },
  { id: 's7-loupe-chime', sec: 59.89, src: SFX.glassChime, durationFrames: 22, volume: 0.09 },

  // Transition 7 (64.47s) -> Scene 8: Heedless Walk Away vs Hero Striding Back into Golden Light
  { id: 't7-whip', sec: 64.38, src: SFX.whipPan, durationFrames: 14, volume: 0.085 },
  { id: 's8-shadow-ambience', sec: 64.8, src: HALAL.rainWindowGlass, durationFrames: 90, volume: 0.075 },
  { id: 's8-return-open', sec: 70.85, src: HALAL.sanctuaryDawnOpen, durationFrames: 56, volume: 0.1 },
  { id: 's8-serene-breeze', sec: 72.4, src: HALAL.awakeningDawnBreeze, durationFrames: 85, volume: 0.085 },
];

export const SabeelGhayatAlaamalMain: React.FC = () => {
  const {
    scenes,
    transitions,
    starts,
    audioSrc,
    audioDurationFrames,
    atmosphereBed,
    totalDurationInFrames,
    fps,
  } = SABEEL_GHAYAT_ALAAMAL_CONFIG;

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
      {/* 1. Mastered Narrative Voiceover (-14.5 LUFS) */}
      <Sequence from={0} durationInFrames={audioDurationFrames}>
        <Audio src={staticFile(audioSrc)} volume={0.96} />
      </Sequence>

      {/* 2. Subtle Instrument-Free Halal Atmospheric Bed (balanced gently under original vocal resonance) */}
      <Sequence from={0} durationInFrames={totalDurationInFrames}>
        <Audio src={staticFile(atmosphereBed)} volume={0.048} />
      </Sequence>

      {/* 3. Story-Locked 100% Halal Foley & Studio SFX */}
      {SFX_CUES.map((cue) => (
        <Sequence
          key={cue.id}
          from={Math.max(0, Math.round(cue.sec * fps))}
          durationInFrames={cue.durationFrames}
        >
          <Audio src={cue.src} volume={cue.volume} />
        </Sequence>
      ))}

      {/* 4. 8-Act High-Movement Sabeel v8.0 Minimalist Cinematic Film (30fps Native) */}
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={scenes.s1Frames}>
          <Scene01HardshipsInMyHand />
        </TransitionSeries.Sequence>
        <StudioSceneTransition
          presentation={whipPanTransition({ direction: 'left', accentColor: '#FFE49C' })}
          timing={linearTiming({ durationInFrames: transitions.t1WhipLeft })}
        />

        <TransitionSeries.Sequence durationInFrames={scenes.s2Frames}>
          <Scene02MortalDoorAndTreasuryKeys />
        </TransitionSeries.Sequence>
        <StudioSceneTransition
          presentation={sliceTransition({ orientation: 'diagonal', accentColor: '#FFE49C' })}
          timing={linearTiming({ durationInFrames: transitions.t2SliceDiag })}
        />

        <TransitionSeries.Sequence durationInFrames={scenes.s3Frames}>
          <Scene03ThreeDivinePromises />
        </TransitionSeries.Sequence>
        <StudioSceneTransition
          presentation={zoomThroughTransition({ focalX: 50, focalY: 46, glowColor: '#FFE49C' })}
          timing={linearTiming({ durationInFrames: transitions.t3ZoomLight })}
        />

        <TransitionSeries.Sequence durationInFrames={scenes.s4Frames}>
          <Scene04GhayatAlAamal />
        </TransitionSeries.Sequence>
        <StudioSceneTransition
          presentation={whipPanTransition({ direction: 'right', accentColor: '#FFE49C' })}
          timing={linearTiming({ durationInFrames: transitions.t4WhipRight })}
        />

        <TransitionSeries.Sequence durationInFrames={scenes.s5Frames}>
          <Scene05DivineGenerosity />
        </TransitionSeries.Sequence>
        <StudioSceneTransition
          presentation={staggerTransition({ direction: 'vertical', bars: 6, accentColor: '#FFE49C' })}
          timing={linearTiming({ durationInFrames: transitions.t5Stagger })}
        />

        <TransitionSeries.Sequence durationInFrames={scenes.s6Frames}>
          <Scene06AllCreationAsksAndReceives />
        </TransitionSeries.Sequence>
        <StudioSceneTransition
          presentation={sliceTransition({ orientation: 'horizontal', accentColor: '#FFE49C' })}
          timing={linearTiming({ durationInFrames: transitions.t6SliceVert })}
        />

        <TransitionSeries.Sequence durationInFrames={scenes.s7Frames}>
          <Scene07MosquitoLegOceanMetaphor />
        </TransitionSeries.Sequence>
        <StudioSceneTransition
          presentation={whipPanTransition({ direction: 'left', accentColor: '#8CB6F0' })}
          timing={linearTiming({ durationInFrames: transitions.t7WhipLeft })}
        />

        <TransitionSeries.Sequence durationInFrames={scenes.s8Frames}>
          <Scene08LamentOfThoseWhoTurnedAway />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      {/* 5. Fast 1.00s (30f) Overlapping Overlay Outro with Unclipped Golden Glow & Silky Halal Sound */}
      <Sequence from={starts.outro} durationInFrames={scenes.outroFrames}>
        <SnappyStingOutro mode="overlay" soundVolume={0.34} />
      </Sequence>

      {/* 6. Clean Top-Right Sabeel Watermark Emblem */}
      <TopCornerSignature top={136} outroStartFrame={starts.outro} />
    </div>
  );
};
