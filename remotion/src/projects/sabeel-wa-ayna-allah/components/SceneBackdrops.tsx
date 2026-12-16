import React, { useId } from 'react';
import { AYNA_ALLAH_PALETTES } from '../config';

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

function uidClean(raw: string): string {
  return raw.replace(/[^a-zA-Z0-9]/g, '');
}

function lerpHex(hexA: string, hexB: string, t: number): string {
  const c = clamp(t, 0, 1);
  const pa = parseInt(hexA.slice(1), 16);
  const pb = parseInt(hexB.slice(1), 16);
  const ar = (pa >> 16) & 255;
  const ag = (pa >> 8) & 255;
  const ab = pa & 255;
  const br = (pb >> 16) & 255;
  const bg = (pb >> 8) & 255;
  const bb = pb & 255;
  const r = Math.round(ar + (br - ar) * c);
  const g = Math.round(ag + (bg - ag) * c);
  const b = Math.round(ab + (bb - ab) * c);
  return `#${((1 << 24) | (r << 16) | (g << 8) | b).toString(16).slice(1)}`;
}

/**
 * Sabeel Studio v10.2 — 100% Procedural Code-Built True 2.5D Stage-Lock Worlds (`sabeel-wa-ayna-allah`)
 * ZERO raster images · Matte Painterly Gouache Desert-Oasis, Sanctuary Courtyard & Twilight-to-Dawn Skies.
 * Floor plane locked inside reduced official bottom safe zone (`floorY = 1522..1530 <= 1580`).
 */

/* ============================================================================
 * ACT 1 — SUNLIT TAWHEED STONE COURTYARD (Scene 1)
 * Travertine arched arcade + open `evenodd` sanctuary doorway framing warm desert dawn sky
 * ============================================================================ */

export const TawheedCourtyardFarSky: React.FC<{
  timeSec?: number;
}> = ({ timeSec = 0 }) => {
  const uid = uidClean(useId());
  const drift = Math.sin(timeSec * 0.42) * 20;

  return (
    <g pointerEvents="none">
      <defs>
        <linearGradient id={`tc-sky-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#1A3A4A" />
          <stop offset="48%" stopColor="#3F707D" />
          <stop offset="86%" stopColor="#E6BE86" />
          <stop offset="100%" stopColor="#F5DBA9" />
        </linearGradient>
        <radialGradient id={`tc-sun-${uid}`} cx="32%" cy="46%" r="52%">
          <stop offset="0%" stopColor="#FFF7DC" stopOpacity={0.74} />
          <stop offset="48%" stopColor="#F4C77B" stopOpacity={0.28} />
          <stop offset="100%" stopColor="#F4C77B" stopOpacity={0} />
        </radialGradient>
      </defs>

      <rect x={-260} y={-220} width={1600} height={2360} fill={`url(#tc-sky-${uid})`} />
      <circle cx={340 + drift * 0.4} cy={760} r={340} fill={`url(#tc-sun-${uid})`} />

      {/* Soft distant gouache clouds */}
      <ellipse cx={410 + drift} cy={520} rx={240} ry={42} fill="#F9E6BE" opacity={0.34} />
      <ellipse cx={720 - drift * 0.7} cy={640} rx={210} ry={36} fill="#F2D29B" opacity={0.28} />

      {/* Distant palm oasis silhouette & soft Hijazi mesas visible through courtyard arch */}
      <path
        d="M -100 1240 Q 160 1090 360 1160 Q 590 1070 840 1150 Q 1020 1100 1240 1200 L 1240 1560 L -100 1560 Z"
        fill="#70523A"
        opacity={0.72}
      />
      {/* Delicate distant palm silhouettes on left horizon */}
      {[295, 365, 725].map((px, i) => (
        <g key={i} transform={`translate(${px}, ${1125 + i * 12}) scale(${0.75 + i * 0.08})`} opacity={0.55}>
          <path d="M 0 0 Q 4 -48 2 -92" stroke="#4D3725" strokeWidth={7} fill="none" strokeLinecap="round" />
          <path
            d="M 2 -92 Q -36 -104 -56 -82 M 2 -92 Q -22 -124 -42 -114 M 2 -92 Q 28 -122 50 -104 M 2 -92 Q 38 -96 56 -74"
            stroke="#423322"
            strokeWidth={5.5}
            fill="none"
            strokeLinecap="round"
          />
        </g>
      ))}
    </g>
  );
};

export const TawheedCourtyardStage: React.FC<{
  floorY?: number;
  timeSec?: number;
}> = ({ floorY = 1525, timeSec = 0 }) => {
  const uid = uidClean(useId());
  const pal = AYNA_ALLAH_PALETTES.desert;
  const mainArchCutout = 'M 214 1480 L 214 660 Q 214 420 540 330 Q 866 420 866 660 L 866 1480 Z';
  const dustPulse = 0.24 + 0.08 * Math.sin(timeSec * 1.9);

  return (
    <g pointerEvents="none">
      <defs>
        <linearGradient id={`ts-wall-${uid}`} x1="0%" y1="0%" x2="100%" y2="30%">
          <stop offset="0%" stopColor="#3B2B1E" />
          <stop offset="52%" stopColor="#5C4430" />
          <stop offset="100%" stopColor="#463324" />
        </linearGradient>
        <linearGradient id={`ts-flr-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#7C5C41" />
          <stop offset="44%" stopColor="#4D3725" />
          <stop offset="100%" stopColor="#1E140D" />
        </linearGradient>
        <linearGradient id={`ts-beam-${uid}`} x1="0%" y1="0%" x2="80%" y2="100%">
          <stop offset="0%" stopColor="#FFF2CB" stopOpacity={dustPulse} />
          <stop offset="62%" stopColor="#F5C97A" stopOpacity={dustPulse * 0.4} />
          <stop offset="100%" stopColor="#F5C97A" stopOpacity={0} />
        </linearGradient>
      </defs>

      {/* 1. Matte Sandstone Courtyard Wall with wide pointed `evenodd` archway exposing 0.32x live sky */}
      <path
        fillRule="evenodd"
        d={`M -260 -220 H 1340 V ${floorY} H -260 Z ${mainArchCutout}`}
        fill={`url(#ts-wall-${uid})`}
      />

      {/* Sculpted arch moulding & keystone accents */}
      <path d={mainArchCutout} fill="none" stroke="#261B13" strokeWidth={18} />
      <path d={mainArchCutout} fill="none" stroke={pal.sandstoneLight} strokeWidth={3} opacity={0.78} />

      {/* Low stone courtyard parapet bench visible behind archway */}
      <rect x={214} y={floorY - 122} width={652} height={122} fill="#664B35" opacity={0.62} />
      <rect x={214} y={floorY - 126} width={652} height={14} fill="#A37A55" opacity={0.78} />

      {/* Diagonal warm sunlight wash entering from the left dawn horizon */}
      <polygon
        points={`214,420 560,340 820,${floorY} 140,${floorY}`}
        fill={`url(#ts-beam-${uid})`}
      />

      {/* 2. Unified 1.00x Courtyard Flagstone Ground Plane */}
      <rect x={-260} y={floorY} width={1600} height={620} fill={`url(#ts-flr-${uid})`} />
      <line x1={-260} y1={floorY} x2={1340} y2={floorY} stroke="#B88E63" strokeWidth={2.5} opacity={0.62} />

      {/* Perspective stone paving seams anchored cleanly to floorY */}
      {[120, 320, 540, 760, 960].map((sx, i) => (
        <line
          key={i}
          x1={sx}
          y1={floorY}
          x2={540 + (sx - 540) * 1.62}
          y2={floorY + 340}
          stroke="#2E2015"
          strokeWidth={2}
          opacity={0.34}
        />
      ))}
      <line x1={-120} y1={floorY + 86} x2={1200} y2={floorY + 86} stroke="#2E2015" strokeWidth={1.8} opacity={0.28} />
    </g>
  );
};

/* ============================================================================
 * ACT 2, 3 & 5 — ARABIAN DESERT-OASIS PASTURE (Scenes 2, 3, 4, 5, 6 & 8)
 * Living sky transitioning seamlessly across Afternoon -> Ember Dusk -> Twilight Awe -> Golden Dawn!
 * ============================================================================ */

export type DesertTimeOfDay = 'afternoon' | 'emberDusk' | 'twilight' | 'dawn';

export const DesertPastureFarSky: React.FC<{
  timeSec?: number;
  timeOfDay?: DesertTimeOfDay;
  /** `0..1` warm crimson tension tint when anger/indignation peaks */
  tensionHeat?: number;
  /** `0..1` heavenly golden zenith glow (Scene 6 "وأين الله؟" & Scene 8 "وكفى بالله وكيلا") */
  heavenGlow?: number;
}> = ({ timeSec = 0, timeOfDay = 'afternoon', tensionHeat = 0, heavenGlow = 0 }) => {
  const uid = uidClean(useId());
  const heat = clamp(tensionHeat, 0, 1);
  const glow = clamp(heavenGlow, 0, 1);
  const drift = Math.sin(timeSec * 0.35) * 26;

  const basePalettes: Record<DesertTimeOfDay, { top: string; mid: string; bot: string; dune: string; sunY: number; sunCol: string; stars: number }> = {
    afternoon: {
      top: '#1D4354',
      mid: '#4C7E8C',
      bot: '#F0CA8E',
      dune: '#8A5F3D',
      sunY: 560,
      sunCol: '#FFF4D4',
      stars: 0,
    },
    emberDusk: {
      top: '#1F1B33',
      mid: '#6E3940',
      bot: '#E39A5A',
      dune: '#593326',
      sunY: 790,
      sunCol: '#FFC884',
      stars: 0.28,
    },
    twilight: {
      top: '#081221',
      mid: '#162F4D',
      bot: '#3A5370',
      dune: '#233144',
      sunY: 420,
      sunCol: '#FFE7AD',
      stars: 0.88,
    },
    dawn: {
      top: '#1A3A4E',
      mid: '#52828D',
      bot: '#F6D69E',
      dune: '#7B5A3E',
      sunY: 620,
      sunCol: '#FFF7DC',
      stars: 0.14,
    },
  };

  const p = basePalettes[timeOfDay];
  const skyTop = lerpHex(p.top, '#38151B', heat * 0.45);
  const skyMid = lerpHex(p.mid, '#8B332E', heat * 0.45);
  const skyBot = lerpHex(p.bot, '#E67C54', heat * 0.38);

  return (
    <g pointerEvents="none">
      <defs>
        <linearGradient id={`dp-sky-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={skyTop} />
          <stop offset="52%" stopColor={skyMid} />
          <stop offset="92%" stopColor={skyBot} />
          <stop offset="100%" stopColor={skyBot} />
        </linearGradient>
        <radialGradient id={`dp-sun-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={p.sunCol} stopOpacity={0.68 + glow * 0.25} />
          <stop offset="48%" stopColor="#F5C576" stopOpacity={0.24 + glow * 0.2} />
          <stop offset="100%" stopColor="#F5C576" stopOpacity={0} />
        </radialGradient>
        <radialGradient id={`dp-zenith-${uid}`} cx="50%" cy="18%" r="58%">
          <stop offset="0%" stopColor="#FFF7DA" stopOpacity={0.56 * glow} />
          <stop offset="48%" stopColor="#F4C776" stopOpacity={0.24 * glow} />
          <stop offset="100%" stopColor="#F4C776" stopOpacity={0} />
        </radialGradient>
      </defs>

      <rect x={-260} y={-220} width={1600} height={2360} fill={`url(#dp-sky-${uid})`} />

      {/* Warm desert sun / twilight moon / heavenly dawn orb */}
      <circle cx={420 + drift * 0.4} cy={p.sunY} r={340 + glow * 110} fill={`url(#dp-sun-${uid})`} />
      {timeOfDay !== 'twilight' && (
        <circle cx={420 + drift * 0.4} cy={p.sunY} r={54} fill="#FFF8E2" opacity={0.82 - heat * 0.2} />
      )}

      {/* Radiant Zenith Opening for "وأين الله؟!" and "وكفى بالله وكيلا" */}
      {glow > 0.03 && <rect x={-260} y={-220} width={1600} height={1500} fill={`url(#dp-zenith-${uid})`} />}

      {/* Twinkling desert stars during emberDusk / twilight / early dawn */}
      {p.stars > 0.05 && (
        <g opacity={p.stars}>
          {[
            { x: 165, y: 240, r: 2.8, ph: 0.2 },
            { x: 310, y: 310, r: 3.4, ph: 1.3 },
            { x: 485, y: 215, r: 2.5, ph: 2.5 },
            { x: 645, y: 280, r: 3.6, ph: 0.8 },
            { x: 830, y: 235, r: 2.8, ph: 1.9 },
            { x: 245, y: 465, r: 2.2, ph: 3.1 },
            { x: 760, y: 410, r: 3.1, ph: 2.2 },
            { x: 915, y: 370, r: 2.4, ph: 0.5 },
            { x: 405, y: 430, r: 2.0, ph: 4.0 },
            { x: 575, y: 365, r: 2.6, ph: 1.1 },
          ].map((s, i) => {
            const tw = 0.52 + 0.48 * Math.sin(timeSec * 3.2 + s.ph);
            return <circle key={i} cx={s.x} cy={s.y} r={s.r * tw} fill="#FFF5DA" opacity={0.9 * tw} />;
          })}
        </g>
      )}

      {/* Sculpted matte-gouache clouds drifting calmly across sky */}
      <g opacity={timeOfDay === 'twilight' ? 0.24 : 0.38}>
        <ellipse cx={290 + drift} cy={470} rx={240} ry={40} fill={timeOfDay === 'twilight' ? '#2A4A6B' : '#FCE7C4'} />
        <ellipse cx={760 - drift * 0.85} cy={595} rx={265} ry={46} fill={timeOfDay === 'twilight' ? '#1E3954' : '#F3CFA0'} />
        <ellipse cx={520 + drift * 0.5} cy={740} rx={300} ry={42} fill={timeOfDay === 'emberDusk' ? '#B95E48' : '#EBC896'} opacity={0.55} />
      </g>

      {/* Far Hijazi Mountain Mesas & Sweeping Golden Dunes (`0.32x` distant horizon!) */}
      <path
        d="M -260 1210 Q 30 1015 280 1075 Q 520 960 760 1060 Q 1020 990 1340 1135 L 1340 1650 L -260 1650 Z"
        fill={lerpHex(p.dune, '#5A2524', heat * 0.42)}
        opacity={0.78}
      />
      <path
        d="M -260 1285 Q 190 1150 470 1225 Q 780 1125 1090 1210 Q 1220 1185 1340 1240 L 1340 1700 L -260 1700 Z"
        fill={lerpHex(p.dune, '#3A1E1C', 0.35 + heat * 0.25)}
        opacity={0.92}
      />
    </g>
  );
};

export const DesertPastureStage: React.FC<{
  floorY?: number;
  timeSec?: number;
  timeOfDay?: DesertTimeOfDay;
  tensionHeat?: number;
  /** Place graceful Acacia/Talh shade tree on `'right' | 'left' | 'none'` */
  acaciaSide?: 'right' | 'left' | 'none';
  /** Show quiet sandstone boulder outcrop behind pasture */
  showSandstoneRidge?: boolean;
  /** Optional oasis water mirror embedded in the stage floor (Scene 7!) */
  showOasisPool?: boolean;
}> = ({
  floorY = 1525,
  timeSec = 0,
  timeOfDay = 'afternoon',
  tensionHeat = 0,
  acaciaSide = 'right',
  showSandstoneRidge = true,
  showOasisPool = false,
}) => {
  const uid = uidClean(useId());
  const heat = clamp(tensionHeat, 0, 1);
  const breeze = Math.sin(timeSec * 1.6) * 5.5;

  const isTwilight = timeOfDay === 'twilight';
  const isEmber = timeOfDay === 'emberDusk';

  const groundTop = lerpHex(
    isTwilight ? '#273142' : isEmber ? '#623E29' : '#855E3D',
    '#6B2C24',
    heat * 0.42
  );
  const groundMid = isTwilight ? '#17202E' : isEmber ? '#3A2319' : '#533925';
  const groundBot = isTwilight ? '#0B1019' : '#19110B';
  const ridgeCol = isTwilight ? '#1E2A3A' : isEmber ? '#4D2E22' : '#6A4930';
  const ridgeHighlight = isTwilight ? '#526B8A' : isEmber ? '#C27A4E' : '#C99B68';
  const foliageDark = isTwilight ? '#15252B' : '#25392B';
  const foliageMid = isTwilight ? '#21393E' : '#3C5941';
  const foliageLight = isTwilight ? '#395A5E' : '#63855C';

  return (
    <g pointerEvents="none">
      <defs>
        <linearGradient id={`ds-flr-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={groundTop} />
          <stop offset="46%" stopColor={groundMid} />
          <stop offset="100%" stopColor={groundBot} />
        </linearGradient>
        <linearGradient id={`ds-hill-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={ridgeCol} />
          <stop offset="100%" stopColor={groundTop} />
        </linearGradient>
        <radialGradient id={`ds-pool-${uid}`} cx="50%" cy="46%" r="54%">
          <stop offset="0%" stopColor="#436E96" stopOpacity={0.92} />
          <stop offset="62%" stopColor="#1B3652" stopOpacity={0.94} />
          <stop offset="100%" stopColor="#0E1D2E" stopOpacity={0.96} />
        </radialGradient>
      </defs>

      {/* 1. Midground Rolling Pasture Berm locked cleanly to `floorY` */}
      <path
        d={`M -260 ${floorY - 46} Q 180 ${floorY - 122} 540 ${floorY - 72} Q 880 ${floorY - 126} 1340 ${floorY - 40} L 1340 ${floorY + 30} L -260 ${floorY + 30} Z`}
        fill={`url(#ds-hill-${uid})`}
      />

      {/* Sculpted Sandstone Outcrop Ridge behind pasture (ideal perch for desert wolf shadow!) */}
      {showSandstoneRidge && (
        <g>
          <path
            d={`M -140 ${floorY - 22} L 40 ${floorY - 196} L 165 ${floorY - 210} L 295 ${floorY - 118} L 385 ${floorY - 40} L -140 ${floorY - 22} Z`}
            fill={ridgeCol}
          />
          <path
            d={`M 40 ${floorY - 196} L 165 ${floorY - 210} L 230 ${floorY - 154} L 115 ${floorY - 148} Z`}
            fill={ridgeHighlight}
            opacity={0.34}
          />
          <path
            d={`M 830 ${floorY - 38} L 955 ${floorY - 165} L 1095 ${floorY - 172} L 1220 ${floorY - 48} Z`}
            fill={ridgeCol}
            opacity={0.92}
          />
        </g>
      )}

      {/* 2. Graceful Arabian Acacia / Talh Shade Tree anchored physically to `floorY` */}
      {acaciaSide !== 'none' && (() => {
        const tx = acaciaSide === 'right' ? 912 : 168;
        const flip = acaciaSide === 'right' ? 1 : -1;
        return (
          <g transform={`translate(${tx}, ${floorY - 16}) scale(${flip}, 1)`}>
            {/* Tree ground shadow */}
            <ellipse cx={-60} cy={14} rx={165} ry={18} fill="#160E09" opacity={0.36} />
            {/* Gnarled graceful Acacia trunk & spreading boughs */}
            <path
              d="M 12 10 C 4 -110, -14 -235, -36 -365 C -68 -435, -142 -482, -218 -515"
              fill="none"
              stroke="#3B271A"
              strokeWidth={28}
              strokeLinecap="round"
            />
            <path
              d="M -22 -280 C 12 -360, 62 -435, 118 -490"
              fill="none"
              stroke="#3B271A"
              strokeWidth={18}
              strokeLinecap="round"
            />
            <path
              d="M -38 -362 C -26 -425, -4 -475, 22 -522"
              fill="none"
              stroke="#342216"
              strokeWidth={14}
              strokeLinecap="round"
            />
            {/* Flat-topped layered matte-gouache Acacia foliage canopy swaying gently */}
            <g transform={`translate(${(breeze * 0.7).toFixed(1)}, 0)`}>
              <ellipse cx={-125} cy={-535} rx={165} ry={58} fill={foliageDark} />
              <ellipse cx={58} cy={-518} rx={145} ry={52} fill={foliageDark} />
              <ellipse cx={-36} cy={-565} rx={192} ry={66} fill={foliageMid} />
              <ellipse cx={-72} cy={-584} rx={138} ry={40} fill={foliageLight} opacity={0.78} />
              <ellipse cx={62} cy={-542} rx={96} ry={30} fill={foliageLight} opacity={0.62} />
            </g>
          </g>
        );
      })()}

      {/* 3. Unified 1.00x Desert Pasture Ground Plane */}
      <path
        d={`M -260 ${floorY} Q 260 ${floorY - 12} 540 ${floorY} Q 820 ${floorY + 10} 1340 ${floorY - 4} L 1340 ${floorY + 580} L -260 ${floorY + 580} Z`}
        fill={`url(#ds-flr-${uid})`}
      />
      {/* Warm sunlit desert crest edge highlight */}
      <path
        d={`M -260 ${floorY} Q 260 ${floorY - 12} 540 ${floorY} Q 820 ${floorY + 10} 1340 ${floorY - 4}`}
        fill="none"
        stroke={ridgeHighlight}
        strokeWidth={2.4}
        opacity={0.55}
      />

      {/* Soft desert pasture grass tufts & pebbles anchored cleanly along ground plane */}
      {[
        { x: 165, y: floorY - 4, s: 1.0 },
        { x: 315, y: floorY + 8, s: 0.84 },
        { x: 745, y: floorY + 6, s: 0.92 },
        { x: 890, y: floorY - 2, s: 1.08 },
      ].map((tuft, idx) => (
        <g
          key={idx}
          transform={`translate(${tuft.x}, ${tuft.y}) scale(${tuft.s})`}
          stroke={foliageLight}
          strokeWidth={3.2}
          strokeLinecap="round"
          fill="none"
          opacity={0.72}
        >
          <path d={`M 0 0 Q ${(-10 + breeze * 0.4).toFixed(1)} -18 ${(-16 + breeze * 0.6).toFixed(1)} -30`} />
          <path d={`M 0 0 Q ${(2 + breeze * 0.5).toFixed(1)} -22 ${(4 + breeze * 0.7).toFixed(1)} -36`} />
          <path d={`M 0 0 Q ${(12 + breeze * 0.4).toFixed(1)} -16 ${(18 + breeze * 0.6).toFixed(1)} -26`} />
        </g>
      ))}

      {/* Optional Quiet Oasis Water Mirror in the foreground ground plane (Scene 7!) */}
      {showOasisPool && (
        <g>
          <ellipse cx={540} cy={floorY + 72} rx={365} ry={58} fill="#0F1B2B" opacity={0.52} />
          <ellipse cx={540} cy={floorY + 68} rx={348} ry={50} fill={`url(#ds-pool-${uid})`} />
          {/* Gentle starlight & gold shimmer strokes across oasis surface */}
          <line
            x1={420 + Math.sin(timeSec * 1.4) * 14}
            y1={floorY + 56}
            x2={640 + Math.sin(timeSec * 1.4) * 14}
            y2={floorY + 56}
            stroke="#CFE5FF"
            strokeWidth={2.2}
            strokeLinecap="round"
            opacity={0.34}
          />
          <line
            x1={485 - Math.cos(timeSec * 1.2) * 10}
            y1={floorY + 76}
            x2={598 - Math.cos(timeSec * 1.2) * 10}
            y2={floorY + 76}
            stroke="#FFE5A6"
            strokeWidth={1.8}
            strokeLinecap="round"
            opacity={0.28}
          />
        </g>
      )}
    </g>
  );
};

/* ============================================================================
 * FOREGROUND 1.55x DEPTH FRAMING PIERS / SANDSTONE LEDGES (Strictly outside x ∈ [176, 904])
 * ============================================================================ */

export const DesertForegroundFraming: React.FC<{
  color?: string;
  accentColor?: string;
  opacity?: number;
}> = ({ color = '#1A110C', accentColor = '#9A6E49', opacity = 0.78 }) => (
  <g pointerEvents="none" opacity={opacity}>
    {/* Far left out-of-focus sandstone edge (x <= 108, well clear of safe x=176) */}
    <path d="M -80 -120 L 104 -120 Q 74 720 112 2040 L -80 2040 Z" fill={color} />
    <path d="M 104 -120 Q 74 720 112 2040" fill="none" stroke={accentColor} strokeWidth={2.2} opacity={0.35} />
    {/* Far right out-of-focus sandstone edge (x >= 976, well clear of safe x=904) */}
    <path d="M 1160 -120 L 976 -120 Q 1006 720 968 2040 L 1160 2040 Z" fill={color} />
    <path d="M 976 -120 Q 1006 720 968 2040" fill="none" stroke={accentColor} strokeWidth={2.2} opacity={0.35} />
  </g>
);
