import { STUDIO_DEFAULTS } from '../../shared';

export const SABEEL_V7_SHOWCASE_CONFIG = {
  slug: 'sabeel-v7-showcase',
  width: STUDIO_DEFAULTS.width,
  height: STUDIO_DEFAULTS.height,
  fps: STUDIO_DEFAULTS.fps, // 30fps Native!
  starts: {
    s1: 0,
    s2: 45,
    s3: 90,
    s4: 135,
    outro: 180,
  },
  scenes: {
    s1Frames: 45,
    s2Frames: 45,
    s3Frames: 45,
    s4Frames: 45,
    outroFrames: STUDIO_DEFAULTS.outroFrames, // 45f = 1.50s @ 30fps
  },
  totalDurationInFrames: 225, // 7.50s @ 30fps
} as const;
