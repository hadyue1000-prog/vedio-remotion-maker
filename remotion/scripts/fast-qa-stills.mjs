#!/usr/bin/env node
/**
 * Sabeel v9.0 Fast Single-Bundle QA Still Exporter (with Isolated Public Staging)
 *
 * Usage:
 *   node scripts/fast-qa-stills.mjs <composition-id> <output-dir> <f1,f2,f3,...> [--scale=0.65]
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { bundle } from '@remotion/bundler';
import { openBrowser, renderStill, selectComposition } from '@remotion/renderer';
import { createIsolatedPublicDir, detectBrowser } from './browser-detect.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const REMOTION_ROOT = path.resolve(__dirname, '..');

const args = process.argv.slice(2);
const positional = args.filter((a) => !a.startsWith('--'));
const [compId, outDirRaw, framesRaw] = positional;

if (!compId || !outDirRaw || !framesRaw) {
  console.error('Usage: node scripts/fast-qa-stills.mjs <composition-id> <output-dir> <f1,f2,...> [--scale=0.65]');
  process.exit(1);
}

const scaleArg = args.find((a) => a.startsWith('--scale='));
const scale = scaleArg ? Number(scaleArg.slice('--scale='.length)) : 0.65;
const outDir = path.resolve(outDirRaw);
fs.mkdirSync(outDir, { recursive: true });

const frames = framesRaw
  .split(',')
  .map((s) => Number(s.trim()))
  .filter((n) => Number.isFinite(n) && n >= 0);

const t0 = Date.now();
const staged = createIsolatedPublicDir(REMOTION_ROOT, compId);
const { browserExecutable, chromeMode } = detectBrowser();

try {
  console.log(`[Fast QA v9.0] Bundling isolated "${compId}"...`);
  const serveUrl = await bundle({
    entryPoint: path.join(REMOTION_ROOT, 'src', 'index.ts'),
    publicDir: staged.publicDir,
  });

  const browser = await openBrowser('chrome', {
    browserExecutable,
    chromeMode,
    chromiumOptions: { gl: 'angle' },
  });

  try {
    const composition = await selectComposition({
      serveUrl,
      id: compId,
      puppeteerInstance: browser,
    });

    console.log(
      `[Fast QA v9.0] Exporting ${frames.length} stills (scale=${scale}, total=${composition.durationInFrames}f @ ${composition.fps}fps)...`
    );

    for (const frame of frames) {
      const clamped = Math.min(composition.durationInFrames - 1, Math.max(0, Math.round(frame)));
      const file = path.join(outDir, `f${String(clamped).padStart(4, '0')}.jpg`);
      await renderStill({
        composition,
        serveUrl,
        output: file,
        frame: clamped,
        imageFormat: 'jpeg',
        jpegQuality: 88,
        scale,
        puppeteerInstance: browser,
        timeoutInMilliseconds: 60000,
      });
      console.log(`  + f${String(clamped).padStart(4, '0')}.jpg`);
    }
  } finally {
    await browser.close({ silent: true });
  }
} finally {
  staged.cleanup();
}

console.log(`[Fast QA v9.0] Done in ${((Date.now() - t0) / 1000).toFixed(1)}s -> ${outDir}`);
