import fs from 'node:fs';
import { Config } from '@remotion/cli/config';

/**
 * Sabeel Studio v7.0 — Canonical Fast 30fps Export Configuration
 */
Config.setVideoImageFormat('jpeg');
Config.setJpegQuality(92);
Config.setCodec('h264');
Config.setPixelFormat('yuv420p');
Config.setOverwriteOutput(true);
Config.setConcurrency(4);
Config.setChromiumOpenGlRenderer('angle');

const BROWSER_CANDIDATES = [
  'C:\\Users\\Hadi\\.cache\\hyperframes\\chrome\\chrome-headless-shell\\win64-152.0.7977.30\\chrome-headless-shell-win64\\chrome-headless-shell.exe',
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
];

const detectedBrowser = BROWSER_CANDIDATES.find((p) => fs.existsSync(p));
if (detectedBrowser) {
  Config.setBrowserExecutable(detectedBrowser);
  Config.setChromeMode(
    detectedBrowser.includes('headless-shell') ? 'headless-shell' : 'chrome-for-testing'
  );
}
