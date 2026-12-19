import React, { useId } from 'react';
import { PropGroundShadow } from '../../../shared';

function uidClean(raw: string): string {
  return raw.replace(/[^a-zA-Z0-9]/g, '');
}

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

/* ============================================================================
 * SHARED FOREGROUND FRAMING PIERS (1.55x Depth — Strictly Outside x in [176, 904])
 * ============================================================================ */

export const SpiritualForegroundPiers: React.FC<{ color?: string }> = ({
  color = '#0B0E1A',
}) => (
  <g pointerEvents="none">
    <rect x={-90} y={-80} width={152} height={2080} fill={color} opacity={0.94} />
    <rect x={1018} y={-80} width={152} height={2080} fill={color} opacity={0.94} />
  </g>
);

/* ============================================================================
 * SCENE 1 — TWILIGHT MIHRAB COURTYARD OF THE HEART (0.32x Sky + 1.00x Stage-Lock)
 * ============================================================================ */

export const TwilightSkyBackdrop: React.FC<{ timeSec: number }> = ({ timeSec }) => {
  const uid = uidClean(useId());
  const stars = Array.from({ length: 24 }).map((_, i) => ({
    x: 190 + ((i * 113 + 47) % 690),
    y: 420 + ((i * 79 + 31) % 580),
    r: 1.8 + (i % 3) * 1.1,
    op: 0.42 + 0.45 * Math.abs(Math.sin(timeSec * 1.8 + i * 1.3)),
  }));

  return (
    <g>
      <defs>
        <linearGradient id={`sm-s1sky-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#080D21" />
          <stop offset="48%" stopColor="#18254A" />
          <stop offset="82%" stopColor="#353254" />
          <stop offset="100%" stopColor="#5C474C" />
        </linearGradient>
        <radialGradient id={`sm-s1moon-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFF5CC" stopOpacity="0.92" />
          <stop offset="45%" stopColor="#FFE196" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#FFE196" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect x={-160} y={-120} width={1400} height={2160} fill={`url(#sm-s1sky-${uid})`} />
      {/* Soft crescent moon glowing peacefully in the open mihrab sky */}
      <circle cx={420} cy={615} r={168} fill={`url(#sm-s1moon-${uid})`} />
      <path
        d="M 426 575 A 38 38 0 1 0 426 651 A 30 30 0 1 1 426 575 Z"
        fill="#FFF5CE"
        opacity={0.94}
      />
      {stars.map((s, idx) => (
        <circle key={idx} cx={s.x} cy={s.y} r={s.r} fill="#FFF3CC" opacity={s.op} />
      ))}
    </g>
  );
};

export const MihrabHeartCourtyardStage: React.FC<{
  floorY: number;
  timeSec: number;
}> = ({ floorY, timeSec }) => {
  const uid = uidClean(useId());
  const lanternSway = Math.sin(timeSec * 1.4) * 2.5;
  const lanternGlow = 0.78 + 0.22 * Math.sin(timeSec * 3.6);

  return (
    <g>
      <defs>
        <linearGradient id={`sm-s1wall-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#171D32" />
          <stop offset="55%" stopColor="#22273D" />
          <stop offset="100%" stopColor="#141827" />
        </linearGradient>
        <linearGradient id={`sm-s1flr-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#292B3B" />
          <stop offset="65%" stopColor="#1B1D29" />
          <stop offset="100%" stopColor="#0E1019" />
        </linearGradient>
        <radialGradient id={`sm-s1lant-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFE89C" stopOpacity="0.65" />
          <stop offset="55%" stopColor="#E6A94C" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#E6A94C" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Courtyard wall with real cutout pointed Andalusian mihrab arch (`fillRule="evenodd"`) */}
      <path
        fillRule="evenodd"
        d="M -220 -160 L 1300 -160 L 1300 1390 L -220 1390 Z M 248 1190 L 248 725 Q 248 520 500 448 Q 752 520 752 725 L 752 1190 Z"
        fill={`url(#sm-s1wall-${uid})`}
      />
      {/* Brass geometric trim framing the mihrab arch */}
      <path
        d="M 248 1190 L 248 725 Q 248 520 500 448 Q 752 520 752 725 L 752 1190"
        fill="none"
        stroke="#D8AE64"
        strokeWidth={5}
        opacity={0.85}
      />
      <path
        d="M 226 1190 L 226 716 Q 226 498 500 422 Q 774 498 774 716 L 774 1190"
        fill="none"
        stroke="#D8AE64"
        strokeWidth={2}
        opacity={0.4}
      />
      {/* Carved stone sill beneath the mihrab opening */}
      <rect x={218} y={1184} width={564} height={24} rx={5} fill="#31344A" stroke="#C99E57" strokeWidth={2.5} />

      {/* Hanging Andalusian brass lantern swaying gently inside the upper arch */}
      <g transform={`translate(500, 448) rotate(${lanternSway})`}>
        <line x1={0} y1={0} x2={0} y2={132} stroke="#D4AA60" strokeWidth={3} />
        <circle cx={0} cy={168} r={116} fill={`url(#sm-s1lant-${uid})`} opacity={lanternGlow} />
        <polygon points="-20,148 20,148 28,176 18,204 -18,204 -28,176" fill="#2A2218" stroke="#E8BE6E" strokeWidth={3} />
        <polygon points="-11,156 11,156 16,176 10,194 -10,194 -16,176" fill="#FFF0B8" opacity={0.92 * lanternGlow} />
        <path d="M -22 148 Q 0 124 22 148 Z" fill="#C99A4E" />
      </g>

      {/* Stone courtyard floor */}
      <rect x={-220} y={1370} width={1520} height={600} fill={`url(#sm-s1flr-${uid})`} />
      <line x1={-220} y1={1370} x2={1300} y2={1370} stroke="#D4AA60" strokeWidth={2.5} opacity={0.42} />

      {/* Deep emerald prayer rug grounded cleanly beneath the believer */}
      <polygon
        points={`255,${floorY - 36} 835,${floorY - 36} 880,${floorY + 34} 210,${floorY + 34}`}
        fill="#134540"
        stroke="#D8B064"
        strokeWidth={3.5}
      />
      <polygon
        points={`286,${floorY - 22} 804,${floorY - 22} 838,${floorY + 20} 252,${floorY + 20}`}
        fill="none"
        stroke="#E8C988"
        strokeWidth={1.8}
        opacity={0.58}
      />
    </g>
  );
};

/* ============================================================================
 * SCENE 2 — MOONLIT CHAMBER OF SPEECHLESS WONDER (1.00x Stage-Lock)
 * ============================================================================ */

export const SpeechlessScrollChamberStage: React.FC<{
  floorY: number;
  timeSec: number;
}> = ({ floorY, timeSec }) => {
  const uid = uidClean(useId());
  const beamPulse = 0.84 + 0.16 * Math.sin(timeSec * 2.2);

  return (
    <g>
      <defs>
        <linearGradient id={`sm-s2wall-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#1B1310" />
          <stop offset="52%" stopColor="#2C2019" />
          <stop offset="100%" stopColor="#1A120E" />
        </linearGradient>
        <linearGradient id={`sm-s2beam-${uid}`} x1="50%" y1="0%" x2="50%" y2="100%">
          <stop offset="0%" stopColor="#FFF0C2" stopOpacity="0.24" />
          <stop offset="58%" stopColor="#FFE09C" stopOpacity="0.11" />
          <stop offset="100%" stopColor="#FFE09C" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={`sm-s2flr-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#3B2B20" />
          <stop offset="100%" stopColor="#16100C" />
        </linearGradient>
      </defs>

      <rect x={-220} y={-160} width={1520} height={1550} fill={`url(#sm-s2wall-${uid})`} />

      {/* Subtle carved blind sanctuary arch behind the lectern & seeker */}
      <path
        d="M 216 1380 L 216 680 Q 216 445 540 375 Q 864 445 864 680 L 864 1380"
        fill="#221812"
        stroke="#C99B52"
        strokeWidth={3.5}
        opacity={0.72}
      />
      <path
        d="M 244 1380 L 244 692 Q 244 475 540 408 Q 836 475 836 692 L 836 1380"
        fill="none"
        stroke="#C99B52"
        strokeWidth={1.6}
        opacity={0.34}
      />

      {/* Overhead luminous oculus light shaft bathing the lectern & blank scroll */}
      <polygon
        points="360,120 620,120 790,1490 210,1490"
        fill={`url(#sm-s2beam-${uid})`}
        opacity={beamPulse}
      />

      {/* Polished dark cedar wood floor */}
      <rect x={-220} y={1375} width={1520} height={600} fill={`url(#sm-s2flr-${uid})`} />
      <line x1={-220} y1={1375} x2={1300} y2={1375} stroke="#D4AA60" strokeWidth={2.5} opacity={0.45} />
      <PropGroundShadow cx={540} cy={floorY + 8} rx={360} ry={24} opacity={0.3} />
    </g>
  );
};

/* ============================================================================
 * SCENE 3 — FRAGRANT HORIZON TERRACE (0.32x Sky + 1.00x Stage-Lock)
 * ============================================================================ */

export const FragrantHorizonFarSky: React.FC<{ timeSec: number }> = ({ timeSec }) => {
  const uid = uidClean(useId());
  const drift = timeSec * 12;

  return (
    <g>
      <defs>
        <linearGradient id={`sm-s3sky-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#0E252A" />
          <stop offset="38%" stopColor="#1D4B4A" />
          <stop offset="72%" stopColor="#B88346" />
          <stop offset="100%" stopColor="#F5CF8B" />
        </linearGradient>
      </defs>
      <rect x={-180} y={-120} width={1440} height={2160} fill={`url(#sm-s3sky-${uid})`} />

      {/* Warm drifting clouds across the fragrant horizon */}
      <g opacity={0.28}>
        <ellipse cx={360 + drift} cy={690} rx={170} ry={38} fill="#FFF5DA" />
        <ellipse cx={720 - drift * 0.7} cy={610} rx={150} ry={30} fill="#FFE9B8" />
        <ellipse cx={540 + drift * 0.5} cy={835} rx={210} ry={42} fill="#FFF0C8" />
      </g>

      {/* Distant misty layered mountains between earth and heaven */}
      <path
        d="M -180 1240 L 140 1050 L 380 1135 L 620 1015 L 880 1120 L 1260 1030 L 1260 1560 L -180 1560 Z"
        fill="#1E3C3C"
        opacity={0.78}
      />
      <path
        d="M -180 1295 L 220 1140 L 490 1220 L 760 1110 L 1260 1235 L 1260 1580 L -180 1580 Z"
        fill="#152B2D"
        opacity={0.92}
      />
    </g>
  );
};

export const FragrantHorizonTerraceStage: React.FC<{ floorY: number }> = ({ floorY }) => {
  const uid = uidClean(useId());

  return (
    <g>
      <defs>
        <linearGradient id={`sm-s3stone-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#193334" />
          <stop offset="100%" stopColor="#102124" />
        </linearGradient>
        <linearGradient id={`sm-s3flr-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#2B4040" />
          <stop offset="100%" stopColor="#121E20" />
        </linearGradient>
      </defs>

      {/* Framing open viewing arch (`fillRule="evenodd"`) showcasing the entire fragrant horizon! */}
      <path
        fillRule="evenodd"
        d="M -220 -160 L 1300 -160 L 1300 1375 L -220 1375 Z M 192 1350 L 192 610 Q 192 385 540 318 Q 888 385 888 610 L 888 1350 Z"
        fill={`url(#sm-s3stone-${uid})`}
      />
      <path
        d="M 192 1350 L 192 610 Q 192 385 540 318 Q 888 385 888 610 L 888 1350"
        fill="none"
        stroke="#E4BE74"
        strokeWidth={4.5}
        opacity={0.78}
      />

      {/* Low carved stone terrace balustrade railing */}
      <rect x={186} y={1284} width={708} height={18} rx={4} fill="#364E4D" stroke="#D8B36C" strokeWidth={2.5} />
      {[240, 340, 440, 540, 640, 740, 840].map((bx) => (
        <rect key={bx} x={bx - 8} y={1302} width={16} height={62} rx={3} fill="#263B3B" stroke="#C59D58" strokeWidth={1.6} />
      ))}

      {/* Marble terrace floor */}
      <rect x={-220} y={1364} width={1520} height={600} fill={`url(#sm-s3flr-${uid})`} />
      <line x1={-220} y1={1364} x2={1300} y2={1364} stroke="#E4BE74" strokeWidth={2.5} opacity={0.5} />
      <PropGroundShadow cx={540} cy={floorY + 6} rx={350} ry={22} opacity={0.3} />
    </g>
  );
};

/* ============================================================================
 * SCENE 4 — CELESTIAL VAULT TOWERING OVER HUMBLE EARTH (0.32x Sky + 1.00x Stage)
 * ============================================================================ */

export const CelestialVaultFarSky: React.FC<{
  timeSec: number;
  outroClear: number;
}> = ({ timeSec, outroClear }) => {
  const uid = uidClean(useId());
  const oc = clamp(outroClear, 0, 1);
  const stars = Array.from({ length: 42 }).map((_, i) => ({
    x: 80 + ((i * 137 + 53) % 920),
    y: 160 + ((i * 97 + 29) % 1160),
    r: 1.5 + (i % 4) * 0.9,
    op: (0.35 + 0.55 * Math.abs(Math.sin(timeSec * 2.1 + i * 0.9))) * (1 - oc * 0.35),
  }));

  return (
    <g>
      <defs>
        <linearGradient id={`sm-s4sky-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#050817" />
          <stop offset="45%" stopColor="#0E1A3C" />
          <stop offset="82%" stopColor="#1B2C5C" />
          <stop offset="100%" stopColor="#262847" />
        </linearGradient>
        <radialGradient id={`sm-s4neb-${uid}`} cx="50%" cy="38%" r="54%">
          <stop offset="0%" stopColor="#FFE69E" stopOpacity="0.32" />
          <stop offset="42%" stopColor="#6BA5FF" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#050817" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect x={-180} y={-120} width={1440} height={2160} fill={`url(#sm-s4sky-${uid})`} />
      <rect x={-180} y={-120} width={1440} height={1800} fill={`url(#sm-s4neb-${uid})`} opacity={1 - oc * 0.25} />
      {stars.map((s, idx) => (
        <circle key={idx} cx={s.x} cy={s.y} r={s.r} fill={idx % 3 === 0 ? '#FFE8A3' : '#DDEEFF'} opacity={s.op} />
      ))}
    </g>
  );
};

export const CelestialVaultOverEarthStage: React.FC<{
  floorY: number;
  timeSec: number;
}> = ({ floorY, timeSec }) => {
  const uid = uidClean(useId());
  const glow = 0.78 + 0.22 * Math.sin(timeSec * 3.2);

  return (
    <g>
      <defs>
        <linearGradient id={`sm-s4earth-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#1C233B" />
          <stop offset="48%" stopColor="#121626" />
          <stop offset="100%" stopColor="#090B14" />
        </linearGradient>
      </defs>

      {/* Subtle tall celestial arch border framing the heavens inside safe zone */}
      <path
        d="M 184 1420 L 184 560 Q 184 300 540 236 Q 896 300 896 560 L 896 1420"
        fill="none"
        stroke="#E6BF73"
        strokeWidth={2.6}
        opacity={0.34}
      />

      {/* Curved earthly horizon at the bottom (small & humble compared to the vast Heavens above!) */}
      <path
        d="M -180 1475 Q 540 1345 1260 1475 L 1260 1980 L -180 1980 Z"
        fill={`url(#sm-s4earth-${uid})`}
        stroke="#C9A25B"
        strokeWidth={2.5}
        strokeOpacity={0.48}
      />

      {/* Miniature warm mosque domes & lanterns resting softly on the earth curve (x = 240..620) */}
      <g opacity={0.92}>
        {/* Main humble dome + slender minaret */}
        <path d="M 320 1412 Q 368 1342 416 1412 Z" fill="#232B45" stroke="#D9AE62" strokeWidth={2} />
        <rect x={312} y={1408} width={112} height={24} rx={3} fill="#1B2136" />
        <rect x={436} y={1332} width={14} height={82} rx={3} fill="#232B45" stroke="#D9AE62" strokeWidth={1.6} />
        <polygon points="434,1334 443,1314 452,1334" fill="#D9AE62" />
        {/* Smaller secondary domes */}
        <path d="M 244 1426 Q 274 1384 304 1426 Z" fill="#1D243A" stroke="#C49A52" strokeWidth={1.6} />
        <path d="M 476 1406 Q 510 1364 544 1406 Z" fill="#1D243A" stroke="#C49A52" strokeWidth={1.6} />
        {/* Tiny warm earthly window lights */}
        {[274, 348, 368, 388, 510].map((lx, i) => (
          <circle key={i} cx={lx} cy={1416 - (i === 2 ? 12 : 0)} r={4.5} fill="#FFE28F" opacity={0.85 * glow} />
        ))}
      </g>

      {/* Flat foreground terrace platform under the believer's feet so feet stay 100% grounded! */}
      <rect x={-220} y={floorY - 12} width={1520} height={460} fill="#0D101C" />
      <line x1={-220} y1={floorY - 12} x2={1300} y2={floorY - 12} stroke="#D9AE62" strokeWidth={2} opacity={0.35} />
    </g>
  );
};
