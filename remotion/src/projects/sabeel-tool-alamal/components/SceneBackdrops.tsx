import React, { useId } from 'react';
import { TOOL_ALAMAL_PALETTES } from '../config';

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

function uidClean(raw: string): string {
  return raw.replace(/[^a-zA-Z0-9]/g, '');
}

export type MosqueTimeOfDay = 'dhuhr' | 'asrShift' | 'twilightAwe' | 'dawnClarity';

/* ============================================================================
 * ACT 1 — QUIET MOSQUE SANCTUARY NICHE (Scene 1: Heart & Hourglass Prelude)
 * Carved stone sanctuary arch with live `evenodd` sky opening + woven mosque rug
 * ============================================================================ */

export const SanctuaryNicheFarSky: React.FC<{
  timeSec?: number;
  darkness?: number;
}> = ({ timeSec = 0, darkness = 0 }) => {
  const uid = uidClean(useId());
  const d = clamp(darkness, 0, 1);
  const drift = Math.sin(timeSec * 0.45) * 16;

  return (
    <g pointerEvents="none">
      <defs>
        <linearGradient id={`sn-sky-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#0E2030" />
          <stop offset="48%" stopColor="#204355" />
          <stop offset="86%" stopColor="#B88E60" />
          <stop offset="100%" stopColor="#DFBA86" />
        </linearGradient>
        <radialGradient id={`sn-glow-${uid}`} cx="50%" cy="44%" r="48%">
          <stop offset="0%" stopColor="#FFE9B5" stopOpacity={0.54 * (1 - d * 0.72)} />
          <stop offset="55%" stopColor="#E4B16A" stopOpacity={0.2 * (1 - d * 0.7)} />
          <stop offset="100%" stopColor="#E4B16A" stopOpacity={0} />
        </radialGradient>
      </defs>

      <rect x={-260} y={-220} width={1600} height={2360} fill={`url(#sn-sky-${uid})`} />
      <circle cx={540 + drift * 0.4} cy={700} r={360} fill={`url(#sn-glow-${uid})`} />

      {/* Distant Baghdad mosque dome & slender minaret silhouette visible through the sanctuary arch */}
      <g opacity={0.58 * (1 - d * 0.35)}>
        <path
          d="M 180 1290 L 180 1160 Q 250 1070 320 1160 L 320 1290 Z"
          fill="#26323D"
        />
        <rect x={734} y={960} width={28} height={330} fill="#212C37" />
        <path d="M 730 960 Q 748 912 766 960 Z" fill="#212C37" />
        <line x1={748} y1={912} x2={748} y2={888} stroke="#D9B277" strokeWidth={2.5} opacity={0.7} />
        <path
          d="M -100 1320 Q 180 1235 540 1265 Q 840 1225 1240 1310 L 1240 1620 L -100 1620 Z"
          fill="#1B252E"
        />
      </g>

      {/* Atmospheric darkening veil when remembrance of death fades momentarily */}
      {d > 0.01 && (
        <rect
          x={-260}
          y={-220}
          width={1600}
          height={2360}
          fill="#070B14"
          opacity={d * 0.62}
        />
      )}
    </g>
  );
};

export const SanctuaryNicheStage: React.FC<{
  floorY?: number;
  timeSec?: number;
  darkness?: number;
}> = ({ floorY = 1522, timeSec = 0, darkness = 0 }) => {
  const uid = uidClean(useId());
  const d = clamp(darkness, 0, 1);
  const archCutout = 'M 232 1390 L 232 690 Q 232 455 540 358 Q 848 455 848 690 L 848 1390 Z';
  const beamAlpha = (0.22 + 0.06 * Math.sin(timeSec * 1.8)) * (1 - d * 0.72);

  return (
    <g pointerEvents="none">
      <defs>
        <linearGradient id={`sns-wall-${uid}`} x1="0%" y1="0%" x2="100%" y2="28%">
          <stop offset="0%" stopColor="#261B14" />
          <stop offset="50%" stopColor="#453325" />
          <stop offset="100%" stopColor="#2B1F16" />
        </linearGradient>
        <linearGradient id={`sns-carpet-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#1F423C" />
          <stop offset="38%" stopColor="#152E2A" />
          <stop offset="100%" stopColor="#091513" />
        </linearGradient>
        <linearGradient id={`sns-beam-${uid}`} x1="20%" y1="0%" x2="72%" y2="100%">
          <stop offset="0%" stopColor="#FFEFC2" stopOpacity={beamAlpha} />
          <stop offset="65%" stopColor="#E9B96E" stopOpacity={beamAlpha * 0.35} />
          <stop offset="100%" stopColor="#E9B96E" stopOpacity={0} />
        </linearGradient>
      </defs>

      {/* Main Stone Sanctuary Wall with genuine pointed `evenodd` arch opening */}
      <path
        fillRule="evenodd"
        d={`M -260 -220 H 1340 V ${floorY - 96} H -260 Z ${archCutout}`}
        fill={`url(#sns-wall-${uid})`}
      />

      {/* Sculpted Islamic arch bevel moulding + delicate geometric gold hairline */}
      <path d={archCutout} fill="none" stroke="#1A120D" strokeWidth={22} />
      <path d={archCutout} fill="none" stroke="#C59B69" strokeWidth={3} opacity={0.68} />
      <path
        d="M 206 1390 L 206 680 Q 206 426 540 326 Q 874 426 874 680 L 874 1390"
        fill="none"
        stroke="#8C6846"
        strokeWidth={2}
        opacity={0.44}
      />

      {/* Low stone balustrade sill beneath the sanctuary window */}
      <rect x={232} y={1342} width={616} height={54} fill="#3A2B1F" />
      <rect x={224} y={1336} width={632} height={12} rx={3} fill="#8C6846" opacity={0.78} />

      {/* Soft diagonal sanctuary light beam */}
      <polygon
        points={`280,450 640,375 880,${floorY} 190,${floorY}`}
        fill={`url(#sns-beam-${uid})`}
      />

      {/* Raised stone baseboard */}
      <rect x={-260} y={floorY - 102} width={1600} height={106} fill="#312319" />
      <line x1={-260} y1={floorY - 102} x2={1340} y2={floorY - 102} stroke="#8B6846" strokeWidth={2.5} opacity={0.55} />

      {/* Unified 1.00x Woven Mosque Sanctuary Carpet Plane */}
      <rect x={-260} y={floorY - 4} width={1600} height={640} fill={`url(#sns-carpet-${uid})`} />
      <line x1={-260} y1={floorY - 4} x2={1340} y2={floorY - 4} stroke="#D4AA6B" strokeWidth={3} opacity={0.58} />
      <line x1={-260} y1={floorY + 34} x2={1340} y2={floorY + 34} stroke="#C79D5E" strokeWidth={1.6} opacity={0.32} />

      {/* Subtle architectural darkening overlay when heart dims */}
      {d > 0.01 && (
        <rect x={-260} y={-220} width={1600} height={2360} fill="#080B14" opacity={d * 0.34} />
      )}
    </g>
  );
};

/* ============================================================================
 * ACT 2 — GRAND BAGHDAD CONGREGATIONAL MOSQUE HALL (Scenes 2, 3, 4 & Scene 6 Sky)
 * Authentic Abbasid Islamic Architecture: Ornate Mihrab (left RTL Qibla),
 * Minbar wood steps, Pointed Arched Arcade with `evenodd` Clerestory Windows,
 * Volumetric Sunbeams, Hanging Brass Lanterns, and Multi-Row Woven Saff Carpet!
 * ============================================================================ */

export const GrandMosqueFarSky: React.FC<{
  timeSec?: number;
  timeOfDay?: MosqueTimeOfDay;
  aweGlow?: number;
}> = ({ timeSec = 0, timeOfDay = 'dhuhr', aweGlow = 0 }) => {
  const uid = uidClean(useId());
  const drift = Math.sin(timeSec * 0.38) * 18;
  const s = TOOL_ALAMAL_PALETTES.sky;

  const topColor =
    timeOfDay === 'dhuhr'
      ? s.dhuhrTop
      : timeOfDay === 'asrShift'
        ? s.asrTop
        : timeOfDay === 'twilightAwe'
          ? s.twilightTop
          : s.dawnTop;

  const midColor =
    timeOfDay === 'dhuhr'
      ? s.dhuhrMid
      : timeOfDay === 'asrShift'
        ? s.asrMid
        : timeOfDay === 'twilightAwe'
          ? s.twilightMid
          : s.dawnMid;

  const horColor =
    timeOfDay === 'dhuhr'
      ? s.dhuhrHorizon
      : timeOfDay === 'asrShift'
        ? s.asrHorizon
        : timeOfDay === 'twilightAwe'
          ? s.twilightHorizon
          : s.dawnHorizon;

  const sunX =
    timeOfDay === 'dhuhr'
      ? 680
      : timeOfDay === 'asrShift'
        ? 440
        : timeOfDay === 'twilightAwe'
          ? 540
          : 540;
  const sunY =
    timeOfDay === 'dhuhr'
      ? 520
      : timeOfDay === 'asrShift'
        ? 670
        : timeOfDay === 'twilightAwe'
          ? 500
          : 610;

  return (
    <g pointerEvents="none">
      <defs>
        <linearGradient id={`gm-sky-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={topColor} />
          <stop offset="46%" stopColor={midColor} />
          <stop offset="86%" stopColor={horColor} />
          <stop offset="100%" stopColor={horColor} />
        </linearGradient>
        <radialGradient id={`gm-sun-${uid}`} cx="50%" cy="50%" r="50%">
          <stop
            offset="0%"
            stopColor={timeOfDay === 'twilightAwe' ? '#FFE6A2' : '#FFF8DF'}
            stopOpacity={timeOfDay === 'twilightAwe' ? 0.38 + aweGlow * 0.42 : 0.72}
          />
          <stop
            offset="50%"
            stopColor={timeOfDay === 'twilightAwe' ? '#8EAEE0' : '#F4C476'}
            stopOpacity={timeOfDay === 'twilightAwe' ? 0.18 + aweGlow * 0.2 : 0.3}
          />
          <stop offset="100%" stopColor="#F4C476" stopOpacity={0} />
        </radialGradient>
      </defs>

      <rect x={-260} y={-220} width={1600} height={2360} fill={`url(#gm-sky-${uid})`} />
      <circle cx={sunX + drift * 0.5} cy={sunY} r={340 + aweGlow * 120} fill={`url(#gm-sun-${uid})`} />

      {/* Twinkling stars during twilight awe or pre-dawn */}
      {(timeOfDay === 'twilightAwe' || timeOfDay === 'dawnClarity') && (
        <g opacity={timeOfDay === 'twilightAwe' ? 0.85 : 0.42}>
          {[
            { x: 260, y: 290, r: 2.2 },
            { x: 390, y: 235, r: 2.6 },
            { x: 520, y: 265, r: 2.0 },
            { x: 675, y: 245, r: 2.8 },
            { x: 795, y: 310, r: 2.1 },
            { x: 455, y: 375, r: 1.9 },
            { x: 620, y: 350, r: 2.4 },
            { x: 335, y: 430, r: 1.8 },
            { x: 750, y: 425, r: 2.0 },
          ].map((st, idx) => {
            const tw = 0.45 + 0.55 * Math.sin(timeSec * 2.4 + idx * 1.3);
            return <circle key={idx} cx={st.x} cy={st.y} r={st.r} fill="#FFF7DF" opacity={tw} />;
          })}
        </g>
      )}

      {/* Soft painted gouache clouds gliding slowly across high clerestory windows */}
      {timeOfDay !== 'twilightAwe' && (
        <g opacity={timeOfDay === 'dawnClarity' ? 0.34 : 0.4}>
          <ellipse cx={380 + drift} cy={470} rx={210} ry={34} fill="#FFF0CB" />
          <ellipse cx={740 - drift * 0.8} cy={565} rx={230} ry={38} fill="#F5D399" />
          <ellipse cx={540 + drift * 0.5} cy={385} rx={165} ry={26} fill="#FFF5DA" opacity={0.65} />
        </g>
      )}

      {/* Distant sunlit courtyard dome silhouette seen through upper windows */}
      <path
        d="M -120 1120 Q 160 1045 420 1075 Q 720 1020 1220 1105 L 1220 1560 L -120 1560 Z"
        fill={timeOfDay === 'twilightAwe' ? '#111F35' : '#4E4B45'}
        opacity={0.42}
      />
    </g>
  );
};

export const GrandMosqueHallStage: React.FC<{
  floorY?: number;
  timeSec?: number;
  timeOfDay?: MosqueTimeOfDay;
  /** Subtle sunbeam boost during key beats */
  sunbeamIntensity?: number;
}> = ({ floorY = 1522, timeSec = 0, timeOfDay = 'dhuhr', sunbeamIntensity = 1 }) => {
  const uid = uidClean(useId());
  const m = TOOL_ALAMAL_PALETTES.mosque;

  const isTwilight = timeOfDay === 'twilightAwe';
  const isAsr = timeOfDay === 'asrShift';

  // Three high pointed Islamic clerestory window cutouts revealing live 0.32x Baghdad sky
  const win1 = 'M 432 820 L 432 560 Q 432 465 502 422 Q 572 465 572 560 L 572 820 Z';
  const win2 = 'M 632 820 L 632 560 Q 632 465 702 422 Q 772 465 772 560 L 772 820 Z';
  const win3 = 'M 832 820 L 832 560 Q 832 465 902 422 Q 972 465 972 560 L 972 820 Z';

  // Decorative top rosette oculus above the Mihrab (Qibla wall left)
  const oculusCutout = 'M 275 430 m -48 0 a 48 48 0 1 0 96 0 a 48 48 0 1 0 -96 0';

  const wallTop = isTwilight ? '#141B29' : isAsr ? '#473324' : '#5E442F';
  const wallMid = isTwilight ? '#1D273A' : isAsr ? '#634631' : '#7C5B40';
  const wallBot = isTwilight ? '#121824' : isAsr ? '#3B291C' : '#4E3827';

  const carpetTop = isTwilight ? '#12292D' : '#1E433C';
  const carpetMid = isTwilight ? '#0D1E22' : '#16332D';
  const carpetBot = isTwilight ? '#061013' : '#0A1916';

  const sunAlpha =
    (isTwilight ? 0.08 : isAsr ? 0.24 : 0.28) *
    sunbeamIntensity *
    (0.92 + 0.08 * Math.sin(timeSec * 1.4));
  const beamColor = isTwilight ? '#9EC0EE' : isAsr ? '#FFCA80' : '#FFF1C4';
  const beamSlantX = isAsr ? -195 : -130;

  // Floor horizon of the hall: back wall meets woven mosque carpet at y = 1388 so Row 2 (y=1476) & Row 1 (y=1522) sit organically ON the carpet!
  const carpetTopY = floorY - 134; // 1388

  return (
    <g pointerEvents="none">
      <defs>
        <linearGradient id={`gmh-wall-${uid}`} x1="0%" y1="0%" x2="100%" y2="35%">
          <stop offset="0%" stopColor={wallBot} />
          <stop offset="48%" stopColor={wallMid} />
          <stop offset="100%" stopColor={wallTop} />
        </linearGradient>
        <linearGradient id={`gmh-mihrab-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={isTwilight ? '#0D2129' : '#163632'} />
          <stop offset="55%" stopColor={isTwilight ? '#142F39' : '#24524B'} />
          <stop offset="100%" stopColor={isTwilight ? '#09161C' : '#112926'} />
        </linearGradient>
        <radialGradient id={`gmh-mihrab-lamp-${uid}`} cx="50%" cy="38%" r="54%">
          <stop offset="0%" stopColor="#FFF4CC" stopOpacity={isTwilight ? 0.62 : 0.45} />
          <stop offset="45%" stopColor="#F2BE68" stopOpacity={isTwilight ? 0.28 : 0.18} />
          <stop offset="100%" stopColor="#F2BE68" stopOpacity={0} />
        </radialGradient>
        <linearGradient id={`gmh-carpet-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={carpetTop} />
          <stop offset="42%" stopColor={carpetMid} />
          <stop offset="100%" stopColor={carpetBot} />
        </linearGradient>
        <linearGradient id={`gmh-col-${uid}`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor={isTwilight ? '#1A2333' : '#4C3625'} />
          <stop offset="42%" stopColor={isTwilight ? '#354359' : '#A9815A'} />
          <stop offset="100%" stopColor={isTwilight ? '#141B27' : '#3C2A1C'} />
        </linearGradient>
        <linearGradient id={`gmh-beam-${uid}`} x1="0%" y1="0%" x2="40%" y2="100%">
          <stop offset="0%" stopColor={beamColor} stopOpacity={sunAlpha} />
          <stop offset="68%" stopColor={beamColor} stopOpacity={sunAlpha * 0.32} />
          <stop offset="100%" stopColor={beamColor} stopOpacity={0} />
        </linearGradient>
      </defs>

      {/* 1. Upper Sanctuary Vault & Back Wall with genuine `evenodd` Clerestory Windows */}
      <path
        fillRule="evenodd"
        d={`M -260 -220 H 1340 V ${carpetTopY} H -260 Z ${win1} ${win2} ${win3} ${oculusCutout}`}
        fill={`url(#gmh-wall-${uid})`}
      />

      {/* Subtle architectural stonework horizontal courses & grand decorative cornice band */}
      {[290, 385, 865, 912].map((cy, idx) => (
        <line
          key={idx}
          x1={-200}
          y1={cy}
          x2={1280}
          y2={cy}
          stroke={isTwilight ? '#3B4F6B' : '#B99065'}
          strokeWidth={idx === 2 ? 3.5 : 1.8}
          opacity={idx === 2 ? 0.52 : 0.28}
        />
      ))}

      {/* Ornate decorative frieze band running below the clerestory windows (pure geometric pattern, zero text) */}
      <rect
        x={380}
        y={868}
        width={880}
        height={42}
        fill={isTwilight ? '#122234' : '#2E4640'}
        opacity={0.78}
      />
      {Array.from({ length: 14 }).map((_, i) => {
        const dx = 408 + i * 56;
        return (
          <polygon
            key={i}
            points={`${dx},876 ${dx + 14},889 ${dx},902 ${dx - 14},889`}
            fill="none"
            stroke={m.mihrabGold}
            strokeWidth={1.8}
            opacity={isTwilight ? 0.42 : 0.56}
          />
        );
      })}

      {/* 2. Carved Pointed Window Frames & Delicate Lattice Mullions (zero clutter) */}
      {[win1, win2, win3].map((wPath, idx) => {
        const cx = 502 + idx * 200;
        return (
          <g key={idx}>
            <path d={wPath} fill="none" stroke={isTwilight ? '#101622' : '#2C1E14'} strokeWidth={10} />
            <path d={wPath} fill="none" stroke={isTwilight ? '#5B708D' : '#C9A174'} strokeWidth={2.4} opacity={0.7} />
            {/* Slender Islamic arched window muntin ribs */}
            <line x1={cx} y1={432} x2={cx} y2={820} stroke={isTwilight ? '#243146' : '#3E2C1E'} strokeWidth={3.5} opacity={0.68} />
            <line x1={cx - 68} y1={635} x2={cx + 68} y2={635} stroke={isTwilight ? '#243146' : '#3E2C1E'} strokeWidth={3} opacity={0.62} />
            <circle cx={cx} cy={532} r={22} fill="none" stroke={isTwilight ? '#4E6583' : '#B78F63'} strokeWidth={2.2} opacity={0.58} />
          </g>
        );
      })}

      {/* Oculus rosette trim above the Mihrab */}
      <circle cx={275} cy={430} r={50} fill="none" stroke={m.mihrabGold} strokeWidth={4} opacity={0.64} />
      <circle cx={275} cy={430} r={26} fill="none" stroke={m.mihrabGold} strokeWidth={2} opacity={0.48} />

      {/* 3. Lower Pointed Sanctuary Arcade Bays (Architectural Depth behind Congregation Rows) */}
      {[420, 620, 820, 1020].map((colX, idx) => (
        <g key={idx}>
          {/* Recessed dark sanctuary aisle bay between columns */}
          {idx < 3 && (
            <path
              d={`M ${colX + 26} ${carpetTopY} L ${colX + 26} 1065 Q ${colX + 26} 968 ${colX + 100} 934 Q ${colX + 174} 968 ${colX + 174} 1065 L ${colX + 174} ${carpetTopY} Z`}
              fill={isTwilight ? '#0B111C' : '#261A12'}
              opacity={0.76}
            />
          )}
          {/* Inner bay arch accent */}
          {idx < 3 && (
            <path
              d={`M ${colX + 26} ${carpetTopY} L ${colX + 26} 1065 Q ${colX + 26} 968 ${colX + 100} 934 Q ${colX + 174} 968 ${colX + 174} 1065 L ${colX + 174} ${carpetTopY}`}
              fill="none"
              stroke={isTwilight ? '#495D7A' : '#B88D60'}
              strokeWidth={2.5}
              opacity={0.55}
            />
          )}
          {/* Grounded Marble/Sandstone Arcade Column */}
          <rect x={colX - 20} y={965} width={40} height={carpetTopY - 965} fill={`url(#gmh-col-${uid})`} />
          {/* Sculpted Muqarnas Capital */}
          <path
            d={`M ${colX - 30} 942 H ${colX + 30} L ${colX + 22} 968 H ${colX - 22} Z`}
            fill={isTwilight ? '#394962' : '#A9815A'}
          />
          <rect x={colX - 32} y={934} width={64} height={9} rx={2} fill={isTwilight ? '#4F6482' : '#CFA87B'} />
          {/* Grounded Column Base */}
          <rect x={colX - 26} y={carpetTopY - 22} width={52} height={22} rx={3} fill={isTwilight ? '#253145' : '#6A4D35'} />
        </g>
      ))}

      {/* 4. THE GRAND SCULPTED MIHRAB (المحراب — Left Qibla Wall, RTL Direction!) */}
      <g>
        {/* Outer Rectangular Carved Frame (Pishtaqa) */}
        <rect
          x={172}
          y={558}
          width={206}
          height={carpetTopY - 558}
          fill={isTwilight ? '#172335' : '#4C3625'}
          stroke={m.mihrabGold}
          strokeWidth={3.2}
          opacity={0.96}
        />
        <rect
          x={186}
          y={572}
          width={178}
          height={carpetTopY - 572}
          fill="none"
          stroke={isTwilight ? '#3C5873' : '#9B7550'}
          strokeWidth={2}
          opacity={0.72}
        />

        {/* Deep Pointed Recessed Mihrab Niche */}
        <path
          d={`M 200 ${carpetTopY} L 200 780 Q 200 638 275 596 Q 350 638 350 780 L 350 ${carpetTopY} Z`}
          fill={`url(#gmh-mihrab-${uid})`}
        />
        {/* Stepped Muqarnas Concentric Hood Tiers inside the Mihrab */}
        <path
          d="M 218 825 L 218 784 Q 218 672 275 636 Q 332 672 332 784 L 332 825"
          fill="none"
          stroke={m.mihrabGold}
          strokeWidth={2.8}
          opacity={0.78}
        />
        <path
          d="M 234 835 L 234 790 Q 234 702 275 672 Q 316 702 316 790 L 316 835"
          fill="none"
          stroke="#A8D4C8"
          strokeWidth={1.8}
          opacity={0.44}
        />

        {/* Subtle Ceramic Tile Niche Ribs */}
        {[235, 275, 315].map((rx, i) => (
          <line
            key={i}
            x1={rx}
            y1={790}
            x2={rx}
            y2={carpetTopY}
            stroke="#599187"
            strokeWidth={1.6}
            opacity={0.28}
          />
        ))}

        {/* Warm Hanging Mihrab Sanctuary Lamp (مشكاة المحراب) */}
        <circle cx={275} cy={765} r={108} fill={`url(#gmh-mihrab-lamp-${uid})`} />
        <line x1={275} y1={598} x2={275} y2={730} stroke={m.brassLight} strokeWidth={2.2} opacity={0.8} />
        <path
          d="M 263 730 Q 275 724 287 730 L 292 758 Q 275 776 258 758 Z"
          fill="#FFF2C2"
          stroke={m.brassMid}
          strokeWidth={2.4}
        />
        <ellipse cx={275} cy={748} rx={9} ry={12} fill="#FFFFFF" opacity={0.86} />

        {/* Engaged Marble Colonnettes flanking the Mihrab */}
        <rect x={191} y={778} width={16} height={carpetTopY - 778} fill={`url(#gmh-col-${uid})`} />
        <rect x={343} y={778} width={16} height={carpetTopY - 778} fill={`url(#gmh-col-${uid})`} />
        <path
          d={`M 200 ${carpetTopY} L 200 780 Q 200 638 275 596 Q 350 638 350 780 L 350 ${carpetTopY}`}
          fill="none"
          stroke={m.mihrabGold}
          strokeWidth={3.5}
          opacity={0.85}
        />
      </g>

      {/* 5. Sculpted Wooden Minbar Steps Edge on Far Left (Authentic Mosque Pulpit Silhouette!) */}
      <g opacity={0.92}>
        <path
          d={`M 48 ${carpetTopY} L 48 930 L 154 930 L 154 ${carpetTopY} Z`}
          fill={isTwilight ? '#1B1618' : m.minbarWood}
          stroke={isTwilight ? '#4A3B36' : m.minbarHighlight}
          strokeWidth={2.5}
        />
        {/* Carved wooden balustrade & stepped railing */}
        <path
          d={`M 48 995 L 154 1140 L 154 ${carpetTopY} L 48 ${carpetTopY} Z`}
          fill={isTwilight ? '#141012' : '#3C2516'}
          opacity={0.78}
        />
        {[1060, 1135, 1210, 1285].map((sy, i) => (
          <line
            key={i}
            x1={60}
            y1={sy}
            x2={144}
            y2={sy}
            stroke={isTwilight ? '#4F4038' : '#966844'}
            strokeWidth={2.2}
            opacity={0.52}
          />
        ))}
        {/* Pointed Minbar Canopy Finial */}
        <path
          d="M 52 930 Q 100 845 150 930 Z"
          fill={isTwilight ? '#231D20' : '#654229'}
          stroke={m.mihrabGold}
          strokeWidth={2}
          opacity={0.8}
        />
      </g>

      {/* 6. Unified 1.00x Stage-Lock Woven Mosque Prayer Carpet (`سجاد صفوف المسجد`) */}
      <rect x={-260} y={carpetTopY} width={1600} height={740} fill={`url(#gmh-carpet-${uid})`} />

      {/* Warm brass-gold carpet skirting border against Qibla & arcade walls */}
      <line x1={-260} y1={carpetTopY} x2={1340} y2={carpetTopY} stroke={m.carpetStripeGold} strokeWidth={3.5} opacity={0.62} />

      {/* Authentic Mosque Saff Alignment Stripes (`خطوط استقامة صفوف المصلّين`) */}
      {[1432, 1482, 1536, 1598].map((rowY, i) => (
        <g key={i}>
          <line
            x1={-200}
            y1={rowY}
            x2={1280}
            y2={rowY}
            stroke={m.carpetStripeGold}
            strokeWidth={i === 2 ? 2.6 : 1.8}
            opacity={isTwilight ? 0.24 : 0.42}
          />
          {/* Subtle woven prayer-space arches repeating along each row */}
          {[470, 585, 700, 815, 930].map((px, j) => (
            <path
              key={j}
              d={`M ${px} ${rowY - 2} Q ${px - 22} ${rowY - 12} ${px} ${rowY - 22}`}
              fill="none"
              stroke={m.carpetStripeGold}
              strokeWidth={1.3}
              opacity={isTwilight ? 0.14 : 0.24}
            />
          ))}
        </g>
      ))}

      {/* Imam's Dedicated Arched Mihrab Prayer Rug (سجادة الإمام أمام المحراب — يساراً) */}
      <g>
        <path
          d={`M 218 ${floorY - 46} L 378 ${floorY - 46} L 408 ${floorY + 34} L 186 ${floorY + 34} Z`}
          fill={isTwilight ? '#1B3A42' : '#285A50'}
          stroke={m.carpetStripeGold}
          strokeWidth={2.5}
          opacity={0.86}
        />
        <path
          d={`M 238 ${floorY - 34} L 364 ${floorY - 34} L 386 ${floorY + 22} L 210 ${floorY + 22} Z`}
          fill="none"
          stroke="#F0CC8E"
          strokeWidth={1.5}
          opacity={0.55}
        />
      </g>

      {/* 7. Diagonal Volumetric Sunbeams pouring from the Clerestory Arched Windows onto the Saff! */}
      {[502, 702, 902].map((wx, i) => (
        <polygon
          key={i}
          points={`${wx - 58},485 ${wx + 58},485 ${wx + 125 + beamSlantX},${floorY + 60} ${wx - 95 + beamSlantX},${floorY + 60}`}
          fill={`url(#gmh-beam-${uid})`}
        />
      ))}
    </g>
  );
};

/* ============================================================================
 * ACT 2B — SYMMETRICAL CENTRAL MIHRAB FACING DAWN HALL (Scene 6: 2.5D Depth Prayer)
 * Leaves upper sky vault (`y = 24%..44%`) serene & luminous for `SnappyStingOutro`!
 * ============================================================================ */

export const MosqueMihrabFacingStage: React.FC<{
  floorY?: number;
  timeSec?: number;
}> = ({ floorY = 1525, timeSec = 0 }) => {
  const uid = uidClean(useId());
  const m = TOOL_ALAMAL_PALETTES.mosque;
  const carpetTopY = floorY - 122; // 1403
  const grandDomeCutout = 'M 188 1240 L 188 640 Q 188 300 540 205 Q 892 300 892 640 L 892 1240 Z';
  const beamAlpha = 0.24 + 0.06 * Math.sin(timeSec * 1.5);

  return (
    <g pointerEvents="none">
      <defs>
        <linearGradient id={`mmf-wall-${uid}`} x1="0%" y1="0%" x2="100%" y2="25%">
          <stop offset="0%" stopColor="#3B2B1E" />
          <stop offset="50%" stopColor="#614732" />
          <stop offset="100%" stopColor="#3B2B1E" />
        </linearGradient>
        <linearGradient id={`mmf-carpet-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#214A42" />
          <stop offset="46%" stopColor="#16332D" />
          <stop offset="100%" stopColor="#091714" />
        </linearGradient>
        <linearGradient id={`mmf-mihrab-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#193F3A" />
          <stop offset="60%" stopColor="#275B53" />
          <stop offset="100%" stopColor="#122B27" />
        </linearGradient>
        <linearGradient id={`mmf-beam-${uid}`} x1="50%" y1="0%" x2="50%" y2="100%">
          <stop offset="0%" stopColor="#FFF5D4" stopOpacity={beamAlpha} />
          <stop offset="65%" stopColor="#F5C97B" stopOpacity={beamAlpha * 0.36} />
          <stop offset="100%" stopColor="#F5C97B" stopOpacity={0} />
        </linearGradient>
      </defs>

      {/* Grand Symmetrical Sanctuary Arch framing wide tranquil Dawn Sky (`y=24%..44%` completely clear!) */}
      <path
        fillRule="evenodd"
        d={`M -260 -220 H 1340 V ${carpetTopY} H -260 Z ${grandDomeCutout}`}
        fill={`url(#mmf-wall-${uid})`}
      />
      <path d={grandDomeCutout} fill="none" stroke="#241911" strokeWidth={22} />
      <path d={grandDomeCutout} fill="none" stroke={m.mihrabGold} strokeWidth={3.2} opacity={0.76} />

      {/* Low Qibla Wall Screen rising gracefully in lower third (below y=1040, never invading Outro space!) */}
      <rect x={188} y={1085} width={704} height={carpetTopY - 1085} fill="#4D3726" opacity={0.94} />
      <line x1={188} y1={1085} x2={892} y2={1085} stroke={m.mihrabGold} strokeWidth={3} opacity={0.72} />

      {/* Symmetrical Central Mihrab Niche centered at x = 540 */}
      <path
        d={`M 455 ${carpetTopY} L 455 1175 Q 455 1045 540 998 Q 625 1045 625 1175 L 625 ${carpetTopY} Z`}
        fill={`url(#mmf-mihrab-${uid})`}
        stroke={m.mihrabGold}
        strokeWidth={3.6}
      />
      <path
        d={`M 476 ${carpetTopY} L 476 1185 Q 476 1085 540 1048 Q 604 1085 604 1185 L 604 ${carpetTopY}`}
        fill="none"
        stroke="#F6D89E"
        strokeWidth={2}
        opacity={0.55}
      />
      {/* Gentle central sanctuary lamp inside Mihrab */}
      <line x1={540} y1={1004} x2={540} y2={1112} stroke={m.brassLight} strokeWidth={2} opacity={0.8} />
      <path d="M 529 1112 L 551 1112 L 555 1136 Q 540 1150 525 1136 Z" fill="#FFF3C9" stroke={m.brassMid} strokeWidth={2} />

      {/* Flanking low pointed blind arches along the Qibla wall */}
      {[295, 785].map((ax, i) => (
        <path
          key={i}
          d={`M ${ax - 62} ${carpetTopY} L ${ax - 62} 1205 Q ${ax - 62} 1135 ${ax} 1108 Q ${ax + 62} 1135 ${ax + 62} 1205 L ${ax + 62} ${carpetTopY} Z`}
          fill="#35251A"
          stroke={m.stoneLight}
          strokeWidth={2.2}
          opacity={0.75}
        />
      ))}

      {/* Soft Dawn Shaft descending down the central nave onto the Imam and Saff rows */}
      <polygon
        points={`340,260 740,260 920,${floorY + 60} 160,${floorY + 60}`}
        fill={`url(#mmf-beam-${uid})`}
      />

      {/* Unified 1.00x Converging Mosque Carpet Plane */}
      <rect x={-260} y={carpetTopY} width={1600} height={680} fill={`url(#mmf-carpet-${uid})`} />
      <line x1={-260} y1={carpetTopY} x2={1340} y2={carpetTopY} stroke={m.carpetStripeGold} strokeWidth={3} opacity={0.62} />

      {/* Horizontal Saff Prayer Lines receding cleanly into perspective */}
      {[1438, 1482, 1532, 1588].map((ry, i) => (
        <line
          key={i}
          x1={-160}
          y1={ry}
          x2={1240}
          y2={ry}
          stroke={m.carpetStripeGold}
          strokeWidth={i === 1 || i === 2 ? 2.4 : 1.6}
          opacity={0.44}
        />
      ))}

      {/* Subtle perspective prayer-mat guide seams converging toward the central Mihrab */}
      {[220, 380, 540, 700, 860].map((sx, i) => (
        <line
          key={i}
          x1={540 + (sx - 540) * 0.72}
          y1={carpetTopY}
          x2={540 + (sx - 540) * 1.48}
          y2={floorY + 260}
          stroke={m.carpetStripeGold}
          strokeWidth={1.6}
          opacity={0.22}
        />
      ))}
    </g>
  );
};

/* ============================================================================
 * ACT 3 — CANDLELIT SCHOLAR ALCOVE AT NIGHT (Scene 5: Single Exhaled Breath Parable)
 * ============================================================================ */

export const ScholarAlcoveFarSky: React.FC<{
  timeSec?: number;
}> = ({ timeSec = 0 }) => {
  const uid = uidClean(useId());

  return (
    <g pointerEvents="none">
      <defs>
        <linearGradient id={`sa-sky-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#050B16" />
          <stop offset="55%" stopColor="#0E1C33" />
          <stop offset="100%" stopColor="#1D3252" />
        </linearGradient>
      </defs>
      <rect x={-260} y={-220} width={1600} height={2360} fill={`url(#sa-sky-${uid})`} />

      {/* Delicate crescent moon & quiet stars visible outside the scholar's arched lattice window */}
      <g transform="translate(360, 500)" opacity={0.86}>
        <circle cx={0} cy={0} r={28} fill="#FFF2CC" />
        <circle cx={11} cy={-6} r={25} fill="#0A1529" />
      </g>
      {[
        { x: 280, y: 450, r: 2.1 },
        { x: 420, y: 445, r: 2.4 },
        { x: 310, y: 585, r: 1.8 },
        { x: 455, y: 560, r: 2.0 },
        { x: 390, y: 650, r: 1.9 },
      ].map((st, idx) => (
        <circle
          key={idx}
          cx={st.x}
          cy={st.y}
          r={st.r}
          fill="#FFF8E2"
          opacity={0.45 + 0.5 * Math.sin(timeSec * 2.1 + idx * 1.4)}
        />
      ))}
    </g>
  );
};

export const ScholarAlcoveStage: React.FC<{
  floorY?: number;
  timeSec?: number;
}> = ({ floorY = 1522, timeSec = 0 }) => {
  const uid = uidClean(useId());
  const windowCutout = 'M 250 865 L 250 545 Q 250 432 375 378 Q 500 432 500 545 L 500 865 Z';
  const flameFlicker = 0.88 + 0.12 * Math.sin(timeSec * 7.5);
  const floorHorizonY = floorY - 110;

  return (
    <g pointerEvents="none">
      <defs>
        <linearGradient id={`sas-wall-${uid}`} x1="0%" y1="0%" x2="100%" y2="30%">
          <stop offset="0%" stopColor="#121824" />
          <stop offset="56%" stopColor="#1E2534" />
          <stop offset="100%" stopColor="#151924" />
        </linearGradient>
        <radialGradient id={`sas-lamp-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFE9AE" stopOpacity={0.58 * flameFlicker} />
          <stop offset="48%" stopColor="#DF9B4C" stopOpacity={0.22 * flameFlicker} />
          <stop offset="100%" stopColor="#DF9B4C" stopOpacity={0} />
        </radialGradient>
        <linearGradient id={`sas-flr-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#26211F" />
          <stop offset="44%" stopColor="#171414" />
          <stop offset="100%" stopColor="#090809" />
        </linearGradient>
      </defs>

      {/* Intimate Stone Sanctuary Alcove Wall with live `evenodd` pointed window on left */}
      <path
        fillRule="evenodd"
        d={`M -260 -220 H 1340 V ${floorHorizonY} H -260 Z ${windowCutout}`}
        fill={`url(#sas-wall-${uid})`}
      />
      <path d={windowCutout} fill="none" stroke="#0C1018" strokeWidth={16} />
      <path d={windowCutout} fill="none" stroke="#6E829E" strokeWidth={2.5} opacity={0.56} />

      {/* Delicate Mashrabiya Geometric Window Frame Bars */}
      <line x1={375} y1={385} x2={375} y2={865} stroke="#172030" strokeWidth={4} opacity={0.8} />
      <line x1={250} y1={655} x2={500} y2={655} stroke="#172030" strokeWidth={3.5} opacity={0.78} />
      <line x1={250} y1={760} x2={500} y2={760} stroke="#172030" strokeWidth={3} opacity={0.72} />

      {/* Carved Wall Book-Niche & Warm Brass Oil Lamp positioned high-right (clear of Scholar's emotion crown!) */}
      <path
        d="M 738 806 L 738 625 Q 738 558 814 530 Q 890 558 890 625 L 890 806 Z"
        fill="#131620"
        stroke="#8C6D4D"
        strokeWidth={2.4}
        opacity={0.92}
      />
      {/* Warm brass lamp glow bathing the Elder Scholar from upper-right */}
      <circle cx={814} cy={725} r={245} fill={`url(#sas-lamp-${uid})`} />
      {/* Sculpted brass oil lamp resting cleanly on the elevated alcove stone shelf */}
      <rect x={730} y={800} width={168} height={13} rx={3} fill="#5C4430" />
      <path d="M 788 800 Q 814 790 840 800 L 832 778 Q 814 770 796 778 Z" fill="#C99449" />
      <ellipse cx={814} cy={761} rx={7.5} ry={15 * flameFlicker} fill="#FFF3C4" />
      <ellipse cx={814} cy={763} rx={3.8} ry={8.5 * flameFlicker} fill="#FFFFFF" />

      {/* Unified 1.00x Quiet Stone & Woven Rug Floor */}
      <rect x={-260} y={floorHorizonY} width={1600} height={700} fill={`url(#sas-flr-${uid})`} />
      <line x1={-260} y1={floorHorizonY} x2={1340} y2={floorHorizonY} stroke="#6E5A46" strokeWidth={2.5} opacity={0.48} />

      {/* Deep teal-burgundy quiet sitting rug beneath the Scholar & Seeker */}
      <path
        d={`M 200 ${floorY - 38} L 880 ${floorY - 38} L 930 ${floorY + 34} L 150 ${floorY + 34} Z`}
        fill="#162B2B"
        stroke="#9A7C52"
        strokeWidth={2}
        opacity={0.78}
      />
    </g>
  );
};

/* ============================================================================
 * FOREGROUND PARALLAX FRAMING COLUMNS (`1.55x` — strictly outside `x ∈ [176, 904]`)
 * ============================================================================ */

export const MosqueForegroundColumns: React.FC<{
  dark?: boolean;
}> = ({ dark = false }) => {
  const uid = uidClean(useId());
  const c1 = dark ? '#080C14' : '#1E140E';
  const c2 = dark ? '#162033' : '#3B281B';

  return (
    <g pointerEvents="none">
      <defs>
        <linearGradient id={`mfc-l-${uid}`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor={c1} stopOpacity={0.94} />
          <stop offset="72%" stopColor={c2} stopOpacity={0.55} />
          <stop offset="100%" stopColor={c2} stopOpacity={0} />
        </linearGradient>
        <linearGradient id={`mfc-r-${uid}`} x1="100%" y1="0%" x2="0%" y2="0%">
          <stop offset="0%" stopColor={c1} stopOpacity={0.94} />
          <stop offset="72%" stopColor={c2} stopOpacity={0.55} />
          <stop offset="100%" stopColor={c2} stopOpacity={0} />
        </linearGradient>
      </defs>

      {/* Soft framing stone piers well outside x ∈ [176, 904] */}
      <rect x={-90} y={-80} width={196} height={2080} fill={`url(#mfc-l-${uid})`} />
      <rect x={974} y={-80} width={196} height={2080} fill={`url(#mfc-r-${uid})`} />
      {/* Subtle vaulted arch spandrel shadow at very top edge */}
      <path
        d="M -90 -60 H 1170 V 185 Q 540 95 -90 185 Z"
        fill={c1}
        opacity={0.62}
      />
    </g>
  );
};
