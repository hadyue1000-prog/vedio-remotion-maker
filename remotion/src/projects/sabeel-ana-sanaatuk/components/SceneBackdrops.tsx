import React, { useId } from 'react';

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

function uidClean(raw: string): string {
  return raw.replace(/[^a-zA-Z0-9]/g, '');
}

/**
 * Sabeel Studio v10.1 — 100% Procedural Code-Built True 2.5D Stage-Lock Architectural Worlds (`sabeel-ana-sanaatuk`)
 * ZERO raster background images. Reduced bottom safe zone (`groundY = 1515..1525 <= 1580`).
 * Every `*FarSky` renders in `background` (0.32×) behind genuine `evenodd` arch/window/door cutouts,
 * while every `*Stage` locks walls, arches, steps, rugs & floors to `1.00×` `midground` right behind characters!
 */

/* ============================================================================
 * SCENE 1 — PENITENCE CHAMBER (خلوة الاعتراف وشرارة الشهوة)
 * ============================================================================ */

export const PenitenceFarSky: React.FC<{ timeSec?: number }> = ({ timeSec = 0 }) => {
  const uid = uidClean(useId());
  const drift = Math.sin(timeSec * 0.6) * 26;
  return (
    <g pointerEvents="none">
      <defs>
        <linearGradient id={`p1-sky-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#050812" />
          <stop offset="50%" stopColor="#12213D" />
          <stop offset="100%" stopColor="#0A101E" />
        </linearGradient>
      </defs>
      <rect x={-240} y={-200} width={1560} height={2320} fill={`url(#p1-sky-${uid})`} />
      <ellipse cx={360 + drift} cy={460} rx={340} ry={95} fill="#1E3359" opacity={0.45} />
      <ellipse cx={720 - drift * 0.7} cy={620} rx={380} ry={110} fill="#0D182E" opacity={0.55} />
    </g>
  );
};

export const PenitenceChamberStage: React.FC<{
  floorY?: number;
  sparkGlow?: number;
  timeSec?: number;
}> = ({ floorY = 1522, sparkGlow = 0, timeSec = 0 }) => {
  const uid = uidClean(useId());
  const sp = clamp(sparkGlow, 0, 1);
  // Tall pointed lancet window cutout on upper-left wall (`x = 240..360`)
  const windowCutout = 'M 255 860 L 255 445 Q 305 340 355 445 L 355 860 Z';

  return (
    <g pointerEvents="none">
      <defs>
        <linearGradient id={`p1-wall-${uid}`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#121828" />
          <stop offset="48%" stopColor="#1A1921" />
          <stop offset="100%" stopColor="#261D17" />
        </linearGradient>
        <linearGradient id={`p1-ray-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#A6CAFA" stopOpacity={0.28 + Math.sin(timeSec * 1.4) * 0.03} />
          <stop offset="58%" stopColor="#6D9AE0" stopOpacity={0.1} />
          <stop offset="100%" stopColor="#6D9AE0" stopOpacity={0} />
        </linearGradient>
        <linearGradient id={`p1-flr-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#1B1F2E" />
          <stop offset="50%" stopColor="#10131D" />
          <stop offset="100%" stopColor="#06070B" />
        </linearGradient>
        <radialGradient id={`p1-pool-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={sp > 0.35 ? '#C45B6B' : '#8CB6F0'} stopOpacity={0.22 + sp * 0.14} />
          <stop offset="68%" stopColor="#456594" stopOpacity={0.07} />
          <stop offset="100%" stopColor="#456594" stopOpacity={0} />
        </radialGradient>
      </defs>

      {/* Matte slate-stone chamber wall with genuine `evenodd` lancet window opening */}
      <path
        fillRule="evenodd"
        d={`M -260 -220 H 1340 V ${floorY} H -260 Z ${windowCutout}`}
        fill={`url(#p1-wall-${uid})`}
      />

      {/* Subtle dressed stone masonry lines */}
      <g opacity={0.14} stroke="#8CA4C8" strokeWidth={1.2}>
        {[260, 420, 580, 740, 900, 1060, 1220, 1380].map((y, idx) => (
          <line key={idx} x1={-200} y1={y} x2={1280} y2={y} />
        ))}
      </g>

      {/* Sculpted deep lancet window embrasure & diagonal cool moonlight beam */}
      <path d={windowCutout} fill="none" stroke="#36486B" strokeWidth={8} opacity={0.85} />
      <path
        d="M 243 870 L 243 440 Q 305 322 367 440 L 367 870"
        fill="none"
        stroke="#6B82A8"
        strokeWidth={2}
        opacity={0.45}
      />
      <polygon points="255,445 355,860 880,1522 420,1522" fill={`url(#p1-ray-${uid})`} />

      {/* Tall recessed architectural blind arch on the right half */}
      <path
        d={`M 555 ${floorY} L 555 680 Q 555 460 735 375 Q 915 460 915 680 L 915 ${floorY} Z`}
        fill="#151215"
        stroke="#4B3E39"
        strokeWidth={3}
        opacity={0.72}
      />
      {/* Engaged stone columns */}
      <rect x={498} y={420} width={38} height={floorY - 420} fill="#141620" stroke="#3A4259" strokeWidth={1.5} />
      <rect x={928} y={420} width={38} height={floorY - 420} fill="#1B1615" stroke="#4D3D35" strokeWidth={1.5} />

      {/* 1.0x Honed stone chamber floor locked directly to `floorY` */}
      <rect x={-260} y={floorY} width={1600} height={620} fill={`url(#p1-flr-${uid})`} />
      <line x1={-260} y1={floorY} x2={1340} y2={floorY} stroke="#5B6E94" strokeWidth={2.2} opacity={0.42} />
      {[-440, -240, -50, 140, 340, 540].map((dx, i) => (
        <line
          key={i}
          x1={540 + dx * 0.45}
          y1={floorY}
          x2={540 + dx * 2.0}
          y2={1980}
          stroke="#06080E"
          strokeWidth={1.8}
          opacity={0.42}
        />
      ))}
      <ellipse cx={580} cy={floorY + 26} rx={360} ry={58} fill={`url(#p1-pool-${uid})`} />
    </g>
  );
};

/* ============================================================================
 * SCENE 2 — SACRED BOUNDARY CORRIDOR (حدود الله المضيئة)
 * ============================================================================ */

export const SacredBoundaryFarSky: React.FC<{ rms?: number }> = ({ rms = 0 }) => {
  const uid = uidClean(useId());
  return (
    <g pointerEvents="none">
      <defs>
        <linearGradient id={`p2-sky-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#1A120B" />
          <stop offset="46%" stopColor="#5C3E24" />
          <stop offset="78%" stopColor="#C9985A" />
          <stop offset="100%" stopColor="#3B2718" />
        </linearGradient>
        <radialGradient id={`p2-gl-${uid}`} cx="50%" cy="42%" r="52%">
          <stop offset="0%" stopColor="#FFF7DF" stopOpacity={0.58 + rms * 0.12} />
          <stop offset="52%" stopColor="#FFE09C" stopOpacity={0.22} />
          <stop offset="100%" stopColor="#E6B26B" stopOpacity={0} />
        </radialGradient>
      </defs>
      <rect x={-260} y={-220} width={1600} height={2360} fill={`url(#p2-sky-${uid})`} />
      <ellipse cx={455} cy={780} rx={480} ry={520} fill={`url(#p2-gl-${uid})`} />
    </g>
  );
};

export const SacredBoundaryHallStage: React.FC<{
  floorY?: number;
  boundaryX?: number;
}> = ({ floorY = 1522, boundaryX = 456 }) => {
  const uid = uidClean(useId());
  const archOpening = `M 255 ${floorY} L 255 680 Q 255 415 456 320 Q 657 415 657 680 L 657 ${floorY} Z`;

  return (
    <g pointerEvents="none">
      <defs>
        <linearGradient id={`p2-wall-${uid}`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#261A12" />
          <stop offset="50%" stopColor="#3B2A1C" />
          <stop offset="100%" stopColor="#211711" />
        </linearGradient>
        <linearGradient id={`p2-flr-${uid}`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#2A1E15" />
          <stop offset="44%" stopColor="#3E2D1F" />
          <stop offset="100%" stopColor="#1B130E" />
        </linearGradient>
      </defs>

      {/* Monumental sandstone sanctuary hall wall with tall `evenodd` arch opening */}
      <path
        fillRule="evenodd"
        d={`M -260 -220 H 1340 V ${floorY} H -260 Z ${archOpening}`}
        fill={`url(#p2-wall-${uid})`}
      />

      {/* Arch soffit & carved double bronze archivolts */}
      <path d={archOpening} fill="none" stroke="#18100A" strokeWidth={24} opacity={0.5} />
      <path
        d={`M 235 ${floorY} L 235 672 Q 235 390 456 290 Q 677 390 677 672 L 677 ${floorY}`}
        fill="none"
        stroke="#E6C9A8"
        strokeWidth={4}
        opacity={0.62}
      />

      {/* Tall fluted travertine sanctuary piers flanking the corridor */}
      {[170, 725, 920].map((px, i) => (
        <g key={i}>
          <rect x={px - 26} y={240} width={52} height={floorY - 240} fill="#2A1E15" stroke="#8C6A4A" strokeWidth={1.6} />
          <rect x={px - 32} y={240} width={64} height={22} fill="#4A3524" stroke="#D4A66E" strokeWidth={1.5} />
          <rect x={px - 32} y={floorY - 26} width={64} height={26} fill="#3B2A1C" />
        </g>
      ))}

      {/* Upper carved travertine cornice */}
      <rect x={-260} y={196} width={1600} height={28} fill="#1A120C" stroke="#BA855E" strokeWidth={1.8} />

      {/* 1.0x Honed marble & travertine floor locked strictly to `floorY` */}
      <rect x={-260} y={floorY} width={1600} height={620} fill={`url(#p2-flr-${uid})`} />
      <line x1={-260} y1={floorY} x2={1340} y2={floorY} stroke="#E6C9A8" strokeWidth={2.4} opacity={0.55} />
      {/* Carved floor threshold bar directly under boundaryX */}
      <polygon
        points={`${boundaryX - 10},${floorY} ${boundaryX + 10},${floorY} ${boundaryX - 54},1980 ${boundaryX - 88},1980`}
        fill="#FFE49C"
        opacity={0.22}
      />
    </g>
  );
};

/* ============================================================================
 * SCENE 3 — FOUR FOES STORM COURTYARD (نفسٌ جاهلة وشيطانٌ ودنيا وهوى)
 * ============================================================================ */

export const FourFoesStormFarSky: React.FC<{ timeSec: number }> = ({ timeSec }) => {
  const uid = uidClean(useId());
  const drift = timeSec * 36;
  return (
    <g pointerEvents="none">
      <defs>
        <linearGradient id={`p3-sky-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#05060C" />
          <stop offset="46%" stopColor="#161224" />
          <stop offset="78%" stopColor="#2B141A" />
          <stop offset="100%" stopColor="#120B0E" />
        </linearGradient>
      </defs>
      <rect x={-260} y={-220} width={1600} height={2360} fill={`url(#p3-sky-${uid})`} />
      {[
        { y: 260, rx: 520, ry: 96, x: 320 + ((drift * 0.8) % 180), col: '#0B0B16', op: 0.78 },
        { y: 410, rx: 560, ry: 112, x: 740 - ((drift * 0.65) % 160), col: '#1D121C', op: 0.72 },
        { y: 580, rx: 540, ry: 95, x: 460 + ((drift * 1.1) % 210), col: '#241118', op: 0.66 },
      ].map((c, i) => (
        <ellipse key={i} cx={c.x} cy={c.y} rx={c.rx} ry={c.ry} fill={c.col} opacity={c.op} />
      ))}
    </g>
  );
};

export const FourFoesStormCourtyardStage: React.FC<{ floorY?: number }> = ({ floorY = 1522 }) => {
  const uid = uidClean(useId());
  return (
    <g pointerEvents="none">
      <defs>
        <linearGradient id={`p3-flr-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#1C151B" />
          <stop offset="48%" stopColor="#0F0B0E" />
          <stop offset="100%" stopColor="#050406" />
        </linearGradient>
      </defs>

      {/* Low silhouetted basalt courtyard parapet wall */}
      <path
        d={`M -260 ${floorY} L -260 1180 L 180 1180 L 210 1140 L 870 1140 L 900 1180 L 1340 1180 L 1340 ${floorY} Z`}
        fill="#0F0D14"
        stroke="#362A34"
        strokeWidth={2}
      />

      {/* Tall dark monolithic storm arches flanking the courtyard flanks */}
      {[120, 960].map((cx, idx) => (
        <g key={idx}>
          <rect x={cx - 48} y={240} width={96} height={floorY - 240} fill="#0A090F" stroke="#362B36" strokeWidth={2} />
          <path
            d={`M ${cx - 48} 240 L ${cx + 48} 240 L ${cx + 58} 274 L ${cx - 58} 274 Z`}
            fill="#17141E"
            stroke="#59414C"
            strokeWidth={1.6}
          />
        </g>
      ))}

      {/* 1.0x Dark basalt amphitheater floor locked at `floorY` */}
      <rect x={-260} y={floorY} width={1600} height={620} fill={`url(#p3-flr-${uid})`} />
      <line x1={-260} y1={floorY} x2={1340} y2={floorY} stroke="#6E474C" strokeWidth={2.2} opacity={0.48} />
      {[-460, -260, -60, 140, 340, 540].map((dx, i) => (
        <line
          key={i}
          x1={540 + dx * 0.44}
          y1={floorY}
          x2={540 + dx * 1.95}
          y2={1980}
          stroke="#2A1F24"
          strokeWidth={1.6}
          opacity={0.38}
        />
      ))}
    </g>
  );
};

/* ============================================================================
 * SCENE 4 — BITTER ALCOVE (وها قد كرعتُ مُرَّها يا سيدي)
 * ============================================================================ */

export const BitterAlcoveFarSky: React.FC = () => {
  const uid = uidClean(useId());
  return (
    <g pointerEvents="none">
      <defs>
        <linearGradient id={`p4-sky-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#080C16" />
          <stop offset="55%" stopColor="#1B2840" />
          <stop offset="100%" stopColor="#090C14" />
        </linearGradient>
      </defs>
      <rect x={-240} y={-200} width={1560} height={2320} fill={`url(#p4-sky-${uid})`} />
    </g>
  );
};

export const BitterAlcoveStage: React.FC<{ floorY?: number }> = ({ floorY = 1522 }) => {
  const uid = uidClean(useId());
  const slitCutout = 'M 790 790 L 790 480 Q 822 432 854 480 L 854 790 Z';
  return (
    <g pointerEvents="none">
      <defs>
        <linearGradient id={`p4-wall-${uid}`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#0E0F15" />
          <stop offset="52%" stopColor="#19181D" />
          <stop offset="100%" stopColor="#26201D" />
        </linearGradient>
        <linearGradient id={`p4-flr-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#1B1B22" />
          <stop offset="52%" stopColor="#101015" />
          <stop offset="100%" stopColor="#060608" />
        </linearGradient>
        <linearGradient id={`p4-beam-${uid}`} x1="100%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#A6C8F0" stopOpacity={0.22} />
          <stop offset="65%" stopColor="#6D8CB8" stopOpacity={0.07} />
          <stop offset="100%" stopColor="#6D8CB8" stopOpacity={0} />
        </linearGradient>
      </defs>

      {/* Deep shadowed alcove wall with high narrow window slit */}
      <path
        fillRule="evenodd"
        d={`M -260 -220 H 1340 V ${floorY} H -260 Z ${slitCutout}`}
        fill={`url(#p4-wall-${uid})`}
      />
      <path d={slitCutout} fill="none" stroke="#4D5A73" strokeWidth={6} />
      <polygon points="790,480 854,790 360,1522 140,1450" fill={`url(#p4-beam-${uid})`} />

      {/* Central recessed stone niche behind hero */}
      <path
        d={`M 260 ${floorY} L 260 760 Q 260 540 520 450 Q 780 540 780 760 L 780 ${floorY} Z`}
        fill="#121218"
        stroke="#3E3C47"
        strokeWidth={3}
        opacity={0.85}
      />

      {/* 1.0x Dark cold honed stone floor locked strictly at `floorY` */}
      <rect x={-260} y={floorY} width={1600} height={620} fill={`url(#p4-flr-${uid})`} />
      <line x1={-260} y1={floorY} x2={1340} y2={floorY} stroke="#5E5D6B" strokeWidth={2.2} opacity={0.44} />
    </g>
  );
};

/* ============================================================================
 * SCENE 5 — THRESHOLD OF ALLAH'S DOOR (وانطرحتُ على بابك يا سيدي)
 * ============================================================================ */

export const ThresholdDoorFarSky: React.FC<{ openProgress: number; rms?: number }> = ({
  openProgress,
  rms = 0,
}) => {
  const uid = uidClean(useId());
  const op = clamp(openProgress, 0, 1);
  return (
    <g pointerEvents="none">
      <defs>
        <radialGradient id={`p5-sun-${uid}`} cx="38%" cy="56%" r="58%">
          <stop offset="0%" stopColor="#FFFDF5" stopOpacity={0.9 + op * 0.1} />
          <stop offset="42%" stopColor="#FFE49C" stopOpacity={0.62 + rms * 0.12} />
          <stop offset="100%" stopColor="#3B2616" stopOpacity={0.95} />
        </radialGradient>
      </defs>
      <rect x={-260} y={-220} width={1600} height={2360} fill={`url(#p5-sun-${uid})`} />
    </g>
  );
};

export const ThresholdDoorStage: React.FC<{
  floorY?: number;
  gateX?: number;
  openProgress?: number;
}> = ({ floorY = 1522, gateX = 378, openProgress = 0.25 }) => {
  const uid = uidClean(useId());
  const op = clamp(openProgress, 0, 1);

  return (
    <g pointerEvents="none">
      <defs>
        <linearGradient id={`p5-wall-${uid}`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#2A1D14" />
          <stop offset="42%" stopColor="#3B291B" />
          <stop offset="100%" stopColor="#1B130E" />
        </linearGradient>
        <linearGradient id={`p5-flr-${uid}`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#4A3422" />
          <stop offset="48%" stopColor="#2E2016" />
          <stop offset="100%" stopColor="#140E0A" />
        </linearGradient>
        <linearGradient id={`p5-spill-${uid}`} x1="0%" y1="50%" x2="100%" y2="50%">
          <stop offset="0%" stopColor="#FFF5D6" stopOpacity={0.46 + op * 0.28} />
          <stop offset="55%" stopColor="#FFE09C" stopOpacity={0.18 + op * 0.14} />
          <stop offset="100%" stopColor="#FFE09C" stopOpacity={0} />
        </linearGradient>
      </defs>

      {/* Grand sandstone facade wall flanking the Monumental Portal Gate */}
      <rect x={-260} y={-220} width={1600} height={floorY + 220} fill={`url(#p5-wall-${uid})`} />

      {/* Subtle travertine stone ashlar bands */}
      <g opacity={0.15} stroke="#E6C9A8" strokeWidth={1.3}>
        {[240, 400, 560, 720, 880, 1040, 1200, 1360].map((y, idx) => (
          <line key={idx} x1={-220} y1={y} x2={1300} y2={y} />
        ))}
      </g>

      {/* Tall flanking stone pilasters around the grand portal */}
      <rect x={gateX - 240} y={320} width={44} height={floorY - 320} fill="#1E150F" stroke="#8C6A4A" strokeWidth={1.8} />
      <rect x={gateX + 196} y={320} width={44} height={floorY - 320} fill="#261A12" stroke="#9C7552" strokeWidth={1.8} />
      {/* Carved horizontal frieze crown above gate */}
      <rect x={-260} y={280} width={1600} height={32} fill="#160F0B" stroke="#BA855E" strokeWidth={2} />

      {/* 1.0x Honed threshold steps & warm floor locked directly at `floorY` */}
      <rect x={-260} y={floorY} width={1600} height={620} fill={`url(#p5-flr-${uid})`} />
      <line x1={-260} y1={floorY} x2={1340} y2={floorY} stroke="#E6C9A8" strokeWidth={2.4} opacity={0.55} />
      {/* Warm golden mercy light spilling out from the portal across the threshold floor toward the prostrate hero! */}
      <polygon
        points={`${gateX - 120},${floorY} ${gateX + 120},${floorY} 1120,${floorY + 140} ${gateX - 220},${floorY + 140}`}
        fill={`url(#p5-spill-${uid})`}
      />
    </g>
  );
};

/* ============================================================================
 * SCENE 6 — KINTSUGI POTTER'S SANCTUARY (وإنما أنا صنعتُك يا سيدي)
 * ============================================================================ */

export const KintsugiFarSky: React.FC<{ rms?: number }> = ({ rms = 0 }) => {
  const uid = uidClean(useId());
  return (
    <g pointerEvents="none">
      <defs>
        <radialGradient id={`p6-sky-${uid}`} cx="50%" cy="24%" r="60%">
          <stop offset="0%" stopColor="#FFFDF4" stopOpacity={0.92} />
          <stop offset="44%" stopColor="#FFE29E" stopOpacity={0.58 + rms * 0.1} />
          <stop offset="100%" stopColor="#2C1D13" />
        </radialGradient>
      </defs>
      <rect x={-260} y={-220} width={1600} height={2360} fill={`url(#p6-sky-${uid})`} />
    </g>
  );
};

export const KintsugiVesselStage: React.FC<{
  floorY?: number;
  healProgress?: number;
}> = ({ floorY = 1522, healProgress = 0.5 }) => {
  const uid = uidClean(useId());
  const h = clamp(healProgress, 0, 1);
  // High circular skylight oculus cutout (`evenodd`) above the potter's plinth
  const oculusCutout = 'M 540 245 m -145 0 a 145 92 0 1 0 290 0 a 145 92 0 1 0 -290 0';

  return (
    <g pointerEvents="none">
      <defs>
        <linearGradient id={`p6-wall-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#1D150F" />
          <stop offset="52%" stopColor="#352518" />
          <stop offset="100%" stopColor="#211710" />
        </linearGradient>
        <radialGradient id={`p6-halo-${uid}`} cx="50%" cy="54%" r="48%">
          <stop offset="0%" stopColor="#FFF5D4" stopOpacity={0.28 + h * 0.24} />
          <stop offset="55%" stopColor="#E6BA7A" stopOpacity={0.12 + h * 0.1} />
          <stop offset="100%" stopColor="#E6BA7A" stopOpacity={0} />
        </radialGradient>
        <linearGradient id={`p6-flr-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#38281B" />
          <stop offset="55%" stopColor="#1E150E" />
          <stop offset="100%" stopColor="#0C0806" />
        </linearGradient>
      </defs>

      <path
        fillRule="evenodd"
        d={`M -260 -220 H 1340 V ${floorY} H -260 Z ${oculusCutout}`}
        fill={`url(#p6-wall-${uid})`}
      />
      <ellipse cx={540} cy={245} rx={150} ry={96} fill="none" stroke="#E6C9A8" strokeWidth={5} opacity={0.55} />

      {/* Warm recessed matte travertine potter's niche */}
      <path
        d={`M 260 ${floorY} L 260 660 Q 260 440 540 365 Q 820 440 820 660 L 820 ${floorY} Z`}
        fill="#241911"
        stroke="#C49A74"
        strokeWidth={3.5}
        opacity={0.78}
      />
      <ellipse cx={540} cy={1035} rx={360} ry={380} fill={`url(#p6-halo-${uid})`} />

      {/* 1.0x Honed travertine sanctuary floor */}
      <rect x={-260} y={floorY} width={1600} height={620} fill={`url(#p6-flr-${uid})`} />
      <line x1={-260} y1={floorY} x2={1340} y2={floorY} stroke="#E6C9A8" strokeWidth={2.4} opacity={0.48} />
    </g>
  );
};

/* ============================================================================
 * SCENE 7 — MIDNIGHT-TO-FAJR PRAYER SANCTUARY (وليس لي إلا أنت.. طول الليل)
 * Starry midnight sky warming gently into golden Fajr blush shines through
 * a true `evenodd` pointed arch cutout; calm uncluttered upper vault (`y=24%..44%`)
 * cleanly welcomes `<SnappyStingOutro mode="luminous-float" anchorYPercent={34} />`!
 * ============================================================================ */

export const MidnightFajrFarSky: React.FC<{
  dawnProgress: number;
  timeSec: number;
}> = ({ dawnProgress, timeSec }) => {
  const uid = uidClean(useId());
  const d = clamp(dawnProgress, 0, 1);
  const stars = [
    { x: 340, y: 920, r: 2.2 },
    { x: 420, y: 865, r: 2.8 },
    { x: 515, y: 840, r: 2.0 },
    { x: 615, y: 875, r: 2.6 },
    { x: 695, y: 940, r: 2.2 },
    { x: 465, y: 985, r: 1.9 },
    { x: 585, y: 965, r: 2.4 },
    { x: 375, y: 1055, r: 1.8 },
    { x: 715, y: 1045, r: 2.0 },
  ];

  return (
    <g pointerEvents="none">
      <defs>
        <linearGradient id={`p7-sky-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#050914" />
          <stop offset="46%" stopColor="#0E1A33" />
          <stop offset="68%" stopColor={d > 0.35 ? '#4E3942' : '#182848'} />
          <stop offset="82%" stopColor="#BA7F56" stopOpacity={0.45 + d * 0.55} />
          <stop offset="100%" stopColor="#FFE2A4" stopOpacity={0.35 + d * 0.65} />
        </linearGradient>
        <radialGradient id={`p7-dawn-${uid}`} cx="50%" cy="76%" r="48%">
          <stop offset="0%" stopColor="#FFF7DF" stopOpacity={0.45 + d * 0.42} />
          <stop offset="52%" stopColor="#F0B974" stopOpacity={0.22 + d * 0.25} />
          <stop offset="100%" stopColor="#0E1A33" stopOpacity={0} />
        </radialGradient>
      </defs>

      <rect x={-260} y={-220} width={1600} height={2360} fill={`url(#p7-sky-${uid})`} />
      <ellipse cx={540} cy={1320} rx={420} ry={310} fill={`url(#p7-dawn-${uid})`} />

      {/* Quiet twinkling night stars visible through the sanctuary arch */}
      {stars.map((s, idx) => {
        const twinkle = 0.45 + 0.55 * Math.sin(timeSec * 2.8 + idx * 1.7);
        return (
          <circle
            key={idx}
            cx={s.x}
            cy={s.y}
            r={s.r}
            fill="#FFF7DF"
            opacity={twinkle * (0.85 - d * 0.35)}
          />
        );
      })}

      {/* Delicate slender crescent moon high inside the arched sky */}
      <g transform="translate(658, 922)" opacity={0.88 - d * 0.25}>
        <circle cx={0} cy={0} r={22} fill="#FFF5D6" />
        <circle cx={-8} cy={-4} r={19} fill="#101C36" />
      </g>

      {/* Distant calm courtyard wall silhouette at horizon */}
      <path
        d="M 160 1560 L 160 1375 L 385 1375 Q 422 1326 458 1375 L 920 1375 L 920 1560 Z"
        fill="#1E1820"
        opacity={0.72}
      />
    </g>
  );
};

export const MidnightFajrSanctuaryStage: React.FC<{
  floorY?: number;
  dawnProgress?: number;
  timeSec?: number;
  rms?: number;
}> = ({ floorY = 1520, dawnProgress = 0.4, timeSec = 0, rms = 0 }) => {
  const uid = uidClean(useId());
  const d = clamp(dawnProgress, 0, 1);
  // Arch begins below y = 785 so upper sandstone vault (y = 24%..44%) stays calm & uncluttered for Outro!
  const archPath = `M 255 ${floorY} L 255 1075 Q 255 875 540 785 Q 825 875 825 1075 L 825 ${floorY} Z`;
  const archClip = `p7-aclip-${uid}`;

  return (
    <g pointerEvents="none">
      <defs>
        <linearGradient id={`p7-vault-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#0B0A10" />
          <stop offset="30%" stopColor="#16141C" />
          <stop offset="62%" stopColor="#261E1C" />
          <stop offset="100%" stopColor="#1F1815" />
        </linearGradient>
        <linearGradient id={`p7-flr-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#2A221D" />
          <stop offset="52%" stopColor="#191412" />
          <stop offset="100%" stopColor="#090707" />
        </linearGradient>
        <linearGradient id={`p7-ray-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FFF6D6" stopOpacity={0} />
          <stop offset="28%" stopColor="#FFE8B0" stopOpacity={0.22 + d * 0.16 + rms * 0.08} />
          <stop offset="100%" stopColor="#FFE4A4" stopOpacity={0} />
        </linearGradient>
        <radialGradient id={`p7-fpool-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFE6AE" stopOpacity={0.26 + d * 0.18} />
          <stop offset="65%" stopColor="#BA855E" stopOpacity={0.08} />
          <stop offset="100%" stopColor="#BA855E" stopOpacity={0} />
        </radialGradient>
        <clipPath id={archClip}>
          <path d={archPath} />
        </clipPath>
      </defs>

      {/* Arch-clipped feathered dawn rays (ZERO hard flat cutoff beneath the Outro emblem!) */}
      <g clipPath={`url(#${archClip})`}>
        <polygon points="415,782 665,782 825,1525 255,1525" fill={`url(#p7-ray-${uid})`} />
      </g>

      {/* Calm darkened sandstone mosque vault wall with true `evenodd` arch cutout */}
      <path
        fillRule="evenodd"
        d={`M -260 -220 H 1340 V ${floorY} H -260 Z ${archPath}`}
        fill={`url(#p7-vault-${uid})`}
      />

      {/* Very subtle vault arch rib high up */}
      <path d="M -40 780 Q 540 165 1120 780" fill="none" stroke="#5E4C42" strokeWidth={2.8} opacity={0.22} />

      {/* Arch surround & sculpted bronze trim */}
      <path d={archPath} fill="none" stroke="#141010" strokeWidth={22} opacity={0.5} />
      <path
        d={`M 235 ${floorY} L 235 1068 Q 235 852 540 756 Q 845 852 845 1068 L 845 ${floorY}`}
        fill="none"
        stroke="#D4A66E"
        strokeWidth={3.5}
        opacity={0.52}
      />

      {/* Flanking sandstone sanctuary columns */}
      {[138, 942].map((px, i) => (
        <g key={i}>
          <rect x={px - 36} y={440} width={72} height={floorY - 440} fill="#1B1615" stroke="#524238" strokeWidth={1.8} />
          <path
            d={`M ${px - 44} 440 L ${px + 44} 440 L ${px + 36} 478 L ${px - 36} 478 Z`}
            fill="#2C221D"
            stroke="#8C6C50"
            strokeWidth={1.5}
          />
          <rect x={px - 44} y={floorY - 26} width={88} height={26} rx={3} fill="#261E1A" />
        </g>
      ))}

      {/* Gentle swaying side-aisle brass lamps hung from upper column capitals (completely clear of top progress bar!) */}
      {[168, 912].map((lx, idx) => {
        const sway = Math.sin(timeSec * 1.3 + idx * 2.1) * 4.5;
        return (
          <g key={idx} transform={`translate(${lx}, 705) rotate(${sway.toFixed(2)})`} opacity={0.82}>
            <line x1={0} y1={-245} x2={0} y2={0} stroke="#8C6746" strokeWidth={2.2} strokeDasharray="6 4" />
            <circle cx={0} cy={22} r={52} fill="#FFE2A0" opacity={0.14 + d * 0.08} />
            <path d="M -14 4 L 14 4 L 10 38 L -10 38 Z" fill="#3D2B1B" stroke="#E6C9A8" strokeWidth={1.8} />
            <ellipse cx={0} cy={21} rx={5} ry={10} fill="#FFF3CC" />
          </g>
        );
      })}

      {/* 1.0x Calm stone floor locked directly beneath the Prayer Mat & kneeling hero */}
      <rect x={-260} y={floorY} width={1600} height={620} fill={`url(#p7-flr-${uid})`} />
      <line x1={-260} y1={floorY} x2={1340} y2={floorY} stroke="#C49A74" strokeWidth={2.4} opacity={0.46} />
      <ellipse cx={540} cy={floorY + 24} rx={400} ry={62} fill={`url(#p7-fpool-${uid})`} />
    </g>
  );
};

/* ============================================================================
 * REUSABLE FOREGROUND ARCHITECTURAL PARALLAX FRAMING (`1.55×` depth layer)
 * ============================================================================ */

export const ForegroundArchPiers: React.FC<{
  color?: string;
  rimColor?: string;
  opacity?: number;
}> = ({ color = '#090708', rimColor = '#8C674A', opacity = 0.72 }) => (
  <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ pointerEvents: 'none' }}>
    <g opacity={opacity}>
      <path d="M -90 -90 L 78 -90 Q 34 260 20 720 L 20 2010 L -90 2010 Z" fill={color} />
      <path d="M 78 -90 Q 34 260 20 720 L 20 2010" fill="none" stroke={rimColor} strokeWidth={2.4} opacity={0.28} />
      <path d="M 1170 -90 L 1002 -90 Q 1046 260 1060 720 L 1060 2010 L 1170 2010 Z" fill={color} />
      <path d="M 1002 -90 Q 1046 260 1060 720 L 1060 2010" fill="none" stroke={rimColor} strokeWidth={2.4} opacity={0.28} />
    </g>
  </svg>
);
