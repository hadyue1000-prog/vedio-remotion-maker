import React, { useId } from 'react';
import { JIBRILA_PALETTES } from '../config';

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

function uidClean(raw: string): string {
  return raw.replace(/[^a-zA-Z0-9]/g, '');
}

/* ============================================================================
 * ACT 1 — ANDALUSIAN-LEVANTINE STONE COLONNADE AT AMBER DUSK (Scene 1)
 * Tall travertine pointed arches with live `evenodd` sky cutouts + shadow bays
 * ============================================================================ */

export const StoneColonnadeFarSky: React.FC<{
  timeSec?: number;
  gossipTension?: number;
}> = ({ timeSec = 0, gossipTension = 0 }) => {
  const uid = uidClean(useId());
  const t = clamp(gossipTension, 0, 1);
  const drift = Math.sin(timeSec * 0.42) * 18;
  const sky = JIBRILA_PALETTES.sky;

  return (
    <g pointerEvents="none">
      <defs>
        <linearGradient id={`sc-sky-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={sky.duskTop} />
          <stop offset="46%" stopColor={sky.duskMid} />
          <stop offset="82%" stopColor={sky.duskHorizon} />
          <stop offset="100%" stopColor="#F2BC85" />
        </linearGradient>
        <radialGradient id={`sc-sun-${uid}`} cx="32%" cy="52%" r="48%">
          <stop offset="0%" stopColor="#FFF2CB" stopOpacity={0.74 * (1 - t * 0.28)} />
          <stop offset="48%" stopColor="#E9A867" stopOpacity={0.32 * (1 - t * 0.25)} />
          <stop offset="100%" stopColor="#E9A867" stopOpacity={0} />
        </radialGradient>
      </defs>

      <rect x={-260} y={-220} width={1600} height={2360} fill={`url(#sc-sky-${uid})`} />
      <circle cx={340 + drift * 0.35} cy={920} r={430} fill={`url(#sc-sun-${uid})`} />

      {/* Soft painted amber dusk clouds gliding smoothly across the arches */}
      <g opacity={0.44 * (1 - t * 0.25)}>
        <ellipse cx={290 + drift} cy={620} rx={210} ry={34} fill="#FFE6B8" />
        <ellipse cx={720 - drift * 0.7} cy={710} rx={250} ry={40} fill="#E7AC78" />
        <ellipse cx={500 + drift * 0.5} cy={520} rx={170} ry={24} fill="#F9D7A6" opacity={0.7} />
      </g>

      {/* Distant Levantine terraced hills, cypress silhouettes & calm dome horizon */}
      <path
        d="M -180 1245 Q 110 1130 390 1175 Q 690 1110 1260 1220 L 1260 1580 L -180 1580 Z"
        fill="#393346"
        opacity={0.72}
      />
      <g opacity={0.62} fill="#252131">
        <path d="M 225 1230 L 225 1135 Q 275 1075 325 1135 L 325 1230 Z" />
        <rect x={410} y={1025} width={18} height={205} />
        <path d="M 406 1025 Q 419 992 432 1025 Z" />
        {/* Slender distant cypress trees */}
        <path d="M 162 1245 Q 170 1150 178 1245 Z" />
        <path d="M 652 1235 Q 662 1145 672 1235 Z" />
      </g>
      <path
        d="M -180 1335 Q 240 1255 620 1295 Q 920 1245 1260 1320 L 1260 1640 L -180 1640 Z"
        fill="#241D26"
        opacity={0.85}
      />

      {/* Subtle atmospheric dusk cooling when gossip starts swirling */}
      {t > 0.01 && (
        <rect x={-260} y={-220} width={1600} height={2360} fill="#0A0E1B" opacity={t * 0.28} />
      )}
    </g>
  );
};

export const StoneColonnadeStage: React.FC<{
  floorY?: number;
  timeSec?: number;
  gossipTension?: number;
}> = ({ floorY = 1522, timeSec = 0, gossipTension = 0 }) => {
  const uid = uidClean(useId());
  const st = JIBRILA_PALETTES.stone;
  const t = clamp(gossipTension, 0, 1);
  const floorHorizonY = floorY - 118; // 1404

  // Three tall pointed Levantine stone arcade cutouts revealing the live 0.32x amber dusk sky!
  const archLeft = `M 145 ${floorHorizonY} L 145 730 Q 145 555 292 490 Q 439 555 439 730 L 439 ${floorHorizonY} Z`;
  const archMid = `M 495 ${floorHorizonY} L 495 730 Q 495 555 642 490 Q 789 555 789 730 L 789 ${floorHorizonY} Z`;
  const archRight = `M 845 ${floorHorizonY} L 845 730 Q 845 555 965 505 Q 1085 555 1085 730 L 1085 ${floorHorizonY} Z`;

  const beamAlpha = (0.24 + 0.05 * Math.sin(timeSec * 1.4)) * (1 - t * 0.32);

  return (
    <g pointerEvents="none">
      <defs>
        <linearGradient id={`scs-wall-${uid}`} x1="0%" y1="0%" x2="100%" y2="30%">
          <stop offset="0%" stopColor="#5C4431" />
          <stop offset="52%" stopColor="#463325" />
          <stop offset="100%" stopColor="#261B15" />
        </linearGradient>
        <linearGradient id={`scs-floor-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={st.pavingLight} />
          <stop offset="35%" stopColor={st.pavingMid} />
          <stop offset="100%" stopColor={st.pavingDeep} />
        </linearGradient>
        <linearGradient id={`scs-col-${uid}`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#8E6C4D" />
          <stop offset="36%" stopColor="#C7A37B" />
          <stop offset="78%" stopColor="#4F3A2A" />
          <stop offset="100%" stopColor="#2A1E16" />
        </linearGradient>
        <linearGradient id={`scs-beam-${uid}`} x1="0%" y1="0%" x2="80%" y2="100%">
          <stop offset="0%" stopColor="#FFF0C4" stopOpacity={beamAlpha} />
          <stop offset="65%" stopColor="#E6AE6A" stopOpacity={beamAlpha * 0.35} />
          <stop offset="100%" stopColor="#E6AE6A" stopOpacity={0} />
        </linearGradient>
      </defs>

      {/* Main Carved Travertine Colonnade Wall with genuine `evenodd` pointed arcade openings */}
      <path
        fillRule="evenodd"
        d={`M -260 -220 H 1340 V ${floorHorizonY} H -260 Z ${archLeft} ${archMid} ${archRight}`}
        fill={`url(#scs-wall-${uid})`}
      />

      {/* Horizontal travertine masonry courses & carved upper cornice */}
      {[295, 365, 428].map((cy, idx) => (
        <line
          key={idx}
          x1={-220}
          y1={cy}
          x2={1300}
          y2={cy}
          stroke="#B58E66"
          strokeWidth={idx === 2 ? 3.2 : 1.6}
          opacity={idx === 2 ? 0.48 : 0.24}
        />
      ))}

      {/* Subtle geometric diamond frieze along the colonnade spandrel (pure geometry, ZERO text!) */}
      {Array.from({ length: 12 }).map((_, i) => {
        const dx = 110 + i * 82;
        return (
          <polygon
            key={i}
            points={`${dx},382 ${dx + 14},397 ${dx},412 ${dx - 14},397`}
            fill="none"
            stroke={st.brassGold}
            strokeWidth={1.8}
            opacity={0.38}
          />
        );
      })}

      {/* Carved Arch Mouldings, Engaged Stone Piers & Capitals */}
      {[archLeft, archMid, archRight].map((aPath, idx) => (
        <g key={idx}>
          <path d={aPath} fill="none" stroke="#1E1510" strokeWidth={14} />
          <path d={aPath} fill="none" stroke="#CCA67E" strokeWidth={2.6} opacity={0.68} />
        </g>
      ))}

      {/* Grounded Stone Columns separating the arches */}
      {[467, 817].map((cx, i) => (
        <g key={i}>
          <rect x={cx - 26} y={735} width={52} height={floorHorizonY - 735} fill={`url(#scs-col-${uid})`} />
          <path d={`M ${cx - 38} 705 H ${cx + 38} L ${cx + 28} 738 H ${cx - 28} Z`} fill="#A9845E" />
          <rect x={cx - 40} y={696} width={80} height={10} rx={2} fill="#D5B187" />
          <rect x={cx - 32} y={floorHorizonY - 24} width={64} height={24} rx={3} fill="#5C4431" />
        </g>
      ))}

      {/* Shadowy recessed stone side-bay on far right where gossipers emerge */}
      <path
        d={`M 790 ${floorHorizonY} L 790 740 Q 825 650 860 740 L 860 ${floorHorizonY} Z`}
        fill="#130E12"
        opacity={0.45 + t * 0.35}
      />

      {/* Warm Amber Dusk Sunbeams slanting left -> right across the colonnade walkway */}
      <polygon points={`180,620 420,560 700,${floorY + 40} 340,${floorY + 40}`} fill={`url(#scs-beam-${uid})`} />
      <polygon
        points={`525,620 755,565 1030,${floorY + 40} 695,${floorY + 40}`}
        fill={`url(#scs-beam-${uid})`}
        opacity={0.7}
      />

      {/* Unified 1.00x Stage-Lock Paved Travertine Flagstone Walkway */}
      <rect x={-260} y={floorHorizonY} width={1600} height={680} fill={`url(#scs-floor-${uid})`} />
      <line x1={-260} y1={floorHorizonY} x2={1340} y2={floorHorizonY} stroke="#B8926A" strokeWidth={3} opacity={0.54} />

      {/* Subtle paved flagstone perspective courses */}
      {[1448, 1502, 1564, 1638].map((ry, i) => (
        <line
          key={i}
          x1={-200}
          y1={ry}
          x2={1280}
          y2={ry}
          stroke="#A88460"
          strokeWidth={1.6}
          opacity={0.22}
        />
      ))}
      {[180, 360, 540, 720, 900].map((sx, i) => (
        <line
          key={i}
          x1={sx}
          y1={floorHorizonY}
          x2={540 + (sx - 540) * 1.42}
          y2={floorY + 260}
          stroke="#2A1E16"
          strokeWidth={1.8}
          opacity={0.28}
        />
      ))}

      {/* Subtle warm dusk shadow gradient encroaching from the right during gossip */}
      {t > 0.01 && (
        <rect
          x={520}
          y={-220}
          width={820}
          height={2360}
          fill="#0B0E1A"
          opacity={t * 0.24}
        />
      )}
    </g>
  );
};

/* ============================================================================
 * ACT 2 — CANDLELIT QURANIC SANCTUARY ALCOVE (Scene 2)
 * Vaulted sapphire-bronze stone arch + crescent night window (`evenodd`)
 * + carved low stone Mushaf plinth + woven emerald-indigo rug
 * ============================================================================ */

export const QuranSanctuaryFarSky: React.FC<{
  timeSec?: number;
  recitationGlow?: number;
}> = ({ timeSec = 0, recitationGlow = 0 }) => {
  const uid = uidClean(useId());
  const g = clamp(recitationGlow, 0, 1);
  const sky = JIBRILA_PALETTES.sky;

  return (
    <g pointerEvents="none">
      <defs>
        <linearGradient id={`qs-sky-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={sky.nightTop} />
          <stop offset="52%" stopColor={sky.nightMid} />
          <stop offset="100%" stopColor={sky.nightHorizon} />
        </linearGradient>
        <radialGradient id={`qs-glow-${uid}`} cx="50%" cy="55%" r="52%">
          <stop offset="0%" stopColor="#FFEAB0" stopOpacity={0.22 + g * 0.36} />
          <stop offset="60%" stopColor="#6D94C8" stopOpacity={0.14} />
          <stop offset="100%" stopColor="#1B3050" stopOpacity={0} />
        </radialGradient>
      </defs>

      <rect x={-260} y={-220} width={1600} height={2360} fill={`url(#qs-sky-${uid})`} />
      <circle cx={490} cy={760} r={380} fill={`url(#qs-glow-${uid})`} />

      {/* Quiet silver-ivory true-path crescent moon (ZERO dark cutout disc!) & gentle stars */}
      <g transform="translate(390, 560)" opacity={0.94}>
        <path
          d="M 8 -29 A 30 30 0 1 0 26 17 A 24 24 0 1 1 8 -29 Z"
          fill="#FFF5D4"
        />
      </g>
      {[
        { x: 290, y: 495, r: 2.2 },
        { x: 470, y: 480, r: 2.6 },
        { x: 585, y: 530, r: 2.0 },
        { x: 345, y: 660, r: 1.9 },
        { x: 540, y: 635, r: 2.3 },
        { x: 650, y: 585, r: 1.8 },
      ].map((s, idx) => (
        <circle
          key={idx}
          cx={s.x}
          cy={s.y}
          r={s.r}
          fill="#FFF7E2"
          opacity={0.45 + 0.52 * Math.sin(timeSec * 2.2 + idx * 1.4)}
        />
      ))}
    </g>
  );
};

export const QuranSanctuaryStage: React.FC<{
  floorY?: number;
  timeSec?: number;
  recitationGlow?: number;
}> = ({ floorY = 1522, timeSec = 0, recitationGlow = 0 }) => {
  const uid = uidClean(useId());
  const st = JIBRILA_PALETTES.stone;
  const g = clamp(recitationGlow, 0, 1);
  const rugTopY = floorY - 110; // 1412
  const windowCutout = 'M 258 1220 L 258 670 Q 258 455 515 380 Q 772 455 772 670 L 772 1220 Z';
  const lampSway = Math.sin(timeSec * 1.15) * 2.4;

  return (
    <g pointerEvents="none">
      <defs>
        <linearGradient id={`qss-wall-${uid}`} x1="0%" y1="0%" x2="100%" y2="30%">
          <stop offset="0%" stopColor="#1B1922" />
          <stop offset="50%" stopColor="#2F2622" />
          <stop offset="100%" stopColor="#18151C" />
        </linearGradient>
        <linearGradient id={`qss-rug-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#1A3538" />
          <stop offset="44%" stopColor="#12262A" />
          <stop offset="100%" stopColor="#081216" />
        </linearGradient>
        <radialGradient id={`qss-lamp-${uid}`} cx="50%" cy="46%" r="54%">
          <stop offset="0%" stopColor="#FFF5CE" stopOpacity={0.58 + g * 0.22} />
          <stop offset="48%" stopColor="#E9B86A" stopOpacity={0.22 + g * 0.14} />
          <stop offset="100%" stopColor="#E9B86A" stopOpacity={0} />
        </radialGradient>
        <radialGradient id={`qss-book-aura-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFF5D2" stopOpacity={0.34 + g * 0.48} />
          <stop offset="56%" stopColor="#E9B768" stopOpacity={0.14 + g * 0.24} />
          <stop offset="100%" stopColor="#E9B768" stopOpacity={0} />
        </radialGradient>
      </defs>

      {/* Main Sanctuary Stone Wall with genuine pointed `evenodd` arch window */}
      <path
        fillRule="evenodd"
        d={`M -260 -220 H 1340 V ${rugTopY} H -260 Z ${windowCutout}`}
        fill={`url(#qss-wall-${uid})`}
      />

      {/* Delicate architectural lattice mullions inside the upper half of the arch */}
      <g opacity={0.34} stroke="#9E8262" strokeWidth={2.2}>
        <line x1={515} y1={386} x2={515} y2={1220} />
        <line x1={386} y1={485} x2={386} y2={1220} />
        <line x1={644} y1={485} x2={644} y2={1220} />
        <line x1={258} y1={850} x2={772} y2={850} />
        <circle cx={515} cy={555} r={42} fill="none" strokeWidth={2.4} />
      </g>

      {/* Carved Arch Moulding & Golden Trim */}
      <path d={windowCutout} fill="none" stroke="#110E12" strokeWidth={20} />
      <path d={windowCutout} fill="none" stroke={st.brassGold} strokeWidth={3} opacity={0.68} />
      <path
        d="M 228 1220 L 228 660 Q 228 424 515 344 Q 802 424 802 660 L 802 1220"
        fill="none"
        stroke="#785E45"
        strokeWidth={2}
        opacity={0.44}
      />

      {/* Stone window sill & dado wainscoting below arch */}
      <rect x={242} y={1214} width={546} height={18} rx={4} fill="#5C4736" stroke="#A6825C" strokeWidth={1.6} />
      <rect x={-260} y={rugTopY - 68} width={1600} height={70} fill="#241D1B" />
      <line x1={-260} y1={rugTopY - 68} x2={1340} y2={rugTopY - 68} stroke="#8B6E4E" strokeWidth={2.2} opacity={0.48} />

      {/* Warm Brass Hanging Sanctuary Lantern centered in upper arch apex */}
      <g transform={`translate(515, 382) rotate(${lampSway.toFixed(2)})`}>
        <circle cx={0} cy={175} r={145} fill={`url(#qss-lamp-${uid})`} />
        <line x1={0} y1={0} x2={0} y2={136} stroke={st.brassGold} strokeWidth={2.4} opacity={0.82} />
        <path
          d="M -18 136 Q 0 124 18 136 L 26 174 Q 0 198 -26 174 Z"
          fill="#FFF2C4"
          stroke="#B58038"
          strokeWidth={2.6}
        />
        <ellipse cx={0} cy={162} rx={11} ry={15} fill="#FFFFFF" opacity={0.86} />
        <path d="M -22 136 L 0 116 L 22 136 Z" fill="#8C5E28" />
        <path d="M -12 184 L 0 202 L 12 184 Z" fill="#8C5E28" />
      </g>

      {/* Unified 1.00x Woven Sanctuary Carpet Plane */}
      <rect x={-260} y={rugTopY} width={1600} height={680} fill={`url(#qss-rug-${uid})`} />
      <line x1={-260} y1={rugTopY} x2={1340} y2={rugTopY} stroke={st.brassGold} strokeWidth={3} opacity={0.58} />

      {/* Woven sanctuary prayer carpet border & central medallion lines */}
      <path
        d={`M 210 ${floorY - 64} L 870 ${floorY - 64} L 915 ${floorY + 32} L 165 ${floorY + 32} Z`}
        fill="#1E4142"
        stroke={st.brassGold}
        strokeWidth={2.4}
        opacity={0.78}
      />
      <path
        d={`M 238 ${floorY - 48} L 842 ${floorY - 48} L 878 ${floorY + 18} L 202 ${floorY + 18} Z`}
        fill="none"
        stroke="#E8C78B"
        strokeWidth={1.4}
        opacity={0.44}
      />

      {/* Warm golden ground spill radiating from the Mushaf area */}
      <ellipse cx={430} cy={floorY - 12} rx={220 + g * 80} ry={48 + g * 18} fill={`url(#qss-book-aura-${uid})`} />
    </g>
  );
};

/* ============================================================================
 * ACT 3 — ELEVATED OBSERVATORY PARAPET UNDER UNTOUCHABLE STARLIT HEAVENS (Scene 3)
 * Pure cosmos majesty filling the upper 62% of the frame — ZERO divine figures!
 * Grounded carved basalt-stone parapet below where slanderers stand vs. hero!
 * ============================================================================ */

export const StarlitCosmosFarSky: React.FC<{
  timeSec?: number;
  indignationPeak?: number;
}> = ({ timeSec = 0, indignationPeak = 0 }) => {
  const uid = uidClean(useId());
  const p = clamp(indignationPeak, 0, 1);
  const sky = JIBRILA_PALETTES.sky;

  const stars = [
    { x: 180, y: 240, r: 2.4 },
    { x: 265, y: 315, r: 1.9 },
    { x: 350, y: 205, r: 2.8 },
    { x: 430, y: 280, r: 2.1 },
    { x: 540, y: 185, r: 3.1 },
    { x: 635, y: 260, r: 2.2 },
    { x: 740, y: 210, r: 2.9 },
    { x: 830, y: 295, r: 2.0 },
    { x: 910, y: 235, r: 2.5 },
    { x: 225, y: 425, r: 2.1 },
    { x: 390, y: 390, r: 2.5 },
    { x: 520, y: 360, r: 2.2 },
    { x: 680, y: 385, r: 2.6 },
    { x: 805, y: 430, r: 2.0 },
    { x: 310, y: 520, r: 1.8 },
    { x: 475, y: 495, r: 2.3 },
    { x: 615, y: 510, r: 2.1 },
    { x: 760, y: 535, r: 1.9 },
    { x: 255, y: 635, r: 1.7 },
    { x: 555, y: 605, r: 2.0 },
    { x: 845, y: 625, r: 1.8 },
  ];

  return (
    <g pointerEvents="none">
      <defs>
        <linearGradient id={`cs-sky-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={sky.cosmosTop} />
          <stop offset="48%" stopColor={sky.cosmosMid} />
          <stop offset="86%" stopColor={sky.cosmosHorizon} />
          <stop offset="100%" stopColor="#3B5378" />
        </linearGradient>
        {/* Serene untouchable celestial sheen high above (pure natural cosmos!) */}
        <radialGradient id={`cs-vault-${uid}`} cx="50%" cy="22%" r="48%">
          <stop offset="0%" stopColor="#FFF7DF" stopOpacity={0.32 + p * 0.22} />
          <stop offset="48%" stopColor="#8AB6E8" stopOpacity={0.16 + p * 0.12} />
          <stop offset="100%" stopColor="#0D1C37" stopOpacity={0} />
        </radialGradient>
        <linearGradient id={`cs-nebula-${uid}`} x1="15%" y1="0%" x2="85%" y2="100%">
          <stop offset="0%" stopColor="#7DA8DF" stopOpacity={0} />
          <stop offset="50%" stopColor="#B8D5F8" stopOpacity={0.14} />
          <stop offset="100%" stopColor="#7DA8DF" stopOpacity={0} />
        </linearGradient>
      </defs>

      <rect x={-260} y={-220} width={1600} height={2360} fill={`url(#cs-sky-${uid})`} />
      <circle cx={540} cy={400} r={540} fill={`url(#cs-vault-${uid})`} />

      {/* Gentle sweeping celestial band across the untouched high heavens */}
      <path
        d="M -140 540 Q 260 320 560 365 Q 840 405 1220 190 L 1220 340 Q 840 540 540 500 Q 250 465 -140 680 Z"
        fill={`url(#cs-nebula-${uid})`}
      />

      {/* Delicate high golden-ivory true-path crescent moon (ZERO dark cutout disc!) serene above mortal slander */}
      <g transform="translate(540, 325)" opacity={0.96}>
        <path
          d="M 10 -33 A 34 34 0 1 0 30 19 A 27 27 0 1 1 10 -33 Z"
          fill="#FFF7DF"
        />
      </g>

      {/* Crisp twinkling starfield */}
      {stars.map((st, idx) => {
        const tw = 0.42 + 0.58 * Math.sin(timeSec * 2.5 + idx * 1.15);
        return <circle key={idx} cx={st.x} cy={st.y} r={st.r} fill="#FFF8E6" opacity={tw} />;
      })}

      {/* Distant mountain ridge far below the observatory */}
      <path
        d="M -220 1240 Q 140 1135 460 1195 Q 810 1115 1280 1230 L 1280 1650 L -220 1650 Z"
        fill="#101A2C"
        opacity={0.92}
      />
    </g>
  );
};

export const ObservatoryParapetStage: React.FC<{
  floorY?: number;
  timeSec?: number;
}> = ({ floorY = 1528, timeSec = 0 }) => {
  const uid = uidClean(useId());
  const st = JIBRILA_PALETTES.stone;
  const parapetTopY = floorY - 196; // 1332
  const floorHorizonY = floorY - 110; // 1418
  const lanternPulse = 0.88 + 0.12 * Math.sin(timeSec * 3.1);

  return (
    <g pointerEvents="none">
      <defs>
        <linearGradient id={`ops-wall-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#323E54" />
          <stop offset="55%" stopColor={st.observatoryStone} />
          <stop offset="100%" stopColor="#141924" />
        </linearGradient>
        <linearGradient id={`ops-floor-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#2A3345" />
          <stop offset="38%" stopColor="#1B2230" />
          <stop offset="100%" stopColor="#0C1018" />
        </linearGradient>
        <radialGradient id={`ops-lantern-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFE6A2" stopOpacity={0.52 * lanternPulse} />
          <stop offset="58%" stopColor="#F09854" stopOpacity={0.18 * lanternPulse} />
          <stop offset="100%" stopColor="#F09854" stopOpacity={0} />
        </radialGradient>
      </defs>

      {/* Low Carved Stone Observatory Parapet Wall (leaves upper 68% completely open to the heavens!) */}
      <rect x={-260} y={parapetTopY} width={1600} height={floorHorizonY - parapetTopY + 8} fill={`url(#ops-wall-${uid})`} />
      {/* Sculpted bevelled stone coping ledge catching starlight */}
      <rect x={-260} y={parapetTopY - 10} width={1600} height={16} rx={3} fill="#465773" />
      <line x1={-260} y1={parapetTopY - 10} x2={1340} y2={parapetTopY - 10} stroke="#A8C4E8" strokeWidth={2.2} opacity={0.48} />

      {/* Recessed arched stone balustrade blind niches along the parapet */}
      {[210, 375, 540, 705, 870].map((nx, i) => (
        <path
          key={i}
          d={`M ${nx - 42} ${floorHorizonY} L ${nx - 42} ${parapetTopY + 38} Q ${nx} ${parapetTopY + 14} ${nx + 42} ${parapetTopY + 38} L ${nx + 42} ${floorHorizonY} Z`}
          fill="#151C28"
          stroke="#4F6382"
          strokeWidth={1.6}
          opacity={0.74}
        />
      ))}

      {/* Subtle Warm Stone Post Lantern on the RIGHT edge (beside Hero — contrasting cool slanderers on left!) */}
      <g transform={`translate(875, ${parapetTopY - 10})`}>
        <circle cx={0} cy={-38} r={118} fill={`url(#ops-lantern-${uid})`} />
        <rect x={-18} y={-8} width={36} height={14} rx={2} fill="#3F4E66" />
        <path d="M -14 -8 L -11 -48 L 11 -48 L 14 -8 Z" fill="#FFF1C2" stroke="#C58B44" strokeWidth={2.2} />
        <path d="M -17 -48 Q 0 -68 17 -48 Z" fill="#46352A" stroke="#D7A766" strokeWidth={1.8} />
      </g>

      {/* Unified 1.00x Stage-Lock Basalt Observatory Terrace Floor */}
      <rect x={-260} y={floorHorizonY} width={1600} height={680} fill={`url(#ops-floor-${uid})`} />
      <line x1={-260} y1={floorHorizonY} x2={1340} y2={floorHorizonY} stroke="#6E86A8" strokeWidth={2.4} opacity={0.46} />
      {[1465, 1528, 1598].map((ry, i) => (
        <line key={i} x1={-200} y1={ry} x2={1280} y2={ry} stroke="#506482" strokeWidth={1.5} opacity={0.22} />
      ))}
    </g>
  );
};

/* ============================================================================
 * ACT 4 — FAJR DAWN CLOISTER BALCONY OVERLOOKING MISTY VALLEY (Scene 4)
 * Intimate MCU framing: Twin pointed travertine arches opening onto rising Fajr light!
 * ============================================================================ */

export const FajrCloisterFarSky: React.FC<{
  timeSec?: number;
  dawnLift?: number;
}> = ({ timeSec = 0, dawnLift = 0 }) => {
  const uid = uidClean(useId());
  const d = clamp(dawnLift, 0, 1);
  const drift = Math.sin(timeSec * 0.35) * 14;
  const sky = JIBRILA_PALETTES.sky;

  return (
    <g pointerEvents="none">
      <defs>
        <linearGradient id={`fc-sky-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={sky.fajrTop} />
          <stop offset="48%" stopColor={sky.fajrMid} />
          <stop offset="84%" stopColor={sky.fajrHorizon} />
          <stop offset="100%" stopColor="#F9DAB0" />
        </linearGradient>
        <radialGradient id={`fc-sun-${uid}`} cx="50%" cy="58%" r="54%">
          <stop offset="0%" stopColor="#FFF7DC" stopOpacity={0.58 + d * 0.28} />
          <stop offset="52%" stopColor="#F2BA7E" stopOpacity={0.28 + d * 0.16} />
          <stop offset="100%" stopColor="#F2BA7E" stopOpacity={0} />
        </radialGradient>
      </defs>

      <rect x={-260} y={-220} width={1600} height={2360} fill={`url(#fc-sky-${uid})`} />
      <circle cx={490 + drift * 0.3} cy={960 - d * 60} r={460} fill={`url(#fc-sun-${uid})`} />

      {/* Layered gouache mountain valley ridges fading gently in morning mist */}
      <path
        d="M -200 1130 Q 120 1020 420 1085 Q 760 995 1280 1110 L 1280 1540 L -200 1540 Z"
        fill="#4A546E"
        opacity={0.55}
      />
      <path
        d="M -200 1235 Q 200 1150 560 1200 Q 900 1140 1280 1225 L 1280 1600 L -200 1600 Z"
        fill="#2D3448"
        opacity={0.72}
      />
      {/* Soft pearlescent valley mist wisps */}
      <ellipse cx={480 + drift} cy={1185} rx={360} ry={42} fill="#FCE4C4" opacity={0.26 + d * 0.14} />
    </g>
  );
};

export const FajrCloisterStage: React.FC<{
  floorY?: number;
  timeSec?: number;
}> = ({ floorY = 1525, timeSec = 0 }) => {
  const uid = uidClean(useId());
  const st = JIBRILA_PALETTES.stone;
  const floorHorizonY = floorY - 122; // 1403
  const grandBalconyCutout = `M 165 1295 L 165 655 Q 165 395 540 300 Q 915 395 915 655 L 915 1295 Z`;
  const beamAlpha = 0.22 + 0.05 * Math.sin(timeSec * 1.6);

  return (
    <g pointerEvents="none">
      <defs>
        <linearGradient id={`fcs-wall-${uid}`} x1="0%" y1="0%" x2="100%" y2="30%">
          <stop offset="0%" stopColor="#382B23" />
          <stop offset="50%" stopColor="#5C4738" />
          <stop offset="100%" stopColor="#31251E" />
        </linearGradient>
        <linearGradient id={`fcs-floor-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#6D5744" />
          <stop offset="44%" stopColor="#49392C" />
          <stop offset="100%" stopColor="#1E1712" />
        </linearGradient>
        <linearGradient id={`fcs-beam-${uid}`} x1="25%" y1="0%" x2="70%" y2="100%">
          <stop offset="0%" stopColor="#FFF5D8" stopOpacity={beamAlpha} />
          <stop offset="68%" stopColor="#F3C482" stopOpacity={beamAlpha * 0.34} />
          <stop offset="100%" stopColor="#F3C482" stopOpacity={0} />
        </linearGradient>
      </defs>

      {/* Grand Pointed Cloister Balcony Arch framing the Fajr Dawn Valley */}
      <path
        fillRule="evenodd"
        d={`M -260 -220 H 1340 V ${floorHorizonY} H -260 Z ${grandBalconyCutout}`}
        fill={`url(#fcs-wall-${uid})`}
      />
      <path d={grandBalconyCutout} fill="none" stroke="#1E1611" strokeWidth={20} />
      <path d={grandBalconyCutout} fill="none" stroke={st.brassGold} strokeWidth={3} opacity={0.74} />

      {/* Low Carved Stone Balcony Balustrade */}
      <rect x={165} y={1285} width={750} height={floorHorizonY - 1285 + 6} fill="#4A382B" />
      <rect x={156} y={1276} width={768} height={16} rx={4} fill="#9C7C5D" />
      <line x1={160} y1={1276} x2={920} y2={1276} stroke="#F5D7A4" strokeWidth={2.2} opacity={0.58} />

      {/* Subtle warm dawn beam spilling into the balcony */}
      <polygon points={`280,450 680,350 920,${floorY + 30} 180,${floorY + 30}`} fill={`url(#fcs-beam-${uid})`} />

      {/* Unified 1.00x Travertine Terrace Floor */}
      <rect x={-260} y={floorHorizonY} width={1600} height={680} fill={`url(#fcs-floor-${uid})`} />
      <line x1={-260} y1={floorHorizonY} x2={1340} y2={floorHorizonY} stroke={st.brassGold} strokeWidth={2.6} opacity={0.56} />

      {/* Grounded Carved Stone Pedestal on Left (`x=392`) anchoring the Living Balance Scales squarely inside dual safe zones! */}
      <g transform={`translate(392, ${floorY - 14})`}>
        <ellipse cx={0} cy={12} rx={76} ry={16} fill="#140D09" opacity={0.45} />
        <rect x={-56} y={-8} width={112} height={20} rx={3} fill="#5C4636" stroke="#B69068" strokeWidth={1.6} />
        <rect x={-40} y={-152} width={80} height={146} fill="#765B46" stroke="#B69068" strokeWidth={1.6} />
        <rect x={-52} y={-166} width={104} height={16} rx={3} fill="#A38262" stroke="#E8C794" strokeWidth={1.6} />
      </g>
    </g>
  );
};

/* ============================================================================
 * ACT 5 — WIDE OPEN SUNLIT DAWN PROMENADE (Scene 5: 2.5D Depth Walk + Outro!)
 * Leaves upper sky vault (`y = 20%..44%`) 100% serene & uncluttered for `SnappyStingOutro`!
 * ============================================================================ */

export const OpenDawnHorizonFarSky: React.FC<{
  timeSec?: number;
}> = ({ timeSec = 0 }) => {
  const uid = uidClean(useId());
  const drift = Math.sin(timeSec * 0.45) * 16;
  const sky = JIBRILA_PALETTES.sky;

  return (
    <g pointerEvents="none">
      <defs>
        <linearGradient id={`od-sky-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={sky.dawnTop} />
          <stop offset="44%" stopColor={sky.dawnMid} />
          <stop offset="80%" stopColor={sky.dawnHorizon} />
          <stop offset="100%" stopColor="#FFF0C8" />
        </linearGradient>
        <radialGradient id={`od-sun-${uid}`} cx="50%" cy="62%" r="48%">
          <stop offset="0%" stopColor="#FFFDF2" stopOpacity={0.85} />
          <stop offset="44%" stopColor="#FAD794" stopOpacity={0.38} />
          <stop offset="100%" stopColor="#FAD794" stopOpacity={0} />
        </radialGradient>
      </defs>

      <rect x={-260} y={-220} width={1600} height={2360} fill={`url(#od-sky-${uid})`} />
      {/* Calm golden dawn sun rising low on the horizon (`y=1180`, leaving `y=450..850` spotless for Outro!) */}
      <circle cx={540} cy={1180} r={460} fill={`url(#od-sun-${uid})`} />

      {/* Whisper-soft horizon clouds well below the Outro emblem band */}
      <g opacity={0.36}>
        <ellipse cx={260 + drift} cy={950} rx={210} ry={28} fill="#FFF5DA" />
        <ellipse cx={820 - drift * 0.8} cy={990} rx={230} ry={30} fill="#FCE6B8" />
      </g>

      {/* Distant calm sunlit hills & misty golden valley */}
      <path
        d="M -220 1315 Q 160 1235 540 1275 Q 880 1225 1300 1305 L 1300 1620 L -220 1620 Z"
        fill="#537A7F"
        opacity={0.48}
      />
      <path
        d="M -220 1378 Q 220 1320 540 1345 Q 880 1310 1300 1370 L 1300 1660 L -220 1660 Z"
        fill="#39575C"
        opacity={0.54}
      />
    </g>
  );
};

export const SunlitPromenadeStage: React.FC<{
  floorY?: number;
  timeSec?: number;
}> = ({ floorY = 1540, timeSec = 0 }) => {
  const uid = uidClean(useId());
  const st = JIBRILA_PALETTES.stone;
  const horizonY = 1368;
  const glowAlpha = 0.24 + 0.05 * Math.sin(timeSec * 1.7);

  return (
    <g pointerEvents="none">
      <defs>
        <linearGradient id={`sp-floor-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#CFAF88" />
          <stop offset="28%" stopColor="#9B7C5C" />
          <stop offset="68%" stopColor="#5F4A37" />
          <stop offset="100%" stopColor="#2A2018" />
        </linearGradient>
        <linearGradient id={`sp-pier-${uid}`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#6E543D" />
          <stop offset="50%" stopColor="#C8A883" />
          <stop offset="100%" stopColor="#5A4431" />
        </linearGradient>
        <linearGradient id={`sp-path-glow-${uid}`} x1="50%" y1="0%" x2="50%" y2="100%">
          <stop offset="0%" stopColor="#FFF7DA" stopOpacity={glowAlpha * 1.4} />
          <stop offset="65%" stopColor="#F5CC82" stopOpacity={glowAlpha * 0.45} />
          <stop offset="100%" stopColor="#F5CC82" stopOpacity={0} />
        </linearGradient>
      </defs>

      {/* Distant Sunlit Sanctuary Archway on the Horizon (`x=540`, below y=1040 so Outro zone `y=450..850` stays 100% open!) */}
      <g opacity={0.86}>
        <path
          fillRule="evenodd"
          d={`M 368 ${horizonY} L 368 1135 Q 540 1068 712 1135 L 712 ${horizonY} Z M 450 ${horizonY} L 450 1205 Q 450 1135 540 1106 Q 630 1135 630 1205 L 630 ${horizonY} Z`}
          fill="#9E8061"
        />
        <path
          d={`M 450 ${horizonY} L 450 1205 Q 450 1135 540 1106 Q 630 1135 630 1205 L 630 ${horizonY}`}
          fill="none"
          stroke="#FFF1CC"
          strokeWidth={2.8}
          opacity={0.78}
        />
      </g>

      {/* Low Symmetrical Receding Promenade Balustrade Piers framing the 2.5D depth walk */}
      {[
        { lx: 224, rx: 856, topY: 1175, w: 38 },
        { lx: 122, rx: 958, topY: 1095, w: 52 },
      ].map((pair, idx) => (
        <g key={idx}>
          <rect x={pair.lx - pair.w / 2} y={pair.topY} width={pair.w} height={horizonY - pair.topY + 42 * (idx + 1)} fill={`url(#sp-pier-${uid})`} />
          <rect x={pair.lx - pair.w / 2 - 5} y={pair.topY - 10} width={pair.w + 10} height={12} rx={2} fill={st.dawnStoneLight} />
          <rect x={pair.rx - pair.w / 2} y={pair.topY} width={pair.w} height={horizonY - pair.topY + 42 * (idx + 1)} fill={`url(#sp-pier-${uid})`} />
          <rect x={pair.rx - pair.w / 2 - 5} y={pair.topY - 10} width={pair.w + 10} height={12} rx={2} fill={st.dawnStoneLight} />
        </g>
      ))}

      {/* Unified 1.00x Sunlit Perspective Promenade Stone Floor */}
      <rect x={-260} y={horizonY} width={1600} height={740} fill={`url(#sp-floor-${uid})`} />
      <line x1={-260} y1={horizonY} x2={1340} y2={horizonY} stroke="#FFF0C6" strokeWidth={2.5} opacity={0.58} />

      {/* Warm golden dawn carpet of light leading straight from the distant arch toward the camera */}
      <polygon
        points={`455,${horizonY} 625,${horizonY} 885,${floorY + 260} 195,${floorY + 260}`}
        fill={`url(#sp-path-glow-${uid})`}
      />

      {/* Receding perspective stone promenade paving lines */}
      {[1410, 1456, 1510, 1574, 1648].map((ry, i) => (
        <line
          key={i}
          x1={-200}
          y1={ry}
          x2={1280}
          y2={ry}
          stroke="#FFE8B5"
          strokeWidth={1.6}
          opacity={0.28}
        />
      ))}
      {[330, 445, 540, 635, 750].map((sx, i) => (
        <line
          key={i}
          x1={540 + (sx - 540) * 0.45}
          y1={horizonY}
          x2={540 + (sx - 540) * 2.15}
          y2={floorY + 300}
          stroke="#4E3B2B"
          strokeWidth={1.7}
          opacity={0.24}
        />
      ))}
    </g>
  );
};

/* ============================================================================
 * SHARED 1.55x FOREGROUND DEPTH FRAMING PIERS (strictly outside x ∈ [176, 904])
 * ============================================================================ */

export const ArchitecturalForegroundPiers: React.FC<{
  tone?: 'dusk' | 'night' | 'dawn';
}> = ({ tone = 'dusk' }) => {
  const fill = tone === 'night' ? '#080C15' : tone === 'dawn' ? '#241B14' : '#17100C';
  const rim = tone === 'night' ? '#4C6488' : tone === 'dawn' ? '#CFA97A' : '#8A6748';

  return (
    <g pointerEvents="none" opacity={0.88}>
      <rect x={-80} y={-120} width={142} height={2160} fill={fill} />
      <line x1={62} y1={-120} x2={62} y2={2040} stroke={rim} strokeWidth={2.5} opacity={0.28} />
      <rect x={1018} y={-120} width={142} height={2160} fill={fill} />
      <line x1={1018} y1={-120} x2={1018} y2={2040} stroke={rim} strokeWidth={2.5} opacity={0.28} />
    </g>
  );
};
