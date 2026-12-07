import { Easing, interpolate } from 'remotion';
import type { CinemaCameraState } from './CinemaCameraShell';

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

export interface CameraPunchBeat {
  /** Scene-local timestamp (seconds) where the shock / awe / comedic punchline hits */
  atSec: number;
  /** Zoom punch magnitude (e.g. `0.12` -> punches from `1.0` to `1.12`) */
  zoomBoost?: number;
  /** Optional focal pan X offset during punch */
  panX?: number;
  /** Optional focal pan Y offset during punch */
  panY?: number;
  /** Attack snap duration in seconds (default `0.16s` — snappy!) */
  attackSec?: number;
  /** Hold duration at punch peak before gently settling (default `0.45s`) */
  holdSec?: number;
  /** Release / settle duration in seconds (default `0.85s`; set `Infinity` to stay zoomed in) */
  releaseSec?: number;
  /** Subtle Vignette boost (`0..0.38`) synced with the punch for dramatic focus (default `0.18`) */
  vignetteBoost?: number;
  /** Optional tiny damped camera shake in pixels (`0..8`, default `3.2`) */
  microShakePx?: number;
}

export interface PatternInterruptCameraOptions {
  localSec: number;
  sceneDurationSec: number;
  /** Base contemplative motion style (guarantees camera NEVER stays static > 3 seconds!) */
  baseMove?: 'slowZoomIn' | 'slowZoomOut' | 'gentleDrift';
  /** Base zoom start (default `1.0`) */
  zoomFrom?: number;
  /** Base zoom end across scene (default `1.11` for `slowZoomIn`) */
  zoomTo?: number;
  /** Optional horizontal pan start -> end */
  panXFrom?: number;
  panXTo?: number;
  /** Optional vertical pan start -> end */
  panYFrom?: number;
  panYTo?: number;
  /** One or more Quick Punch-in beats for shock, awe, warning, or comedic punchlines */
  punches?: CameraPunchBeat[];
  /** Pattern Interrupt cadence in seconds (enforced <= 3.0s; default `2.6s`) */
  interruptCadenceSec?: number;
  /**
   * Controls amplitude of ambient cadence micro-motion (`0` = rock-steady intentional cinema, `1` = full v8 pulse).
   * Default `0.45` keeps scenes alive without excessive screensaver wobble!
   */
  microCadenceStrength?: number;
}

export interface PatternInterruptCameraResult {
  camera: CinemaCameraState;
  /** Dynamic additive vignette boost (`0..0.42`) to pass into `CinemaCameraShell` `renderScene()` */
  vignetteBoost: number;
  /** Dynamic slight contrast lift during dramatic punch-ins (`0..0.10`) */
  contrastBoost: number;
}

/* ============================================================================
 * v10.0 REAL CINEMATIC SHOT-SIZE PRESETS (9:16 Vertical Shot Grammar)
 * Replaces flat wide-only staging with genuine directorial shot variation:
 * Wide -> Medium -> Medium Close-Up -> Close-Up on Hands/Props!
 * ============================================================================ */

export interface ShotFrameSpec {
  zoom: number;
  panX: number;
  panY: number;
  rotateDeg?: number;
  tiltX?: number;
  tiltY?: number;
  vignetteBoost?: number;
}

export const SHOT_PRESETS = {
  /** Full architectural environment & vertical scale */
  wideEstablishing: { zoom: 1.02, panX: 0, panY: 0, tiltX: 0, vignetteBoost: 0 },
  /** Balanced two-character dialogue framing focused in center-lower thirds */
  mediumTwoShot: { zoom: 1.18, panX: 0, panY: -120, tiltX: 0.2, vignetteBoost: 0.04 },
  /** Single hero full-to-knee framing using vertical height */
  mediumHero: { zoom: 1.28, panX: 0, panY: -155, tiltX: 0.3, vignetteBoost: 0.06 },
  /** Intimate chest/shoulders/head-tilt framing (maximizes faceless body language!) */
  mediumCloseUp: { zoom: 1.56, panX: 0, panY: -225, tiltX: 0.4, vignetteBoost: 0.14 },
  /** Tight gesture/prop study on hands, phone, lantern, or prayer beads */
  closeupHands: { zoom: 1.85, panX: 0, panY: -290, tiltX: 0.2, vignetteBoost: 0.2 },
  /** Monumental upward awe perspective looking toward skylight/dawn */
  lowAngleAwe: { zoom: 1.12, panX: 0, panY: 90, tiltX: 1.2, vignetteBoost: 0.1 },
  /** Contemplative high solitude angle isolating character on floor */
  highAngleSolitude: { zoom: 1.16, panX: 0, panY: -180, tiltX: -1.1, vignetteBoost: 0.12 },
  /** Opening close tension ready to pull back for reveal */
  revealPullBackStart: { zoom: 1.44, panX: 0, panY: -195, tiltX: 0, vignetteBoost: 0.15 },
  /** Slight dramatic off-axis tension */
  intimateProfile: { zoom: 1.42, panX: -45, panY: -200, rotateDeg: -0.6, vignetteBoost: 0.12 },
} as const satisfies Record<string, ShotFrameSpec>;

export type ShotPresetName = keyof typeof SHOT_PRESETS;

export interface ShotTransitionOptions {
  localSec: number;
  from: ShotPresetName | ShotFrameSpec;
  to: ShotPresetName | ShotFrameSpec;
  startSec: number;
  endSec: number;
  /** Optional pixel offset to focus around a hero's X/Y position (`panX` shifts opposite hero offset) */
  focusOffsetX?: number;
  focusOffsetY?: number;
  easing?: (t: number) => number;
}

/**
 * Smoothly re-frames between two real cinematic shot sizes inside a single scene
 * (e.g. `wideEstablishing` -> `mediumCloseUp` on an emotional turning point).
 */
export function transitionBetweenShots(opts: ShotTransitionOptions): PatternInterruptCameraResult {
  const {
    localSec,
    from,
    to,
    startSec,
    endSec,
    focusOffsetX = 0,
    focusOffsetY = 0,
    easing = Easing.inOut(Easing.cubic),
  } = opts;

  const a: ShotFrameSpec = typeof from === 'string' ? SHOT_PRESETS[from] : from;
  const b: ShotFrameSpec = typeof to === 'string' ? SHOT_PRESETS[to] : to;

  const span = Math.max(0.05, endSec - startSec);
  const rawU = clamp((localSec - startSec) / span, 0, 1);
  const u = easing(rawU);

  const lerp = (v0: number, v1: number) => v0 + (v1 - v0) * u;
  const zoom = Math.max(1.0, lerp(a.zoom, b.zoom));
  const vignetteBoost = clamp(lerp(a.vignetteBoost ?? 0, b.vignetteBoost ?? 0), 0, 0.42);

  return {
    camera: {
      zoom,
      panX: lerp(a.panX, b.panX) + focusOffsetX,
      panY: lerp(a.panY, b.panY) + focusOffsetY,
      rotateDeg: lerp(a.rotateDeg ?? 0, b.rotateDeg ?? 0),
      tiltX: lerp(a.tiltX ?? 0, b.tiltX ?? 0),
      tiltY: lerp(a.tiltY ?? 0, b.tiltY ?? 0),
      hasOwnMotion: true,
    },
    vignetteBoost,
    contrastBoost: clamp(vignetteBoost * 0.28, 0, 0.1),
  };
}

/**
 * Computes a single Quick Punch-In beat (shock, awe, warning, or comedic punchline)
 * with crisp ease-out attack, optional subtle micro-shake, and synchronized light Vignette boost!
 */
export function computeQuickPunchIn(
  localSec: number,
  beat: CameraPunchBeat
): { zoomDelta: number; panXDelta: number; panYDelta: number; vignetteBoost: number; shakeX: number; shakeY: number } {
  const {
    atSec,
    zoomBoost = 0.12,
    panX = 0,
    panY = 0,
    attackSec = 0.16,
    holdSec = 0.45,
    releaseSec = 0.9,
    vignetteBoost = 0.18,
    microShakePx = 3.2,
  } = beat;

  const rel = localSec - atSec;
  if (rel <= 0) {
    return { zoomDelta: 0, panXDelta: 0, panYDelta: 0, vignetteBoost: 0, shakeX: 0, shakeY: 0 };
  }

  const attack = Easing.out(Easing.cubic)(clamp(rel / Math.max(0.05, attackSec), 0, 1));
  let release = 1;
  if (Number.isFinite(releaseSec) && rel > attackSec + holdSec) {
    const relOut = (rel - (attackSec + holdSec)) / Math.max(0.1, releaseSec);
    release = 1 - Easing.inOut(Easing.cubic)(clamp(relOut, 0, 1));
  }

  const env = attack * release;

  // Crisp damped micro-impact shake over first 0.28s
  const shakeDur = 0.28;
  const shakeEnv = rel < shakeDur ? (1 - rel / shakeDur) * (1 - rel / shakeDur) : 0;
  const shakeX = Math.sin(rel * 58) * microShakePx * shakeEnv;
  const shakeY = Math.cos(rel * 46) * (microShakePx * 0.45) * shakeEnv;

  return {
    zoomDelta: zoomBoost * env,
    panXDelta: panX * env,
    panYDelta: panY * env,
    vignetteBoost: vignetteBoost * env,
    shakeX,
    shakeY,
  };
}

/**
 * Pattern Interrupt Camera Choreography Engine (Sabeel v10.0):
 * - Smooth Slow Zoom-in/out + optional subtle non-negative micro-pulse (NEVER shrinks frame < 1.0!)
 * - Crisp Quick Punch-in beats with synchronized Vignette boost for shock/awe/comedic moments
 * - Tags `hasOwnMotion: true` so `CinemaCameraShell` does NOT double-stack a second handheld drift!
 */
export function computePatternInterruptCamera(
  opts: PatternInterruptCameraOptions
): PatternInterruptCameraResult {
  const {
    localSec,
    sceneDurationSec,
    baseMove = 'slowZoomIn',
    zoomFrom = baseMove === 'slowZoomOut' ? 1.1 : 1.0,
    zoomTo = baseMove === 'slowZoomOut' ? 1.0 : baseMove === 'gentleDrift' ? 1.05 : 1.11,
    panXFrom = 0,
    panXTo = 0,
    panYFrom = 0,
    panYTo = 0,
    punches = [],
    interruptCadenceSec = 2.6,
    microCadenceStrength = 0.45,
  } = opts;

  const safeDur = Math.max(1, sceneDurationSec);
  const u = clamp(localSec / safeDur, 0, 1);

  // Smooth continuous base contemplation curve (non-static from Frame 0!)
  const baseZoom = interpolate(u, [0, 1], [zoomFrom, zoomTo], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const basePanX = interpolate(u, [0, 1], [panXFrom, panXTo], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const basePanY = interpolate(u, [0, 1], [panYFrom, panYTo], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Strictly non-negative subtle cadence breathing (`>= 0`) so zoom NEVER dips below `baseZoom` / `1.0`!
  const strength = clamp(microCadenceStrength, 0, 1.5);
  const cadence = clamp(interruptCadenceSec, 1.5, 2.95);
  const cadencePhase = (localSec / cadence) * Math.PI * 2;
  const microPulseZoom = (0.5 - 0.5 * Math.cos(cadencePhase * 0.5)) * 0.008 * strength;
  const microDriftX = Math.sin(cadencePhase) * 6 * strength;
  const microDriftY = Math.cos(cadencePhase * 0.75) * 4 * strength;

  let zoomDelta = 0;
  let panXDelta = 0;
  let panYDelta = 0;
  let vignetteBoost = 0;
  let shakeX = 0;
  let shakeY = 0;

  for (const beat of punches) {
    const p = computeQuickPunchIn(localSec, beat);
    zoomDelta += p.zoomDelta;
    panXDelta += p.panXDelta;
    panYDelta += p.panYDelta;
    vignetteBoost = Math.max(vignetteBoost, p.vignetteBoost);
    shakeX += p.shakeX;
    shakeY += p.shakeY;
  }

  const minAllowedZoom = Math.min(zoomFrom, zoomTo, 1.0);
  const rawZoom = baseZoom + microPulseZoom + zoomDelta;
  const safeZoom =
    zoomFrom >= 1.0 && zoomTo >= 1.0 ? Math.max(1.0, rawZoom) : Math.max(minAllowedZoom, rawZoom);

  return {
    camera: {
      zoom: safeZoom,
      panX: basePanX + microDriftX + panXDelta,
      panY: basePanY + microDriftY + panYDelta,
      shakeX,
      shakeY,
      hasOwnMotion: true,
    },
    vignetteBoost: clamp(vignetteBoost, 0, 0.42),
    contrastBoost: clamp(vignetteBoost * 0.28, 0, 0.1),
  };
}
