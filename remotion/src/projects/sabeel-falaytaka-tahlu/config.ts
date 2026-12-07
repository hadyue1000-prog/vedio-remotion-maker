import envelopeJson from './audioEnvelope.json';

export const SABEEL_TAHLU_CONFIG = {
  slug: 'sabeel-falaytaka-tahlu',
  width: 1080,
  height: 1920,
  fps: 60,
  audioSrc: 'inputs/sabeel-falaytaka-tahlu/sermon.wav',
  foley: {
    atmosphereBed: 'inputs/sabeel-falaytaka-tahlu/sfx/halal-atmosphere-bed.wav',
    rainThornsWind: 'inputs/sabeel-falaytaka-tahlu/sfx/rain-thorns-wind.wav',
    emberFireRoar: 'inputs/sabeel-falaytaka-tahlu/sfx/ember-fire-roar.wav',
    stoneBridgeCrumble: 'inputs/sabeel-falaytaka-tahlu/sfx/stone-bridge-crumble.wav',
    desertSandDissolve: 'inputs/sabeel-falaytaka-tahlu/sfx/desert-sand-dissolve.wav',
  },
  plates: {
    s1ThornyCourtyard: 'inputs/sabeel-falaytaka-tahlu/bg/bg-01-thorny-rain-courtyard.jpg',
    s1MoonlitMihrab: 'inputs/sabeel-falaytaka-tahlu/bg/bg-02-moonlit-mihrab-niche.jpg',
    s2EmberSanctuary: 'inputs/sabeel-falaytaka-tahlu/bg/bg-03-sanctuary-amid-ember-storm.jpg',
    s3CanyonAbyss: 'inputs/sabeel-falaytaka-tahlu/bg/bg-04-twilight-canyon-abyss.jpg',
    s4StarlitWater: 'inputs/sabeel-falaytaka-tahlu/bg/bg-05-starlit-water-sanctuary.jpg',
    s5DawnDesert: 'inputs/sabeel-falaytaka-tahlu/bg/bg-06-dawn-desert-horizon.jpg',
  },
  // 38.176s @ 60fps = 2291 frames (first voice at frame 1 = 0.02s!)
  audioDurationFrames: 2291,
  transitions: {
    t1WhipUp: 20,
    t2SliceD: 20,
    t3Zoom: 20,
    t4Diamond: 22,
    t5Iris: 20,
  },
  starts: {
    s1: 0, // 0.00s
    s2: 387, // 6.45s
    s3: 786, // 13.10s
    s4: 1179, // 19.65s
    s5: 1719, // 28.65s
    outro: 2291, // 38.183s
  },
  // D_k = (G_{k+1} - G_k) + T_k
  scenes: {
    s1Frames: 407, // 387 + 20
    s2Frames: 419, // 399 + 20
    s3Frames: 413, // 393 + 20
    s4Frames: 562, // 540 + 22
    s5Frames: 592, // 572 + 20
    outroFrames: 75, // 1.25s SnappyStingOutro
  },
  // Sum(D_k) - Sum(T_k) = 2468 - 102 = 2366 frames (39.433s @ 60fps)
  totalDurationInFrames: 2366,
} as const;

const envelopeValues: number[] = (envelopeJson as { values: number[] }).values;

export function getTahluRmsAtTime(globalSec: number): number {
  const idx = Math.max(0, Math.min(envelopeValues.length - 1, Math.round(globalSec * 60)));
  return envelopeValues[idx] ?? 0;
}
