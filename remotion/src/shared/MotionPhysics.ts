import { Easing } from 'remotion';
import {
  V3_POSES,
  buildV3WalkPose,
  lerpV3Pose,
  type V3Pose,
} from './SculptedSilhouetteRig';

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

function smoothStep(t: number): number {
  const c = clamp(t, 0, 1);
  return c * c * (3 - 2 * c);
}

/**
 * Canonical Z-Index & SVG Paint-Order Depth Layers
 * Enforces spatial anti-clipping: obstacles/doors behind the hero render before the hero,
 * and doors/walls must clear (`openProgress >= 0.72`) before the hero traverses their X plane.
 */
export const STAGE_Z_LAYERS = {
  skyAndPlate: 0,
  /** @deprecated Legacy pre-v10 layer */
  watermarkTypography: 5,
  deepBackground: 10,
  rearArchitecture: 15,
  furnitureBehind: 20,
  groundShadow: 24,
  characterSecondary: 26,
  characterHero: 30,
  heldProps: 32,
  foregroundElements: 35,
  /** @deprecated Legacy pre-v10 layer */
  kineticKeywords: 36,
  /** @deprecated Legacy pre-v10 layer */
  hookTitle: 38,
  topCornerWatermark: 45,
  outroOverlay: 60,
} as const;

/* ============================================================================
 * 1. NO-SLIDING DISTANCE-LOCKED WALK CYCLE & SMOOTH OBSTACLE CLEARANCE SOLVER
 * ============================================================================ */

export interface WalkObstacle {
  /** Horizontal center of the wall / door / barrier in stage pixels */
  x: number;
  /** Half-width of the obstacle in pixels */
  halfWidth: number;
  /** `0` = closed/solid barrier (blocks walking), `1` = fully opened/cleared (`>= 0.72` allows passage) */
  openProgress: number;
  /** Extra safety gap before stopping so the character never clips the barrier (default 44px) */
  clearanceMargin?: number;
  /**
   * Optional scene-local timestamp when `openProgress` reaches `0.72`.
   * When provided, character resumes walking cleanly from `stopEdge` to `toX` over `[openedAtSec, endSec]`
   * with ZERO teleportation! When omitted, smoothly eases out across `openProgress ∈ [0.72, 1.0]`.
   */
  openedAtSec?: number;
}

export interface WalkLocomotionOptions {
  localSec: number;
  startSec: number;
  endSec: number;
  fromX: number;
  toX: number;
  /** Character scale (default 2.0) — used to lock foot stride length to exact pixels traveled */
  scale?: number;
  /** Heavy/tired gait vs natural stride */
  weary?: boolean;
  /** Target vertical body bobbing percentage of total stature (`0.03..0.05`, default `0.035` = 3.5%) */
  bobPercent?: number;
  /** Starting gait phase offset in radians */
  phaseOffset?: number;
  /** Rest pose held cleanly before `startSec`, after `endSec`, or while blocked by an obstacle */
  restPose?: V3Pose;
  /** Optional obstacle/door that must open before the character can pass (anti-clipping!) */
  obstacle?: WalkObstacle;
}

export interface WalkLocomotionResult {
  x: number;
  facing: 1 | -1;
  pose: V3Pose;
  walkPhase: number;
  /** `0` = stationary rest pose, `1` = full walk cycle */
  walkBlend: number;
  /** Guaranteed 3%–5% vertical body bobbing amplitude in pixels */
  bobOffsetPx: number;
  /** Normalized instantaneous walking speed (`0..1`) */
  speedNorm: number;
  /** True when safely halted before an unopened wall/door obstacle */
  isBlockedByObstacle: boolean;
}

/**
 * Distance-Locked No-Sliding Walk Cycle Controller (v10.0):
 * - Couples `walkPhase` strictly to cumulative pixels traveled so feet NEVER slide on the ground.
 * - Produces genuine opposite arm/leg counter-swing + 3%–5% vertical body bobbing.
 * - Smoothly decelerates into `restPose` before a closed obstacle (ZERO 1-frame snap!).
 * - Smoothly resumes walking once `openProgress >= 0.72` (ZERO teleport pop!).
 */
export function computeWalkLocomotion(opts: WalkLocomotionOptions): WalkLocomotionResult {
  const {
    localSec,
    startSec,
    endSec,
    fromX,
    toX,
    scale = 2.0,
    weary = false,
    bobPercent = 0.035,
    phaseOffset = 0,
    restPose = V3_POSES.idle,
    obstacle,
  } = opts;

  const span = Math.max(0.05, endSec - startSec);
  const rawU = clamp((localSec - startSec) / span, 0, 1);
  const easedU = Easing.inOut(Easing.quad)(rawU);

  const totalDx = toX - fromX;
  const facing: 1 | -1 = totalDx >= 0 ? 1 : -1;
  const rawX = fromX + totalDx * easedU;
  let x = rawX;

  // Instantaneous derivative of easeInOutQuad for smooth acceleration/deceleration pose blending
  const dEaseDu =
    rawU <= 0 || rawU >= 1 ? 0 : rawU < 0.5 ? 4 * rawU : 4 * (1 - rawU);
  let speedNorm = clamp(dEaseDu * 0.65, 0, 1);

  // Spatial Anti-Clipping Guard with smooth deceleration & zero-teleport release!
  let isBlockedByObstacle = false;
  let obstacleBlendFactor = 1;

  if (obstacle) {
    const margin = obstacle.clearanceMargin ?? 44 * (scale / 2.0);
    const stopEdge =
      facing === 1
        ? obstacle.x - obstacle.halfWidth - margin
        : obstacle.x + obstacle.halfWidth + margin;

    const startsBefore = facing === 1 ? fromX < stopEdge : fromX > stopEdge;
    const endsPast = facing === 1 ? toX > stopEdge : toX < stopEdge;

    if (startsBefore && endsPast) {
      const decelZonePx = Math.max(18, 36 * (scale / 2.0));
      const distToStop = (stopEdge - rawX) * facing; // >0 before stopEdge, <=0 past stopEdge

      if (obstacle.openProgress < 0.72) {
        if (distToStop <= 0) {
          x = stopEdge;
          isBlockedByObstacle = true;
          speedNorm = 0;
          obstacleBlendFactor = 0;
        } else if (distToStop < decelZonePx) {
          // Smoothly ease speed & walk blend down as hero approaches closed door
          const approachT = smoothStep(distToStop / decelZonePx);
          obstacleBlendFactor = approachT;
          speedNorm *= approachT;
        }
      } else if (obstacle.openedAtSec !== undefined && localSec >= obstacle.openedAtSec) {
        // Explicit deterministic resume from `stopEdge` after door opens (zero jump!)
        const rawUAtOpen = clamp((obstacle.openedAtSec - startSec) / span, 0, 1);
        const xAtOpen = fromX + totalDx * Easing.inOut(Easing.quad)(rawUAtOpen);
        const wasWaiting = (stopEdge - xAtOpen) * facing <= 0;
        if (wasWaiting) {
          const remSpan = Math.max(0.2, endSec - obstacle.openedAtSec);
          const remU = clamp((localSec - obstacle.openedAtSec) / remSpan, 0, 1);
          const remEased = Easing.inOut(Easing.quad)(remU);
          x = stopEdge + (toX - stopEdge) * remEased;
          const dRem = remU <= 0 || remU >= 1 ? 0 : remU < 0.5 ? 4 * remU : 4 * (1 - remU);
          speedNorm = clamp(dRem * 0.65, 0, 1);
          obstacleBlendFactor = clamp(Math.min(remU / 0.14, (1 - remU) / 0.14, 1), 0, 1);
        }
      } else if (distToStop <= 0 && obstacle.openProgress < 1.0) {
        // Legacy fallback when `openedAtSec` is omitted: smoothly bridge `stopEdge -> rawX` across `0.72..1.0`
        const passT = smoothStep((obstacle.openProgress - 0.72) / 0.28);
        x = stopEdge + (rawX - stopEdge) * passT;
        obstacleBlendFactor = passT;
        speedNorm = Math.max(speedNorm * passT, Math.sin(passT * Math.PI) * 0.5);
      }
    }
  }

  // Exact foot-to-ground distance lock calibrated to short dignified steps (15.5 deg / 12.5 deg weary)
  const strideCyclePx = (weary ? 68 : 82) * scale;
  const distanceTraveled = Math.abs(x - fromX);
  const walkPhase = phaseOffset + (distanceTraveled / Math.max(20, strideCyclePx)) * Math.PI * 2;

  const baseBlend = clamp(
    Math.min(rawU / 0.12, (1 - rawU) / 0.12, 1) * (speedNorm > 0.015 ? 1 : 0),
    0,
    1
  );
  const walkBlend = isBlockedByObstacle ? 0 : baseBlend * obstacleBlendFactor;

  const clampedBobPct = clamp(bobPercent, 0.03, 0.05);
  const staturePx = 238 * scale;
  const bobWave = 0.5 - 0.5 * Math.cos(walkPhase * 2);
  const bobOffsetPx = bobWave * staturePx * clampedBobPct * walkBlend;

  const rawWalk = buildV3WalkPose(walkPhase, weary);
  const pose = walkBlend <= 0.005 ? restPose : lerpV3Pose(restPose, rawWalk, walkBlend);

  return {
    x,
    facing,
    pose,
    walkPhase,
    walkBlend,
    bobOffsetPx,
    speedNorm,
    isBlockedByObstacle,
  };
}

/* ============================================================================
 * 2. BALLISTIC ARC, GRAVITY EASE-IN & DAMPED BOUNCE PHYSICS (ZERO TELEPORTING!)
 * ============================================================================ */

export interface BallisticArcOptions {
  localSec: number;
  startSec: number;
  /** Duration of primary airborne arc before hitting `groundY` (default 0.65s) */
  flightDurationSec?: number;
  startX: number;
  startY: number;
  /** Horizontal landing coordinate at first ground contact */
  landX: number;
  /** Floor Y coordinate where the object impacts and bounces */
  groundY: number;
  /** Peak apex height in pixels ABOVE `Math.min(startY, groundY)` (default 120px; 0 for pure drop) */
  arcHeightPx?: number;
  /** Number of realistic damped bounces after hitting `groundY` (default 2) */
  bounces?: number;
  /** Energy retention coefficient per bounce `0.12..0.68` (default 0.36) */
  restitution?: number;
  /** Extra horizontal roll/slide pixels during the bounce phase */
  bounceDriftPx?: number;
  /** Degrees per second of airborne rotation spin (default 210) */
  spinDegPerSec?: number;
  /** Initial rotation angle in degrees */
  initialRotationDeg?: number;
  /** Final resting rotation angle on the floor */
  restRotationDeg?: number;
}

export interface BallisticArcResult {
  x: number;
  y: number;
  rotationDeg: number;
  /** Subtle squash & stretch multipliers right on ground impact */
  scaleX: number;
  scaleY: number;
  /** True once `localSec >= startSec` */
  isActive: boolean;
  /** True after first ground contact */
  hasImpacted: boolean;
  /** True once all bounces have settled */
  isSettled: boolean;
  /** Exact scene time of primary impact (ideal for syncing foley SFX!) */
  impactSec: number;
  /** Current bounce index (`0` = airborne or `bounces === 0`, `1..N` = bounce count) */
  bounceIndex: number;
}

/**
 * True Parabolic Arc + Quadratic Gravity Ease-In + Damped Ground Bounce Solver.
 */
export function computeBallisticArc(opts: BallisticArcOptions): BallisticArcResult {
  const {
    localSec,
    startSec,
    flightDurationSec = 0.65,
    startX,
    startY,
    landX,
    groundY,
    arcHeightPx = 120,
    bounces = 2,
    restitution = 0.36,
    bounceDriftPx,
    spinDegPerSec = 210,
    initialRotationDeg = 0,
    restRotationDeg = 0,
  } = opts;

  const dur = Math.max(0.08, flightDurationSec);
  const safeBounces = Math.max(0, Math.round(bounces));
  const safeRestitution = clamp(restitution, 0.12, 0.68);
  const impactSec = startSec + dur;
  const elapsed = localSec - startSec;

  if (elapsed <= 0) {
    return {
      x: startX,
      y: startY,
      rotationDeg: initialRotationDeg,
      scaleX: 1,
      scaleY: 1,
      isActive: false,
      hasImpacted: false,
      isSettled: false,
      impactSec,
      bounceIndex: 0,
    };
  }

  const apexY = Math.min(startY, groundY) - Math.max(0, arcHeightPx);
  const hUp = Math.max(0, startY - apexY);
  const hDown = Math.max(1, groundY - apexY);

  // Solve gravity g so t_up + t_down === dur
  const sqrtSum = Math.sqrt(2 * hUp) + Math.sqrt(2 * hDown);
  const g = Math.pow(sqrtSum / dur, 2);
  const vy0 = -Math.sqrt(2 * g * hUp);
  const impactVy = Math.sqrt(2 * g * hDown);

  const dirSign = landX >= startX ? 1 : -1;
  const resolvedDrift = bounceDriftPx ?? (Math.abs(landX - startX) > 12 ? dirSign * 38 : 0);

  // Phase 1: Primary parabolic airborne flight
  if (elapsed < dur) {
    const u = elapsed / dur;
    const x = startX + (landX - startX) * u;
    const y = startY + vy0 * elapsed + 0.5 * g * elapsed * elapsed;
    return {
      x,
      y: Math.min(groundY, y),
      rotationDeg: initialRotationDeg + spinDegPerSec * elapsed * dirSign,
      scaleX: 1,
      scaleY: 1,
      isActive: true,
      hasImpacted: false,
      isSettled: false,
      impactSec,
      bounceIndex: 0,
    };
  }

  // Phase 2: Realistic damped bounces after ground impact
  const postT = elapsed - dur;
  const rotAtImpact = initialRotationDeg + spinDegPerSec * dur * dirSign;

  // Precompute total bounce duration so rotation eases monotonically across ALL bounces (fixes b >= 2 snap!)
  let totalBounceDur = 0;
  let probeVy = impactVy * safeRestitution;
  for (let b = 1; b <= safeBounces; b++) {
    totalBounceDur += (2 * probeVy) / Math.max(1, g);
    probeVy *= safeRestitution;
  }

  let accumT = 0;
  let prevDrift = 0;
  let currentVy = impactVy * safeRestitution;

  for (let b = 1; b <= safeBounces; b++) {
    const bDur = (2 * currentVy) / Math.max(1, g);
    const bDrift = resolvedDrift * Math.pow(0.55, b - 1) * 0.65;
    if (postT <= accumT + bDur) {
      const bt = postT - accumT;
      const bu = bt / Math.max(0.01, bDur);
      const y = groundY - (currentVy * bt - 0.5 * g * bt * bt);
      const x = landX + prevDrift + bDrift * Easing.out(Easing.quad)(bu);

      const squashEnv = bt < 0.06 ? Math.sin((bt / 0.06) * Math.PI) * (0.14 / b) : 0;
      const rotProgress = clamp(postT / Math.max(0.12, totalBounceDur), 0, 1);
      const rotationDeg =
        rotAtImpact + (restRotationDeg - rotAtImpact) * Easing.out(Easing.cubic)(rotProgress);

      return {
        x,
        y: Math.min(groundY, y),
        rotationDeg,
        scaleX: 1 + squashEnv,
        scaleY: 1 - squashEnv,
        isActive: true,
        hasImpacted: true,
        isSettled: false,
        impactSec,
        bounceIndex: b,
      };
    }
    accumT += bDur;
    prevDrift += bDrift;
    currentVy *= safeRestitution;
  }

  // Phase 3: Settled cleanly on the floor (`bounceIndex === 0` when `bounces === 0`)
  return {
    x: landX + prevDrift,
    y: groundY,
    rotationDeg: restRotationDeg,
    scaleX: 1,
    scaleY: 1,
    isActive: true,
    hasImpacted: true,
    isSettled: true,
    impactSec,
    bounceIndex: safeBounces,
  };
}

export interface GravityDropOptions {
  localSec: number;
  startSec: number;
  durationSec?: number;
  x: number;
  driftX?: number;
  startY: number;
  groundY: number;
  bounces?: number;
  restitution?: number;
  initialRotationDeg?: number;
  restRotationDeg?: number;
}

/** Convenience wrapper for pure gravity drops (Ease-in acceleration + subtle realistic bounce) */
export function computeGravityDrop(opts: GravityDropOptions): BallisticArcResult {
  return computeBallisticArc({
    localSec: opts.localSec,
    startSec: opts.startSec,
    flightDurationSec: opts.durationSec ?? 0.48,
    startX: opts.x,
    startY: opts.startY,
    landX: opts.x + (opts.driftX ?? 0),
    groundY: opts.groundY,
    arcHeightPx: 0,
    bounces: opts.bounces ?? 2,
    restitution: opts.restitution ?? 0.3,
    bounceDriftPx: (opts.driftX ?? 0) * 0.35,
    spinDegPerSec: 95,
    initialRotationDeg: opts.initialRotationDeg ?? 0,
    restRotationDeg: opts.restRotationDeg ?? 0,
  });
}

/* ============================================================================
 * 3. SMOOTH ANTI-TELEPORT DIRECTION PIVOT HELPER
 * ============================================================================ */

export interface SmoothPivotResult {
  facing: 1 | -1;
  turnScaleX: number;
  headYaw: number;
  progress: number;
}

/**
 * Eliminates jarring instant facing-flip teleports when a character turns left <-> right:
 * Head leads the turn (`headYaw`), body smoothly foreshortens through the midpoint and settles cleanly.
 */
export function computeSmoothPivot(
  localSec: number,
  pivotStartSec: number,
  pivotDurationSec: number,
  fromFacing: 1 | -1,
  toFacing: 1 | -1
): SmoothPivotResult {
  if (fromFacing === toFacing) {
    return { facing: toFacing, turnScaleX: 1, headYaw: 0, progress: 1 };
  }
  const u = clamp((localSec - pivotStartSec) / Math.max(0.08, pivotDurationSec), 0, 1);
  const eased = Easing.inOut(Easing.cubic)(u);
  const facing: 1 | -1 = eased < 0.5 ? fromFacing : toFacing;
  const midDip = Math.sin(eased * Math.PI);
  const turnScaleX = 1 - midDip * 0.42;
  const headYaw = midDip * toFacing * 0.85;

  return { facing, turnScaleX, headYaw, progress: eased };
}

/* ============================================================================
 * 4. v10.0 TRUE 1/Z PERSPECTIVE 2.5D DEPTH WALKING (`front` / `back`)
 * ============================================================================ */

export interface DepthWalkOptions {
  localSec: number;
  startSec: number;
  endSec: number;
  fromX: number;
  toX: number;
  /** Smaller Y = further back toward horizon; larger Y = closer foreground */
  fromGroundY: number;
  toGroundY: number;
  fromScale: number;
  toScale: number;
  /** Defaults automatically to `'front'` if growing closer, `'back'` if receding */
  direction?: 'toward' | 'away';
  /** Stepping cadence in steps/sec (default `2.15` dignified modest pace) */
  stepsPerSec?: number;
  phaseOffset?: number;
  restPose?: V3Pose;
  /** `'perspective'` (default v10 true `1/z` hyperbolic scaling) or `'linear'` (legacy) */
  projection?: 'perspective' | 'linear';
}

export interface DepthWalkResult {
  x: number;
  groundY: number;
  scale: number;
  viewAngle: 'front' | 'back';
  depthWalkPhase: number;
  depthWalkBlend: number;
  pose: V3Pose;
  /** `0..1` eased world-space Z progression */
  progress: number;
  /** `0..0.55` automatic atmospheric distance haze factor (`0` = foreground, higher = farther toward horizon) */
  depthHaze: number;
}

/**
 * 2.5D Perspective Depth-Walk Controller (Sabeel v10.0):
 * Uses true pinhole perspective `scale(u) = 1 / lerp(1/fromScale, 1/toScale, u)`
 * so walking speed looks physically constant from horizon to close foreground!
 */
export function computeDepthWalk(opts: DepthWalkOptions): DepthWalkResult {
  const {
    localSec,
    startSec,
    endSec,
    fromX,
    toX,
    fromGroundY,
    toGroundY,
    fromScale,
    toScale,
    direction,
    stepsPerSec = 2.15,
    phaseOffset = 0,
    restPose = V3_POSES.frontStanding,
    projection = 'perspective',
  } = opts;

  const span = Math.max(0.05, endSec - startSec);
  const rawU = clamp((localSec - startSec) / span, 0, 1);
  const easedU = Easing.inOut(Easing.quad)(rawU);

  const safeFromS = Math.max(0.15, fromScale);
  const safeToS = Math.max(0.15, toScale);

  let scale: number;
  let screenT: number;
  if (projection === 'perspective' && Math.abs(safeToS - safeFromS) > 1e-4) {
    const invFrom = 1 / safeFromS;
    const invTo = 1 / safeToS;
    scale = 1 / (invFrom + (invTo - invFrom) * easedU);
    screenT = clamp((scale - safeFromS) / (safeToS - safeFromS), 0, 1);
  } else {
    scale = safeFromS + (safeToS - safeFromS) * easedU;
    screenT = easedU;
  }

  const x = fromX + (toX - fromX) * screenT;
  const groundY = fromGroundY + (toGroundY - fromGroundY) * screenT;

  const resolvedDir = direction ?? (toScale >= fromScale ? 'toward' : 'away');
  const viewAngle: 'front' | 'back' = resolvedDir === 'toward' ? 'front' : 'back';

  const dEaseDu =
    rawU <= 0 || rawU >= 1 ? 0 : rawU < 0.5 ? 4 * rawU : 4 * (1 - rawU);
  const speedNorm = clamp(dEaseDu * 0.65, 0, 1);

  const totalStepCycles = span * stepsPerSec * 0.5;
  const depthWalkPhase = phaseOffset + easedU * totalStepCycles * Math.PI * 2;
  const depthWalkBlend = clamp(
    Math.min(rawU / 0.12, (1 - rawU) / 0.12, 1) * (speedNorm > 0.02 ? 1 : 0),
    0,
    1
  );

  // Atmospheric distance haze increases smoothly as scale shrinks toward horizon
  const nearRef = Math.max(safeFromS, safeToS, 1.8);
  const depthHaze = clamp((1 - scale / nearRef) * 0.65, 0, 0.55);

  return {
    x,
    groundY,
    scale,
    viewAngle,
    depthWalkPhase,
    depthWalkBlend,
    pose: restPose,
    progress: easedU,
    depthHaze,
  };
}

/* ============================================================================
 * 5. MULTI-STAGE BIOMECHANICAL LEVEL TRANSITIONS (SMOOTH C1 CONTINUITY)
 * ============================================================================ */

/**
 * Multi-stage biomechanical rising transition: Sujood -> Tashahhud -> One-Knee Brace -> Standing (`progress: 0..1`).
 * Pass `1 - progress` to lower smoothly from Standing into Sujood.
 */
export function buildSujoodToStandingPose(
  progress: number,
  targetStanding: V3Pose = V3_POSES.idle
): V3Pose {
  const t = Easing.inOut(Easing.sin)(clamp(progress, 0, 1));
  if (t <= 0.38) {
    return lerpV3Pose(V3_POSES.prostrationSujood, V3_POSES.tashahhudKneel, smoothStep(t / 0.38));
  }
  if (t <= 0.72) {
    return lerpV3Pose(
      V3_POSES.tashahhudKneel,
      V3_POSES.plantingSeed,
      smoothStep((t - 0.38) / 0.34)
    );
  }
  return lerpV3Pose(V3_POSES.plantingSeed, targetStanding, smoothStep((t - 0.72) / 0.28));
}

/**
 * Multi-stage biomechanical transition: Kneeling -> One-Knee Brace -> Standing (`progress: 0..1`).
 */
export function buildKneelToStandingPose(
  progress: number,
  kneelPose: V3Pose = V3_POSES.humbleDuaKneel,
  targetStanding: V3Pose = V3_POSES.idle
): V3Pose {
  const t = Easing.inOut(Easing.sin)(clamp(progress, 0, 1));
  if (t <= 0.48) {
    return lerpV3Pose(kneelPose, V3_POSES.plantingSeed, smoothStep(t / 0.48));
  }
  return lerpV3Pose(V3_POSES.plantingSeed, targetStanding, smoothStep((t - 0.48) / 0.52));
}

/* ============================================================================
 * 6. v10.0 FACELESS MICRO-ACTING EXPRESSIVE HELPERS (ZERO FACES, PURE BODY!)
 * ============================================================================ */

export interface MicroActingOffsets {
  torsoLeanDelta?: number;
  spineCurveDelta?: number;
  headTiltDelta?: number;
  headYawDelta?: number;
  lShoulderDelta?: number;
  rShoulderDelta?: number;
  lElbowDelta?: number;
  rElbowDelta?: number;
  pelvisDropDelta?: number;
  xOffsetPx?: number;
}

/** Adds one or more micro-acting deltas cleanly onto a base `V3Pose` */
export function applyMicroActing(pose: V3Pose, ...layers: MicroActingOffsets[]): V3Pose {
  let torsoLean = pose.torsoLean;
  let spineCurve = pose.spineCurve;
  let headTilt = pose.headTilt;
  let headYaw = pose.headYaw ?? 0;
  let lShoulder = pose.lShoulder;
  let rShoulder = pose.rShoulder;
  let lElbow = pose.lElbow;
  let rElbow = pose.rElbow;
  let pelvisDrop = pose.pelvisDrop ?? 0;

  for (const d of layers) {
    if (d.torsoLeanDelta) torsoLean += d.torsoLeanDelta;
    if (d.spineCurveDelta) spineCurve += d.spineCurveDelta;
    if (d.headTiltDelta) headTilt += d.headTiltDelta;
    if (d.headYawDelta) headYaw += d.headYawDelta;
    if (d.lShoulderDelta) lShoulder += d.lShoulderDelta;
    if (d.rShoulderDelta) rShoulder += d.rShoulderDelta;
    if (d.lElbowDelta) lElbow += d.lElbowDelta;
    if (d.rElbowDelta) rElbow += d.rElbowDelta;
    if (d.pelvisDropDelta) pelvisDrop += d.pelvisDropDelta;
  }

  return {
    ...pose,
    torsoLean,
    spineCurve,
    headTilt,
    headYaw: clamp(headYaw, -1, 1),
    lShoulder,
    rShoulder,
    lElbow,
    rElbow,
    pelvisDrop,
  };
}

/** Subtle affirmative or contemplative head nod (1–3 dips) */
export function computeHeadNod(
  localSec: number,
  atSec: number,
  opts?: { count?: number; durationSec?: number; depthDeg?: number }
): MicroActingOffsets {
  const count = Math.max(1, opts?.count ?? 1);
  const durationSec = Math.max(0.2, opts?.durationSec ?? 0.55 * count);
  const depthDeg = opts?.depthDeg ?? 14;
  const u = (localSec - atSec) / durationSec;
  if (u <= 0 || u >= 1) return {};

  const env = Math.sin(u * Math.PI);
  const dip = Math.pow(Math.max(0, Math.sin(u * count * Math.PI)), 1.35) * env;
  return {
    headTiltDelta: dip * depthDeg,
    torsoLeanDelta: dip * (depthDeg * 0.14),
  };
}

/** Expressive horizontal head shake for refusal, regret, or seeking refuge from temptation */
export function computeHeadShake(
  localSec: number,
  atSec: number,
  opts?: { cycles?: number; durationSec?: number; intensity?: number }
): MicroActingOffsets {
  const cycles = Math.max(1, opts?.cycles ?? 2);
  const durationSec = Math.max(0.25, opts?.durationSec ?? 0.85);
  const intensity = clamp(opts?.intensity ?? 0.58, 0.1, 1);
  const u = (localSec - atSec) / durationSec;
  if (u <= 0 || u >= 1) return {};

  const env = Math.sin(u * Math.PI);
  const wave = Math.sin(u * cycles * Math.PI * 2) * env;
  return {
    headYawDelta: wave * intensity,
    headTiltDelta: Math.abs(wave) * 3.5,
  };
}

/** Relief / repentance sigh: gentle inhale lift followed by peaceful shoulder & head release */
export function computeBreathSigh(
  localSec: number,
  atSec: number,
  opts?: { durationSec?: number; strength?: number }
): MicroActingOffsets {
  const durationSec = Math.max(0.4, opts?.durationSec ?? 1.45);
  const strength = opts?.strength ?? 1.0;
  const u = (localSec - atSec) / durationSec;
  if (u <= 0 || u >= 1) return {};

  // Inhale peaks at u = 0.34, long soft exhale settles at u = 1.0
  let curve = 0;
  if (u < 0.34) {
    curve = smoothStep(u / 0.34);
  } else {
    const ex = (u - 0.34) / 0.66;
    curve = 1 - smoothStep(ex) * 1.45; // Slight drop past baseline on release
    if (ex > 0.72) {
      curve = vLerp(curve, 0, smoothStep((ex - 0.72) / 0.28));
    }
  }
  return {
    torsoLeanDelta: -curve * 3.2 * strength,
    headTiltDelta: -curve * 5.0 * strength,
    lShoulderDelta: -curve * 5.5 * strength,
    rShoulderDelta: -curve * 5.5 * strength,
    spineCurveDelta: -curve * 2.2 * strength,
  };
}

/** Crisp startled recoil on a solemn warning, slam, or revelation beat */
export function computeStartleRecoil(
  localSec: number,
  atSec: number,
  facing: 1 | -1 = 1,
  opts?: { durationSec?: number; strength?: number }
): MicroActingOffsets {
  const durationSec = Math.max(0.25, opts?.durationSec ?? 0.75);
  const strength = opts?.strength ?? 1.0;
  const u = (localSec - atSec) / durationSec;
  if (u <= 0 || u >= 1) return {};

  // Fast snap back (`0..0.18`), damped recovery (`0.18..1.0`)
  const env =
    u < 0.18
      ? Easing.out(Easing.cubic)(u / 0.18)
      : 1 - Easing.inOut(Easing.cubic)((u - 0.18) / 0.82);

  return {
    torsoLeanDelta: -7.5 * env * strength,
    headTiltDelta: -6.0 * env * strength,
    lShoulderDelta: -10 * env * strength,
    rShoulderDelta: -12 * env * strength,
    xOffsetPx: -facing * 14 * env * strength,
  };
}

/**
 * Disney/Pixar anticipation curve: pulls briefly negative (`-pullback`) before accelerating smoothly to `1`.
 * Ideal before pushing temptation away, throwing an object, knocking a door, or stepping forward!
 */
export function computeAnticipation(u: number, pullback = 0.14): number {
  const c = clamp(u, 0, 1);
  if (c <= 0) return 0;
  if (c >= 1) return 1;
  const s = clamp(pullback, 0, 0.35) * 8.5;
  return c * c * ((s + 1) * c - s);
}

function vLerp(a: number, b: number, t: number): number {
  return a + (b - a) * clamp(t, 0, 1);
}
