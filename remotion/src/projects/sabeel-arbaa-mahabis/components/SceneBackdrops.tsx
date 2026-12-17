import React, { useId } from 'react';
import { COMEDY_PALETTES } from '../config';

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

function uidClean(raw: string): string {
  return raw.replace(/[^a-zA-Z0-9]/g, '');
}

/* ============================================================================
 * SCENE 1 — EGYPTIAN ENGAGEMENT SALON THAT OPENS INTO OUTER SPACE!
 * Warm living room transforms seamlessly into deep starry cosmos + Saturn!
 * ============================================================================ */

export const SalonToSpaceFarSky: React.FC<{
  timeSec?: number;
  spaceProgress?: number;
}> = ({ timeSec = 0, spaceProgress = 0 }) => {
  const uid = uidClean(useId());
  const sp = clamp(spaceProgress, 0, 1);
  const drift = Math.sin(timeSec * 0.6) * 18;

  const stars = Array.from({ length: 34 }).map((_, i) => ({
    x: 70 + ((i * 197 + 41) % 940),
    y: 120 + ((i * 131 + 23) % 1080),
    r: 1.8 + (i % 4) * 1.1,
    twinkle: 0.45 + 0.55 * Math.sin(timeSec * (2.6 + (i % 3)) + i),
  }));

  return (
    <g pointerEvents="none">
      <defs>
        <linearGradient id={`s1-day-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#65A7D8" />
          <stop offset="55%" stopColor="#A6D4EA" />
          <stop offset="100%" stopColor="#F9DFB8" />
        </linearGradient>
        <linearGradient id={`s1-cosmos-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#070B1E" />
          <stop offset="52%" stopColor="#16143C" />
          <stop offset="100%" stopColor="#2F1C4F" />
        </linearGradient>
        <radialGradient id={`s1-saturn-${uid}`} cx="38%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#FFE8B5" />
          <stop offset="58%" stopColor="#E0A55B" />
          <stop offset="100%" stopColor="#8E542B" />
        </radialGradient>
        <radialGradient id={`s1-earth-${uid}`} cx="36%" cy="34%" r="65%">
          <stop offset="0%" stopColor="#8BE0FF" />
          <stop offset="55%" stopColor="#2E86C1" />
          <stop offset="100%" stopColor="#123E66" />
        </radialGradient>
      </defs>

      {/* Daytime sky outside salon window */}
      <rect x={-260} y={-220} width={1600} height={2360} fill={`url(#s1-day-${uid})`} />
      <g opacity={0.62 * (1 - sp)}>
        <ellipse cx={360 + drift} cy={620} rx={155} ry={34} fill="#FFFFFF" />
        <ellipse cx={690 - drift * 0.6} cy={710} rx={170} ry={32} fill="#FFF5E2" />
      </g>

      {/* Deep Outer Space Cosmos fading in right on «كأنه مش معانا في الكوكب»! */}
      {sp > 0.01 && (
        <g opacity={sp}>
          <rect x={-260} y={-220} width={1600} height={2360} fill={`url(#s1-cosmos-${uid})`} />
          {/* Soft violet nebula clouds */}
          <ellipse cx={340} cy={610} rx={360} ry={210} fill="#6F3DA8" opacity={0.22} />
          <ellipse cx={740} cy={820} rx={320} ry={180} fill="#2A74A8" opacity={0.2} />

          {/* Twinkling comic stars */}
          {stars.map((s, idx) => (
            <circle
              key={idx}
              cx={s.x}
              cy={s.y}
              r={s.r}
              fill={idx % 5 === 0 ? '#FFE699' : '#FFFFFF'}
              opacity={s.twinkle}
            />
          ))}

          {/* Giant Ringed Saturn Planet floating majestically behind the levitating Father! */}
          <g transform={`translate(${345 + Math.sin(timeSec * 0.9) * 14}, ${615 + Math.cos(timeSec * 1.1) * 10}) rotate(-16)`}>
            {/* Back ring half */}
            <ellipse cx={0} cy={0} rx={172} ry={38} fill="none" stroke="#F6CF88" strokeWidth={16} opacity={0.55} />
            <circle cx={0} cy={0} r={86} fill={`url(#s1-saturn-${uid})`} />
            {/* Saturn stripes */}
            <path d="M -82 -14 Q 0 -30 82 -14" fill="none" stroke="#B7753C" strokeWidth={10} opacity={0.45} />
            <path d="M -84 16 Q 0 2 84 16" fill="none" stroke="#FCE3B3" strokeWidth={8} opacity={0.5} />
            {/* Front ring half */}
            <path
              d="M -172 0 A 172 38 0 0 0 172 0"
              fill="none"
              stroke="#FFE7A8"
              strokeWidth={15}
              strokeLinecap="round"
            />
          </g>

          {/* Tiny distant Planet Earth far on the upper-right ("الكوكب اللي إحنا فيه ده") */}
          <g transform={`translate(${765 - drift * 0.4}, ${565 + Math.sin(timeSec * 1.3) * 8})`}>
            <circle cx={0} cy={0} r={46} fill={`url(#s1-earth-${uid})`} stroke="#A6EAFF" strokeWidth={2.5} />
            <path d="M -22 -12 Q -6 -24 14 -8 Q 6 12 -14 8 Z" fill="#5DC983" opacity={0.88} />
            <path d="M 10 14 Q 24 8 28 24 Q 14 32 4 22 Z" fill="#5DC983" opacity={0.82} />
          </g>
        </g>
      )}
    </g>
  );
};

export const SalonStage: React.FC<{
  floorY?: number;
  spaceProgress?: number;
}> = ({ floorY = 1492, spaceProgress = 0 }) => {
  const uid = uidClean(useId());
  const sp = clamp(spaceProgress, 0, 1);
  const horizonY = floorY - 118; // 1374

  // Tall vintage salon window cutout (`evenodd`)
  const windowCutout = 'M 230 1050 L 230 620 Q 230 505 390 470 Q 550 505 550 620 L 550 1050 Z';

  return (
    <g pointerEvents="none">
      <defs>
        <linearGradient id={`sal-wall-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#6E4F3D" />
          <stop offset="55%" stopColor="#523A2D" />
          <stop offset="100%" stopColor="#35251D" />
        </linearGradient>
        <linearGradient id={`sal-floor-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#8A6545" />
          <stop offset="45%" stopColor="#5B412C" />
          <stop offset="100%" stopColor="#261B12" />
        </linearGradient>
      </defs>

      {/* Salon wall gently turns translucent when Father drifts into outer space! */}
      <g opacity={1 - sp * 0.78}>
        <path
          fillRule="evenodd"
          d={`M -260 -220 H 1340 V ${horizonY} H -260 Z ${windowCutout}`}
          fill={`url(#sal-wall-${uid})`}
        />
        {/* Cozy vertical wallpaper stripes */}
        {Array.from({ length: 14 }).map((_, i) => (
          <rect
            key={i}
            x={-160 + i * 104}
            y={-180}
            width={24}
            height={horizonY + 180}
            fill="#8D6952"
            opacity={0.14}
          />
        ))}
        {/* Carved wood wainscoting */}
        <rect x={-260} y={1140} width={1600} height={horizonY - 1140} fill="#3E2A1F" />
        <line x1={-260} y1={1140} x2={1340} y2={1140} stroke="#C99D66" strokeWidth={5} opacity={0.62} />

        {/* Framed geometric living-room artwork on the right wall */}
        <rect x={685} y={640} width={165} height={210} rx={8} fill="#2A1D16" stroke="#D9AE62" strokeWidth={6} />
        <circle cx={767} cy={745} r={44} fill="#E6B263" opacity={0.34} />
        <polygon points="767,695 812,745 767,795 722,745" fill="none" stroke="#FFE4A1" strokeWidth={3} opacity={0.6} />

        {/* Window frame & curtains */}
        <path d={windowCutout} fill="none" stroke="#D9AE62" strokeWidth={7} opacity={0.72} />
        <path d="M 220 530 Q 275 740 218 1060 L 185 1060 L 185 530 Z" fill="#8C3039" />
        <path d="M 560 530 Q 505 740 562 1060 L 595 1060 L 595 530 Z" fill="#8C3039" />
      </g>

      {/* Solid Stage-Lock parquet floor + woven Oriental living-room rug */}
      <rect x={-260} y={horizonY} width={1600} height={680} fill={`url(#sal-floor-${uid})`} />
      <line x1={-260} y1={horizonY} x2={1340} y2={horizonY} stroke="#B88E60" strokeWidth={3} opacity={0.5} />
      {/* Warm patterned salon rug */}
      <polygon
        points={`215,${floorY - 68} 865,${floorY - 68} 920,${floorY + 34} 160,${floorY + 34}`}
        fill="#7E2A31"
        stroke="#E4B86A"
        strokeWidth={4}
      />
      <polygon
        points={`255,${floorY - 54} 825,${floorY - 54} 868,${floorY + 20} 212,${floorY + 20}`}
        fill="none"
        stroke="#FFE4A1"
        strokeWidth={2}
        opacity={0.55}
      />
    </g>
  );
};

/* ============================================================================
 * SCENE 2 — VALVE FLOOD HALL (Rings turn into bursting copper water pipes!)
 * ============================================================================ */

export const PlumbingHallStage: React.FC<{
  floorY?: number;
  floodProgress?: number;
}> = ({ floorY = 1492, floodProgress = 0 }) => {
  const uid = uidClean(useId());
  const fl = clamp(floodProgress, 0, 1);
  const horizonY = floorY - 118;

  return (
    <g pointerEvents="none">
      <defs>
        <linearGradient id={`pl-wall-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={fl > 0.3 ? '#1D3347' : '#4C362B'} />
          <stop offset="100%" stopColor={fl > 0.3 ? '#132433' : '#2D201A'} />
        </linearGradient>
        <linearGradient id={`pl-floor-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#3B4F62" />
          <stop offset="48%" stopColor="#233342" />
          <stop offset="100%" stopColor="#101922" />
        </linearGradient>
      </defs>

      <rect x={-260} y={-220} width={1600} height={horizonY + 220} fill={`url(#pl-wall-${uid})`} />

      {/* Subtle comic wall tile grid */}
      {Array.from({ length: 8 }).map((_, r) => (
        <line
          key={r}
          x1={-220}
          y1={420 + r * 125}
          x2={1300}
          y2={420 + r * 125}
          stroke="#FFFFFF"
          strokeWidth={1.5}
          opacity={0.07}
        />
      ))}

      {/* Unified Stage-Lock floor + rising blue water flood puddle! */}
      <rect x={-260} y={horizonY} width={1600} height={680} fill={`url(#pl-floor-${uid})`} />
      <line x1={-260} y1={horizonY} x2={1340} y2={horizonY} stroke="#7FA4C4" strokeWidth={3} opacity={0.4} />

      {fl > 0.02 && (
        <g opacity={fl * 0.85}>
          <ellipse cx={540} cy={floorY + 12} rx={420 * fl} ry={58 * fl} fill="#2A86C2" opacity={0.62} />
          <ellipse cx={540} cy={floorY + 6} rx={340 * fl} ry={38 * fl} fill="#76DCFF" opacity={0.34} />
        </g>
      )}
    </g>
  );
};

/* ============================================================================
 * SCENE 3 — 500 TOWELS & PLANET EARTH COMEDY STAGE
 * ============================================================================ */

export const TowelKingdomStage: React.FC<{
  floorY?: number;
  earthProgress?: number;
}> = ({ floorY = 1492, earthProgress = 0 }) => {
  const uid = uidClean(useId());
  const ep = clamp(earthProgress, 0, 1);
  const horizonY = floorY - 118;

  return (
    <g pointerEvents="none">
      <defs>
        <linearGradient id={`tk-bg-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#1B2845" />
          <stop offset="56%" stopColor="#2B4263" />
          <stop offset="100%" stopColor="#4F5A6E" />
        </linearGradient>
        <radialGradient id={`tk-glow-${uid}`} cx="50%" cy="44%" r="48%">
          <stop offset="0%" stopColor="#FFE5A8" stopOpacity={0.28 + ep * 0.2} />
          <stop offset="100%" stopColor="#FFE5A8" stopOpacity={0} />
        </radialGradient>
        <linearGradient id={`tk-floor-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#7C6148" />
          <stop offset="45%" stopColor="#4D3B2C" />
          <stop offset="100%" stopColor="#1F1712" />
        </linearGradient>
      </defs>

      <rect x={-260} y={-220} width={1600} height={horizonY + 220} fill={`url(#tk-bg-${uid})`} />
      <circle cx={540} cy={860} r={480} fill={`url(#tk-glow-${uid})`} />

      {/* Playful subtle comic sunburst rays behind the towel avalanche! */}
      {Array.from({ length: 12 }).map((_, i) => {
        const ang = (i * 30 * Math.PI) / 180;
        const x2 = 540 + Math.cos(ang) * 900;
        const y2 = 860 + Math.sin(ang) * 900;
        return (
          <line
            key={i}
            x1={540}
            y1={860}
            x2={x2}
            y2={y2}
            stroke="#FFF2CF"
            strokeWidth={24}
            opacity={0.04 + ep * 0.04}
          />
        );
      })}

      {/* Solid Stage-Lock wood floor */}
      <rect x={-260} y={horizonY} width={1600} height={680} fill={`url(#tk-floor-${uid})`} />
      <line x1={-260} y1={horizonY} x2={1340} y2={horizonY} stroke="#CFA876" strokeWidth={3} opacity={0.45} />
    </g>
  );
};

/* ============================================================================
 * SCENE 4 — NEESH DINING HALL TRANSFORMING INTO A GRAND ESPRESSO CAFÉ!
 * ============================================================================ */

export const NeeshCafeStage: React.FC<{
  floorY?: number;
  timeSec?: number;
  cafeProgress?: number;
}> = ({ floorY = 1492, timeSec = 0, cafeProgress = 0 }) => {
  const uid = uidClean(useId());
  const cp = clamp(cafeProgress, 0, 1);
  const horizonY = floorY - 118;

  // Festive café string bulbs strung gracefully across the upper room!
  const bulbs = [210, 320, 430, 540, 650, 760, 870];

  return (
    <g pointerEvents="none">
      <defs>
        <linearGradient id={`nc-wall-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#3B2326" />
          <stop offset="55%" stopColor="#52312E" />
          <stop offset="100%" stopColor="#321F1D" />
        </linearGradient>
        <linearGradient id={`nc-floor-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#85654B" />
          <stop offset="48%" stopColor="#4F3A2B" />
          <stop offset="100%" stopColor="#201711" />
        </linearGradient>
      </defs>

      <rect x={-260} y={-220} width={1600} height={horizonY + 220} fill={`url(#nc-wall-${uid})`} />
      {/* Warm wainscoting */}
      <rect x={-260} y={1185} width={1600} height={horizonY - 1185} fill="#2B1B18" />
      <line x1={-260} y1={1185} x2={1340} y2={1185} stroke="#D9AE62" strokeWidth={4} opacity={0.55} />

      {/* Warm Café Bistro String Lights popping ON when «هيفتح كافيه ولا إيه» hits! */}
      {cp > 0.02 && (
        <g opacity={cp}>
          <path
            d="M 150 510 Q 540 605 930 510"
            fill="none"
            stroke="#1C1412"
            strokeWidth={4}
          />
          {bulbs.map((bx, i) => {
            const norm = (bx - 540) / 390;
            const by = 558 - (1 - norm * norm) * -32 - 32 + (1 - norm * norm) * 44;
            const twinkle = 0.84 + 0.16 * Math.sin(timeSec * 8 + i * 1.4);
            return (
              <g key={i}>
                <circle cx={bx} cy={by + 12} r={44} fill="#FFE28F" opacity={0.28 * twinkle} />
                <circle cx={bx} cy={by + 12} r={11} fill="#FFF7D4" stroke="#E0A545" strokeWidth={2} />
              </g>
            );
          })}
        </g>
      )}

      {/* Stage-Lock tiled café floor */}
      <rect x={-260} y={horizonY} width={1600} height={680} fill={`url(#nc-floor-${uid})`} />
      <line x1={-260} y1={horizonY} x2={1340} y2={horizonY} stroke="#CFA46E" strokeWidth={3} opacity={0.48} />
    </g>
  );
};

/* ============================================================================
 * SCENE 5 — MODERN KITCHEN DISASTER ("وفي الآخر محدّش بيعرف يطبخ!")
 * Clean dark-navy upper kitchen wall (`y = 22%..44%`) ideal for Luminous-Float Outro!
 * ============================================================================ */

export const KitchenDisasterStage: React.FC<{
  floorY?: number;
  smokeIntensity?: number;
}> = ({ floorY = 1492, smokeIntensity = 0.5 }) => {
  const uid = uidClean(useId());
  const horizonY = floorY - 118;
  const sm = clamp(smokeIntensity, 0, 1);

  return (
    <g pointerEvents="none">
      <defs>
        <linearGradient id={`kd-wall-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#141922" />
          <stop offset="48%" stopColor="#262E3A" />
          <stop offset="100%" stopColor="#3B3838" />
        </linearGradient>
        <linearGradient id={`kd-floor-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#5D5854" />
          <stop offset="45%" stopColor="#393533" />
          <stop offset="100%" stopColor="#191616" />
        </linearGradient>
      </defs>

      <rect x={-260} y={-220} width={1600} height={horizonY + 220} fill={`url(#kd-wall-${uid})`} />

      {/* Subway tile kitchen backsplash along lower wall (`y = 950..1374`) */}
      <rect x={-220} y={960} width={1520} height={horizonY - 960} fill="#4A494C" opacity={0.62} />
      {[1020, 1080, 1140, 1200, 1260, 1320].map((ty, idx) => (
        <line key={idx} x1={-220} y1={ty} x2={1300} y2={ty} stroke="#232225" strokeWidth={2} opacity={0.42} />
      ))}
      {Array.from({ length: 12 }).map((_, c) => (
        <line
          key={c}
          x1={80 + c * 92}
          y1={960}
          x2={80 + c * 92}
          y2={horizonY}
          stroke="#232225"
          strokeWidth={1.8}
          opacity={0.32}
        />
      ))}

      {/* Kitchen wooden wall shelf on the right with spice jars */}
      <rect x={630} y={880} width={235} height={16} rx={4} fill="#7A563C" />
      {[662, 712, 762, 814].map((jx, idx) => (
        <rect
          key={idx}
          x={jx}
          y={840}
          width={28}
          height={40}
          rx={6}
          fill={idx % 2 === 0 ? '#D9AE62' : '#C95A42'}
          stroke="#261B15"
          strokeWidth={2}
        />
      ))}

      {/* Subtle warm fire glow behind stove area */}
      <ellipse cx={395} cy={1040} rx={240} ry={175} fill="#FF6F36" opacity={0.14 + sm * 0.14} />

      {/* Stage-Lock kitchen floor */}
      <rect x={-260} y={horizonY} width={1600} height={680} fill={`url(#kd-floor-${uid})`} />
      <line x1={-260} y1={horizonY} x2={1340} y2={horizonY} stroke="#8D8680" strokeWidth={3} opacity={0.45} />
    </g>
  );
};

/* ============================================================================
 * SUBTLE FOREGROUND FRAMING PIERS (strictly outside x ∈ [176, 904])
 * ============================================================================ */

export const ComicForegroundPiers: React.FC<{ color?: string }> = ({ color = '#120E0D' }) => (
  <g pointerEvents="none" opacity={0.72}>
    <rect x={-160} y={-220} width={220} height={2360} fill={color} />
    <rect x={1020} y={-220} width={220} height={2360} fill={color} />
  </g>
);
