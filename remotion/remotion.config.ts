import { Config } from '@remotion/cli/config';
import { detectBrowser } from './scripts/browser-detect.mjs';

/**
 * Sabeel Studio v10.0 — Canonical Fast 30fps Pure Visual Export Configuration
 * Browser executable discovery is centralized in `scripts/browser-detect.mjs`
 * (supports `SABEEL_CHROME_PATH` env override with zero hardcoded user paths).
 */
Config.setVideoImageFormat('jpeg');
Config.setJpegQuality(92);
Config.setCodec('h264');
Config.setPixelFormat('yuv420p');
Config.setOverwriteOutput(true);
Config.setConcurrency(4);
Config.setChromiumOpenGlRenderer('angle');

const { browserExecutable, chromeMode } = detectBrowser();
if (browserExecutable) {
  Config.setBrowserExecutable(browserExecutable);
  Config.setChromeMode(chromeMode);
}
