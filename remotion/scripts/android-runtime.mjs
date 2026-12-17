import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync, spawnSync } from 'node:child_process';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

/**
 * Sabeel Studio — Cross-Platform Android ARM64 (Antigravity / Bionic) Runtime Bridge.
 *
 * Keeps the exact same workspace working seamlessly on:
 *  - Windows / macOS / Desktop Linux laptops (uses local `remotion/node_modules`)
 *  - Android ARM64 phones via Antigravity (`com.agy`, reuses pre-installed
 *    `$PREFIX/opt/remotion-engine` + native ARM64 Chromium + musl Rust compositor
 *    without touching Windows `node_modules` or hitting `/sdcard` `noexec` limits).
 */

const __filename = fileURLToPath(import.meta.url);
const INITIAL_PLATFORM = process.platform;

export const AGY_HOME_DEFAULT = '/data/user/0/com.agy/files';
export const AGY_PREFIX_DEFAULT = path.join(AGY_HOME_DEFAULT, 'usr');
export const AGY_ENGINE_DEFAULT = path.join(AGY_PREFIX_DEFAULT, 'opt', 'remotion-engine');
export const AGY_PRELOAD_DEFAULT = path.join(
  AGY_HOME_DEFAULT,
  '.gemini',
  'config',
  'plugins',
  'agy-remotion',
  'mcp',
  'runtime',
  'android-preload.cjs'
);

let bootstrapped = false;

export function getAndroidEngineDir() {
  const fromEnv = process.env.AGY_REMOTION_ENGINE?.trim();
  if (fromEnv && fs.existsSync(path.join(fromEnv, 'node_modules'))) {
    return fromEnv;
  }
  if (fs.existsSync(path.join(AGY_ENGINE_DEFAULT, 'node_modules'))) {
    return AGY_ENGINE_DEFAULT;
  }
  return null;
}

export function getAndroidPreloadPath() {
  if (fs.existsSync(AGY_PRELOAD_DEFAULT)) {
    return AGY_PRELOAD_DEFAULT;
  }
  const home = process.env.HOME || AGY_HOME_DEFAULT;
  const alt = path.join(
    home,
    '.gemini',
    'config',
    'plugins',
    'agy-remotion',
    'mcp',
    'runtime',
    'android-preload.cjs'
  );
  return fs.existsSync(alt) ? alt : null;
}

export function isAndroidRuntime() {
  if (INITIAL_PLATFORM === 'android') return true;
  if (process.env.ANDROID_ROOT || process.env.ANDROID_DATA) return true;
  if (process.env.AGY_REMOTION_ENGINE) return true;
  if (fs.existsSync(AGY_ENGINE_DEFAULT)) return true;
  return false;
}

export function getAndroidBrowserCandidates() {
  const home = process.env.HOME || AGY_HOME_DEFAULT;
  const prefix = process.env.PREFIX || AGY_PREFIX_DEFAULT;
  return [
    process.env.REMOTION_CHROME_EXECUTABLE?.trim(),
    process.env.CHROME_PATH?.trim(),
    path.join(home, 'runtime', 'bin', 'chrome'),
    path.join(prefix, 'bin', 'chromium'),
    path.join(prefix, 'bin', 'chromium-browser'),
  ].filter(Boolean);
}

/**
 * Idempotently configures environment & native ARM64 Remotion bridge when running on Android.
 * No-op on Windows / macOS / standard Desktop Linux.
 */
export function bootstrapAndroidRuntime() {
  if (bootstrapped) return isAndroidRuntime();
  bootstrapped = true;

  if (!isAndroidRuntime()) return false;

  const home = process.env.HOME || AGY_HOME_DEFAULT;
  const prefix = process.env.PREFIX || AGY_PREFIX_DEFAULT;
  const tmpDir = process.env.TMPDIR || path.join(prefix, 'tmp');

  try {
    fs.mkdirSync(tmpDir, { recursive: true });
  } catch {
    // Ignore if already exists or read-only
  }

  process.env.HOME = home;
  process.env.PREFIX = prefix;
  process.env.TMPDIR = tmpDir;
  process.env.TMP = tmpDir;
  process.env.TEMP = tmpDir;

  // Ensure native Bionic tools (ffmpeg, ffprobe, node, chromium, rish) are on PATH
  const binDirs = [path.join(prefix, 'bin'), path.join(home, 'runtime', 'bin')];
  const pathEntries = (process.env.PATH || '').split(path.delimiter).filter(Boolean);
  for (const dir of binDirs.reverse()) {
    if (fs.existsSync(dir) && !pathEntries.includes(dir)) {
      pathEntries.unshift(dir);
    }
  }
  process.env.PATH = pathEntries.join(path.delimiter);

  const engineDir = getAndroidEngineDir();
  if (engineDir) {
    process.env.AGY_REMOTION_ENGINE = engineDir;
  }

  const preloadPath = getAndroidPreloadPath();
  if (preloadPath) {
    try {
      const req = createRequire(import.meta.url);
      req(preloadPath);
    } catch (err) {
      console.warn(
        `[android-runtime] Warning: could not load android-preload.cjs (${err instanceof Error ? err.message : String(err)})`
      );
    }

    // Ensure spawned Node child processes also inherit the preload automatically
    const curNodeOpts = process.env.NODE_OPTIONS || '';
    if (!curNodeOpts.includes(preloadPath)) {
      process.env.NODE_OPTIONS = `${curNodeOpts} --require ${preloadPath}`.trim();
    }
  }

  return true;
}

/**
 * Loads a package (e.g. `@remotion/bundler`, `@remotion/renderer`, `esbuild`)
 * from `$PREFIX/opt/remotion-engine` on Android, or from local `remotion/node_modules` on Desktop.
 */
export function loadStudioPackage(pkgName, remotionRoot) {
  bootstrapAndroidRuntime();
  const engineDir = isAndroidRuntime() ? getAndroidEngineDir() : null;
  const basePkgJson = engineDir
    ? path.join(engineDir, 'package.json')
    : path.join(remotionRoot, 'package.json');
  const req = createRequire(basePkgJson);
  return req(pkgName);
}

/**
 * Resolves a CLI script entry inside `node_modules` (engine on Android, local on Desktop).
 */
export function resolveStudioToolScript(toolName, remotionRoot) {
  bootstrapAndroidRuntime();
  const engineDir = isAndroidRuntime() ? getAndroidEngineDir() : null;
  const modulesDir = engineDir
    ? path.join(engineDir, 'node_modules')
    : path.join(remotionRoot, 'node_modules');

  const toolMap = {
    remotion: path.join(modulesDir, '@remotion', 'cli', 'remotion-cli.js'),
    tsc: path.join(modulesDir, 'typescript', 'bin', 'tsc'),
    esbuild: path.join(modulesDir, 'esbuild', 'bin', 'esbuild'),
  };

  const target = toolMap[toolName];
  if (!target || !fs.existsSync(target)) {
    throw new Error(
      `Could not locate "${toolName}" in ${modulesDir}. ${
        isAndroidRuntime()
          ? 'Run `agy-remotion-setup` to initialize the Android Remotion engine.'
          : 'Run `npm install` in remotion/.'
      }`
    );
  }
  return target;
}

/**
 * Webpack override that resolves React/Remotion/loaders from the Android ARM64 shared engine first,
 * preventing mismatches with Windows `node_modules` copied from a laptop.
 */
export function getStudioWebpackOverride() {
  if (!isAndroidRuntime()) return undefined;
  const engineDir = getAndroidEngineDir();
  if (!engineDir) return undefined;
  const engineModules = path.join(engineDir, 'node_modules');

  return (currentConfig) => {
    const resolve = currentConfig.resolve || {};
    const existingModules = Array.isArray(resolve.modules) ? resolve.modules : ['node_modules'];
    const modules = [engineModules, ...existingModules.filter((m) => m !== engineModules)];

    const resolveLoader = currentConfig.resolveLoader || {};
    const existingLoaderModules = Array.isArray(resolveLoader.modules)
      ? resolveLoader.modules
      : ['node_modules'];
    const loaderModules = [
      engineModules,
      ...existingLoaderModules.filter((m) => m !== engineModules),
    ];

    return {
      ...currentConfig,
      cache: false,
      resolve: {
        ...resolve,
        modules,
      },
      resolveLoader: {
        ...resolveLoader,
        modules: loaderModules,
      },
    };
  };
}

export function getStudioChromiumOptions() {
  if (isAndroidRuntime()) {
    return {
      enableMultiProcessOnLinux: true,
      disableWebSecurity: false,
    };
  }
  return { gl: 'angle' };
}

export function getDefaultRenderConcurrency() {
  return isAndroidRuntime() ? 1 : 4;
}

/**
 * Official export concurrency default:
 *  - Android: `2` isolated single-tab worker processes (2x faster, 0% multi-tab tiling/flicker!)
 *  - Desktop: `4` tabs
 */
export function getDefaultExportConcurrency() {
  return isAndroidRuntime() ? 2 : 4;
}

/**
 * On Android, runs Webpack bundling in a short-lived child process so ~400-600 MB of Webpack/TS
 * heap is released back to Android BEFORE Chromium launches for rendering.
 * On Desktop, invokes `@remotion/bundler` directly in-process.
 */
export async function bundleStudioProject({ remotionRoot, entryPoint, publicDir }) {
  bootstrapAndroidRuntime();

  if (!isAndroidRuntime()) {
    const { bundle } = loadStudioPackage('@remotion/bundler', remotionRoot);
    return await bundle({
      entryPoint,
      publicDir,
    });
  }

  const out = execFileSync(
    process.execPath,
    [__filename, '--bundle-only', remotionRoot, entryPoint, publicDir || ''],
    {
      encoding: 'utf8',
      env: process.env,
      maxBuffer: 32 * 1024 * 1024,
    }
  );
  const line = out.split(/\r?\n/).find((l) => l.startsWith('SABEEL_BUNDLE_PATH='));
  if (!line) {
    throw new Error(`Android isolated bundler did not return SABEEL_BUNDLE_PATH:\n${out}`);
  }
  return line.slice('SABEEL_BUNDLE_PATH='.length).trim();
}

/**
 * Triggers Android MediaStore scan via Shizuku (`rish`) so exported videos/covers appear
 * immediately in the phone Gallery. Best-effort, silently skipped on Desktop or without `rish`.
 */
export function scanAndroidMediaFile(filePath) {
  if (!isAndroidRuntime() || !filePath) return;
  try {
    const abs = path.resolve(filePath);
    const uri = `file://${abs}`;
    spawnSync(
      'rish',
      [
        '-c',
        `am broadcast -a android.intent.action.MEDIA_SCANNER_SCAN_FILE -d "${uri.replace(/"/g, '\\"')}"`,
      ],
      { stdio: 'ignore', timeout: 5000 }
    );
  } catch {
    // Best-effort only
  }
}

/**
 * Posts a 100% local offline Android status-bar notification via `agy-notify`
 * (zero network required; silently skipped on Desktop or if `agy-notify` is unavailable).
 */
export function notifyAndroidLocal({ title, message, tag }) {
  if (!isAndroidRuntime() || !title) return;
  try {
    const args = ['post', '-t', String(title)];
    if (message) args.push('-m', String(message));
    if (tag) args.push('--tag', String(tag));
    spawnSync('agy-notify', args, { stdio: 'ignore', timeout: 4000 });
  } catch {
    // Best-effort local notification only
  }
}

// Internal child-process mode: `--bundle-only <remotionRoot> <entryPoint> <publicDir>`
if (process.argv[1] && path.resolve(process.argv[1]) === path.resolve(__filename)) {
  if (process.argv[2] === '--bundle-only') {
    bootstrapAndroidRuntime();
    const [, , , remotionRoot, entryPoint, publicDir] = process.argv;
    const { bundle } = loadStudioPackage('@remotion/bundler', remotionRoot);
    const webpackOverride = getStudioWebpackOverride();
    const serveUrl = await bundle({
      entryPoint,
      publicDir: publicDir && fs.existsSync(publicDir) ? publicDir : null,
      enableCaching: false,
      ...(webpackOverride ? { webpackOverride } : {}),
    });
    process.stdout.write(`SABEEL_BUNDLE_PATH=${serveUrl}\n`);
    process.exit(0);
  }
}
