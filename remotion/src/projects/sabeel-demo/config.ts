export const SABEEL_DEMO_CONFIG = {
  slug: 'sabeel-demo',
  title: 'هوية سبيل — العرض الترحيبي',
  width: 1080,
  height: 1920,
  fps: 60,
  transitionFrames: 15,
  scenes: {
    scene1Frames: 180,
    scene2Frames: 240,
    scene3Frames: 195,
    scene4Frames: 150,
  },
  // (180 + 240 + 195 + 150) - 3 * 15 = 765 - 45 = 720 frames (12.00s @ 60fps)
  totalDurationInFrames: 720,
} as const;
