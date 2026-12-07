import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

/**
 * Shared Chrome / Headless-Shell discovery & Zero-Copy Isolated Public Dir staging
 * Eliminates copying 285+ MB of archived project inputs during every QA still or MP4 export!
 */
export const BROWSER_CANDIDATES = [
  'C:\\Users\\Hadi\\.cache\\hyperframes\\chrome\\chrome-headless-shell\\win64-152.0.7977.30\\chrome-headless-shell-win64\\chrome-headless-shell.exe',
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
];

export function detectBrowser() {
  const browserExecutable = BROWSER_CANDIDATES.find((p) => fs.existsSync(p)) ?? null;
  const chromeMode = browserExecutable?.includes('headless-shell')
    ? 'headless-shell'
    : 'chrome-for-testing';
  return { browserExecutable, chromeMode };
}

/**
 * Creates a lightweight temporary `publicDir` containing OS junctions ONLY to:
 * - `shared/`
 * - `sfx/`
 * - `inputs/<slug>/` (when present)
 * Falls back cleanly to full `remotion/public` if any junction cannot be created.
 */
export function createIsolatedPublicDir(remotionRoot, slug) {
  const fullPublic = path.join(remotionRoot, 'public');
  const slugInputSrc = path.join(fullPublic, 'inputs', slug);
  if (!fs.existsSync(slugInputSrc)) {
    return { publicDir: fullPublic, cleanup: () => {} };
  }

  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), `sabeel-pub-${slug}-`));
  try {
    const inputsDir = path.join(tmpDir, 'inputs');
    fs.mkdirSync(inputsDir, { recursive: true });

    const linkDir = (src, dest) => {
      if (fs.existsSync(src)) {
        fs.symlinkSync(src, dest, 'junction');
      }
    };

    linkDir(path.join(fullPublic, 'shared'), path.join(tmpDir, 'shared'));
    linkDir(path.join(fullPublic, 'sfx'), path.join(tmpDir, 'sfx'));
    linkDir(slugInputSrc, path.join(inputsDir, slug));

    return {
      publicDir: tmpDir,
      cleanup: () => {
        try {
          fs.rmSync(tmpDir, { recursive: true, force: true });
        } catch {
          // Ignore best-effort temp cleanup errors
        }
      },
    };
  } catch {
    try {
      fs.rmSync(tmpDir, { recursive: true, force: true });
    } catch {
      // Ignore
    }
    return { publicDir: fullPublic, cleanup: () => {} };
  }
}
