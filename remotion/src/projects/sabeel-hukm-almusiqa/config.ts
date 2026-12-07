import type { CameraPunchBeat, KineticTextTone, VocalMoodLighting } from '../../shared';
import { STUDIO_DEFAULTS } from '../../shared';
import scenesManifest from './scenes.json';
import envelopeJson from './audioEnvelope.json';

export type HybridTransitionKind =
  | 'soft-cross-dissolve-warm'
  | 'dark-fade-through-espresso'
  | 'whip-dissolve-slate'
  | 'light-bloom-dissolve-warm'
  | 'smooth-zoom-dissolve'
  | 'warm-amber-dissolve';

export interface HybridSceneEntry {
  index: number;
  id: string;
  filename: string;
  rawStaticFile: string;
  readyStaticFile: string;
  startSec: number;
  endSec: number;
  durationSec: number;
  startFrame: number;
  endFrame: number;
  netDurationFrames: number;
  sequenceDurationFrames: number;
  muteClipAudio: boolean;
  transitionAfter: {
    type: HybridTransitionKind;
    frames: number;
  } | null;
  moodPreset: VocalMoodLighting;
  textAr: string;
}

export interface HybridTranscriptSegment {
  id: number;
  sceneId: string;
  startSec: number;
  endSec: number;
  startFrame: number;
  endFrame: number;
  type: 'speech' | 'audience_response' | 'ambient_event';
  speaker: string;
  text: string;
  tone: KineticTextTone;
}

export interface SceneGradeAndMotion {
  baseMove: 'slowZoomIn' | 'slowZoomOut' | 'gentleDrift';
  zoomFrom: number;
  zoomTo: number;
  panXFrom?: number;
  panXTo?: number;
  panYFrom?: number;
  panYTo?: number;
  cssFilter: string;
  tintOverlay: string;
  vignetteOpacity: number;
  edgeScrimBottom: number;
  edgeScrimTop: number;
  lightShaftOpacity: number;
  punches: CameraPunchBeat[];
}

const rawScenes = scenesManifest.scenes;

export const HYBRID_SCENES: HybridSceneEntry[] = rawScenes.map((s) => ({
  index: s.index,
  id: s.id,
  filename: s.filename,
  rawStaticFile: s.staticFile,
  readyStaticFile: `inputs/sabeel-hukm-almusiqa/assets/clips_ready/${s.filename}`,
  startSec: s.startSec,
  endSec: s.endSec,
  durationSec: s.durationSec,
  startFrame: s.startFrame,
  endFrame: s.endFrame,
  netDurationFrames: s.netDurationFrames,
  sequenceDurationFrames: s.sequenceDurationFramesWithTransition,
  muteClipAudio: s.muteClipAudio,
  transitionAfter: s.transitionAfter
    ? {
        type: s.transitionAfter.type as HybridTransitionKind,
        frames: s.transitionAfter.frames,
      }
    : null,
  moodPreset: s.moodPreset as VocalMoodLighting,
  textAr: s.textAr,
}));

export const HYBRID_CAPTIONS: HybridTranscriptSegment[] = scenesManifest.transcriptSentences.map((seg) => ({
  ...seg,
  type: seg.type as HybridTranscriptSegment['type'],
  tone: seg.tone as KineticTextTone,
}));

/**
 * Per-scene micro camera choreography (layered tastefully onto Veo's motion so the frame
 * obeys Sabeel's <= 3.0s Pattern Interrupt cadence) + subtle unifying color grade.
 */
export const SCENE_MOTION_AND_GRADE: Record<string, SceneGradeAndMotion> = {
  scene_01: {
    baseMove: 'slowZoomIn',
    zoomFrom: 1.02,
    zoomTo: 1.075,
    panYFrom: 4,
    panYTo: -6,
    cssFilter: 'contrast(1.05) saturate(0.96) brightness(0.98)',
    tintOverlay: 'radial-gradient(ellipse at 50% 28%, rgba(255, 224, 152, 0.10) 0%, transparent 62%)',
    vignetteOpacity: 0.44,
    edgeScrimBottom: 0.48,
    edgeScrimTop: 0.34,
    lightShaftOpacity: 0.12,
    punches: [
      // Beat on audience answer "حرام." at 3.05s
      { atSec: 3.0, zoomBoost: 0.048, panY: -8, attackSec: 0.16, holdSec: 0.42, releaseSec: 0.9, vignetteBoost: 0.2, microShakePx: 2.2 },
    ],
  },
  scene_02: {
    baseMove: 'gentleDrift',
    zoomFrom: 1.02,
    zoomTo: 1.065,
    panXFrom: 10,
    panXTo: -10,
    cssFilter: 'contrast(1.07) saturate(0.95) brightness(0.97)',
    tintOverlay: 'radial-gradient(ellipse at 54% 48%, rgba(186, 133, 94, 0.08) 0%, rgba(122, 14, 28, 0.06) 55%, transparent 80%)',
    vignetteOpacity: 0.56,
    edgeScrimBottom: 0.55,
    edgeScrimTop: 0.48,
    lightShaftOpacity: 0.07,
    punches: [
      // Emphasis on "الحِرَ والحريرَ" (8.10s -> local 3.30s)
      { atSec: 3.25, zoomBoost: 0.032, attackSec: 0.2, holdSec: 0.35, releaseSec: 0.85, vignetteBoost: 0.11, microShakePx: 1.0 },
      // Climax on "والخمرَ والمعازف." (9.95s -> local 5.15s)
      { atSec: 5.1, zoomBoost: 0.052, attackSec: 0.16, holdSec: 0.55, releaseSec: 1.0, vignetteBoost: 0.22, microShakePx: 2.0 },
    ],
  },
  scene_03: {
    baseMove: 'slowZoomIn',
    zoomFrom: 1.02,
    zoomTo: 1.08,
    panYFrom: -4,
    panYTo: 8,
    cssFilter: 'contrast(1.06) saturate(0.88) brightness(0.95)',
    tintOverlay: 'radial-gradient(ellipse at 50% 42%, rgba(186, 133, 94, 0.06) 0%, rgba(10, 16, 30, 0.16) 68%)',
    vignetteOpacity: 0.58,
    edgeScrimBottom: 0.54,
    edgeScrimTop: 0.42,
    lightShaftOpacity: 0.05,
    punches: [
      // Beat on "فيبيتون تضرب على رؤوسهم" (15.70s -> local 3.70s)
      { atSec: 3.65, zoomBoost: 0.038, panY: 8, attackSec: 0.18, holdSec: 0.45, releaseSec: 1.1, vignetteBoost: 0.15, microShakePx: 1.6 },
    ],
  },
  scene_04: {
    baseMove: 'slowZoomIn',
    zoomFrom: 1.02,
    zoomTo: 1.075,
    panYFrom: -6,
    panYTo: 10,
    cssFilter: 'contrast(1.10) saturate(0.86) brightness(0.94)',
    tintOverlay: 'linear-gradient(180deg, rgba(122, 14, 28, 0.14) 0%, transparent 38%, rgba(10, 12, 18, 0.22) 100%)',
    vignetteOpacity: 0.64,
    edgeScrimBottom: 0.56,
    edgeScrimTop: 0.44,
    lightShaftOpacity: 0.04,
    punches: [
      // Grave drop on "قردةً وخنازير." (21.05s -> local 2.05s)
      { atSec: 2.05, zoomBoost: 0.058, panY: 6, attackSec: 0.14, holdSec: 0.65, releaseSec: 1.1, vignetteBoost: 0.25, microShakePx: 2.6 },
    ],
  },
  scene_05: {
    baseMove: 'slowZoomIn',
    zoomFrom: 1.02,
    zoomTo: 1.068,
    panXFrom: -8,
    panXTo: 8,
    cssFilter: 'contrast(1.04) saturate(0.96) sepia(0.05) brightness(0.99)',
    tintOverlay: 'radial-gradient(ellipse at 32% 24%, rgba(255, 226, 160, 0.14) 0%, transparent 62%)',
    vignetteOpacity: 0.4,
    edgeScrimBottom: 0.5,
    edgeScrimTop: 0.36,
    lightShaftOpacity: 0.14,
    punches: [
      // Gentle scholarly emphasis on "من أهل العلم" (26.7s -> local 3.3s) & "لا تجوز" (28.9s -> local 5.5s)
      { atSec: 3.3, zoomBoost: 0.025, attackSec: 0.24, holdSec: 0.4, releaseSec: 0.9, vignetteBoost: 0.09, microShakePx: 0 },
      { atSec: 5.5, zoomBoost: 0.04, attackSec: 0.18, holdSec: 0.45, releaseSec: 0.9, vignetteBoost: 0.15, microShakePx: 1.2 },
    ],
  },
  scene_06: {
    baseMove: 'gentleDrift',
    zoomFrom: 1.02,
    zoomTo: 1.065,
    panXFrom: -6,
    panXTo: 10,
    cssFilter: 'contrast(1.04) saturate(0.96) sepia(0.04) brightness(0.98)',
    tintOverlay: 'radial-gradient(ellipse at 68% 46%, rgba(255, 224, 152, 0.11) 0%, transparent 58%)',
    vignetteOpacity: 0.46,
    edgeScrimBottom: 0.52,
    edgeScrimTop: 0.36,
    lightShaftOpacity: 0.09,
    punches: [
      // Emphasis on "إنما رخّصوا في الدف" (33.3s -> local 3.0s)
      { atSec: 3.0, zoomBoost: 0.036, panX: 8, attackSec: 0.22, holdSec: 0.5, releaseSec: 1.0, vignetteBoost: 0.12, microShakePx: 0 },
    ],
  },
  scene_07: {
    baseMove: 'slowZoomIn',
    zoomFrom: 1.02,
    zoomTo: 1.072,
    panXFrom: 6,
    panXTo: -6,
    cssFilter: 'contrast(1.05) saturate(0.97) sepia(0.04) brightness(0.98)',
    tintOverlay: 'radial-gradient(ellipse at 62% 45%, rgba(255, 226, 160, 0.09) 0%, transparent 58%)',
    vignetteOpacity: 0.48,
    edgeScrimBottom: 0.52,
    edgeScrimTop: 0.4,
    lightShaftOpacity: 0.08,
    punches: [
      // Crisp beat on "اللي ما فيهوش شخاليل" (37.6s -> local 1.7s) and "مُصمَت" (39.7s -> local 3.8s)
      { atSec: 1.7, zoomBoost: 0.03, attackSec: 0.2, holdSec: 0.35, releaseSec: 0.8, vignetteBoost: 0.09, microShakePx: 0 },
      { atSec: 3.8, zoomBoost: 0.036, attackSec: 0.18, holdSec: 0.4, releaseSec: 0.85, vignetteBoost: 0.12, microShakePx: 0 },
    ],
  },
  scene_08: {
    baseMove: 'slowZoomOut',
    zoomFrom: 1.06,
    zoomTo: 1.02,
    panYFrom: 6,
    panYTo: -4,
    cssFilter: 'contrast(1.04) saturate(0.98) sepia(0.05) brightness(0.99)',
    tintOverlay: 'radial-gradient(ellipse at 50% 62%, rgba(255, 217, 138, 0.10) 0%, transparent 60%)',
    vignetteOpacity: 0.38,
    edgeScrimBottom: 0.46,
    edgeScrimTop: 0.34,
    lightShaftOpacity: 0.08,
    punches: [
      // Gentle playful punch when the unexpected interruption rings (~42.2s -> local 0.80s)
      { atSec: 0.8, zoomBoost: 0.034, panY: 12, attackSec: 0.14, holdSec: 0.3, releaseSec: 0.8, vignetteBoost: 0.1, microShakePx: 1.8 },
      // Warm pull/pop when the mosque bursts into laughter (~43.45s -> local 2.05s)
      { atSec: 2.05, zoomBoost: 0.022, panY: -4, attackSec: 0.25, holdSec: 0.4, releaseSec: 1.2, vignetteBoost: 0.05, microShakePx: 0 },
    ],
  },
  scene_09: {
    baseMove: 'slowZoomOut',
    zoomFrom: 1.065,
    zoomTo: 1.02,
    panYFrom: 8,
    panYTo: -10,
    cssFilter: 'contrast(1.04) saturate(0.98) sepia(0.06) brightness(0.98)',
    tintOverlay: 'radial-gradient(ellipse at 50% 42%, rgba(255, 226, 160, 0.16) 0%, transparent 64%)',
    vignetteOpacity: 0.42,
    edgeScrimBottom: 0.44,
    edgeScrimTop: 0.42,
    lightShaftOpacity: 0.14,
    punches: [
      // Warm affectionate smile punch on "درسُ أُنس النهارده!" (48.10s -> local 0.30s)
      { atSec: 0.3, zoomBoost: 0.032, attackSec: 0.2, holdSec: 0.45, releaseSec: 1.1, vignetteBoost: 0.08, microShakePx: 0 },
    ],
  },
};

export const SABEEL_HUKM_CONFIG = {
  slug: scenesManifest.project.slug,
  captionsSlug: `${scenesManifest.project.slug}-captions`,
  titleAr: scenesManifest.project.titleAr,
  width: STUDIO_DEFAULTS.width,
  height: STUDIO_DEFAULTS.height,
  fps: scenesManifest.project.fps,
  /** Mastered -14.5 LUFS stereo WAV generated from `assets/voiceover.mp3` with `--no-trim` (exact 0ms alignment) */
  masteredAudioSrc: 'inputs/sabeel-hukm-almusiqa/sermon.wav',
  /** Raw uploaded voiceover preserved verbatim at `assets/voiceover.mp3` */
  rawVoiceoverSrc: scenesManifest.paths.voiceoverStaticFile,
  /** Subtle 100% instrument-free halal atmospheric room bed with silence drops */
  atmosphereBedSrc: 'inputs/sabeel-hukm-almusiqa/sfx/halal-atmosphere-bed.wav',
  totalDurationInFrames: scenesManifest.project.totalDurationInFrames,
  transitionFrames: scenesManifest.project.transitionFrames,
  outro: {
    startFrame: scenesManifest.project.outro.startFrame,
    durationFrames: scenesManifest.project.outro.durationFrames,
    startSec: scenesManifest.project.outro.startSec,
  },
} as const;

const envData = envelopeJson as { fps?: number; values: number[] };
const envFps = envData.fps ?? 30;

export function getHukmAlmusiqaRmsAtTime(globalSec: number): number {
  const idx = Math.max(0, Math.min(envData.values.length - 1, Math.round(globalSec * envFps)));
  return envData.values[idx] ?? 0;
}
