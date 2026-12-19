#!/usr/bin/env node
/**
 * Sabeel Studio v10.0 — Fast Scoped-Bundle QA Still Exporter + Platform Safe-Zone Overlay
 *
 * Features:
 *  - Scoped single-project entry bundling (skips compiling all 15+ archived projects!)
 *  - Zero-copy isolated publicDir staging (`--input-slug=<dir>` supported)
 *  - Optional `--safezones` overlay painting YouTube Shorts / Instagram Reels / TikTok UI masks
 *    + vertical rule-of-thirds guides onto `fXXXX-safezones.jpg` beside every clean still!
 *  - Guaranteed cleanup of temp bundle (`serveUrl`), staged junctions & entry file.
 *
 * Usage:
 *   node scripts/fast-qa-stills.mjs <composition-id> <output-dir> <f1,f2,f3,...> [--scale=0.65] [--safezones] [--ui-dir=both|rtl|ltr] [--input-slug=<dir>] [--full-root]
 */
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import {
  bootstrapAndroidRuntime,
  bundleStudioProject,
  getStudioChromiumOptions,
  isAndroidRuntime,
  loadStudioPackage,
} from './android-runtime.mjs';
import {
  cleanupTempPath,
  createIsolatedPublicDir,
  createSingleProjectEntry,
  detectBrowser,
} from './browser-detect.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const REMOTION_ROOT = path.resolve(__dirname, '..');

bootstrapAndroidRuntime();
const { openBrowser, renderStill, selectComposition } = loadStudioPackage(
  '@remotion/renderer',
  REMOTION_ROOT
);
const chromiumOptions = getStudioChromiumOptions();

const args = process.argv.slice(2);
const positional = args.filter((a) => !a.startsWith('--'));
const [compId, outDirRaw, framesRaw] = positional;

if (!compId || !outDirRaw || !framesRaw || args.includes('--help') || args.includes('-h')) {
  console.log(
    'Usage: node scripts/fast-qa-stills.mjs <composition-id> <output-dir> <f1,f2,...> [--scale=0.65] [--safezones] [--ui-dir=both|rtl|ltr] [--input-slug=<dir>] [--full-root]'
  );
  process.exit(compId ? 0 : 1);
}

const scaleArg = args.find((a) => a.startsWith('--scale='));
const scale = scaleArg ? Math.max(0.2, Math.min(2, Number(scaleArg.slice('--scale='.length)) || 0.65)) : 0.65;
const inputSlugArg = args.find((a) => a.startsWith('--input-slug='));
const explicitInputSlug = inputSlugArg ? inputSlugArg.slice('--input-slug='.length).trim() : undefined;
const emitSafeZones = args.includes('--safezones');
const uiDirArg = args.find((a) => a.startsWith('--ui-dir='));
const uiDirRaw = uiDirArg ? uiDirArg.slice('--ui-dir='.length).trim().toLowerCase() : 'both';
const uiDir = uiDirRaw === 'rtl' || uiDirRaw === 'ltr' ? uiDirRaw : 'both';
const useFullRoot = args.includes('--full-root');

const outDir = path.resolve(outDirRaw);
fs.mkdirSync(outDir, { recursive: true });

const frames = framesRaw
  .split(',')
  .map((s) => Number(s.trim()))
  .filter((n) => Number.isFinite(n) && n >= 0);

/**
 * Overlays translucent YouTube Shorts / Instagram Reels / TikTok chrome dead-zones
 * & vertical rule-of-thirds composition guides matching `STUDIO_DEFAULTS.safeZones` (1080x1920):
 *  - Top bar / Dynamic Island / Search & 3-dots: y = 0..180 (safe logo starts y = 188)
 *  - Bottom UI strip (reduced official safe inset): y = 1580..1920 (`bottomUiInset = 340`, `bottomSafeY = 1580`)
 *  - LEFT action button stack (Arabic RTL Shorts & TikTok UI!): x = 0..176, y = 780..1580 (`leftButtonsInset = 176`)
 *  - RIGHT action button stack (English LTR Shorts & Reels UI): x = 904..1080, y = 780..1580 (`rightButtonsInset = 176`)
 *  - Outer vertical margin lines at x = 64 & x = 1016
 */
function renderSafeZoneOverlay(srcImg, destImg, width, height, imgScale, mode = 'both') {
  const s = (v) => Math.max(1, Math.round(v * imgScale));
  const w = Math.round(width * imgScale);
  const h = Math.round(height * imgScale);
  const topDead = s(180);
  const topSafeLine = s(188);
  const bottomInset = s(340);
  const bottomY = Math.max(0, h - bottomInset);
  const leftBtnInset = s(176);
  const rightBtnInset = s(176);
  const rightX = Math.max(0, w - rightBtnInset);
  const btnTop = s(780);
  const btnHeight = Math.max(1, bottomY - btnTop);
  const outerMargin = s(64);
  const third1 = Math.round(h / 3);
  const third2 = Math.round((h * 2) / 3);
  const midX = Math.round(w / 2);

  const filters = [
    // Top platform chrome mask (crimson)
    `drawbox=x=0:y=0:w=${w}:h=${topDead}:color=0xD9302A@0.26:t=fill`,
    `drawbox=x=0:y=${topSafeLine}:w=${w}:h=2:color=0x4EC99B@0.78:t=fill`,
    // Bottom UI dead zone (description / subscribe / audio pill — RTL & LTR)
    `drawbox=x=0:y=${bottomY}:w=${w}:h=${bottomInset}:color=0xD9302A@0.30:t=fill`,
    `drawbox=x=0:y=${bottomY}:w=${w}:h=2:color=0xFF6B63@0.85:t=fill`,
  ];

  // Primary Arabic RTL engagement buttons column (LEFT side in Arabic Shorts & TikTok!)
  if (mode === 'rtl' || mode === 'both') {
    filters.push(
      `drawbox=x=0:y=${btnTop}:w=${leftBtnInset}:h=${btnHeight}:color=0xE67E22@0.28:t=fill`,
      `drawbox=x=${leftBtnInset}:y=${btnTop}:w=2:h=${btnHeight}:color=0xFFD678@0.78:t=fill`
    );
  }
  // English LTR / mixed Reels engagement buttons column (RIGHT side)
  if (mode === 'ltr' || mode === 'both') {
    filters.push(
      `drawbox=x=${rightX}:y=${btnTop}:w=${rightBtnInset}:h=${btnHeight}:color=0xE67E22@${mode === 'both' ? '0.20' : '0.28'}:t=fill`,
      `drawbox=x=${rightX}:y=${btnTop}:w=2:h=${btnHeight}:color=0xFFD678@0.68:t=fill`
    );
  }

  filters.push(
    // Symmetric outer margin guides (x = 64 & x = 1016)
    `drawbox=x=${outerMargin}:y=${topSafeLine}:w=1:h=${Math.max(1, bottomY - topSafeLine)}:color=0x4EC99B@0.38:t=fill`,
    `drawbox=x=${Math.max(0, w - outerMargin)}:y=${topSafeLine}:w=1:h=${Math.max(1, bottomY - topSafeLine)}:color=0x4EC99B@0.38:t=fill`,
    // Rule-of-thirds & vertical center guides
    `drawbox=x=0:y=${third1}:w=${w}:h=1:color=0xFFFFFF@0.22:t=fill`,
    `drawbox=x=0:y=${third2}:w=${w}:h=1:color=0xFFFFFF@0.22:t=fill`,
    `drawbox=x=${midX}:y=0:w=1:h=${h}:color=0xFFFFFF@0.18:t=fill`
  );

  execFileSync('ffmpeg', ['-y', '-v', 'error', '-i', srcImg, '-vf', filters.join(','), '-q:v', '3', destImg], {
    stdio: 'inherit',
  });
}

const t0 = Date.now();
const staged = createIsolatedPublicDir(REMOTION_ROOT, compId, { inputSlug: explicitInputSlug });
const entry = useFullRoot
  ? { entryPoint: path.join(REMOTION_ROOT, 'src', 'index.ts'), scoped: false, cleanup: () => {} }
  : createSingleProjectEntry(REMOTION_ROOT, compId);
const { browserExecutable, chromeMode } = detectBrowser();
let serveUrl = null;

try {
  console.log(
    `[Fast QA v10.0] Bundling "${compId}" (${entry.scoped ? 'single-project entry' : 'full Root.tsx'}, ${staged.isolated ? `isolated -> inputs/${staged.resolvedSlug}` : 'full public'})...`
  );
  serveUrl = await bundleStudioProject({
    remotionRoot: REMOTION_ROOT,
    entryPoint: entry.entryPoint,
    publicDir: staged.publicDir,
  });

  const basePort = 34000 + Math.floor(Math.random() * 6000);
  const isAndroid = isAndroidRuntime();

  // On Android Chromium (--no-zygote), sharing the same puppeteerInstance between
  // selectComposition() and subsequent renderStill() calls can wedge <Img>.decode().
  // Run selectComposition() in its own short-lived browser on Android, then open a clean browser for stills!
  const composition = isAndroid
    ? await selectComposition({
        serveUrl,
        id: compId,
        browserExecutable,
        chromeMode,
        chromiumOptions,
        port: basePort,
      })
    : null;

  const browser = await openBrowser('chrome', {
    browserExecutable,
    chromeMode,
    chromiumOptions,
  });

  try {
    const resolvedComp =
      composition ??
      (await selectComposition({
        serveUrl,
        id: compId,
        puppeteerInstance: browser,
        port: basePort,
      }));

    console.log(
      `[Fast QA v10.0] Exporting ${frames.length} stills (scale=${scale}, safezones=${emitSafeZones ? `ON:${uiDir}` : 'off'}, total=${resolvedComp.durationInFrames}f @ ${resolvedComp.fps}fps)...`
    );

    for (let idx = 0; idx < frames.length; idx++) {
      const frame = frames[idx];
      const clamped = Math.min(resolvedComp.durationInFrames - 1, Math.max(0, Math.round(frame)));
      const baseName = `f${String(clamped).padStart(4, '0')}`;
      const file = path.join(outDir, `${baseName}.jpg`);
      await renderStill({
        composition: resolvedComp,
        serveUrl,
        output: file,
        frame: clamped,
        imageFormat: 'jpeg',
        jpegQuality: 88,
        scale,
        puppeteerInstance: browser,
        port: basePort + 1 + idx,
        timeoutInMilliseconds: 60000,
      });
      if (emitSafeZones) {
        const szFile = path.join(outDir, `${baseName}-safezones.jpg`);
        renderSafeZoneOverlay(file, szFile, resolvedComp.width, resolvedComp.height, scale, uiDir);
        console.log(`  + ${baseName}.jpg  (+ ${baseName}-safezones.jpg [${uiDir}])`);
      } else {
        console.log(`  + ${baseName}.jpg`);
      }
    }
  } finally {
    await browser.close({ silent: true });
  }
} finally {
  staged.cleanup();
  entry.cleanup();
  if (serveUrl && !serveUrl.startsWith('http')) {
    cleanupTempPath(serveUrl, true);
  }
}

console.log(`[Fast QA v10.0] Done in ${((Date.now() - t0) / 1000).toFixed(1)}s -> ${outDir}`);
