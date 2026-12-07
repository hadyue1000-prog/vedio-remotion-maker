#!/usr/bin/env node
/**
 * Sabeel Studio v10.0 — Zero-Dependency Physics, Camera & Geometry Unit Tests
 * Bundles actual TypeScript modules via local `esbuild` into a temp file and runs `node:test`.
 *
 * Usage:
 *   node scripts/test-physics.mjs
 *   (or: npm.cmd run test:physics)
 */
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import test from 'node:test';
import esbuild from 'esbuild';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const REMOTION_ROOT = path.resolve(__dirname, '..');

const tmpDir = path.join(REMOTION_ROOT, '.cache', `test-physics-${process.pid}-${Date.now()}`);
fs.mkdirSync(tmpDir, { recursive: true });
const bundlePath = path.join(tmpDir, 'shared-bundle.mjs');

// Bundle pure runtime exports from actual src/shared/ files
const entrySource = `
  export { wrapParticleCoord } from './src/shared/ParticleField.tsx';
  export {
    SHOT_PRESETS,
    computePatternInterruptCamera,
    computeQuickPunchIn,
    transitionBetweenShots,
  } from './src/shared/CameraChoreography.ts';
  export {
    applyMicroActing,
    buildKneelToStandingPose,
    buildSujoodToStandingPose,
    computeAnticipation,
    computeBallisticArc,
    computeBreathSigh,
    computeDepthWalk,
    computeHeadNod,
    computeHeadShake,
    computeStartleRecoil,
    computeWalkLocomotion,
  } from './src/shared/MotionPhysics.ts';
  export { computeMaskRevealMetrics } from './src/shared/StudioTransitions.tsx';
  export {
    V3_POSES,
    computeV3Joints,
    offsetV3Joints,
    resolveAniconicHeadOrientation,
  } from './src/shared/SculptedSilhouetteRig.tsx';
`;

await esbuild.build({
  stdin: {
    contents: entrySource,
    resolveDir: REMOTION_ROOT,
    loader: 'ts',
  },
  bundle: true,
  format: 'esm',
  platform: 'node',
  outfile: bundlePath,
  external: ['react', 'react-dom', 'remotion', '@remotion/transitions'],
  logLevel: 'silent',
});

const mod = await import(pathToFileURL(bundlePath).href);

process.on('exit', () => {
  try {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  } catch {
    // Ignore best-effort cleanup
  }
});

test('wrapParticleCoord keeps drifting particles strictly inside [-offset, span - offset) even at huge negative values', () => {
  const span = 1920 + 120;
  for (const val of [500, 0, -1, -70, -5000, -999999, 123456]) {
    const y = mod.wrapParticleCoord(val, span, 60);
    assert.ok(y >= -60 && y < span - 60, `Expected ${y} in [-60, ${span - 60}) for input ${val}`);
  }
  assert.equal(mod.wrapParticleCoord(200 + 60, span, 60), 200);
});

test('computePatternInterruptCamera never dips zoom below 1.0 when zoomFrom/zoomTo >= 1.0 and sets hasOwnMotion', () => {
  for (let i = 0; i <= 300; i++) {
    const localSec = i * 0.05;
    const res = mod.computePatternInterruptCamera({
      localSec,
      sceneDurationSec: 15,
      zoomFrom: 1.0,
      zoomTo: 1.08,
      interruptCadenceSec: 2.3,
    });
    assert.ok(res.camera.zoom >= 1.0, `zoom dipped below 1.0 (${res.camera.zoom}) at t=${localSec}`);
    assert.equal(res.camera.hasOwnMotion, true);
  }
});

test('transitionBetweenShots smoothly transitions between real v10 SHOT_PRESETS', () => {
  const start = mod.transitionBetweenShots({
    localSec: 1.0,
    from: 'wideEstablishing',
    to: 'mediumCloseUp',
    startSec: 1.0,
    endSec: 3.0,
  });
  const mid = mod.transitionBetweenShots({
    localSec: 2.0,
    from: 'wideEstablishing',
    to: 'mediumCloseUp',
    startSec: 1.0,
    endSec: 3.0,
  });
  const end = mod.transitionBetweenShots({
    localSec: 3.0,
    from: 'wideEstablishing',
    to: 'mediumCloseUp',
    startSec: 1.0,
    endSec: 3.0,
  });
  assert.equal(start.camera.zoom, mod.SHOT_PRESETS.wideEstablishing.zoom);
  assert.equal(end.camera.zoom, mod.SHOT_PRESETS.mediumCloseUp.zoom);
  assert.ok(mid.camera.zoom > start.camera.zoom && mid.camera.zoom < end.camera.zoom);
  assert.equal(mid.camera.hasOwnMotion, true);
});

test('computeDepthWalk uses true 1/z hyperbolic perspective scaling and emits depthHaze', () => {
  const start = mod.computeDepthWalk({
    localSec: 0,
    startSec: 0,
    endSec: 4,
    fromX: 540,
    toX: 540,
    fromGroundY: 1100,
    toGroundY: 1600,
    fromScale: 1.0,
    toScale: 2.0,
  });
  const mid = mod.computeDepthWalk({
    localSec: 2,
    startSec: 0,
    endSec: 4,
    fromX: 540,
    toX: 540,
    fromGroundY: 1100,
    toGroundY: 1600,
    fromScale: 1.0,
    toScale: 2.0,
  });
  const end = mod.computeDepthWalk({
    localSec: 4,
    startSec: 0,
    endSec: 4,
    fromX: 540,
    toX: 540,
    fromGroundY: 1100,
    toGroundY: 1600,
    fromScale: 1.0,
    toScale: 2.0,
  });
  assert.ok(Math.abs(start.scale - 1.0) < 1e-6);
  assert.ok(Math.abs(end.scale - 2.0) < 1e-6);
  // True 1/z midpoint between scale 1.0 and 2.0 is 1 / ((1 + 0.5)/2) = 1.3333..., NOT linear 1.5!
  assert.ok(Math.abs(mid.scale - 4 / 3) < 0.005, `Expected ~1.333, got ${mid.scale}`);
  assert.ok(start.depthHaze > end.depthHaze, 'Distant start should have higher depthHaze than foreground end');
  assert.equal(mid.viewAngle, 'front');
});

test('computeWalkLocomotion smoothly decelerates at closed obstacle and never teleports on door open', () => {
  const stopEdge = 500 - 20 - 44; // 436
  // 1. Verify smooth deceleration while approaching closed door (no 1-frame snap)
  let prevBlend = 0;
  let sawIntermediate = false;
  for (let f = 0; f <= 90; f++) {
    const t = f / 30;
    const r = mod.computeWalkLocomotion({
      localSec: t,
      startSec: 0,
      endSec: 4,
      fromX: 180,
      toX: 820,
      scale: 2.0,
      obstacle: { x: 500, halfWidth: 20, openProgress: 0 },
    });
    assert.ok(r.x <= stopEdge + 1e-6, `Clipped past stopEdge: x=${r.x}`);
    if (r.x > stopEdge - 35 && r.x < stopEdge && r.walkBlend > 0.05 && r.walkBlend < 0.95) {
      sawIntermediate = true;
    }
    prevBlend = r.walkBlend;
  }
  assert.equal(prevBlend, 0, 'Should settle cleanly to walkBlend=0 when stopped');
  assert.ok(sawIntermediate, 'Should smoothly decelerate before closed obstacle');

  // 2. Verify NO teleport across openProgress crossing 0.72 -> 1.0 (legacy caller without openedAtSec)
  const beforeOpen = mod.computeWalkLocomotion({
    localSec: 2.8,
    startSec: 0,
    endSec: 4,
    fromX: 180,
    toX: 820,
    obstacle: { x: 500, halfWidth: 20, openProgress: 0.71 },
  });
  const justOpened = mod.computeWalkLocomotion({
    localSec: 2.83,
    startSec: 0,
    endSec: 4,
    fromX: 180,
    toX: 820,
    obstacle: { x: 500, halfWidth: 20, openProgress: 0.73 },
  });
  assert.ok(
    Math.abs(justOpened.x - beforeOpen.x) < 12,
    `Teleport detected on door open: ${beforeOpen.x} -> ${justOpened.x}`
  );

  // 3. Verify explicit openedAtSec deterministic resume starts cleanly at stopEdge
  const atOpen = mod.computeWalkLocomotion({
    localSec: 2.5,
    startSec: 0,
    endSec: 5,
    fromX: 180,
    toX: 820,
    obstacle: { x: 500, halfWidth: 20, openProgress: 0.8, openedAtSec: 2.5 },
  });
  assert.ok(Math.abs(atOpen.x - stopEdge) < 1e-4, `Expected resume at stopEdge (${stopEdge}), got ${atOpen.x}`);
});

test('computeBallisticArc returns bounceIndex=0 when bounces=0 and eases rotation smoothly across bounces', () => {
  const noBounce = mod.computeBallisticArc({
    localSec: 2.0,
    startSec: 0,
    flightDurationSec: 0.5,
    startX: 200,
    startY: 800,
    landX: 400,
    groundY: 1500,
    bounces: 0,
  });
  assert.equal(noBounce.isSettled, true);
  assert.equal(noBounce.bounceIndex, 0);

  // Monotonic rotation toward restRotationDeg=0 from positive spin across 3 bounces
  let prevDist = Infinity;
  for (let i = 0; i <= 40; i++) {
    const t = 0.501 + i * 0.025;
    const r = mod.computeBallisticArc({
      localSec: t,
      startSec: 0,
      flightDurationSec: 0.5,
      startX: 200,
      startY: 800,
      landX: 450,
      groundY: 1500,
      bounces: 3,
      restitution: 0.45,
      spinDegPerSec: 180,
      restRotationDeg: 0,
    });
    const dist = Math.abs(r.rotationDeg);
    assert.ok(dist <= prevDist + 1e-6, `Rotation jumped backward at t=${t}: ${prevDist} -> ${dist}`);
    prevDist = dist;
  }
});

test('computeMaskRevealMetrics matches CSS circle(%) and polygon(%) specs on 1080x1920', () => {
  const m = mod.computeMaskRevealMetrics(1080, 1920, 1.0, 50, 46);
  const expectedIrisR = (Math.hypot(1080, 1920) / Math.SQRT2) * 1.35;
  assert.ok(Math.abs(m.irisRadiusPx - expectedIrisR) < 0.01);
  assert.ok(Math.abs(m.diamondDxPx - 1080 * 1.55) < 0.01);
  assert.ok(Math.abs(m.diamondDyPx - 1920 * 1.55) < 0.01);
});

test('v10 faceless micro-acting helpers produce smooth bounded offsets and return to neutral', () => {
  const base = mod.V3_POSES.idle;
  const nodMid = mod.computeHeadNod(1.27, 1.0, { count: 1, durationSec: 0.54, depthDeg: 14 });
  assert.ok((nodMid.headTiltDelta ?? 0) > 10);
  assert.deepEqual(mod.computeHeadNod(2.0, 1.0), {});

  const shake = mod.computeHeadShake(1.1, 1.0, { cycles: 2, durationSec: 0.8, intensity: 0.6 });
  const combined = mod.applyMicroActing(base, nodMid, shake);
  assert.ok((combined.headYaw ?? 0) >= -1 && (combined.headYaw ?? 0) <= 1);

  assert.ok(mod.computeAnticipation(0.15, 0.2) < 0, 'Anticipation should pull back briefly');
  assert.equal(mod.computeAnticipation(0, 0.2), 0);
  assert.equal(mod.computeAnticipation(1, 0.2), 1);

  const sujoodStart = mod.buildSujoodToStandingPose(0);
  const sujoodEnd = mod.buildSujoodToStandingPose(1);
  assert.equal(sujoodStart.torsoLean, mod.V3_POSES.prostrationSujood.torsoLean);
  assert.equal(sujoodEnd.torsoLean, mod.V3_POSES.idle.torsoLean);

  const kneelEnd = mod.buildKneelToStandingPose(1);
  assert.equal(kneelEnd.torsoLean, mod.V3_POSES.idle.torsoLean);
});

test('v10 rig exposes all 58 poses, single-pass offsetV3Joints matches full compute, and head orientation resolves front/back/side cleanly', () => {
  assert.equal(Object.keys(mod.V3_POSES).length, 58);
  assert.ok(mod.V3_POSES.weepingHandsCover && mod.V3_POSES.whisperLeanIn && mod.V3_POSES.handsBehindBackWalk);

  const direct = mod.computeV3Joints(mod.V3_POSES.dialogueExplain, 420, 1280, 2.0, -1);
  const shifted = mod.offsetV3Joints(
    mod.computeV3Joints(mod.V3_POSES.dialogueExplain, 420, 0, 2.0, -1),
    0,
    1280
  );
  assert.ok(Math.abs(direct.head.y - shifted.head.y) < 1e-6);
  assert.ok(Math.abs(direct.rHand.y - shifted.rHand.y) < 1e-6);
  assert.ok(Math.abs(direct.lowestY - shifted.lowestY) < 1e-6);

  // Side left vs right
  const sideR = mod.resolveAniconicHeadOrientation('side', 1, 0);
  const sideL = mod.resolveAniconicHeadOrientation('side', -1, 0);
  assert.equal(sideR.isBack, false);
  assert.equal(sideR.turnDir, 1);
  assert.equal(sideL.turnDir, -1);
  assert.ok(sideR.turnMag > 0.9);

  // Front yaw left/center/right
  const frontC = mod.resolveAniconicHeadOrientation('front', 1, 0);
  const frontL = mod.resolveAniconicHeadOrientation('front', 1, -0.75);
  assert.equal(frontC.turnMag, 0);
  assert.equal(frontL.turnDir, -1);
  assert.ok(Math.abs(frontL.turnMag - 0.75) < 1e-6);

  // True back view + over-shoulder glance
  const backStraight = mod.resolveAniconicHeadOrientation('back', 1, 0);
  const backGlance = mod.resolveAniconicHeadOrientation('back', 1, 0.7);
  assert.equal(backStraight.isBack, true);
  assert.equal(backStraight.turnMag, 0);
  assert.equal(backGlance.isBack, true);
  assert.equal(backGlance.turnDir, 1);
  assert.ok(Math.abs(backGlance.turnMag - 0.7) < 1e-6);
});
