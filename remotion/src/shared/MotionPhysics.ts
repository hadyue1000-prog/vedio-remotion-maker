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

/**
 * Canonical Z-Index & SVG Paint-Order Depth Layers
 * Enforces spatial anti-clipping: obstacles/doors behind the hero render before the hero,
 * and doors/walls must clear (`openProgress >= 0.72`) before the hero traverses their X plane.
 */
export const STAGE_Z_LAYERS = {
  skyAndPlate: 0,
  watermarkTypography: 5,
  deepBackground: 10,
  rearArchitecture: 15,
  furnitureBehind: 20,
  groundShadow: 24,
  characterSecondary: 26,
  characterHero: 30,
  heldProps: 32,
  foregroundElements: 35,
  kineticKeywords: 36,
  hookTitle: 38,
  topCornerWatermark: 45,
  outroOverlay: 60,
} as const;

/* ============================================================================
 * 1. NO-SLIDING DISTANCE-LOCKED WALK CYCLE & OBSTACLE CLEARANCE SOLVER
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
  /** Target vertical body bobbing percentage of total stature (`0.03..0.05`, default `0.042` = 4.2%) */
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
  /** Guaranteed 3%–5% vertical body bobbing amplitude in pixels (pass or monitor cleanly) */
  bobOffsetPx: number;
  /** Normalized instantaneous walking speed (`0..1`) */
  speedNorm: number;
  /** True when safely halted before an unopened wall/door obstacle */
  isBlockedByObstacle: boolean;
}

/**
 * Distance-Locked No-Sliding Walk Cycle Controller:
 * - Couples `walkPhase` strictly to cumulative pixels traveled so feet NEVER slide on the ground.
 * - Produces genuine opposite arm/leg counter-swing + 3%–5% vertical body bobbing.
 * - Smoothly blends `restPose <-> buildV3WalkPose` on start/stop so characters never freeze mid-step.
 * - Halts cleanly outside any closed `obstacle` until `openProgress >= 0.72` (ZERO wall clipping!).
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
  let x = fromX + totalDx * easedU;

  // Instantaneous derivative of easeInOutQuad for smooth acceleration/deceleration pose blending
  const dEaseDu =
    rawU <= 0 || rawU >= 1 ? 0 : rawU < 0.5 ? 4 * rawU : 4 * (1 - rawU);
  let speedNorm = clamp(dEaseDu * 0.65, 0, 1);

  // Spatial Anti-Clipping Guard: never pass through a closed wall or door!
  let isBlockedByObstacle = false;
  if (obstacle && obstacle.openProgress < 0.72) {
    const margin = obstacle.clearanceMargin ?? 44 * (scale / 2.0);
    const stopEdge =
      facing === 1
        ? obstacle.x - obstacle.halfWidth - margin
        : obstacle.x + obstacle.halfWidth + margin;

    const startsBefore = facing === 1 ? fromX < stopEdge : fromX > stopEdge;
    const wouldPenetrate = facing === 1 ? x > stopEdge : x < stopEdge;

    if (startsBefore && wouldPenetrate) {
      x = stopEdge;
      isBlockedByObstacle = true;
      speedNorm = 0;
    }
  }

  // Exact foot-to-ground distance lock calibrated to v8.1 short dignified steps (15.5 deg / 12.5 deg weary):
  // 1 full 2-step cycle = ~82 local units * scale (~68 weary) so feet NEVER slide on the ground!
  const strideCyclePx = (weary ? 68 : 82) * scale;
  const distanceTraveled = Math.abs(x - fromX);
  const walkPhase = phaseOffset + (distanceTraveled / Math.max(20, strideCyclePx)) * Math.PI * 2;

  // Smooth blend into and out of walk cycle (eliminates abrupt pose snaps or frozen stride!)
  const walkBlend = isBlockedByObstacle
    ? 0
    : clamp(
        Math.min(rawU / 0.12, (1 - rawU) / 0.12, 1) * (speedNorm > 0.02 ? 1 : 0),
        0,
        1
      );

  const clampedBobPct = clamp(bobPercent, 0.03, 0.05);
  const staturePx = 238 * scale;
  // Double-frequency vertical bounce: peaks cleanly at each mid-stance passing phase!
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
  /** Peak apex height in pixels ABOVE `Math.min(startY, groundY)` (default 140px for tossed arcs, 0 for pure drop) */
  arcHeightPx?: number;
  /** Number of realistic damped bounces after hitting `groundY` (default 2) */
  bounces?: number;
  /** Energy retention coefficient per bounce `0.15..0.65` (default 0.36) */
  restitution?: number;
  /** Extra horizontal roll/slide pixels during the bounce phase (default 38px in direction of throw) */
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
  /** Current bounce index (`0` = airborne, `1..N` = bounce count) */
  bounceIndex: number;
}

/**
 * True Parabolic Arc + Quadratic Gravity Ease-In + Damped Ground Bounce Solver:
 * Eliminates linear drops and sudden teleportation for dropped phones, tears, coins, keys, or thrown items!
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

  // Analytical parabolic vertical kinematics hitting exact apex `apexY = min(startY, groundY) - arcHeightPx`
  const apexY = Math.min(startY, groundY) - Math.max(0, arcHeightPx);
  const hUp = Math.max(0, startY - apexY);
  const hDown = Math.max(1, groundY - apexY);

  // Solve gravity g so t_up + t_down === dur: sqrt(2*hUp/g) + sqrt(2*hDown/g) = dur
  const sqrtSum = Math.sqrt(2 * hUp) + Math.sqrt(2 * hDown);
  const g = Math.pow(sqrtSum / dur, 2);
  const vy0 = -Math.sqrt(2 * g * hUp); // upward negative Y velocity
  const impactVy = Math.sqrt(2 * g * hDown); // downward speed at ground contact

  const dirSign = landX >= startX ? 1 : -1;
  const resolvedDrift = bounceDriftPx ?? (Math.abs(landX - startX) > 12 ? dirSign * 38 : 0);

  // Phase 1: Primary parabolic airborne flight (true gravity acceleration Ease-in!)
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
  let accumT = 0;
  let prevDrift = 0;
  let currentVy = impactVy * clamp(restitution, 0.12, 0.68);
  const rotAtImpact = initialRotationDeg + spinDegPerSec * dur * dirSign;

  for (let b = 1; b <= Math.max(0, bounces); b++) {
    const bDur = (2 * currentVy) / Math.max(1, g);
    const bDrift = resolvedDrift * Math.pow(0.55, b - 1) * 0.65;
    if (postT <= accumT + bDur) {
      const bt = postT - accumT;
      const bu = bt / Math.max(0.01, bDur);
      const y = groundY - (currentVy * bt - 0.5 * g * bt * bt);
      const x = landX + prevDrift + bDrift * Easing.out(Easing.quad)(bu);

      // Brief impact squash right at touchdown (`bt < 0.06s`)
      const squashEnv = bt < 0.06 ? Math.sin((bt / 0.06) * Math.PI) * (0.14 / b) : 0;
      const rotProgress = clamp((postT / Math.max(0.15, bDur * 1.4)), 0, 1);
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
    currentVy *= clamp(restitution, 0.12, 0.68);
  }

  // Phase 3: Settled cleanly on the floor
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
    bounceIndex: Math.max(1, bounces),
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
  /** Resolved discrete facing (`1` or `-1`) switching right at the midpoint of the turn */
  facing: 1 | -1;
  /** Horizontal foreshortening scale (`0.38..1.0`) during the turn so the body never snaps/teleports */
  turnScaleX: number;
  /** Anticipatory head yaw (`-1..1`) leading the body turn naturally */
  headYaw: number;
  /** `0..1` turn progress */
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
  // Gentle 3D foreshortening trough (never collapses to 0 thin line!)
  const midDip = Math.sin(eased * Math.PI);
  const turnScaleX = 1 - midDip * 0.42;
  // Head anticipates toward destination direction
  const headYaw = midDip * toFacing * 0.85;

  return { facing, turnScaleX, headYaw, progress: eased };
}

/* ============================================================================
 * 4. v9.0 2.5D PERSPECTIVE DEPTH WALKING (`front` TOWARD CAMERA / `back` INTO HORIZON!)
 * ============================================================================ */

export interface DepthWalkOptions {
  localSec: number;
  startSec: number;
  endSec: number;
  /** Starting horizontal coordinate (e.g. `540` corridor center) */
  fromX: number;
  /** Ending horizontal coordinate */
  toX: number;
  /** Starting floor contact Y (smaller Y = further back toward horizon; larger Y = closer foreground) */
  fromGroundY: number;
  /** Ending floor contact Y */
  toGroundY: number;
  /** Starting perspective scale (e.g. `1.1` distant -> `2.05` foreground, or `2.05` -> `1.05` walking away!) */
  fromScale: number;
  /** Ending perspective scale */
  toScale: number;
  /** Optional explicit view override; defaults automatically to `'front'` if growing closer, `'back'` if receding! */
  direction?: 'toward' | 'away';
  /** Stepping cadence in steps/sec (default `2.15` dignified modest pace) */
  stepsPerSec?: number;
  /** Phase offset in radians */
  phaseOffset?: number;
  /** Rest pose blended cleanly before/after walk */
  restPose?: V3Pose;
}

export interface DepthWalkResult {
  x: number;
  groundY: number;
  scale: number;
  viewAngle: 'front' | 'back';
  depthWalkPhase: number;
  depthWalkBlend: number;
  pose: V3Pose;
  /** `0..1` eased progression through the corridor depth */
  progress: number;
}

/**
 * 2.5D Perspective Depth-Walk Controller (Sabeel v9.0):
 * Breaks flat 2D side-scroll monotony by enabling characters to walk authentically
 * TOWARD the viewer (`viewAngle="front"`) or AWAY into an architectural horizon (`viewAngle="back"`),
 * with perspective scale foreshortening, horizon groundY tracking, and smooth alternating steps!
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
  } = opts;

  const span = Math.max(0.05, endSec - startSec);
  const rawU = clamp((localSec - startSec) / span, 0, 1);
  const easedU = Easing.inOut(Easing.quad)(rawU);

  const x = fromX + (toX - fromX) * easedU;
  const groundY = fromGroundY + (toGroundY - fromGroundY) * easedU;
  const scale = fromScale + (toScale - fromScale) * easedU;

  const resolvedDir = direction ?? (toScale >= fromScale ? 'toward' : 'away');
  const viewAngle: 'front' | 'back' = resolvedDir === 'toward' ? 'front' : 'back';

  const dEaseDu =
    rawU <= 0 || rawU >= 1 ? 0 : rawU < 0.5 ? 4 * rawU : 4 * (1 - rawU);
  const speedNorm = clamp(dEaseDu * 0.65, 0, 1);

  // Smooth step progression coupled strictly to eased distance traveled (zero idle foot jitter!)
  const totalStepCycles = span * stepsPerSec * 0.5;
  const depthWalkPhase = phaseOffset + easedU * totalStepCycles * Math.PI * 2;
  const depthWalkBlend = clamp(
    Math.min(rawU / 0.12, (1 - rawU) / 0.12, 1) * (speedNorm > 0.02 ? 1 : 0),
    0,
    1
  );

  return {
    x,
    groundY,
    scale,
    viewAngle,
    depthWalkPhase,
    depthWalkBlend,
    pose: restPose,
    progress: easedU,
  };
}

/* ============================================================================
 * 5. v9.0 MULTI-STAGE BIOMECHANICAL LEVEL TRANSITIONS (ZERO AWKWARD TELEPORT MORPHS!)
 * ============================================================================ */

/**
 * Multi-stage biomechanical rising transition from grounded Sujood -> Tashahhud -> One-Knee Brace -> Standing (`progress: 0..1`).
 * Pass `1 - progress` to smoothly lower from Standing down into Sujood!
 */
export function buildSujoodToStandingPose(
  progress: number,
  targetStanding: V3Pose = V3_POSES.idle
): V3Pose {
  const t = clamp(progress, 0, 1);
  if (t <= 0.38) {
    return lerpV3Pose(V3_POSES.prostrationSujood, V3_POSES.tashahhudKneel, t / 0.38);
  }
  if (t <= 0.72) {
    return lerpV3Pose(V3_POSES.tashahhudKneel, V3_POSES.plantingSeed, (t - 0.38) / 0.34);
  }
  return lerpV3Pose(V3_POSES.plantingSeed, targetStanding, (t - 0.72) / 0.28);
}

/**
 * Multi-stage biomechanical transition from Kneeling (`humbleDuaKneel` / `tashahhudKneel`) -> One-Knee Brace -> Standing (`progress: 0..1`).
 */
export function buildKneelToStandingPose(
  progress: number,
  kneelPose: V3Pose = V3_POSES.humbleDuaKneel,
  targetStanding: V3Pose = V3_POSES.idle
): V3Pose {
  const t = clamp(progress, 0, 1);
  if (t <= 0.48) {
    return lerpV3Pose(kneelPose, V3_POSES.plantingSeed, t / 0.48);
  }
  return lerpV3Pose(V3_POSES.plantingSeed, targetStanding, (t - 0.48) / 0.52);
}
