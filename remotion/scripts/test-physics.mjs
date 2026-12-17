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
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import test from 'node:test';
import {
  bootstrapAndroidRuntime,
  getAndroidEngineDir,
  isAndroidRuntime,
  loadStudioPackage,
} from './android-runtime.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const REMOTION_ROOT = path.resolve(__dirname, '..');

const isAndroid = bootstrapAndroidRuntime();
const esbuild = loadStudioPackage('esbuild', REMOTION_ROOT);

const tmpDir = isAndroid
  ? fs.mkdtempSync(path.join(os.tmpdir(), `sabeel-test-physics-${process.pid}-`))
  : path.join(REMOTION_ROOT, '.cache', `test-physics-${process.pid}-${Date.now()}`);
fs.mkdirSync(tmpDir, { recursive: true });
const bundlePath = path.join(tmpDir, 'shared-bundle.mjs');

let esbuildResolveDir = REMOTION_ROOT;
if (isAndroid) {
  // Go-based esbuild can fail to walk Android FUSE / 0711 parent directories on /storage/emulated/0;
  // staging src/shared into internal $TMPDIR (~350 KB) with engine node_modules symlink is instant & 100% reliable.
  fs.cpSync(path.join(REMOTION_ROOT, 'src', 'shared'), path.join(tmpDir, 'src', 'shared'), {
    recursive: true,
  });
  for (const cfgFile of ['studio.config.json', 'studio.config.example.json']) {
    const srcCfg = path.join(REMOTION_ROOT, cfgFile);
    if (fs.existsSync(srcCfg)) {
      fs.copyFileSync(srcCfg, path.join(tmpDir, cfgFile));
    }
  }
  const engineDir = getAndroidEngineDir();
  if (engineDir) {
    fs.symlinkSync(path.join(engineDir, 'node_modules'), path.join(tmpDir, 'node_modules'), 'dir');
  }
  esbuildResolveDir = tmpDir;
}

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
  export {
    ACTIVE_CONTENT_PRESET,
    ASPECT_RATIO_PRESETS,
    CONTENT_TYPE_PRESETS,
    STUDIO_CONFIG,
    getVisualFlow,
    hexToRgba,
    resolveStudioConfig,
  } from './src/shared/studioConfig.ts';
  export { BRAND_THEME, STUDIO_DEFAULTS, VISUAL_STYLE_TOKENS } from './src/shared/brandTheme.ts';
  export { computeMushafPageTurnX } from './src/shared/LivingArtisanProps.tsx';
  export {
    OFFICIAL_TRANSITION_CATALOG,
    OFFICIAL_TRANSITIONS_BY_ID,
    OFFICIAL_TRANSITIONS_BY_SLUG,
    computeDeckleEdgePoints,
    computeDoorwayPolygon,
    computeGraphicMatchPath,
    computeMaskRevealMetrics,
    computeMorphPolygon,
    computePageFlipAngles,
    computeSpeedRampProgress,
    computeSpeedRampTime,
    computeSplitScreenRatio,
    computeTransitionParticles,
    createOfficialTransition,
    getOfficialTransitionMeta,
    recommendTransitionsForMood,
  } from './src/shared/StudioTransitions.tsx';
  export {
    V3_POSES,
    computeV3Joints,
    offsetV3Joints,
    resolveAniconicHeadOrientation,
  } from './src/shared/SculptedSilhouetteRig.tsx';
  export {
    buildTransitionSfxCues,
    computeSfxEnvelope,
    createRmsLookup,
    createTransitionSfxCue,
    resolveTransitionSfxAsset,
  } from './src/shared/AudioEngine.tsx';
  export {
    OFFICIAL_CHARACTER_EMOTIONS,
    computeEmotionCrownAnchor,
    resolveEmotionLightingBoost,
  } from './src/shared/CharacterEmotionAura.tsx';
`;

await esbuild.build({
  stdin: {
    contents: entrySource,
    resolveDir: esbuildResolveDir,
    loader: 'ts',
  },
  absWorkingDir: esbuildResolveDir,
  bundle: true,
  format: 'esm',
  platform: 'node',
  outfile: bundlePath,
  external: ['react', 'react-dom', 'remotion', '@remotion/transitions'],
  logLevel: 'silent',
});

const mod = await import(pathToFileURL(bundlePath).href);
const audioPrep = await import('./prepare-v4-audio.mjs');
const configLib = await import('./studio-config-lib.mjs');
const setupUi = await import('./setup-ui.mjs');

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

test('AudioEngine createRmsLookup interpolates smoothly and computeSfxEnvelope fades both edges click-free', () => {
  const rms = mod.createRmsLookup({ fps: 30, values: [0, 0.5, 1.0, 0.2] });
  assert.equal(rms(-1), 0);
  assert.ok(Math.abs(rms(1 / 60) - 0.25) < 1e-6, 'Should interpolate midpoint between frame 0 and 1');
  assert.ok(Math.abs(rms(2 / 30) - 1.0) < 1e-6);
  assert.ok(Math.abs(rms(99) - 0.2) < 1e-6);

  const dur = 30;
  assert.ok(mod.computeSfxEnvelope(0, dur, 4, 6) < 0.15, 'Start edge must fade in softly');
  assert.equal(mod.computeSfxEnvelope(15, dur, 4, 6), 1);
  assert.ok(mod.computeSfxEnvelope(29, dur, 4, 6) < 0.1, 'End edge must fade out softly');
  assert.equal(mod.computeSfxEnvelope(-1, dur, 4, 6), 0);
  assert.equal(mod.computeSfxEnvelope(30, dur, 4, 6), 0);
});

test('prepare-v4-audio handles negative MP3 silence_start, odd-padded RIFF chunks, click-free drops & mono-safe sub-bass', () => {
  // 1. Negative / epsilon MP3 encoder delay
  const negStderr = '[silencedetect @ 0x1] silence_start: -0.00052\n[silencedetect @ 0x1] silence_end: 0.430 | silence_duration: 0.43';
  assert.equal(audioPrep.detectLeadingSilenceOffset(negStderr), 0.4);
  const midStderr = '[silencedetect @ 0x1] silence_start: 4.200\n[silencedetect @ 0x1] silence_end: 4.900';
  assert.equal(audioPrep.detectLeadingSilenceOffset(midStderr), 0);

  // 2. Hardened RIFF parser with preceding odd-length JUNK chunk (5 bytes + 1 pad byte)
  const junkLen = 5;
  const junkPadded = 6;
  const pcmBytes = 8; // 2 stereo samples
  const wav = Buffer.alloc(12 + (8 + junkPadded) + (8 + 16) + (8 + pcmBytes));
  wav.write('RIFF', 0);
  wav.writeUInt32LE(wav.length - 8, 4);
  wav.write('WAVE', 8);
  let p = 12;
  wav.write('JUNK', p);
  wav.writeUInt32LE(junkLen, p + 4);
  p += 8 + junkPadded;
  wav.write('fmt ', p);
  wav.writeUInt32LE(16, p + 4);
  wav.writeUInt16LE(1, p + 8); // PCM
  wav.writeUInt16LE(2, p + 10); // stereo
  wav.writeUInt32LE(48000, p + 12);
  wav.writeUInt16LE(16, p + 22);
  p += 8 + 16;
  wav.write('data', p);
  wav.writeUInt32LE(pcmBytes, p + 4);
  const parsed = audioPrep.parseWavPcm16(wav);
  assert.equal(parsed.sampleRate, 48000);
  assert.equal(parsed.channels, 2);
  assert.equal(parsed.totalSamples, 2);

  // 3. Click-free raised-cosine silence drop envelope (no single-sample step jump!)
  const sr = 48000;
  let maxDelta = 0;
  let prev = audioPrep.computeDropEnvelope(1.5, [2.0]);
  for (let i = 1; i <= sr * 2; i++) {
    const t = 1.5 + i / sr;
    const cur = audioPrep.computeDropEnvelope(t, [2.0]);
    maxDelta = Math.max(maxDelta, Math.abs(cur - prev));
    prev = cur;
  }
  assert.ok(maxDelta < 0.002, `Expected smooth click-free ramp (<0.002/sample), got ${maxDelta}`);
  assert.ok(Math.abs(audioPrep.computeDropEnvelope(1.88, [2.0]) - 0.08) < 1e-4);
  assert.ok(Math.abs(audioPrep.computeDropEnvelope(2.2, [2.0]) - 1.18) < 1e-4);

  // 4. Positive L/R stereo correlation (mono-safe sub-bass, no cancellation!) + distinct per-slug seeds
  assert.notEqual(audioPrep.hashSlugSeed('sabeel-film-a'), audioPrep.hashSlugSeed('sabeel-film-b'));
  const bed = audioPrep.synthesizeHalalBed({ durationSec: 1.5, dropTimes: [0.8], mood: 'awe', seed: 4242, tailSec: 0.2 });
  const bedMeta = audioPrep.parseWavPcm16(bed);
  let dot = 0, normL = 0, normR = 0;
  for (let i = 0; i < bedMeta.totalSamples; i++) {
    const l = bed.readInt16LE(bedMeta.dataStart + i * 4) / 32768;
    const r = bed.readInt16LE(bedMeta.dataStart + i * 4 + 2) / 32768;
    dot += l * r;
    normL += l * l;
    normR += r * r;
  }
  const corr = dot / Math.sqrt(normL * normR);
  assert.ok(corr > 0.72, `Expected strong positive mono-safe correlation (>0.72), got ${corr.toFixed(3)}`);
});

test('Arabic RTL visual direction: flow constants, Mushaf page flip, diagonalWipe RTL, dual safe zones & RTL obstacle stop', () => {
  // 1. Canonical RTL flow & dual-UI safe zones (Arabic left buttons + English right buttons)
  const { safeZones, rtlVisualFlow } = mod.STUDIO_DEFAULTS;
  assert.equal(safeZones.leftButtonsInset, 176);
  assert.equal(safeZones.rightButtonsInset, 176);
  assert.equal(rtlVisualFlow.forwardFacing, -1);
  assert.ok(rtlVisualFlow.entryX > rtlVisualFlow.centerX && rtlVisualFlow.centerX > rtlVisualFlow.destinationX);
  assert.ok(rtlVisualFlow.destinationX >= safeZones.centerSafeLeft && rtlVisualFlow.entryX <= safeZones.centerSafeRight);

  // 2. Arabic Mushaf advances by flipping LEFT page (-92) over to RIGHT (+92)
  assert.ok(mod.computeMushafPageTurnX(0, 'rtl') < -90);
  assert.ok(Math.abs(mod.computeMushafPageTurnX(0.5, 'rtl')) < 1e-6);
  assert.ok(mod.computeMushafPageTurnX(1, 'rtl') > 90);
  assert.ok(mod.computeMushafPageTurnX(0, 'ltr') > 90);
  assert.ok(mod.computeMushafPageTurnX(1, 'ltr') < -90);

  // 3. diagonalWipe defaults to RTL (sweeps RIGHT 1080 -> LEFT < 0)
  const rtlStart = mod.computeMaskRevealMetrics(1080, 1920, 0, 50, 46);
  const rtlMid = mod.computeMaskRevealMetrics(1080, 1920, 0.5, 50, 46);
  const rtlEnd = mod.computeMaskRevealMetrics(1080, 1920, 1.0, 50, 46);
  assert.equal(rtlStart.wipeTopX, 1080);
  assert.ok(rtlMid.wipeTopX < 1080 && rtlMid.wipeTopX > rtlEnd.wipeTopX);
  assert.ok(rtlEnd.wipeBottomX < 0, 'RTL diagonalWipe should fully clear left edge at eased=1');

  const ltrStart = mod.computeMaskRevealMetrics(1080, 1920, 0, 50, 46, 'ltr');
  assert.equal(ltrStart.wipeTopX, 0);

  // 4. computeWalkLocomotion walking RTL (Right -> Left) decelerates smoothly at obstacle without clipping
  const stopEdgeRtl = 500 + 20 + 44; // 564
  let sawIntermediate = false;
  let lastBlend = -1;
  for (let f = 0; f <= 90; f++) {
    const r = mod.computeWalkLocomotion({
      localSec: f / 30,
      startSec: 0,
      endSec: 4,
      fromX: 820,
      toX: 180,
      scale: 2.0,
      obstacle: { x: 500, halfWidth: 20, openProgress: 0 },
    });
    assert.equal(r.facing, -1);
    assert.ok(r.x >= stopEdgeRtl - 1e-6, `RTL walk clipped past stopEdge: x=${r.x}`);
    if (r.x < stopEdgeRtl + 35 && r.x > stopEdgeRtl && r.walkBlend > 0.05 && r.walkBlend < 0.95) {
      sawIntermediate = true;
    }
    lastBlend = r.walkBlend;
  }
  assert.equal(lastBlend, 0);
  assert.ok(sawIntermediate, 'RTL walk should smoothly decelerate before closed obstacle');
});

test('Official 30-Transition Catalog (01–30): complete registry, valid halal SFX refs, dispatcher & policy safety', () => {
  const expectedNames = [
    'Walk-In',
    'Running Match',
    'Doorway',
    'Story Reveal',
    'Look & Reveal',
    'Punch Zoom',
    'Zoom Out',
    'Whip Pan',
    'Tracking',
    'Tilt Reveal',
    'Morph',
    'Shape Wipe',
    'Draw-On',
    'Paper Cut',
    'Particle Transformation',
    'Foreground Wipe',
    'Day to Night',
    'Parallax',
    'Iris',
    'Environmental Sweep',
    'Flash',
    'Shadow Reveal',
    'Motion Blur',
    'Silhouette Fade',
    'Split Screen',
    '3D Rotation',
    'Page Flip',
    'Speed Ramp',
    'Fly Through',
    'Graphic Match Cut',
  ];

  const catalog = mod.OFFICIAL_TRANSITION_CATALOG;
  assert.equal(catalog.length, 30);

  const slugs = new Set();
  for (let i = 0; i < 30; i++) {
    const item = catalog[i];
    const id = String(i + 1).padStart(2, '0');
    assert.equal(item.id, id);
    assert.equal(item.number, i + 1);
    assert.equal(item.name, expectedNames[i]);
    assert.equal(item.singleMount, true);
    assert.equal(item.rtlDefault, true);
    assert.ok(item.minFrames >= 6 && item.minFrames <= item.defaultDurationFrames && item.defaultDurationFrames <= item.maxFrames);
    assert.ok(!slugs.has(item.slug), `Duplicate slug: ${item.slug}`);
    slugs.add(item.slug);

    // Verify metadata lookup & dispatcher by BOTH numeric ID and slug
    assert.equal(mod.getOfficialTransitionMeta(id).slug, item.slug);
    assert.equal(mod.getOfficialTransitionMeta(item.slug).id, id);
    const byId = mod.createOfficialTransition(id);
    const bySlug = mod.createOfficialTransition(item.slug);
    assert.equal(typeof byId.component, 'function');
    assert.equal(byId.component, bySlug.component);

    // Verify 100% real, halal SFX key (never ding!)
    assert.ok(!item.suggestedSfx.includes('ding'), `Forbidden ding SFX in transition ${id}`);
    const [group, key] = item.suggestedSfx.split('.');
    assert.ok(
      mod.BRAND_THEME.assets[group] && key in mod.BRAND_THEME.assets[group],
      `Broken SFX ref "${item.suggestedSfx}" on transition ${id}`
    );
  }

  // Verify mood recommendations return ranked subsets respecting filters
  const hopeSubtle = mod.recommendTransitionsForMood('hope', { intensity: 'subtle', limit: 5 });
  assert.ok(hopeSubtle.length === 5);
  assert.ok(hopeSubtle.every((t) => t.intensity === 'subtle' && t.bestMoods.includes('hope')));

  // Verify zero static SVG <defs> IDs, zero <text>, zero Math.random in transitions/ (strip comments like lint-policy.mjs)
  const transDir = path.join(REMOTION_ROOT, 'src', 'shared', 'transitions');
  for (const fname of fs.readdirSync(transDir)) {
    if (!/\.(ts|tsx)$/.test(fname)) continue;
    const raw = fs.readFileSync(path.join(transDir, fname), 'utf8');
    const code = raw.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/[^\n]*/g, '');
    assert.ok(
      !/<(?:linearGradient|radialGradient|clipPath|mask|filter|pattern)\b[^>]*\bid=["'][^"'${}]+["']/.test(code),
      `Static SVG defs id found in transitions/${fname}`
    );
    assert.ok(!/<text(?:\s|>)/.test(code), `Forbidden SVG <text> found in transitions/${fname}`);
    assert.ok(!/\bMath\.random\s*\(/.test(code), `Non-deterministic Math.random() found in transitions/${fname}`);
  }
});

test('Official transition math: RTL Page Flip, Split Screen plateau, Speed Ramp monotonicity, Doorway full-corner coverage & deterministic particles', () => {
  // 1. Arabic RTL Page Flip hinges on RIGHT spine ('100% 50%') with positive rotateY (lifts LEFT edge toward viewer)
  const rtlMid = mod.computePageFlipAngles(0.5, 'rtl');
  const ltrMid = mod.computePageFlipAngles(0.5, 'ltr');
  assert.equal(rtlMid.transformOrigin, '100% 50%');
  assert.ok(rtlMid.rotateYDeg > 40 && rtlMid.rotateYDeg < 55);
  assert.equal(ltrMid.transformOrigin, '0% 50%');
  assert.ok(ltrMid.rotateYDeg < -40 && ltrMid.rotateYDeg > -55);
  assert.equal(mod.computePageFlipAngles(1, 'rtl').pageOpacity, 0);

  // 2. Split Screen stays monotonic and holds gently near 0.50 during comparison window
  let prevSplit = -1;
  for (let i = 0; i <= 40; i++) {
    const r = mod.computeSplitScreenRatio(i / 40, 0.28);
    assert.ok(r >= prevSplit - 1e-9 && r >= 0 && r <= 1);
    prevSplit = r;
  }
  assert.ok(Math.abs(mod.computeSplitScreenRatio(0.5, 0.28) - 0.5) < 0.02);

  // 3. Speed Ramp curve & in-scene time remapper are strictly monotonic and continuous
  let prevWarp = -1;
  let prevTime = -Infinity;
  for (let i = 0; i <= 50; i++) {
    const u = i / 50;
    const sp = mod.computeSpeedRampProgress(u, 1.0);
    assert.ok(sp.warped >= prevWarp - 1e-9);
    prevWarp = sp.warped;
    const t = mod.computeSpeedRampTime(u * 6, 2, 4, 2.8);
    assert.ok(t >= prevTime, `Speed ramp time regressed at u=${u}`);
    prevTime = t;
  }
  assert.ok(mod.computeSpeedRampProgress(0.5, 1.0).velocityPeak > 0.99);
  assert.equal(mod.computeSpeedRampTime(1.5, 2, 4, 2.8), 1.5);
  assert.ok(Math.abs(mod.computeSpeedRampTime(4.0, 2, 4, 2.8) - (4.0 + 1.8)) < 1e-6);

  // 4. Doorway pointed Islamic arch covers all 4 screen corners at progress=1 (no corner pop!)
  const doorFull = mod.computeDoorwayPolygon(1080, 1920, 1.0, 'islamicPointed', 50, 82);
  assert.ok(doorFull.leftX < 0 && doorFull.rightX > 1080);
  assert.ok(doorFull.springY < 0 && doorFull.topY < doorFull.springY);
  assert.ok(doorFull.bottomY > 1920);

  // 5. Morph, Graphic Match, Deckle edge & Particles are deterministic & NaN-free
  const pA = mod.computeTransitionParticles(32, 1080, 1920, 0.5, 'rtl', 404);
  const pB = mod.computeTransitionParticles(32, 1080, 1920, 0.5, 'rtl', 404);
  assert.deepEqual(pA, pB);
  assert.ok(pA.every((p) => Number.isFinite(p.x) && Number.isFinite(p.y) && p.opacity >= 0 && p.opacity <= 1));

  const deckle = mod.computeDeckleEdgePoints(1920, 540, 24, 20, 'vertical', 71);
  assert.equal(deckle.length, 21);

  for (const variant of ['organic', 'archToCircle', 'seedToBloom']) {
    const mp = mod.computeMorphPolygon(1080, 1920, 50, 46, 0.5, variant);
    assert.ok(mp.cssClipPath.startsWith('polygon(') && !mp.cssClipPath.includes('NaN'));
  }
  for (const motif of ['circle', 'arch', 'diamond', 'frame', 'teardrop', 'line']) {
    const d = mod.computeGraphicMatchPath(motif, 540, 880, 110);
    assert.ok(d.startsWith('M ') && !d.includes('NaN'));
  }
});

test('Official adopted v10.1 standard: reduced bottom safe zone (340px / y=1580), pure-code Stage-Lock tokens & audible halal transition SFX builder', () => {
  // 1. Reduced bottom safe zone gives generous vertical floor height (y <= 1580)
  assert.equal(mod.STUDIO_DEFAULTS.safeZones.bottomUiInset, 340);
  assert.equal(mod.STUDIO_DEFAULTS.safeZones.bottomSafeY, 1580);

  // 2. Official code-built True 2.5D Stage-Lock backdrop tokens
  assert.equal(mod.VISUAL_STYLE_TOKENS.backdropSource, 'pure-code-svg-zero-raster');
  assert.equal(mod.VISUAL_STYLE_TOKENS.stageArchitecture, 'true-2.5d-stage-lock-procedural-svg');

  // 3. buildTransitionSfxCues generates audible, click-free, 100% halal cues for every official transition + hard-cut
  const specs = [
    ...mod.OFFICIAL_TRANSITION_CATALOG.map((item, idx) => ({
      id: `t-${item.id}`,
      atFrame: (idx + 1) * 90,
      transition: item.id,
    })),
    { id: 't-hc', atSec: 10.5, transition: 'hard-cut' },
  ];
  const cues = mod.buildTransitionSfxCues(specs, 30);
  assert.equal(cues.length, 31);
  for (const cue of cues) {
    assert.ok(typeof cue.src === 'string' && cue.src.length > 0 && !cue.src.includes('ding'), `Invalid/forbidden SFX: ${cue.src}`);
    assert.ok(cue.volume >= 0.1 && cue.volume <= 0.28, `Transition SFX volume should be clearly audible (0.10..0.28), got ${cue.volume}`);
    assert.ok(cue.durationFrames >= 12);
    assert.ok((cue.fadeInFrames ?? 0) >= 2 && (cue.fadeOutFrames ?? 0) >= 5);
  }
});

test('Official adopted v10.2 Faceless Character Emotion Engine: 11 emotions, crown anchor clearance, lighting boost & policy safety', () => {
  assert.equal(mod.STUDIO_DEFAULTS.version, '10.2');
  assert.equal(mod.VISUAL_STYLE_TOKENS.characterEmotionSystem, 'official-faceless-matte-gouache-emotion-aura');

  const expectedEmotions = [
    'anger',
    'indignation',
    'sadness',
    'weeping',
    'awe',
    'surprise',
    'joy',
    'doubt',
    'earnest',
    'stress',
    'serenity',
  ];
  assert.equal(Object.keys(mod.OFFICIAL_CHARACTER_EMOTIONS).length, expectedEmotions.length);
  for (const key of expectedEmotions) {
    const meta = mod.OFFICIAL_CHARACTER_EMOTIONS[key];
    assert.ok(meta && meta.id === key && meta.nameAr.length > 0);
    const boost = mod.resolveEmotionLightingBoost(key, 0.8);
    assert.ok(boost.gazeBounceColor.startsWith('#'));
    assert.ok(boost.gazeBounceIntensity > 0 && boost.gazeBounceIntensity <= 0.6);
    assert.ok(boost.tremorBoost >= 0 && boost.tremorBoost <= 1.0);
  }

  // Crown anchor rises cleanly above head & adds extra clearance for taqiyah / ghutra
  const head = { x: 540, y: 1120 };
  const bare = mod.computeEmotionCrownAnchor(head, 2.0, 'none');
  const taq = mod.computeEmotionCrownAnchor(head, 2.0, 'taqiyah');
  const ghu = mod.computeEmotionCrownAnchor(head, 2.0, 'ghutra');
  assert.equal(bare.x, 540);
  assert.ok(bare.y < head.y - 50, `Expected emotion anchor cleanly above head, got y=${bare.y}`);
  assert.ok(taq.y < bare.y && ghu.y < taq.y, 'Headwear should add extra vertical crown clearance');

  // Verify CharacterEmotionAura.tsx obeys ZERO static SVG defs ids, ZERO <text>, ZERO Math.random, ZERO facial parts
  const emoSrc = fs.readFileSync(path.join(REMOTION_ROOT, 'src', 'shared', 'CharacterEmotionAura.tsx'), 'utf8');
  const emoCode = emoSrc.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/[^\n]*/g, '');
  assert.ok(
    !/<(?:linearGradient|radialGradient|clipPath|mask|filter|pattern)\b[^>]*\bid=["'][^"'${}]+["']/.test(emoCode),
    'Static SVG defs id found in CharacterEmotionAura.tsx'
  );
  assert.ok(!/<text(?:\s|>)/.test(emoCode), 'Forbidden SVG <text> found in CharacterEmotionAura.tsx');
  assert.ok(!/\bMath\.random\s*\(/.test(emoCode), 'Non-deterministic Math.random() found in CharacterEmotionAura.tsx');
  assert.ok(
    !/<(?:circle|ellipse|path|line)\b[^>]*\b(?:id|className|data-part)=["'][^"']*(?:eyebrow|pupil|nostril|mouth|lips|\beye[sLR]?\b)[^"']*["']/i.test(emoCode),
    'Forbidden facial-feature markup found in CharacterEmotionAura.tsx'
  );
});
test('Flexible Multi-Channel Studio Config: all 8 content presets, RTL/LTR visual flow, hexToRgba & setup-ui security', async () => {
  const expectedTypes = [
    'islamic-reflections',
    'storytelling-drama',
    'self-development',
    'business-finance',
    'tech-science',
    'history-documentary',
    'education-tips',
    'custom',
  ];
  assert.deepEqual(Object.keys(mod.CONTENT_TYPE_PRESETS), expectedTypes);

  for (const typeId of expectedTypes) {
    const resolved = mod.resolveStudioConfig({
      channel: { name: 'Test', nameEn: 'TestEn', contentType: typeId, direction: 'ltr', language: 'en' },
      video: { aspectRatio: '16:9' },
    });
    assert.equal(resolved.channel.contentType, typeId);
    assert.equal(resolved.channel.direction, 'ltr');
    assert.equal(resolved.brand.watermarkPosition, 'top-left');
    assert.equal(resolved.video.width, 1920);
    assert.equal(resolved.video.height, 1080);
    assert.ok(resolved.brand.colors.primary.startsWith('#'));
  }

  // Visual flow adapts cleanly for RTL vs LTR and 1080 vs 1920 canvas width
  const rtl1080 = mod.getVisualFlow('rtl', 1080);
  const ltr1080 = mod.getVisualFlow('ltr', 1080);
  const ltr1920 = mod.getVisualFlow('ltr', 1920);
  assert.equal(rtl1080.forwardFacing, -1);
  assert.ok(rtl1080.entryX > rtl1080.destinationX);
  assert.equal(ltr1080.forwardFacing, 1);
  assert.ok(ltr1080.entryX < ltr1080.destinationX);
  assert.equal(ltr1920.centerX, 960);

  // hexToRgba handles 6-digit, 3-digit, and fallback gracefully
  assert.equal(mod.hexToRgba('#BA855E', 0.5), 'rgba(186, 133, 94, 0.5)');
  assert.equal(mod.hexToRgba('#FFF', 0.25), 'rgba(255, 255, 255, 0.25)');
  assert.equal(mod.hexToRgba('invalid', 1), 'rgba(186, 133, 94, 1)');

  // Verify Node config lib resolves identically & rejects disallowed logo extensions
  assert.equal(configLib.loadStudioConfig(REMOTION_ROOT).channel.nameEn, mod.STUDIO_CONFIG.channel.nameEn);
  assert.throws(() => configLib.saveUploadedLogoBuffer(REMOTION_ROOT, 'evil.exe', Buffer.from('abc')));

  // Verify Setup UI HTTP server responds cleanly & blocks directory traversal on /api/logo
  const srv = setupUi.createSetupServer(REMOTION_ROOT, path.resolve(REMOTION_ROOT, '..'));
  await new Promise((resolve) => srv.listen(0, '127.0.0.1', resolve));
  try {
    const { port } = srv.address();
    const stateRes = await fetch(`http://127.0.0.1:${port}/api/state`);
    assert.equal(stateRes.status, 200);
    const stateJson = await stateRes.json();
    assert.equal(Object.keys(stateJson.presets).length, 8);
    assert.ok(stateJson.config.brand.logoFile);

    const logoOk = await fetch(`http://127.0.0.1:${port}/api/logo`);
    assert.equal(logoOk.status, 200);

    const traversal = await fetch(`http://127.0.0.1:${port}/api/logo?file=../../package.json`);
    assert.equal(traversal.status, 404);
  } finally {
    await new Promise((resolve) => srv.close(resolve));
  }
});
