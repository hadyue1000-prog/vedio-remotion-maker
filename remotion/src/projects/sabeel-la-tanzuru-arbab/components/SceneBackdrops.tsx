import React, { useId } from 'react';
import { ARBAB_PALETTES } from '../config';

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

function uidClean(raw: string): string {
  return raw.replace(/[^a-zA-Z0-9]/g, '');
}

/* ============================================================================
 * ACT 1 — WEATHERSCAPE LIMESTONE JUDGMENT HALL (Scene 1)
 * Elevated judgment dais on the right, afflicted ground bay on the left,
 * tall pointed arches (`evenodd`) looking out on heavy overcast twilight.
 * ============================================================================ */

export const JudgmentHallFarSky: React.FC<{
  timeSec?: number;
  tension?: number;
}> = ({ timeSec = 0, tension = 0 }) => {
  const uid = uidClean(useId());
  const sky = ARBAB_PALETTES.sky;
  const drift = Math.sin(timeSec * 0.45) * 20;
  const t = clamp(tension, 0, 1);

  return (
    <g pointerEvents="none">
      <defs>
        <linearGradient id={`jh-sky-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={sky.overcastTop} />
          <stop offset="52%" stopColor={sky.overcastMid} />
          <stop offset="88%" stopColor={sky.overcastHorizon} />
          <stop offset="100%" stopColor="#947F6E" />
        </linearGradient>
        <radialGradient id={`jh-glow-${uid}`} cx="74%" cy="38%" r="48%">
          <stop offset="0%" stopColor="#E6B27A" stopOpacity={0.38 * (1 - t * 0.35)} />
          <stop offset="100%" stopColor="#E6B27A" stopOpacity={0} />
        </radialGradient>
      </defs>

      <rect x={-260} y={-220} width={1600} height={2360} fill={`url(#jh-sky-${uid})`} />
      <circle cx={780 - drift * 0.4} cy={720} r={460} fill={`url(#jh-glow-${uid})`} />

      {/* Heavy painted overcast clouds drifting RTL */}
      <g opacity={0.55}>
        <ellipse cx={300 - drift} cy={610} rx={260} ry={44} fill="#505666" />
        <ellipse cx={740 - drift * 0.65} cy={540} rx={240} ry={36} fill="#666064" />
        <ellipse cx={520 + drift * 0.5} cy={740} rx={290} ry={40} fill="#3F4554" opacity={0.75} />
      </g>

      {/* Distant low stone ridge silhouette */}
      <path
        d="M -220 1255 Q 140 1165 490 1215 Q 840 1150 1300 1235 L 1300 1620 L -220 1620 Z"
        fill="#272933"
        opacity={0.82}
      />
    </g>
  );
};

export const JudgmentHallStage: React.FC<{
  floorY?: number;
  timeSec?: number;
  crackProgress?: number;
}> = ({ floorY = 1528, timeSec = 0, crackProgress = 0 }) => {
  const uid = uidClean(useId());
  const st = ARBAB_PALETTES.stone;
  const horizonY = floorY - 122; // 1406

  // Two tall pointed arches framing the back wall (center masonry pier catches the magnified shadow!)
  const archLeft = `M 110 ${horizonY} L 110 740 Q 110 560 228 492 Q 346 560 346 740 L 346 ${horizonY} Z`;
  const archRight = `M 754 ${horizonY} L 754 740 Q 754 560 872 492 Q 990 560 990 740 L 990 ${horizonY} Z`;
  const upperOculus = `M 540 500 m -74 0 a 74 74 0 1 0 148 0 a 74 74 0 1 0 -148 0`;

  const sway = Math.sin(timeSec * 1.1) * 4;

  return (
    <g pointerEvents="none">
      <defs>
        <linearGradient id={`jhs-wall-${uid}`} x1="100%" y1="0%" x2="0%" y2="80%">
          <stop offset="0%" stopColor="#655546" />
          <stop offset="48%" stopColor="#4A3E34" />
          <stop offset="100%" stopColor="#26201D" />
        </linearGradient>
        <linearGradient id={`jhs-floor-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#5A4D41" />
          <stop offset="40%" stopColor="#3B322A" />
          <stop offset="100%" stopColor="#1B1613" />
        </linearGradient>
        <linearGradient id={`jhs-panel-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#5D4F42" />
          <stop offset="100%" stopColor="#3A3028" />
        </linearGradient>
      </defs>

      {/* Main carved stone hall wall with genuine evenodd cutouts */}
      <path
        fillRule="evenodd"
        d={`M -260 -220 H 1340 V ${horizonY} H -260 Z ${archLeft} ${archRight} ${upperOculus}`}
        fill={`url(#jhs-wall-${uid})`}
      />

      {/* Recessed center limestone blind-arch panel (clean projection wall for the magnified shadow!) */}
      <path
        d={`M 378 ${horizonY} L 378 790 Q 378 655 550 612 Q 722 655 722 790 L 722 ${horizonY} Z`}
        fill={`url(#jhs-panel-${uid})`}
        stroke="#8C7761"
        strokeWidth={2.5}
        strokeOpacity={0.34}
      />

      {/* Subtle architectural cornice lines */}
      {[332, 386, 444].map((cy, idx) => (
        <line
          key={idx}
          x1={-220}
          y1={cy}
          x2={1300}
          y2={cy}
          stroke={st.limestoneLight}
          strokeWidth={idx === 2 ? 3 : 1.5}
          opacity={idx === 2 ? 0.36 : 0.18}
        />
      ))}

      {/* Carved arch mouldings */}
      {[archLeft, archRight].map((p, idx) => (
        <path
          key={idx}
          d={p}
          fill="none"
          stroke={st.limestoneLight}
          strokeWidth={5}
          opacity={0.34}
        />
      ))}
      <circle
        cx={540}
        cy={500}
        r={78}
        fill="none"
        stroke={st.brassGold}
        strokeWidth={3}
        opacity={0.44}
      />

      {/* Diagonal cold shafts pouring from left arch */}
      <polygon
        points={`140,680 330,680 ${240 + sway},${floorY + 60} ${-30 + sway},${floorY + 60}`}
        fill="#A4B8D4"
        opacity={0.075}
      />

      {/* Unified Stage-Lock stone floor */}
      <rect x={-260} y={horizonY} width={1600} height={680} fill={`url(#jhs-floor-${uid})`} />
      <line
        x1={-260}
        y1={horizonY}
        x2={1340}
        y2={horizonY}
        stroke="#8E7963"
        strokeWidth={3}
        opacity={0.42}
      />

      {/* 1-point perspective stone tiles */}
      {[-340, -140, 80, 310, 540, 770, 1000, 1220, 1420].map((tx, idx) => (
        <line
          key={idx}
          x1={540 + (tx - 540) * 0.42}
          y1={horizonY}
          x2={tx}
          y2={1940}
          stroke="#1B1511"
          strokeWidth={2}
          opacity={0.32}
        />
      ))}
      {[1456, 1528, 1625, 1745].map((fy, idx) => (
        <line
          key={idx}
          x1={-240}
          y1={fy}
          x2={1320}
          y2={fy}
          stroke="#1B1511"
          strokeWidth={1.8}
          opacity={0.28}
        />
      ))}

      {/* Subtle warm-amber floor bounce fading as the pedestal cracks */}
      <ellipse
        cx={720}
        cy={floorY + 6}
        rx={210}
        ry={30}
        fill="#C99B62"
        opacity={0.14 * (1 - clamp(crackProgress, 0, 1) * 0.55)}
      />
    </g>
  );
};

/* ============================================================================
 * ACT 2 — INTIMATE REFLECTION CHAMBER (Scene 2 — MCU Mirror Parable)
 * Warm plaster & carved limestone alcove with high arched twilight window (`evenodd`)
 * ============================================================================ */

export const MirrorChamberFarSky: React.FC<{ timeSec?: number }> = ({ timeSec = 0 }) => {
  const uid = uidClean(useId());
  const sky = ARBAB_PALETTES.sky;
  const drift = Math.sin(timeSec * 0.35) * 14;

  return (
    <g pointerEvents="none">
      <defs>
        <linearGradient id={`mc-sky-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={sky.chamberTop} />
          <stop offset="56%" stopColor={sky.chamberMid} />
          <stop offset="100%" stopColor={sky.chamberHorizon} />
        </linearGradient>
      </defs>
      <rect x={-260} y={-220} width={1600} height={2360} fill={`url(#mc-sky-${uid})`} />
      <circle cx={785 + drift * 0.3} cy={610} r={220} fill="#96B5E2" opacity={0.16} />
      <circle cx={785} cy={595} r={28} fill="#E7EEF9" opacity={0.48} />
    </g>
  );
};

export const MirrorChamberStage: React.FC<{
  floorY?: number;
  timeSec?: number;
  humilityProgress?: number;
}> = ({ floorY = 1528, timeSec = 0, humilityProgress = 0 }) => {
  const uid = uidClean(useId());
  const st = ARBAB_PALETTES.stone;
  const horizonY = floorY - 115; // 1413
  const h = clamp(humilityProgress, 0, 1);

  // Tall arched casement window on the upper-right shedding cool moonlight across the chamber
  const windowArch = 'M 692 1040 L 692 645 Q 692 520 792 470 Q 892 520 892 645 L 892 1040 Z';
  const flicker = 0.92 + 0.08 * Math.sin(timeSec * 5.6);

  return (
    <g pointerEvents="none">
      <defs>
        <linearGradient id={`mcs-wall-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#3B312B" />
          <stop offset="55%" stopColor="#2C2522" />
          <stop offset="100%" stopColor="#1B1615" />
        </linearGradient>
        <linearGradient id={`mcs-floor-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#483B32" />
          <stop offset="42%" stopColor="#2D241E" />
          <stop offset="100%" stopColor="#14100E" />
        </linearGradient>
        <radialGradient id={`mcs-sconce-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFE1A3" stopOpacity={0.55 * flicker} />
          <stop offset="55%" stopColor="#C98A48" stopOpacity={0.2 * flicker} />
          <stop offset="100%" stopColor="#C98A48" stopOpacity={0} />
        </radialGradient>
        <linearGradient id={`mcs-moonbeam-${uid}`} x1="100%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#B8D2F5" stopOpacity={0.18 + h * 0.08} />
          <stop offset="100%" stopColor="#B8D2F5" stopOpacity={0} />
        </linearGradient>
      </defs>

      {/* Intimate chamber wall with genuine evenodd window opening */}
      <path
        fillRule="evenodd"
        d={`M -260 -220 H 1340 V ${horizonY} H -260 Z ${windowArch}`}
        fill={`url(#mcs-wall-${uid})`}
      />

      {/* Carved wainscot band & subtle plaster niche behind the mirror */}
      <rect x={-220} y={1140} width={1520} height={horizonY - 1140} fill="#251E1A" opacity={0.62} />
      <line x1={-220} y1={1140} x2={1300} y2={1140} stroke={st.limestoneMid} strokeWidth={3} opacity={0.34} />
      <path
        d="M 190 1413 L 190 660 Q 190 520 335 465 Q 480 520 480 660 L 480 1413 Z"
        fill="#221C19"
        stroke={st.brassGold}
        strokeWidth={2}
        strokeOpacity={0.22}
      />

      {/* Window frame & delicate wood lattice mullions */}
      <path d={windowArch} fill="none" stroke={st.limestoneMid} strokeWidth={6} opacity={0.55} />
      <line x1={792} y1={474} x2={792} y2={1040} stroke="#2C231E" strokeWidth={5} />
      <line x1={692} y1={720} x2={892} y2={720} stroke="#2C231E" strokeWidth={5} />
      <line x1={692} y1={880} x2={892} y2={880} stroke="#2C231E" strokeWidth={5} />
      <rect x={680} y={1036} width={224} height={14} rx={4} fill="#5C4C3E" />

      {/* Moonlight beam slanting RTL from window onto the hero & mirror */}
      <polygon
        points="695,620 890,620 560,1540 245,1540"
        fill={`url(#mcs-moonbeam-${uid})`}
      />

      {/* Warm brass wall sconce between mirror and window */}
      <g>
        <circle cx={565} cy={760} r={145} fill={`url(#mcs-sconce-${uid})`} />
        <path d="M 556 792 L 574 792 L 569 822 L 561 822 Z" fill={st.brassDeep} />
        <path d="M 554 786 Q 565 796 576 786 L 572 794 L 558 794 Z" fill={st.brassGold} />
        <path
          d={`M 565 ${748 - flicker * 4} Q 573 766 565 782 Q 557 766 565 ${748 - flicker * 4} Z`}
          fill="#FFF2BE"
          opacity={0.92}
        />
      </g>

      {/* Unified Stage-Lock floor */}
      <rect x={-260} y={horizonY} width={1600} height={680} fill={`url(#mcs-floor-${uid})`} />
      <line x1={-260} y1={horizonY} x2={1340} y2={horizonY} stroke={st.limestoneMid} strokeWidth={2.5} opacity={0.35} />
      {[1465, 1528, 1615, 1730].map((fy, idx) => (
        <line key={idx} x1={-240} y1={fy} x2={1320} y2={fy} stroke="#120E0C" strokeWidth={1.6} opacity={0.34} />
      ))}
    </g>
  );
};

/* ============================================================================
 * ACT 3 — SPLIT COURTYARD: DRY WELLBEING ARCH (RIGHT) VS. STORMY RAIN TRIAL (LEFT)
 * Concrete physical contrast: warm roofed limestone arcade on right (`x >= 530`),
 * exposed stormy wet courtyard on left (`x < 530`), clouds parting on mercy & gratitude!
 * ============================================================================ */

export const CourtyardSplitFarSky: React.FC<{
  timeSec?: number;
  mercyProgress?: number;
  gratitudeProgress?: number;
}> = ({ timeSec = 0, mercyProgress = 0, gratitudeProgress = 0 }) => {
  const uid = uidClean(useId());
  const sky = ARBAB_PALETTES.sky;
  const m = clamp(mercyProgress, 0, 1);
  const g = clamp(gratitudeProgress, 0, 1);
  const drift = Math.sin(timeSec * 0.52) * 26;

  return (
    <g pointerEvents="none">
      <defs>
        <linearGradient id={`cs-storm-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={sky.stormTop} />
          <stop offset="55%" stopColor={sky.stormMid} />
          <stop offset="100%" stopColor={sky.stormHorizon} />
        </linearGradient>
        <radialGradient id={`cs-break-${uid}`} cx="44%" cy="30%" r="54%">
          <stop offset="0%" stopColor="#FFF0C4" stopOpacity={0.14 + m * 0.28 + g * 0.42} />
          <stop offset="52%" stopColor="#E6AE6A" stopOpacity={0.06 + m * 0.14 + g * 0.24} />
          <stop offset="100%" stopColor="#E6AE6A" stopOpacity={0} />
        </radialGradient>
      </defs>

      <rect x={-260} y={-220} width={1600} height={2360} fill={`url(#cs-storm-${uid})`} />

      {/* Warm dawn break opening through the storm clouds as mercy & gratitude rise */}
      <circle cx={475} cy={590} r={540} fill={`url(#cs-break-${uid})`} />

      {/* Heavy rain clouds clustered on the LEFT over the afflicted, parting gradually */}
      <g opacity={0.86 * (1 - g * 0.48)}>
        <ellipse cx={210 - m * 55 + drift * 0.4} cy={435} rx={280} ry={66} fill="#1A263A" />
        <ellipse cx={395 - m * 42 + drift * 0.28} cy={500} rx={230} ry={52} fill="#24334C" />
        <ellipse cx={160 - m * 60 - drift * 0.22} cy={565} rx={210} ry={42} fill="#162032" />
      </g>

      {/* Distant courtyard garden wall & cypress silhouettes */}
      <path
        d="M -220 1295 L 1300 1295 L 1300 1580 L -220 1580 Z"
        fill="#1E2837"
        opacity={0.82}
      />
      <g fill="#151E2B" opacity={0.78}>
        <path d="M 155 1295 Q 168 1135 181 1295 Z" />
        <path d="M 225 1295 Q 235 1175 245 1295 Z" />
        <path d="M 412 1295 Q 422 1190 432 1295 Z" />
      </g>
    </g>
  );
};

export const CourtyardSplitStage: React.FC<{
  floorY?: number;
  timeSec?: number;
  mercyProgress?: number;
  gratitudeProgress?: number;
}> = ({ floorY = 1530, timeSec = 0, mercyProgress = 0, gratitudeProgress = 0 }) => {
  const uid = uidClean(useId());
  const st = ARBAB_PALETTES.stone;
  const horizonY = floorY - 122; // 1408
  const m = clamp(mercyProgress, 0, 1);
  const g = clamp(gratitudeProgress, 0, 1);
  const lanternPulse = 0.9 + 0.1 * Math.sin(timeSec * 4.4);

  // Sheltered archway opening on the right half (`x = 576..956`)
  const dryArch = `M 596 ${horizonY} L 596 765 Q 596 595 776 530 Q 956 595 956 765 L 956 ${horizonY} Z`;

  return (
    <g pointerEvents="none">
      <defs>
        <linearGradient id={`css-arcade-${uid}`} x1="0%" y1="0%" x2="100%" y2="25%">
          <stop offset="0%" stopColor="#6D5843" />
          <stop offset="55%" stopColor="#524132" />
          <stop offset="100%" stopColor="#32261E" />
        </linearGradient>
        <linearGradient id={`css-wetfloor-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={st.wetSlateLight} />
          <stop offset="40%" stopColor={st.wetSlateMid} />
          <stop offset="100%" stopColor={st.wetSlateDeep} />
        </linearGradient>
        <linearGradient id={`css-dryfloor-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#7C644C" />
          <stop offset="40%" stopColor="#544232" />
          <stop offset="100%" stopColor="#261D16" />
        </linearGradient>
        <radialGradient id={`css-warmth-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFE4A6" stopOpacity={0.34 * lanternPulse} />
          <stop offset="65%" stopColor="#D69952" stopOpacity={0.12 * lanternPulse} />
          <stop offset="100%" stopColor="#D69952" stopOpacity={0} />
        </radialGradient>
      </defs>

      {/* Left low wet courtyard balustrade wall */}
      <rect x={-220} y={1235} width={776} height={horizonY - 1235} fill="#263142" />
      <rect x={-220} y={1224} width={776} height={18} rx={3} fill="#3E4D63" />

      {/* RIGHT HALF: Sheltered Roofed Limestone Arcade ("جانب العافية" — visibly dry & warm!) */}
      <g>
        {/* Warm interior glow behind the dry arch */}
        <path d={dryArch} fill="#3A2C21" opacity={0.86} />
        <ellipse cx={776} cy={980} rx={260} ry={340} fill={`url(#css-warmth-${uid})`} />

        {/* Carved overhanging roof & cornice shielding the right half from rain */}
        <path
          fillRule="evenodd"
          d={`M 526 392 H 1340 V ${horizonY} H 526 Z ${dryArch}`}
          fill={`url(#css-arcade-${uid})`}
        />
        {/* Projecting stone roof eaves that physically stop the rain at x = 516 */}
        <polygon points="502,418 1340,418 1340,368 524,368" fill="#8C735B" />
        <rect x={502} y={416} width={838} height={14} fill="#3B2E24" opacity={0.75} />

        {/* Carved limestone pier separating dry shelter (`x >= 530`) from exposed storm (`x < 530`) */}
        <rect x={526} y={430} width={52} height={horizonY - 430} fill="#7A634D" />
        <rect x={526} y={430} width={12} height={horizonY - 430} fill="#A3896E" opacity={0.62} />
        <rect x={516} y={426} width={72} height={24} rx={4} fill="#A98F73" />
        <rect x={516} y={horizonY - 22} width={72} height={22} rx={3} fill="#4D3E31" />

        {/* Arch brass trim */}
        <path d={dryArch} fill="none" stroke={st.brassGold} strokeWidth={4} opacity={0.48} />

        {/* Subtle geometric frieze along the sheltered lintel */}
        {Array.from({ length: 6 }).map((_, i) => {
          const dx = 610 + i * 78;
          return (
            <polygon
              key={i}
              points={`${dx},456 ${dx + 12},469 ${dx},482 ${dx - 12},469`}
              fill="none"
              stroke={st.brassGold}
              strokeWidth={1.8}
              opacity={0.42}
            />
          );
        })}
      </g>

      {/* Unified Stage-Lock split courtyard floor: WET SLATE (left) + DRY WARM STONE (right) */}
      <rect x={-260} y={horizonY} width={796} height={680} fill={`url(#css-wetfloor-${uid})`} />
      <rect x={536} y={horizonY} width={804} height={680} fill={`url(#css-dryfloor-${uid})`} />

      {/* Carved stone threshold curb right at x = 536 marking the physical boundary of shelter! */}
      <polygon
        points={`528,${horizonY} 546,${horizonY} 576,1940 546,1940`}
        fill="#8E7963"
        opacity={0.72}
      />

      {/* Rain puddle dark gloss on the exposed left floor */}
      <ellipse cx={322} cy={floorY + 2} rx={178} ry={34} fill="#141E2D" opacity={0.68} />
      <ellipse
        cx={322}
        cy={floorY + 2}
        rx={162}
        ry={26}
        fill="#537299"
        opacity={0.22 + m * 0.14}
      />

      {/* Warm golden spill creeping across the stone curb when hero steps out in mercy */}
      {(m > 0.02 || g > 0.02) && (
        <ellipse
          cx={430 - m * 40}
          cy={floorY + 6}
          rx={240 + g * 130}
          ry={46 + g * 18}
          fill="#FFE1A3"
          opacity={0.12 * m + 0.18 * g}
        />
      )}

      {/* Subtle floor paving lines */}
      {[1465, 1530, 1625, 1745].map((fy, idx) => (
        <line key={idx} x1={-240} y1={fy} x2={1320} y2={fy} stroke="#0E121A" strokeWidth={1.6} opacity={0.28} />
      ))}
    </g>
  );
};

/* ============================================================================
 * ACT 4 — FAJR EMERALD-HONEY MIHRAB SANCTUARY (Scene 4 — Scale & Humility)
 * Calm open dawn dome in upper 22..44% for Luminous-Float Outro!
 * ============================================================================ */

export const MihrabSanctuaryFarSky: React.FC<{
  timeSec?: number;
  dawnLift?: number;
}> = ({ timeSec = 0, dawnLift = 0 }) => {
  const uid = uidClean(useId());
  const sky = ARBAB_PALETTES.sky;
  const d = clamp(dawnLift, 0, 1);
  const drift = Math.sin(timeSec * 0.32) * 14;

  return (
    <g pointerEvents="none">
      <defs>
        <linearGradient id={`ms-sky-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={sky.fajrTop} />
          <stop offset="46%" stopColor={sky.fajrMid} />
          <stop offset="82%" stopColor={sky.fajrHorizon} />
          <stop offset="100%" stopColor="#FCE4B6" />
        </linearGradient>
        <radialGradient id={`ms-sun-${uid}`} cx="50%" cy="62%" r="52%">
          <stop offset="0%" stopColor="#FFF7DF" stopOpacity={0.62 + d * 0.25} />
          <stop offset="48%" stopColor="#F2C882" stopOpacity={0.28 + d * 0.16} />
          <stop offset="100%" stopColor="#F2C882" stopOpacity={0} />
        </radialGradient>
      </defs>

      <rect x={-260} y={-220} width={1600} height={2360} fill={`url(#ms-sky-${uid})`} />
      <circle cx={540} cy={1120 - d * 60} r={520} fill={`url(#ms-sun-${uid})`} />

      {/* Whisper-soft dawn clouds drifting calmly across the upper horizon */}
      <g opacity={0.34}>
        <ellipse cx={320 + drift} cy={860} rx={210} ry={28} fill="#FFECC4" />
        <ellipse cx={760 - drift * 0.7} cy={935} rx={230} ry={30} fill="#F2D19B" />
      </g>

      {/* Distant calm sanctuary courtyard domes */}
      <path
        d="M -220 1320 Q 180 1255 540 1280 Q 900 1255 1300 1320 L 1300 1620 L -220 1620 Z"
        fill="#1F4044"
        opacity={0.65}
      />
    </g>
  );
};

export const MihrabSanctuaryStage: React.FC<{
  floorY?: number;
  timeSec?: number;
  humilityGlow?: number;
}> = ({ floorY = 1524, timeSec = 0, humilityGlow = 0 }) => {
  const uid = uidClean(useId());
  const st = ARBAB_PALETTES.stone;
  const horizonY = floorY - 144; // 1380 (generous depth runway for 2.5D walk!)
  const hg = clamp(humilityGlow, 0, 1);

  // Tall centered pointed sanctuary portal arch (wide calm vault above for Luminous-Float Outro!)
  const mainMihrab = `M 208 ${horizonY} L 208 820 Q 208 560 540 460 Q 872 560 872 820 L 872 ${horizonY} Z`;
  const breath = 0.94 + 0.06 * Math.sin(timeSec * 1.8);

  return (
    <g pointerEvents="none">
      <defs>
        <linearGradient id={`mss-wall-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#142C32" />
          <stop offset="48%" stopColor="#1E3B3F" />
          <stop offset="100%" stopColor="#1A2C2E" />
        </linearGradient>
        <linearGradient id={`mss-floor-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#6B5C49" />
          <stop offset="36%" stopColor="#453A2E" />
          <stop offset="100%" stopColor="#1C1612" />
        </linearGradient>
        <radialGradient id={`mss-pool-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFF0C4" stopOpacity={(0.22 + hg * 0.28) * breath} />
          <stop offset="65%" stopColor="#E6BA73" stopOpacity={(0.08 + hg * 0.12) * breath} />
          <stop offset="100%" stopColor="#E6BA73" stopOpacity={0} />
        </radialGradient>
      </defs>

      {/* Vaulted Emerald-Teal Stone Sanctuary Wall with genuine evenodd Mihrab opening */}
      <path
        fillRule="evenodd"
        d={`M -260 -220 H 1340 V ${horizonY} H -260 Z ${mainMihrab}`}
        fill={`url(#mss-wall-${uid})`}
      />

      {/* Quiet concentric carved arch rings framing the dawn vault */}
      <path d={mainMihrab} fill="none" stroke={st.brassGold} strokeWidth={5} opacity={0.56} />
      <path
        d={`M 186 ${horizonY} L 186 812 Q 186 536 540 432 Q 894 536 894 812 L 894 ${horizonY}`}
        fill="none"
        stroke={st.mihrabEmeraldGlow}
        strokeWidth={2.4}
        opacity={0.34}
      />

      {/* Engaged flanking marble columns */}
      {[178, 864].map((cx, idx) => (
        <g key={idx}>
          <rect x={cx} y={810} width={38} height={horizonY - 810} fill="#445C5B" />
          <rect x={cx + 8} y={810} width={10} height={horizonY - 810} fill="#7CA19B" opacity={0.44} />
          <rect x={cx - 8} y={796} width={54} height={20} rx={4} fill={st.brassGold} opacity={0.72} />
          <rect x={cx - 8} y={horizonY - 18} width={54} height={18} rx={3} fill="#2B3D3D" />
        </g>
      ))}

      {/* Unified Stage-Lock Sanctuary Floor */}
      <rect x={-260} y={horizonY} width={1600} height={700} fill={`url(#mss-floor-${uid})`} />
      <line x1={-260} y1={horizonY} x2={1340} y2={horizonY} stroke={st.brassGold} strokeWidth={2.5} opacity={0.42} />

      {/* 1-point perspective floor lines leading into the Mihrab depth */}
      {[-280, -60, 160, 350, 540, 730, 920, 1140, 1360].map((tx, idx) => (
        <line
          key={idx}
          x1={540 + (tx - 540) * 0.36}
          y1={horizonY}
          x2={tx}
          y2={1940}
          stroke="#19130F"
          strokeWidth={1.8}
          opacity={0.3}
        />
      ))}
      {[1418, 1468, 1524, 1608, 1720].map((fy, idx) => (
        <line key={idx} x1={-240} y1={fy} x2={1320} y2={fy} stroke="#19130F" strokeWidth={1.6} opacity={0.26} />
      ))}

      {/* Warm dawn light pool across the sanctuary carpet */}
      <ellipse cx={500} cy={1470} rx={320} ry={62} fill={`url(#mss-pool-${uid})`} />
    </g>
  );
};

/* ============================================================================
 * FOREGROUND FRAMING PIERS (`1.55x` parallax, strictly outside x ∈ [176, 904])
 * ============================================================================ */

export const ArchitecturalForegroundPiers: React.FC<{
  tone?: 'judgment' | 'chamber' | 'courtyard' | 'fajr';
}> = ({ tone = 'judgment' }) => {
  const fill =
    tone === 'fajr'
      ? '#0A1A1F'
      : tone === 'courtyard'
        ? '#0B121D'
        : tone === 'chamber'
          ? '#120E0D'
          : '#161210';

  return (
    <g pointerEvents="none" opacity={0.78}>
      <rect x={-160} y={-220} width={225} height={2360} fill={fill} />
      <rect x={1015} y={-220} width={225} height={2360} fill={fill} />
    </g>
  );
};
