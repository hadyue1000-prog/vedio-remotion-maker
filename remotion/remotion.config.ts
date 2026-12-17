import { Config } from '@remotion/cli/config';
import {
  getDefaultRenderConcurrency,
  getStudioWebpackOverride,
} from './scripts/android-runtime.mjs';
import { detectBrowser } from './scripts/browser-detect.mjs';

/**
 * Sabeel Studio v10.0 — Canonical Fast 30fps Pure Visual Export Configuration
 * Cross-platform: Windows Laptop + Android ARM64 (Antigravity / Bionic).
 * Browser executable discovery is centralized in `scripts/browser-detect.mjs`
 * (supports `SABEEL_CHROME_PATH` env override with zero hardcoded user paths).
 */
Config.setVideoImageFormat('jpeg');
Config.setJpegQuality(92);
Config.setCodec('h264');
Config.setPixelFormat('yuv420p');
Config.setOverwriteOutput(true);
Config.setConcurrency(getDefaultRenderConcurrency());

const { browserExecutable, chromeMode, isAndroid } = detectBrowser();
if (!isAndroid) {
  Config.setChromiumOpenGlRenderer('angle');
} else {
  const webpackOverride = getStudioWebpackOverride();
  if (webpackOverride) {
    Config.overrideWebpackConfig(webpackOverride);
  }
}

if (browserExecutable) {
  Config.setBrowserExecutable(browserExecutable);
  Config.setChromeMode(chromeMode);
}
