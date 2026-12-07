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
  /** Optional tiny damped camera shake in pixels (`0..8`, default `3.5`) */
  microShakePx?: number;
}

export interface PatternInterruptCameraOptions {
  localSec: number;
  sceneDurationSec: number;
  /** Base contemplative motion style (guarantees camera NEVER stays static > 3 seconds!) */
  baseMove?: 'slowZoomIn' | 'slowZoomOut' | 'gentleDrift';
  /** Base zoom start (default `1.0`) */
  zoomFrom?: number;
  /** Base zoom end across scene (default `1.10` for `slowZoomIn`) */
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
}

export interface PatternInterruptCameraResult {
  camera: CinemaCameraState;
  /** Dynamic additive vignette boost (`0..0.42`) to pass into `CinemaCameraShell` `renderScene()` */
  vignetteBoost: number;
  /** Dynamic slight contrast lift during dramatic punch-ins (`0..0.10`) */
  contrastBoost: number;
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
 * Pattern Interrupt Camera Choreography Engine (Sabeel v8.0):
 * - Enforces the <= 3-second rule: NEVER leaves the camera static longer than 3.0s!
 * - Combines smooth Slow Zoom-in (contemplation), subtle cadence micro-pulses every <= 3s,
 *   and crisp Quick Punch-in beats with synchronized Vignette boost for shock/awe/comedic punchlines!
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

  // Guaranteed Pattern Interrupt micro-cadence (clamped <= 3.0s) so long shots always feel alive
  const cadence = clamp(interruptCadenceSec, 1.5, 2.95);
  const cadencePhase = (localSec / cadence) * Math.PI * 2;
  const microPulseZoom = Math.sin(cadencePhase * 0.5) * 0.008;
  const microDriftX = Math.sin(cadencePhase) * 6;
  const microDriftY = Math.cos(cadencePhase * 0.75) * 4;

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

  return {
    camera: {
      zoom: baseZoom + microPulseZoom + zoomDelta,
      panX: basePanX + microDriftX + panXDelta,
      panY: basePanY + microDriftY + panYDelta,
      shakeX,
      shakeY,
    },
    vignetteBoost: clamp(vignetteBoost, 0, 0.42),
    contrastBoost: clamp(vignetteBoost * 0.28, 0, 0.1),
  };
}
