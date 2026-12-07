import envelopeJson from './audioEnvelope.json';

export const SABEEL_OMNIYAH_CONFIG = {
  slug: 'sabeel-fi-alomniyah',
  width: 1080,
  height: 1920,
  fps: 60,
  audioSrc: 'inputs/sabeel-fi-alomniyah/sermon.wav',
  foley: {
    atmosphereBed: 'inputs/sabeel-fi-alomniyah/sfx/halal-atmosphere-bed.wav',
    heartbeatSub: 'inputs/sabeel-fi-alomniyah/sfx/heartbeat-sub.wav',
    earthDigPlanks: 'inputs/sabeel-fi-alomniyah/sfx/earth-dig-planks.wav',
    woodCoverSmash: 'inputs/sabeel-fi-alomniyah/sfx/wood-cover-smash.wav',
    ironGateSeal: 'inputs/sabeel-fi-alomniyah/sfx/iron-gate-seal.wav',
    glassMirageShatter: 'inputs/sabeel-fi-alomniyah/sfx/glass-mirage-shatter.wav',
  },
  plates: {
    s1TwilightGraves: 'inputs/sabeel-fi-alomniyah/bg/bg-01-twilight-graves-mist.jpg',
    s2CandlelitRoom: 'inputs/sabeel-fi-alomniyah/bg/bg-02-candlelit-mudbrick-room.jpg',
    s3UndergroundTrench: 'inputs/sabeel-fi-alomniyah/bg/bg-03-underground-trench-sliver.jpg',
    s4SunlitRoomOpen: 'inputs/sabeel-fi-alomniyah/bg/bg-04-sunlit-room-open-awakening.jpg',
    s5BarzakhNight: 'inputs/sabeel-fi-alomniyah/bg/bg-05-barzakh-night-horizon.jpg',
    s6CrimsonCanyon: 'inputs/sabeel-fi-alomniyah/bg/bg-06-crimson-mirage-canyon.jpg',
    s7NewDawnHorizon: 'inputs/sabeel-fi-alomniyah/bg/bg-07-new-dawn-sanctuary-horizon.jpg',
  },
  // 85.264s @ 60fps = 5116 frames (speech starts at frame 2 = 0.03s!)
  audioDurationFrames: 5116,
  transitions: {
    t1WhipUp: 20,
    t2Diamond: 20,
    t3Glitch: 20,
    t4SliceH: 18,
    t5Zoom: 22,
    t6Stagger: 20,
    t7SliceD: 22,
    t8Iris: 20,
  },
  starts: {
    s1: 0, // 0.00s
    s2: 627, // 10.45s
    s3: 1191, // 19.85s
    s4: 1665, // 27.75s
    s5: 2172, // 36.20s
    s6: 2927, // 48.78s
    s7: 3579, // 59.65s
    s8: 4254, // 70.90s
    outro: 5116, // 85.267s
  },
  // D_k = (G_{k+1} - G_k) + T_k
  scenes: {
    s1Frames: 647, // 627 + 20
    s2Frames: 584, // 564 + 20
    s3Frames: 494, // 474 + 20
    s4Frames: 525, // 507 + 18
    s5Frames: 777, // 755 + 22
    s6Frames: 672, // 652 + 20
    s7Frames: 697, // 675 + 22
    s8Frames: 882, // 862 + 20
    outroFrames: 75, // 1.25s SnappyStingOutro
  },
  // Sum(D_k) - Sum(T_k) = 5353 - 162 = 5191 frames (86.517s @ 60fps)
  totalDurationInFrames: 5191,
} as const;

const envelopeValues: number[] = (envelopeJson as { values: number[] }).values;

export function getOmniyahRmsAtTime(globalSec: number): number {
  const idx = Math.max(0, Math.min(envelopeValues.length - 1, Math.round(globalSec * 60)));
  return envelopeValues[idx] ?? 0;
}
