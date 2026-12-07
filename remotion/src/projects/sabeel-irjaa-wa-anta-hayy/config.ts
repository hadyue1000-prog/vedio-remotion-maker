import envelopeJson from './audioEnvelope.json';

export const SABEEL_IRJAA_CONFIG = {
  slug: 'sabeel-irjaa-wa-anta-hayy',
  width: 1080,
  height: 1920,
  fps: 60,
  audioSrc: 'inputs/sabeel-irjaa-wa-anta-hayy/sermon.wav',
  foley: {
    atmosphereBed: 'inputs/sabeel-irjaa-wa-anta-hayy/sfx/halal-atmosphere-bed.wav',
    processionFootsteps: 'inputs/sabeel-irjaa-wa-anta-hayy/sfx/procession-footsteps-wood.wav',
    heartbeatPulse: 'inputs/sabeel-irjaa-wa-anta-hayy/sfx/heartbeat-living-pulse.wav',
    bookSealCoins: 'inputs/sabeel-irjaa-wa-anta-hayy/sfx/book-seal-coins-dust.wav',
    awakeningBreeze: 'inputs/sabeel-irjaa-wa-anta-hayy/sfx/awakening-dawn-breeze.wav',
  },
  plates: {
    duskRoad: 'inputs/sabeel-irjaa-wa-anta-hayy/bg/bg-01-dusk-procession-road.jpg',
    mistyArch: 'inputs/sabeel-irjaa-wa-anta-hayy/bg/bg-02-misty-grave-archway.jpg',
    goldenDawn: 'inputs/sabeel-irjaa-wa-anta-hayy/bg/bg-03-golden-dawn-horizon.jpg',
  },
  // 20.428s @ 60fps = 1226 frames (instant Frame-0 voice onset!)
  audioDurationFrames: 1226,
  transitions: {
    t1WhipLeft: 20,
    t2Slice: 18,
    t3Wipe: 20,
    t4Iris: 20,
  },
  // Exact global starts aligned to verified vocal pause valleys
  starts: {
    s1: 0, // 0.00s: "ارجع وأنت حي.. يعني لما تروح تشيّع جنازة.. أنت أفضل حالاً من اللي أنت شايله"
    s2: 372, // 6.20s: "اللي أنت شايله انتهت قصته.. ما عادش ينفعه حاجة.. ولا تدري بما خُتم له"
    s3: 699, // 11.65s: "طب أنت حي! .. طب أنت لسه حي! .. طب ما تستدرك ما فاتك"
    s4: 1005, // 16.75s: "لأنك ستكون يوماً مثل هذا.."
    outro: 1226, // 20.433s: 1.25s SnappyStingOutro
  },
  // D_k = (G_{k+1} - G_k) + T_k
  scenes: {
    s1Frames: 392, // 372 + 20
    s2Frames: 345, // 327 + 18
    s3Frames: 326, // 306 + 20
    s4Frames: 241, // 221 + 20
    outroFrames: 75, // 1.25s SnappyStingOutro
  },
  // Sum(D_k) - Sum(T_k) = 1379 - 78 = 1301 frames (21.683s @ 60fps)
  totalDurationInFrames: 1301,
} as const;

const envelopeValues: number[] = (envelopeJson as { values: number[] }).values;

export function getIrjaaRmsAtTime(globalSec: number): number {
  const idx = Math.max(0, Math.min(envelopeValues.length - 1, Math.round(globalSec * 60)));
  return envelopeValues[idx] ?? 0;
}
