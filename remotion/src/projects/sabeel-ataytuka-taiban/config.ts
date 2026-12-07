import envelopeJson from './audioEnvelope.json';

export const SABEEL_TAIBAN_CONFIG = {
  slug: 'sabeel-ataytuka-taiban',
  width: 1080,
  height: 1920,
  fps: 60,
  audioSrc: 'inputs/sabeel-ataytuka-taiban/sermon.wav',
  foley: {
    atmosphereBed: 'inputs/sabeel-ataytuka-taiban/sfx/halal-atmosphere-bed.wav',
    rainSplash: 'inputs/sabeel-ataytuka-taiban/sfx/rain-storm-splash.wav',
    vortexChains: 'inputs/sabeel-ataytuka-taiban/sfx/vortex-chains-shatter.wav',
    slammingGates: 'inputs/sabeel-ataytuka-taiban/sfx/slamming-gates-echo.wav',
    dawnGateOpen: 'inputs/sabeel-ataytuka-taiban/sfx/sanctuary-dawn-open.wav',
  },
  plates: {
    rainAlley: 'inputs/sabeel-ataytuka-taiban/bg/bg-01-rain-night-alley.jpg',
    sanctuaryArch: 'inputs/sabeel-ataytuka-taiban/bg/bg-02-sanctuary-arch-rain.jpg',
    shadowLabyrinth: 'inputs/sabeel-ataytuka-taiban/bg/bg-03-shadow-labyrinth-storm.jpg',
    corridorDoors: 'inputs/sabeel-ataytuka-taiban/bg/bg-04-corridor-closed-doors.jpg',
    goldenSanctuary: 'inputs/sabeel-ataytuka-taiban/bg/bg-05-golden-sanctuary-gate.jpg',
  },
  // 20.290s @ 60fps = 1218 frames (instant Frame-2 / 0.03s voice onset!)
  audioDurationFrames: 1218,
  transitions: {
    t1WhipUp: 20,
    t2Glitch: 20,
    t3Slice: 18,
    t4Zoom: 20,
    t5Iris: 20,
  },
  // Exact global starts aligned to verified vocal valleys & phrase boundaries
  starts: {
    s1: 0, // 0.00s: "يا ربِّ إنِّي قد أتيتُك تائباً" (Peak: 0.18s & 2.60s)
    s2: 222, // 3.70s: "فاقبل بعفوِك توبةَ الندمانِ" (Peak: 6.45s)
    s3: 438, // 7.30s: "مَن لي سواكَ يُجيرني ويُعيدُني مِن عالمِ الأهواءِ والشيطانِ" (Climax: 12.55s)
    s4: 807, // 13.45s: "سُدَّت بوجهي كلُّ أبوابِ المنى" (4 slamming doors: 14.15, 14.75, 15.35, 15.95s)
    s5: 1002, // 16.70s: "فأتيتُ بابَك طالبَ الغفرانِ" (Grand climax: 19.28s)
    outro: 1218, // 20.30s: 1.25s SnappyStingOutro
  },
  // D_k = (G_{k+1} - G_k) + T_k
  scenes: {
    s1Frames: 242, // (222 - 0) + 20
    s2Frames: 236, // (438 - 222) + 20
    s3Frames: 387, // (807 - 438) + 18
    s4Frames: 215, // (1002 - 807) + 20
    s5Frames: 236, // (1218 - 1002) + 20
    outroFrames: 75, // 1.25s SnappyStingOutro
  },
  // Sum(D_k) - Sum(T_k) = 1391 - 98 = 1293 frames (21.55s @ 60fps)
  totalDurationInFrames: 1293,
} as const;

const envelopeValues: number[] = (envelopeJson as { values: number[] }).values;

export function getTaibanRmsAtTime(globalSec: number): number {
  const idx = Math.max(0, Math.min(envelopeValues.length - 1, Math.round(globalSec * 60)));
  return envelopeValues[idx] ?? 0;
}
