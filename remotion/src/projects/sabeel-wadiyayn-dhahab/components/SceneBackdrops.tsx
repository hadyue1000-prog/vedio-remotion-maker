import React, { useId } from 'react';
import { PropGroundShadow } from '../../../shared';

function uidClean(raw: string): string {
  return raw.replace(/[^a-zA-Z0-9]/g, '');
}

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

/* ============================================================================
 * SHARED CINEMATIC FOREGROUND FRAMING PIERS (1.55x Depth — Strictly Outside x ∈ [176, 904])
 * ============================================================================ */

export const CanyonForegroundFrame: React.FC<{
  color?: string;
  accentColor?: string;
}> = ({ color = '#0D0908', accentColor = '#E6B85C' }) => (
  <g pointerEvents="none">
    <rect x={-96} y={-90} width={156} height={2100} fill={color} opacity={0.94} />
    <rect x={1020} y={-90} width={156} height={2100} fill={color} opacity={0.94} />
    <line x1={60} y1={-40} x2={60} y2={1960} stroke={accentColor} strokeWidth={1.6} opacity={0.18} />
    <line x1={1020} y1={-40} x2={1020} y2={1960} stroke={accentColor} strokeWidth={1.6} opacity={0.18} />
  </g>
);

/* ============================================================================
 * SCENE 1 — ENDLESS GOLDEN MIRAGE CAUSEWAY & DISTANT EMERALD HEREAFTER ARCH
 * ============================================================================ */

export const MirageDuskSky: React.FC<{ timeSec: number }> = ({ timeSec }) => {
  const uid = uidClean(useId());
  const shimmer = 0.85 + 0.15 * Math.sin(timeSec * 3.1);

  return (
    <g>
      <defs>
        <linearGradient id={`wd-s1sky-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#120E1E" />
          <stop offset="36%" stopColor="#2A1D36" />
          <stop offset="68%" stopColor="#85492B" />
          <stop offset="100%" stopColor="#E6AA54" />
        </linearGradient>
        <radialGradient id={`wd-s1sun-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFF5C4" stopOpacity="0.95" />
          <stop offset="36%" stopColor="#F5BA4B" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#F5BA4B" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`wd-s1haze-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FFE196" stopOpacity="0" />
          <stop offset="100%" stopColor="#F5BA5C" stopOpacity="0.34" />
        </linearGradient>
      </defs>
      <rect x={-180} y={-120} width={1440} height={2160} fill={`url(#wd-s1sky-${uid})`} />

      {/* Low desert mirage sun pulling the gaze left (RTL horizon) */}
      <circle cx={290} cy={980} r={260} fill={`url(#wd-s1sun-${uid})`} opacity={shimmer} />
      <circle cx={290} cy={980} r={58} fill="#FFF7D6" opacity={0.86} />

      {/* Distant faceted desert mesa silhouette */}
      <path
        d="M -160 1190 L 60 1070 L 220 1110 L 420 1015 L 620 1095 L 860 1020 L 1240 1140 L 1240 1480 L -160 1480 Z"
        fill="#3B242B"
        opacity={0.74}
      />
      {/* Warm sunlit rim on far ridges */}
      <path
        d="M 60 1070 L 220 1110 L 420 1015 L 620 1095"
        fill="none"
        stroke="#FFCC75"
        strokeWidth={2.5}
        opacity={0.42}
      />
      {/* Atmospheric desert haze belt */}
      <rect x={-180} y={1020} width={1440} height={360} fill={`url(#wd-s1haze-${uid})`} />
    </g>
  );
};

export const MirageCausewayStage: React.FC<{
  floorY: number;
  timeSec: number;
  hereafterFade: number; // 0..1 gentle glow of the quiet Hereafter arch in upper right
}> = ({ floorY, timeSec, hereafterFade }) => {
  const uid = uidClean(useId());
  const hf = clamp(hereafterFade, 0, 1);

  return (
    <g>
      <defs>
        <linearGradient id={`wd-s1flr-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#563628" />
          <stop offset="35%" stopColor="#35201B" />
          <stop offset="100%" stopColor="#150D0D" />
        </linearGradient>
        <linearGradient id={`wd-s1road-${uid}`} x1="100%" y1="0%" x2="0%" y2="0%">
          <stop offset="0%" stopColor="#462C22" />
          <stop offset="55%" stopColor="#6D452B" />
          <stop offset="100%" stopColor="#C98A3A" />
        </linearGradient>
        <radialGradient id={`wd-s1em-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#94F2D5" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#1D5E52" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Quiet distant Emerald Sanctuary Arch (The Hereafter — waiting patiently on the upper right!) */}
      <g transform="translate(790, 910)" opacity={0.35 + hf * 0.6}>
        <circle cx={0} cy={-30} r={145} fill={`url(#wd-s1em-${uid})`} />
        <path
          d="M -68 125 L -68 -26 Q -68 -108 0 -138 Q 68 -108 68 -26 L 68 125"
          fill="#10362F"
          fillOpacity={0.78}
          stroke="#7FE8C9"
          strokeWidth={3.5}
        />
        <path
          d="M -46 125 L -46 -18 Q -46 -80 0 -104 Q 46 -80 46 -18 L 46 125"
          fill="none"
          stroke="#D7FCEE"
          strokeWidth={1.6}
          opacity={0.7}
        />
        <circle cx={0} cy={-44} r={8 + Math.sin(timeSec * 3) * 2} fill="#D9FFF2" opacity={0.88} />
      </g>

      {/* Sculpted desert sandstone causeway stretching RTL */}
      <rect x={-220} y={1345} width={1520} height={620} fill={`url(#wd-s1flr-${uid})`} />
      {/* Paved perspective road band leading left toward the elusive goal */}
      <polygon
        points={`-160,${floorY - 90} 1240,${floorY - 120} 1240,${floorY + 65} -160,${floorY + 95}`}
        fill={`url(#wd-s1road-${uid})`}
        opacity={0.78}
      />
      {/* Repeating perspective stepping stones gliding gently to amplify walking sensation */}
      {Array.from({ length: 10 }).map((_, i) => {
        const sx = 1040 - i * 116;
        return (
          <line
            key={i}
            x1={sx}
            y1={floorY - 102}
            x2={sx - 38}
            y2={floorY + 78}
            stroke="#FFE09C"
            strokeWidth={2}
            opacity={0.22}
          />
        );
      })}
      <line x1={-220} y1={1345} x2={1300} y2={1345} stroke="#E8B25D" strokeWidth={2.6} opacity={0.48} />
    </g>
  );
};

/* ============================================================================
 * SCENE 2 — ENDLESS DUNES CHASE -> MOONLIT PROPHETIC SANCTUARY (DUAL MOOD STAGE)
 * ============================================================================ */

export const ChaseToSanctuarySky: React.FC<{
  sanctuaryBlend: number; // 0 = dusty golden endless chase, 1 = moonlit indigo prophetic reverence
  timeSec: number;
}> = ({ sanctuaryBlend, timeSec }) => {
  const uid = uidClean(useId());
  const sb = clamp(sanctuaryBlend, 0, 1);
  const stars = Array.from({ length: 26 }).map((_, i) => ({
    x: 110 + ((i * 127 + 43) % 860),
    y: 260 + ((i * 89 + 29) % 780),
    r: 1.6 + (i % 3) * 1.1,
    op: sb * (0.38 + 0.52 * Math.abs(Math.sin(timeSec * 2.1 + i))),
  }));

  return (
    <g>
      <defs>
        <linearGradient id={`wd-s2a-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#1E1311" />
          <stop offset="48%" stopColor="#5C341E" />
          <stop offset="100%" stopColor="#D69445" />
        </linearGradient>
        <linearGradient id={`wd-s2b-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#070C1F" />
          <stop offset="52%" stopColor="#142347" />
          <stop offset="100%" stopColor="#2B3659" />
        </linearGradient>
        <radialGradient id={`wd-s2moon-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFF5CC" stopOpacity="0.9" />
          <stop offset="45%" stopColor="#FFE094" stopOpacity="0.24" />
          <stop offset="100%" stopColor="#FFE094" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect x={-180} y={-120} width={1440} height={2160} fill={`url(#wd-s2a-${uid})`} />
      <rect x={-180} y={-120} width={1440} height={2160} fill={`url(#wd-s2b-${uid})`} opacity={sb} />

      {/* Crescent moon emerging gently when Prophet's Hadith is quoted */}
      {sb > 0.02 && (
        <g opacity={sb}>
          <circle cx={420} cy={595} r={175} fill={`url(#wd-s2moon-${uid})`} />
          <path
            d="M 426 555 A 40 40 0 1 0 426 635 A 31 31 0 1 1 426 555 Z"
            fill="#FFF6D2"
            opacity={0.94}
          />
          {stars.map((s, idx) => (
            <circle key={idx} cx={s.x} cy={s.y} r={s.r} fill="#FFF2C2" opacity={s.op} />
          ))}
        </g>
      )}
    </g>
  );
};

export const ChaseToSanctuaryStage: React.FC<{
  floorY: number;
  sanctuaryBlend: number;
  timeSec: number;
}> = ({ floorY, sanctuaryBlend, timeSec }) => {
  const uid = uidClean(useId());
  const sb = clamp(sanctuaryBlend, 0, 1);
  const duneShift = (timeSec * 120) % 420;

  return (
    <g>
      <defs>
        <linearGradient id={`wd-s2flra-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#7A4C24" />
          <stop offset="42%" stopColor="#4A2B16" />
          <stop offset="100%" stopColor="#1A0F0A" />
        </linearGradient>
        <linearGradient id={`wd-s2wall-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#13192D" />
          <stop offset="100%" stopColor="#1E253D" />
        </linearGradient>
        <linearGradient id={`wd-s2flrb-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#262B3D" />
          <stop offset="100%" stopColor="#0E111C" />
        </linearGradient>
      </defs>

      {/* LAYER A: Endless sweeping golden sand dunes stretching to infinity (`1 - sb`) */}
      <g opacity={1 - sb}>
        {/* Far rushing dunes */}
        <path
          d={`M ${-420 + duneShift} 1180 Q ${-120 + duneShift} 1065 ${180 + duneShift} 1165 T ${780 + duneShift} 1145 T ${1380 + duneShift} 1170 L 1460 1420 L -460 1420 Z`}
          fill="#6E411E"
          opacity={0.72}
        />
        {/* Mid rushing dunes */}
        <path
          d={`M ${-420 + duneShift * 1.4} 1270 Q ${-60 + duneShift * 1.4} 1165 ${290 + duneShift * 1.4} 1255 T ${990 + duneShift * 1.4} 1235 T ${1690 + duneShift * 1.4} 1260 L 1700 1520 L -460 1520 Z`}
          fill="#8E5826"
          opacity={0.86}
        />
        {/* Endless converging desert path */}
        <rect x={-220} y={1320} width={1520} height={640} fill={`url(#wd-s2flra-${uid})`} />
        <polygon points="510,1170 570,1170 940,1620 140,1620" fill="#B57932" opacity={0.34} />
        <line x1={540} y1={1170} x2={540} y2={1620} stroke="#FFE394" strokeWidth={2.5} strokeDasharray="18 22" opacity={0.36} />
      </g>

      {/* LAYER B: Reverent Prophetic Sanctuary Arch descending smoothly (`sb`) */}
      {sb > 0.01 && (
        <g opacity={sb}>
          <path
            fillRule="evenodd"
            d="M -220 -160 L 1300 -160 L 1300 1380 L -220 1380 Z M 220 1200 L 220 690 Q 220 460 540 385 Q 860 460 860 690 L 860 1200 Z"
            fill={`url(#wd-s2wall-${uid})`}
          />
          <path
            d="M 220 1200 L 220 690 Q 220 460 540 385 Q 860 460 860 690 L 860 1200"
            fill="none"
            stroke="#E3B766"
            strokeWidth={5}
            opacity={0.86}
          />
          <path
            d="M 196 1200 L 196 680 Q 196 436 540 356 Q 884 436 884 680 L 884 1200"
            fill="none"
            stroke="#E3B766"
            strokeWidth={1.8}
            opacity={0.36}
          />
          <rect x={196} y={1194} width={688} height={24} rx={5} fill="#2C324A" stroke="#D9AD5E" strokeWidth={2.4} />
          <rect x={-220} y={1368} width={1520} height={600} fill={`url(#wd-s2flrb-${uid})`} />
          <line x1={-220} y1={1368} x2={1300} y2={1368} stroke="#E3B766" strokeWidth={2.6} opacity={0.45} />
          {/* Woven emerald sanctuary runner */}
          <polygon
            points={`230,${floorY - 34} 850,${floorY - 34} 892,${floorY + 34} 188,${floorY + 34}`}
            fill="#14443F"
            stroke="#DFB565"
            strokeWidth={3.2}
          />
        </g>
      )}
    </g>
  );
};

/* ============================================================================
 * SCENE 3 — EPIC MONUMENTAL TWIN VALLEYS OF GOLD BETWEEN FACETED MOUNTAINS
 * ============================================================================ */

export const BullionCanyonSky: React.FC<{ timeSec: number }> = ({ timeSec }) => {
  const uid = uidClean(useId());
  const rayPulse = 0.78 + 0.22 * Math.sin(timeSec * 2.4);

  return (
    <g>
      <defs>
        <linearGradient id={`wd-s3sky-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#1B120B" />
          <stop offset="34%" stopColor="#4F2D11" />
          <stop offset="68%" stopColor="#B87622" />
          <stop offset="100%" stopColor="#F5C96B" />
        </linearGradient>
        <radialGradient id={`wd-s3sun-${uid}`} cx="50%" cy="46%" r="52%">
          <stop offset="0%" stopColor="#FFF7CF" stopOpacity="0.88" />
          <stop offset="45%" stopColor="#F5B942" stopOpacity="0.34" />
          <stop offset="100%" stopColor="#4F2D11" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`wd-s3ray-${uid}`} x1="50%" y1="0%" x2="50%" y2="100%">
          <stop offset="0%" stopColor="#FFF5C4" stopOpacity="0.24" />
          <stop offset="100%" stopColor="#FFF5C4" stopOpacity="0" />
        </linearGradient>
      </defs>

      <rect x={-180} y={-120} width={1440} height={2160} fill={`url(#wd-s3sky-${uid})`} />
      <rect x={-180} y={-120} width={1440} height={1600} fill={`url(#wd-s3sun-${uid})`} />

      {/* Dramatic volumetric god-rays fanning down into the two golden canyons */}
      <g opacity={rayPulse}>
        <polygon points="480,100 580,100 320,1360 120,1360" fill={`url(#wd-s3ray-${uid})`} />
        <polygon points="510,100 610,100 940,1360 720,1360" fill={`url(#wd-s3ray-${uid})`} />
      </g>

      {/* Far background mountain range (atmospheric misty silhouettes) */}
      <path
        d="M -160 1050 L 90 770 L 290 960 L 540 720 L 790 960 L 990 760 L 1240 1050 L 1240 1540 L -160 1540 Z"
        fill="#4A2A12"
        opacity={0.58}
      />
    </g>
  );
};

export const TwinGoldValleysStage: React.FC<{
  floorY: number;
  wadi2Reveal: number; // 0 = highlighting Wadi 1, 1 = BOTH Wadi 1 & Wadi 2 blazing full!
  timeSec: number;
}> = ({ floorY, wadi2Reveal, timeSec }) => {
  const uid = uidClean(useId());
  const w2 = clamp(wadi2Reveal, 0, 1);

  // Sparkling deterministic glints across BOTH golden valleys
  const sparkles = Array.from({ length: 18 }).map((_, i) => {
    const inSecond = i >= 9;
    const x = inSecond ? 575 + ((i * 61 + 19) % 285) : 210 + ((i * 67 + 23) % 275);
    const y = 1045 + ((i * 53 + 17) % 230);
    const pulse = Math.pow(Math.max(0, Math.sin(timeSec * 4.4 + i * 1.15)), 3);
    return { x, y, pulse, op: inSecond ? w2 : 1 };
  });

  return (
    <g>
      <defs>
        {/* Faceted mountain lit vs shadow faces for painterly depth! */}
        <linearGradient id={`wd-mtn-dark-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#3D2216" />
          <stop offset="100%" stopColor="#1B0E0A" />
        </linearGradient>
        <linearGradient id={`wd-mtn-lit-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#8A5226" />
          <stop offset="100%" stopColor="#3B2012" />
        </linearGradient>
        <linearGradient id={`wd-goldhill-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FFF2AD" />
          <stop offset="28%" stopColor="#F4BE49" />
          <stop offset="72%" stopColor="#C4831D" />
          <stop offset="100%" stopColor="#6E430B" />
        </linearGradient>
        <linearGradient id={`wd-ledge-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#362217" />
          <stop offset="100%" stopColor="#120B08" />
        </linearGradient>
      </defs>

      {/* THREE COLOSSAL FACETED MOUNTAINS carving TWO monumental valleys (`Wadi 1` left + `Wadi 2` right)! */}
      {/* 1) Left Mountain Peak */}
      <polygon points="-140,1410 155,735 335,1340" fill={`url(#wd-mtn-dark-${uid})`} />
      <polygon points="155,735 335,1340 210,1340" fill={`url(#wd-mtn-lit-${uid})`} opacity={0.85} />
      <line x1={155} y1={735} x2={335} y2={1340} stroke="#FFD77A" strokeWidth={2.5} opacity={0.45} />

      {/* 2) Center Dividing Mountain Peak */}
      <polygon points="340,1340 540,700 540,1370" fill={`url(#wd-mtn-dark-${uid})`} />
      <polygon points="540,700 740,1340 540,1370" fill={`url(#wd-mtn-lit-${uid})`} />
      <line x1={540} y1={700} x2={740} y2={1340} stroke="#FFE28F" strokeWidth={3} opacity={0.55} />

      {/* 3) Right Mountain Peak */}
      <polygon points="745,1340 935,725 1220,1410" fill={`url(#wd-mtn-dark-${uid})`} />
      <polygon points="745,1340 935,725 865,1360" fill={`url(#wd-mtn-lit-${uid})`} opacity={0.85} />

      {/* WADI 1 (LEFT-CENTER VALLEY): Overflowing sea of sculpted gold dunes & ingots tucked seamlessly behind foreground cliff! */}
      <g>
        <path
          d={`M 188 ${floorY - 14} Q 272 1045 368 1125 Q 445 1015 534 ${floorY - 14} Z`}
          fill={`url(#wd-goldhill-${uid})`}
          stroke="#FFF2B3"
          strokeWidth={3}
          strokeOpacity={0.75}
        />
        <path
          d={`M 212 ${floorY - 14} Q 348 1130 512 ${floorY - 14} Z`}
          fill="#E5A938"
          opacity={0.75}
        />
        {/* Chunky stacked gold bars peeking out of Wadi 1 */}
        {[
          { x: 292, y: 1255, r: -14 },
          { x: 364, y: 1195, r: 9 },
          { x: 426, y: 1265, r: -6 },
        ].map((bar, idx) => (
          <g key={idx} transform={`translate(${bar.x}, ${bar.y}) rotate(${bar.r})`}>
            <polygon points="-32,12 -24,-12 24,-12 32,12" fill="#FFE68C" stroke="#7A4C0D" strokeWidth={2.4} />
            <line x1={-20} y1={-6} x2={20} y2={-6} stroke="#FFFFFF" strokeWidth={2} opacity={0.75} />
          </g>
        ))}
      </g>

      {/* WADI 2 (RIGHT-CENTER VALLEY): Blazing into full glory on «والتاني كله ذهب!» */}
      <g opacity={0.28 + w2 * 0.72} transform={`translate(0, ${(1 - w2) * 40})`}>
        <path
          d={`M 546 ${floorY - 14} Q 645 1015 732 1125 Q 815 1045 894 ${floorY - 14} Z`}
          fill={`url(#wd-goldhill-${uid})`}
          stroke="#FFF2B3"
          strokeWidth={3}
          strokeOpacity={0.82}
        />
        <path
          d={`M 568 ${floorY - 14} Q 730 1125 874 ${floorY - 14} Z`}
          fill="#E5A938"
          opacity={0.75}
        />
        {[
          { x: 640, y: 1230, r: 12 },
          { x: 720, y: 1175, r: -10 },
          { x: 794, y: 1245, r: 8 },
        ].map((bar, idx) => (
          <g key={idx} transform={`translate(${bar.x}, ${bar.y}) rotate(${bar.r})`}>
            <polygon points="-32,12 -24,-12 24,-12 32,12" fill="#FFE68C" stroke="#7A4C0D" strokeWidth={2.4} />
            <line x1={-20} y1={-6} x2={20} y2={-6} stroke="#FFFFFF" strokeWidth={2} opacity={0.75} />
          </g>
        ))}
      </g>

      {/* Animated dazzling bullion star-gleams across both valleys */}
      {sparkles.map((sp, idx) => (
        <g
          key={idx}
          transform={`translate(${sp.x}, ${sp.y}) scale(${0.4 + sp.pulse * 1.1})`}
          opacity={sp.pulse * sp.op}
          pointerEvents="none"
        >
          <path
            d="M 0 -18 L 3.5 -3.5 L 18 0 L 3.5 3.5 L 0 18 L -3.5 3.5 L -18 0 L -3.5 -3.5 Z"
            fill="#FFFCE6"
          />
        </g>
      ))}

      {/* Foreground rocky vantage cliff plateau grounding our awestruck believer */}
      <path
        d={`M -220 ${floorY - 38} Q 260 ${floorY - 62} 540 ${floorY - 40} Q 820 ${floorY - 62} 1300 ${floorY - 34} L 1300 1980 L -220 1980 Z`}
        fill={`url(#wd-ledge-${uid})`}
        stroke="#E5B65A"
        strokeWidth={2.8}
        strokeOpacity={0.48}
      />
    </g>
  );
};

/* ============================================================================
 * SCENE 4 — HIGH-CONTRAST BRONZE VAULT & HOURGLASS CHAMBER («مستحيل!»)
 * ============================================================================ */

export const HourglassVaultStage: React.FC<{
  floorY: number;
  alertBoost: number; // 0 -> 1 dramatic crimson tint on «مستحيل!»
}> = ({ floorY, alertBoost }) => {
  const uid = uidClean(useId());
  const ab = clamp(alertBoost, 0, 1);

  return (
    <g>
      <defs>
        <linearGradient id={`wd-s4wall-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#1B1310" />
          <stop offset="56%" stopColor="#2F1E16" />
          <stop offset="100%" stopColor="#180F0C" />
        </linearGradient>
        <radialGradient id={`wd-s4red-${uid}`} cx="50%" cy="48%" r="58%">
          <stop offset="0%" stopColor="#D93B34" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#3B0C0C" stopOpacity="0.72" />
        </radialGradient>
        <linearGradient id={`wd-s4flr-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#3E2A1E" />
          <stop offset="100%" stopColor="#140D09" />
        </linearGradient>
      </defs>

      <rect x={-220} y={-160} width={1520} height={1560} fill={`url(#wd-s4wall-${uid})`} />
      {ab > 0.01 && (
        <rect x={-220} y={-160} width={1520} height={1560} fill={`url(#wd-s4red-${uid})`} opacity={ab} />
      )}

      {/* Tall bronze chamber arch */}
      <path
        d="M 190 1375 L 190 610 Q 190 380 540 315 Q 890 380 890 610 L 890 1375"
        fill="none"
        stroke={ab > 0.4 ? '#FF7F73' : '#DCA94F'}
        strokeWidth={4}
        opacity={0.62}
      />

      {/* Heavy stone floor */}
      <rect x={-220} y={1370} width={1520} height={600} fill={`url(#wd-s4flr-${uid})`} />
      <line x1={-220} y1={1370} x2={1300} y2={1370} stroke="#E3B155" strokeWidth={2.5} opacity={0.48} />
      <PropGroundShadow cx={540} cy={floorY + 8} rx={370} ry={22} opacity={0.34} />
    </g>
  );
};

/* ============================================================================
 * SCENE 5 — INNER NAFS STRUGGLE -> EMERALD DAWN OF THREE GUIDED PATHS («سبُلنا»)
 * ============================================================================ */

export const StruggleToDawnSky: React.FC<{
  dawnProgress: number; // 0 = dark slate obsidian battle, 1 = luminous emerald-gold dawn!
  timeSec: number;
}> = ({ dawnProgress, timeSec }) => {
  const uid = uidClean(useId());
  const dp = clamp(dawnProgress, 0, 1);
  const pulse = 0.85 + 0.15 * Math.sin(timeSec * 2.5);

  return (
    <g>
      <defs>
        <linearGradient id={`wd-s5dark-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#0C0D16" />
          <stop offset="60%" stopColor="#1B1A26" />
          <stop offset="100%" stopColor="#2A201E" />
        </linearGradient>
        <linearGradient id={`wd-s5dawn-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#092123" />
          <stop offset="44%" stopColor="#174D46" />
          <stop offset="78%" stopColor="#589B7D" />
          <stop offset="100%" stopColor="#F5DC9B" />
        </linearGradient>
        <radialGradient id={`wd-s5sun-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFFCE0" stopOpacity="0.92" />
          <stop offset="45%" stopColor="#94F2D5" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#174D46" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect x={-180} y={-120} width={1440} height={2160} fill={`url(#wd-s5dark-${uid})`} />
      <rect x={-180} y={-120} width={1440} height={2160} fill={`url(#wd-s5dawn-${uid})`} opacity={dp} />

      {dp > 0.04 && (
        <g opacity={dp * pulse}>
          <circle cx={430} cy={715} r={295} fill={`url(#wd-s5sun-${uid})`} />
          <circle cx={430} cy={715} r={58} fill="#FFFDF0" opacity={0.92} />
        </g>
      )}
    </g>
  );
};

export const StruggleToDawnStage: React.FC<{
  floorY: number;
  dawnProgress: number;
  timeSec: number;
}> = ({ floorY, dawnProgress, timeSec }) => {
  const uid = uidClean(useId());
  const dp = clamp(dawnProgress, 0, 1);

  return (
    <g>
      <defs>
        <linearGradient id={`wd-s5wall-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#131820" />
          <stop offset="100%" stopColor="#0E1519" />
        </linearGradient>
        <linearGradient id={`wd-s5flr-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#233234" />
          <stop offset="100%" stopColor="#0C1214" />
        </linearGradient>
      </defs>

      {/* Open sanctuary archway framing the transformation (`fillRule="evenodd"`) */}
      <path
        fillRule="evenodd"
        d="M -220 -160 L 1300 -160 L 1300 1375 L -220 1375 Z M 192 1350 L 192 615 Q 192 385 540 318 Q 888 385 888 615 L 888 1350 Z"
        fill={`url(#wd-s5wall-${uid})`}
        opacity={0.94}
      />
      <path
        d="M 192 1350 L 192 615 Q 192 385 540 318 Q 888 385 888 615 L 888 1350"
        fill="none"
        stroke={dp > 0.35 ? '#8EF2D4' : '#B8955A'}
        strokeWidth={4.2}
        opacity={0.78}
      />

      {/* THREE ILLUMINATED EMERALD-GOLD PATHS («لَنَهْدِيَنَّهُمْ سُبُلَنَا») unfolding on the horizon! */}
      {dp > 0.05 && (
        <g opacity={dp}>
          {/* Center wide guided highway */}
          <path
            d="M 410 850 L 450 850 L 680 1375 L 250 1375 Z"
            fill="#8EF2D4"
            opacity={0.22 + 0.08 * Math.sin(timeSec * 3.5)}
          />
          {/* Left path */}
          <path d="M 395 850 L 215 1375" stroke="#FFE9A3" strokeWidth={5} strokeLinecap="round" opacity={0.72} />
          {/* Center path */}
          <path d="M 430 850 L 465 1375" stroke="#9FF7DC" strokeWidth={7} strokeLinecap="round" opacity={0.86} />
          {/* Right path */}
          <path d="M 460 850 L 690 1375" stroke="#FFE9A3" strokeWidth={5} strokeLinecap="round" opacity={0.72} />
        </g>
      )}

      {/* Grounded sanctuary terrace floor */}
      <rect x={-220} y={1368} width={1520} height={600} fill={`url(#wd-s5flr-${uid})`} />
      <line
        x1={-220}
        y1={1368}
        x2={1300}
        y2={1368}
        stroke={dp > 0.35 ? '#8EF2D4' : '#C99B52'}
        strokeWidth={2.5}
        opacity={0.55}
      />
      <PropGroundShadow cx={540} cy={floorY + 6} rx={360} ry={22} opacity={0.32} />
    </g>
  );
};

/* ============================================================================
 * SCENE 6 & 7 — MIDNIGHT MIRAGE OVER TWIN VALLEYS + PHANTOM THIRD VALLEY
 * ============================================================================ */

export const MidnightMirageSky: React.FC<{
  timeSec: number;
  outroClear?: number;
}> = ({ timeSec, outroClear = 0 }) => {
  const uid = uidClean(useId());
  const oc = clamp(outroClear, 0, 1);
  const stars = Array.from({ length: 34 }).map((_, i) => ({
    x: 90 + ((i * 131 + 41) % 900),
    y: 170 + ((i * 83 + 29) % 1020),
    r: 1.5 + (i % 3) * 0.95,
    op: (0.32 + 0.55 * Math.abs(Math.sin(timeSec * 2.2 + i * 0.8))) * (1 - oc * 0.35),
  }));

  return (
    <g>
      <defs>
        <linearGradient id={`wd-s7sky-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#070914" />
          <stop offset="48%" stopColor="#141933" />
          <stop offset="82%" stopColor="#2B212A" />
          <stop offset="100%" stopColor="#4F341D" />
        </linearGradient>
        <radialGradient id={`wd-s7glow-${uid}`} cx="32%" cy="62%" r="48%">
          <stop offset="0%" stopColor="#FFE17D" stopOpacity="0.28" />
          <stop offset="55%" stopColor="#E39D34" stopOpacity="0.1" />
          <stop offset="100%" stopColor="#070914" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect x={-180} y={-120} width={1440} height={2160} fill={`url(#wd-s7sky-${uid})`} />
      <rect x={-180} y={-120} width={1440} height={1800} fill={`url(#wd-s7glow-${uid})`} opacity={1 - oc * 0.45} />
      {stars.map((s, idx) => (
        <circle key={idx} cx={s.x} cy={s.y} r={s.r} fill={idx % 3 === 0 ? '#FFE79E' : '#DDEEFF'} opacity={s.op} />
      ))}
    </g>
  );
};
