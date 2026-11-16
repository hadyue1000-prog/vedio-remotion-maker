import { Config } from '@remotion/cli/config';

Config.setVideoImageFormat('png');
Config.setColorSpace('bt709');
Config.setPixelFormat('yuv420p');
Config.setCrf(18);
Config.setOverwriteOutput(true);
Config.setChromeMode('headless-shell');
Config.setBrowserExecutable(
  'C:\\Users\\Hadi\\.cache\\hyperframes\\chrome\\chrome-headless-shell\\win64-152.0.7977.30\\chrome-headless-shell-win64\\chrome-headless-shell.exe'
);
