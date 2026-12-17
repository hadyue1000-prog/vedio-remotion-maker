import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {
  bootstrapAndroidRuntime,
  getAndroidBrowserCandidates,
  isAndroidRuntime,
} from './android-runtime.mjs';

bootstrapAndroidRuntime();

/**
 * Sabeel Studio v10.0 — Portable Chrome / Headless-Shell Discovery
 * & Zero-Copy Isolated Public Dir Staging.
 *
 * Eliminates hardcoded user paths and avoids copying hundreds of MB
 * of archived project inputs during every QA still or MP4 export.
 */

const VARIANT_SUFFIXES = ['-captions', '-preview', '-vertical', '-test', '-draft'];

/**
 * Dynamically finds any cached `chrome-headless-shell` installed under
 * `~/.cache/hyperframes/chrome/chrome-headless-shell` (version-agnostic).
 */
function findCachedHeadlessShells() {
  const results = [];
  const base = path.join(os.homedir(), '.cache', 'hyperframes', 'chrome', 'chrome-headless-shell');
  if (!fs.existsSync(base)) return results;

  try {
    const entries = fs
      .readdirSync(base, { withFileTypes: true })
      .filter((d) => d.isDirectory())
      .map((d) => d.name)
      .sort()
      .reverse();

    for (const verDir of entries) {
      const candidates =
        process.platform === 'win32'
          ? [path.join(base, verDir, 'chrome-headless-shell-win64', 'chrome-headless-shell.exe')]
          : process.platform === 'darwin'
            ? [
                path.join(base, verDir, 'chrome-headless-shell-mac-arm64', 'chrome-headless-shell'),
                path.join(base, verDir, 'chrome-headless-shell-mac-x64', 'chrome-headless-shell'),
              ]
            : [path.join(base, verDir, 'chrome-headless-shell-linux64', 'chrome-headless-shell')];

      for (const exe of candidates) {
        if (fs.existsSync(exe)) results.push(exe);
      }
    }
  } catch {
    // Ignore unreadable cache dirs and fall back to system browsers
  }
  return results;
}

function getSystemBrowserCandidates() {
  if (process.platform === 'win32') {
    const programFiles = process.env.PROGRAMFILES || 'C:\\Program Files';
    const programFilesX86 = process.env['PROGRAMFILES(X86)'] || 'C:\\Program Files (x86)';
    const localAppData = process.env.LOCALAPPDATA || path.join(os.homedir(), 'AppData', 'Local');
    return [
      path.join(programFiles, 'Google', 'Chrome', 'Application', 'chrome.exe'),
      path.join(programFilesX86, 'Google', 'Chrome', 'Application', 'chrome.exe'),
      path.join(localAppData, 'Google', 'Chrome', 'Application', 'chrome.exe'),
      path.join(programFiles, 'Microsoft', 'Edge', 'Application', 'msedge.exe'),
      path.join(programFilesX86, 'Microsoft', 'Edge', 'Application', 'msedge.exe'),
    ];
  }
  if (process.platform === 'darwin') {
    return [
      '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
      '/Applications/Chromium.app/Contents/MacOS/Chromium',
    ];
  }
  return ['/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser'];
}

export function getBrowserCandidates() {
  const envPath = (process.env.STUDIO_CHROME_PATH || process.env.SABEEL_CHROME_PATH)?.trim();
  return [
    ...(envPath ? [envPath] : []),
    ...(isAndroidRuntime() ? getAndroidBrowserCandidates() : []),
    ...findCachedHeadlessShells(),
    ...getSystemBrowserCandidates(),
  ];
}

export function detectBrowser() {
  const isAndroid = isAndroidRuntime();
  const candidates = getBrowserCandidates();
  const browserExecutable = candidates.find((p) => fs.existsSync(p)) ?? null;
  const chromeMode =
    !isAndroid && browserExecutable?.includes('headless-shell')
      ? 'headless-shell'
      : 'chrome-for-testing';
  return { browserExecutable, chromeMode, isAndroid };
}

/**
 * Resolves the `public/inputs/<dir>` folder matching a composition slug,
 * stripping common variant suffixes (e.g. `foo-captions` -> `foo`).
 */
export function resolveInputSlug(remotionRoot, slug, explicitInputSlug) {
  const inputsRoot = path.join(remotionRoot, 'public', 'inputs');
  if (explicitInputSlug) {
    const p = path.join(inputsRoot, explicitInputSlug);
    if (fs.existsSync(p)) return explicitInputSlug;
  }

  if (fs.existsSync(path.join(inputsRoot, slug))) {
    return slug;
  }

  for (const suffix of VARIANT_SUFFIXES) {
    if (slug.endsWith(suffix)) {
      const baseSlug = slug.slice(0, -suffix.length);
      if (baseSlug && fs.existsSync(path.join(inputsRoot, baseSlug))) {
        return baseSlug;
      }
    }
  }

  return null;
}

/**
 * Creates a lightweight temporary `publicDir` containing OS links ONLY to:
 * - `shared/`
 * - `sfx/`
 * - `fonts/` (when present)
 * - `inputs/<resolvedSlug>/` (when present)
 *
 * Uses NTFS `junction` on Windows and directory `symlink` on POSIX.
 * Emits a clear warning if it must fall back to full `remotion/public`.
 */
export function createIsolatedPublicDir(remotionRoot, slug, options = {}) {
  const { inputSlug, silent = false } = options;
  const fullPublic = path.join(remotionRoot, 'public');
  const resolvedSlug = resolveInputSlug(remotionRoot, slug, inputSlug);

  if (!resolvedSlug) {
    if (!silent) {
      console.warn(
        `[browser-detect] No public/inputs/ folder matched "${slug}"; falling back to full remotion/public (slower bundle).`
      );
    }
    return { publicDir: fullPublic, resolvedSlug: null, isolated: false, cleanup: () => {} };
  }

  const slugInputSrc = path.join(fullPublic, 'inputs', resolvedSlug);
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), `sabeel-pub-${resolvedSlug}-`));
  const linkType = process.platform === 'win32' ? 'junction' : 'dir';

  try {
    const inputsDir = path.join(tmpDir, 'inputs');
    fs.mkdirSync(inputsDir, { recursive: true });

    const linkDir = (src, dest) => {
      if (fs.existsSync(src)) {
        fs.symlinkSync(src, dest, linkType);
      }
    };

    linkDir(path.join(fullPublic, 'brand'), path.join(tmpDir, 'brand'));
    linkDir(path.join(fullPublic, 'shared'), path.join(tmpDir, 'shared'));
    linkDir(path.join(fullPublic, 'sfx'), path.join(tmpDir, 'sfx'));
    linkDir(path.join(fullPublic, 'fonts'), path.join(tmpDir, 'fonts'));
    linkDir(slugInputSrc, path.join(inputsDir, resolvedSlug));

    return {
      publicDir: tmpDir,
      resolvedSlug,
      isolated: true,
      cleanup: () => {
        try {
          fs.rmSync(tmpDir, { recursive: true, force: true });
        } catch {
          // Ignore best-effort temp cleanup errors
        }
      },
    };
  } catch (err) {
    try {
      fs.rmSync(tmpDir, { recursive: true, force: true });
    } catch {
      // Ignore
    }
    if (!silent) {
      console.warn(
        `[browser-detect] Could not stage isolated publicDir for "${slug}" (${err instanceof Error ? err.message : String(err)}); falling back to full remotion/public.`
      );
    }
    return { publicDir: fullPublic, resolvedSlug, isolated: false, cleanup: () => {} };
  }
}

/**
 * Generates a lightweight temporary Remotion entry file inside `remotion/.cache/`
 * that imports & registers ONLY the target `<slug>` composition instead of all 15+ archived projects!
 * Falls back transparently to `src/index.ts` for any non-standard layout.
 */
export function createSingleProjectEntry(remotionRoot, slug) {
  const defaultEntry = path.join(remotionRoot, 'src', 'index.ts');
  const rootPath = path.join(remotionRoot, 'src', 'Root.tsx');
  if (!fs.existsSync(rootPath)) {
    return { entryPoint: defaultEntry, scoped: false, cleanup: () => {} };
  }

  try {
    const rootSrc = fs.readFileSync(rootPath, 'utf8');
    // Resolve project folder matching slug (or base slug for variants like `-captions`)
    const projectsRoot = path.join(remotionRoot, 'src', 'projects');
    let folder = fs.existsSync(path.join(projectsRoot, slug)) ? slug : null;
    if (!folder) {
      for (const suffix of VARIANT_SUFFIXES) {
        if (slug.endsWith(suffix)) {
          const base = slug.slice(0, -suffix.length);
          if (base && fs.existsSync(path.join(projectsRoot, base))) {
            folder = base;
            break;
          }
        }
      }
    }
    if (!folder) {
      return { entryPoint: defaultEntry, scoped: false, cleanup: () => {} };
    }

    const escFolder = folder.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const importRe = new RegExp(
      `^import\\s+\\{([^}]+)\\}\\s+from\\s+['"]\\./projects/${escFolder}/([^'"]+)['"];?\\s*$`,
      'gm'
    );
    const matchedImports = [];
    const importedSymbols = new Set();
    let m;
    while ((m = importRe.exec(rootSrc)) !== null) {
      const syms = m[1]
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);
      for (const s of syms) importedSymbols.add(s);
      matchedImports.push(`import { ${syms.join(', ')} } from '../src/projects/${folder}/${m[2]}';`);
    }
    if (matchedImports.length < 2) {
      return { entryPoint: defaultEntry, scoped: false, cleanup: () => {} };
    }

    // Grab every <Composition ... /> block referencing one of this project's imported symbols
    const compBlocks = [...rootSrc.matchAll(/<Composition[\s\S]*?\/>/g)]
      .map((x) => x[0])
      .filter((block) => [...importedSymbols].some((sym) => new RegExp(`\\b${sym}\\b`).test(block)));

    if (compBlocks.length === 0) {
      return { entryPoint: defaultEntry, scoped: false, cleanup: () => {} };
    }

    const cacheDir = path.join(remotionRoot, '.cache');
    fs.mkdirSync(cacheDir, { recursive: true });
    // Deterministic path per project so Webpack persistent cache stays warm across QA & export runs!
    const entryFile = path.join(cacheDir, `entry-${folder}.tsx`);

    const code = [
      "import React from 'react';",
      "import { Composition, registerRoot } from 'remotion';",
      ...matchedImports,
      '',
      'const ScopedRoot: React.FC = () => (',
      '  <>',
      ...compBlocks.map((b) => `    ${b}`),
      '  </>',
      ');',
      '',
      'registerRoot(ScopedRoot);',
      '',
    ].join('\n');

    fs.writeFileSync(entryFile, code, 'utf8');
    return {
      entryPoint: entryFile,
      scoped: true,
      projectFolder: folder,
      cleanup: () => {
        try {
          if (fs.existsSync(entryFile)) fs.unlinkSync(entryFile);
        } catch {
          // Ignore best-effort temp cleanup
        }
      },
    };
  } catch {
    return { entryPoint: defaultEntry, scoped: false, cleanup: () => {} };
  }
}

/**
 * Safely deletes a temp file/folder. When `mustBeInsideTmp` is true, refuses to delete anything outside `os.tmpdir()`.
 */
export function cleanupTempPath(targetPath, mustBeInsideTmp = false) {
  if (!targetPath || !fs.existsSync(targetPath)) return;
  if (mustBeInsideTmp) {
    const resolvedTmp = path.resolve(os.tmpdir()).toLowerCase();
    const resolvedTarget = path.resolve(targetPath).toLowerCase();
    if (!resolvedTarget.startsWith(resolvedTmp)) return;
  }
  try {
    fs.rmSync(targetPath, { recursive: true, force: true });
  } catch {
    // Ignore best-effort cleanup errors
  }
}
