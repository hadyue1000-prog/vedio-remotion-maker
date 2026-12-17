import React, { useId } from 'react';

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

function uidClean(raw: string): string {
  return raw.replace(/[^a-zA-Z0-9]/g, '');
}

/* ============================================================================
 * SCENE 1 — SUNLIT ARABESQUE COURTYARD STUDY (Scene 1)
 * ============================================================================ */

export const StudyCourtyardFarSky: React.FC<{ timeSec?: number }> = ({ timeSec = 0 }) => {
  const uid = uidClean(useId());
  const drift = Math.sin(timeSec * 0.5) * 18;
  return (
    <g pointerEvents="none">
      <defs>
        <linearGradient id={`az-s1sky-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#4F96C9" />
          <stop offset="56%" stopColor="#9ED0E8" />
          <stop offset="100%" stopColor="#FCE3B8" />
        </linearGradient>
      </defs>
      <rect x={-260} y={-220} width={1600} height={2360} fill={`url(#az-s1sky-${uid})`} />
      <circle cx={420} cy={620} r={140} fill="#FFF7D6" opacity={0.45} />
      <ellipse cx={330 + drift} cy={640} rx={155} ry={30} fill="#FFFFFF" opacity={0.68} />
      <ellipse cx={690 - drift * 0.7} cy={725} rx={170} ry={28} fill="#FFF4DE" opacity={0.58} />
    </g>
  );
};

export const StudyCourtyardStage: React.FC<{ floorY?: number }> = ({ floorY = 1490 }) => {
  const uid = uidClean(useId());
  const horizonY = floorY - 118;
  const archWin = 'M 255 1045 L 255 630 Q 255 510 415 470 Q 575 510 575 630 L 575 1045 Z';

  return (
    <g pointerEvents="none">
      <defs>
        <linearGradient id={`az-s1w-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#6D4A36" />
          <stop offset="56%" stopColor="#523628" />
          <stop offset="100%" stopColor="#322017" />
        </linearGradient>
        <linearGradient id={`az-s1f-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#8A6748" />
          <stop offset="46%" stopColor="#5C422E" />
          <stop offset="100%" stopColor="#261A12" />
        </linearGradient>
      </defs>

      <path
        fillRule="evenodd"
        d={`M -260 -220 H 1340 V ${horizonY} H -260 Z ${archWin}`}
        fill={`url(#az-s1w-${uid})`}
      />
      <path d={archWin} fill="none" stroke="#E2B96E" strokeWidth={7} opacity={0.72} />
      {/* Wainscoting */}
      <rect x={-260} y={1155} width={1600} height={horizonY - 1155} fill="#3A251B" />
      <line x1={-260} y1={1155} x2={1340} y2={1155} stroke="#D9AE62" strokeWidth={4} opacity={0.55} />

      {/* Warm floor + patterned Majlis carpet */}
      <rect x={-260} y={horizonY} width={1600} height={680} fill={`url(#az-s1f-${uid})`} />
      <line x1={-260} y1={horizonY} x2={1340} y2={horizonY} stroke="#C79E6B" strokeWidth={3} opacity={0.48} />
      <polygon
        points={`205,${floorY - 62} 875,${floorY - 62} 922,${floorY + 34} 158,${floorY + 34}`}
        fill="#1E4B43"
        stroke="#E5B869"
        strokeWidth={4}
      />
    </g>
  );
};

/* ============================================================================
 * SCENE 2 — WARM SCHOLAR'S MAJLIS LIBRARY (Scene 2)
 * ============================================================================ */

export const MajlisLibraryStage: React.FC<{ floorY?: number; timeSec?: number }> = ({
  floorY = 1490,
  timeSec = 0,
}) => {
  const uid = uidClean(useId());
  const horizonY = floorY - 118;
  const bookColors = ['#B83B3B', '#28665B', '#D9A043', '#3D5A80', '#7E4E60', '#5E7C4B'];
  const glowPulse = 0.9 + 0.1 * Math.sin(timeSec * 3.8);

  return (
    <g pointerEvents="none">
      <defs>
        <linearGradient id={`az-s2w-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#2B1E18" />
          <stop offset="55%" stopColor="#463125" />
          <stop offset="100%" stopColor="#2E2019" />
        </linearGradient>
        <radialGradient id={`az-s2glow-${uid}`} cx="50%" cy="44%" r="48%">
          <stop offset="0%" stopColor="#FFE4A1" stopOpacity={0.32 * glowPulse} />
          <stop offset="100%" stopColor="#FFE4A1" stopOpacity={0} />
        </radialGradient>
        <linearGradient id={`az-s2f-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#7C5E44" />
          <stop offset="48%" stopColor="#4D3929" />
          <stop offset="100%" stopColor="#1E1510" />
        </linearGradient>
      </defs>

      <rect x={-260} y={-220} width={1600} height={horizonY + 220} fill={`url(#az-s2w-${uid})`} />
      <circle cx={540} cy={820} r={460} fill={`url(#az-s2glow-${uid})`} />

      {/* Tall arched recessed wooden bookshelves packed with colorful antique manuscripts */}
      {[215, 575].map((bx, sIdx) => (
        <g key={sIdx}>
          <path
            d={`M ${bx} ${horizonY} L ${bx} 670 Q ${bx} 560 ${bx + 145} 528 Q ${bx + 290} 560 ${bx + 290} 670 L ${bx + 290} ${horizonY} Z`}
            fill="#231812"
            stroke="#C99B58"
            strokeWidth={4}
          />
          {[760, 890, 1020, 1150].map((sy, rIdx) => (
            <g key={rIdx}>
              <rect x={bx + 14} y={sy} width={262} height={10} fill="#6E4A2E" />
              {Array.from({ length: 9 }).map((_, c) => {
                const bh = 68 + ((c * 13 + rIdx * 17 + sIdx * 7) % 28);
                return (
                  <rect
                    key={c}
                    x={bx + 24 + c * 27}
                    y={sy - bh}
                    width={22}
                    height={bh}
                    rx={3}
                    fill={bookColors[(c + rIdx + sIdx) % bookColors.length]}
                    stroke="#1A110C"
                    strokeWidth={1.6}
                  />
                );
              })}
            </g>
          ))}
        </g>
      ))}

      {/* Stage-Lock Majlis floor */}
      <rect x={-260} y={horizonY} width={1600} height={680} fill={`url(#az-s2f-${uid})`} />
      <line x1={-260} y1={horizonY} x2={1340} y2={horizonY} stroke="#CFA56B" strokeWidth={3} opacity={0.46} />
    </g>
  );
};

/* ============================================================================
 * SCENE 3 — DREAMY FANTASY CHECKLIST STAGE (Scene 3)
 * ============================================================================ */

export const FantasyChecklistStage: React.FC<{ floorY?: number; timeSec?: number }> = ({
  floorY = 1490,
  timeSec = 0,
}) => {
  const uid = uidClean(useId());
  const horizonY = floorY - 118;

  return (
    <g pointerEvents="none">
      <defs>
        <linearGradient id={`az-s3bg-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#12213C" />
          <stop offset="56%" stopColor="#203A60" />
          <stop offset="100%" stopColor="#3B4D6B" />
        </linearGradient>
        <radialGradient id={`az-s3gl-${uid}`} cx="42%" cy="46%" r="50%">
          <stop offset="0%" stopColor="#FFE9A8" stopOpacity={0.28} />
          <stop offset="100%" stopColor="#FFE9A8" stopOpacity={0} />
        </radialGradient>
        <linearGradient id={`az-s3f-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#5C6275" />
          <stop offset="48%" stopColor="#353B4C" />
          <stop offset="100%" stopColor="#161924" />
        </linearGradient>
      </defs>

      <rect x={-260} y={-220} width={1600} height={horizonY + 220} fill={`url(#az-s3bg-${uid})`} />
      <circle cx={460} cy={880} r={470} fill={`url(#az-s3gl-${uid})`} />

      {/* Soft dreamy rotating sunburst rays behind the checklist */}
      <g transform={`rotate(${timeSec * 4} 460 880)`} opacity={0.07}>
        {Array.from({ length: 12 }).map((_, i) => {
          const ang = (i * 30 * Math.PI) / 180;
          return (
            <line
              key={i}
              x1={460}
              y1={880}
              x2={460 + Math.cos(ang) * 980}
              y2={880 + Math.sin(ang) * 980}
              stroke="#FFF4CC"
              strokeWidth={28}
            />
          );
        })}
      </g>

      <rect x={-260} y={horizonY} width={1600} height={680} fill={`url(#az-s3f-${uid})`} />
      <line x1={-260} y1={horizonY} x2={1340} y2={horizonY} stroke="#B8C4DB" strokeWidth={3} opacity={0.42} />
    </g>
  );
};

/* ============================================================================
 * SCENE 4 — GOLD VAULT TO RED ALERT STAGE (Scene 4)
 * ============================================================================ */

export const GoldVaultAlertStage: React.FC<{
  floorY?: number;
  alertProgress?: number;
  timeSec?: number;
}> = ({ floorY = 1490, alertProgress = 0, timeSec = 0 }) => {
  const uid = uidClean(useId());
  const horizonY = floorY - 118;
  const al = clamp(alertProgress, 0, 1);
  const pulse = 0.5 + 0.5 * Math.sin(timeSec * 9);

  return (
    <g pointerEvents="none">
      <defs>
        <linearGradient id={`az-s4gold-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#2B1F0F" />
          <stop offset="56%" stopColor="#543D1B" />
          <stop offset="100%" stopColor="#3A2811" />
        </linearGradient>
        <linearGradient id={`az-s4red-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#3B0D11" />
          <stop offset="58%" stopColor="#66191D" />
          <stop offset="100%" stopColor="#2E0B0E" />
        </linearGradient>
        <linearGradient id={`az-s4f-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={al > 0.4 ? '#4F2B2A' : '#6E5535'} />
          <stop offset="50%" stopColor={al > 0.4 ? '#2E1818' : '#3F2F1C'} />
          <stop offset="100%" stopColor="#160F0D" />
        </linearGradient>
      </defs>

      <rect x={-260} y={-220} width={1600} height={horizonY + 220} fill={`url(#az-s4gold-${uid})`} />
      {al > 0.01 && (
        <g opacity={al}>
          <rect x={-260} y={-220} width={1600} height={horizonY + 220} fill={`url(#az-s4red-${uid})`} />
          {/* Comic alarm warning pulse wash */}
          <circle cx={540} cy={760} r={460} fill="#FF4B42" opacity={0.14 * pulse} />
        </g>
      )}

      {/* Arched vault masonry details */}
      <path
        d={`M 185 ${horizonY} L 185 700 Q 185 520 540 465 Q 895 520 895 700 L 895 ${horizonY}`}
        fill="none"
        stroke={al > 0.4 ? '#FF8778' : '#E5B85C'}
        strokeWidth={5}
        opacity={0.42}
      />

      <rect x={-260} y={horizonY} width={1600} height={680} fill={`url(#az-s4f-${uid})`} />
      <line x1={-260} y1={horizonY} x2={1340} y2={horizonY} stroke="#D9AE62" strokeWidth={3} opacity={0.44} />
    </g>
  );
};

/* ============================================================================
 * SCENE 5 — EMERALD SPOTLIGHT SUSPENSE CHAMBER (Scene 5 — Sheikh Prepares Roast!)
 * ============================================================================ */

export const SheikhSpotlightStage: React.FC<{ floorY?: number; timeSec?: number }> = ({
  floorY = 1490,
  timeSec = 0,
}) => {
  const uid = uidClean(useId());
  const horizonY = floorY - 118;
  const breath = 0.92 + 0.08 * Math.sin(timeSec * 2.5);

  return (
    <g pointerEvents="none">
      <defs>
        <linearGradient id={`az-s5w-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#0C221F" />
          <stop offset="56%" stopColor="#163D36" />
          <stop offset="100%" stopColor="#122B28" />
        </linearGradient>
        <radialGradient id={`az-s5sp-${uid}`} cx="50%" cy="46%" r="48%">
          <stop offset="0%" stopColor="#FFE8A6" stopOpacity={0.34 * breath} />
          <stop offset="55%" stopColor="#D9A852" stopOpacity={0.12 * breath} />
          <stop offset="100%" stopColor="#D9A852" stopOpacity={0} />
        </radialGradient>
        <linearGradient id={`az-s5f-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#5C4D3B" />
          <stop offset="48%" stopColor="#352C22" />
          <stop offset="100%" stopColor="#14100D" />
        </linearGradient>
      </defs>

      <rect x={-260} y={-220} width={1600} height={horizonY + 220} fill={`url(#az-s5w-${uid})`} />
      <circle cx={540} cy={880} r={470} fill={`url(#az-s5sp-${uid})`} />

      {/* Dramatic warm conical spotlight from ceiling straight onto Sheikh Abu Aziza! */}
      <polygon points="410,0 670,0 820,1520 260,1520" fill="#FFECC0" opacity={0.11 * breath} />

      <path
        d={`M 215 ${horizonY} L 215 740 Q 215 530 540 465 Q 865 530 865 740 L 865 ${horizonY}`}
        fill="none"
        stroke="#E5B869"
        strokeWidth={4.5}
        opacity={0.48}
      />

      <rect x={-260} y={horizonY} width={1600} height={680} fill={`url(#az-s5f-${uid})`} />
      <line x1={-260} y1={horizonY} x2={1340} y2={horizonY} stroke="#CFA56B" strokeWidth={3} opacity={0.45} />
    </g>
  );
};

/* ============================================================================
 * SCENE 6 — GRAND COMEDY FINALE STAGE (Calm upper vault for Luminous-Float Outro!)
 * ============================================================================ */

export const KnockoutComedyStage: React.FC<{
  floorY?: number;
  burstProgress?: number;
  outroClear?: number;
  timeSec?: number;
}> = ({ floorY = 1490, burstProgress = 0, outroClear = 0, timeSec = 0 }) => {
  const uid = uidClean(useId());
  const horizonY = floorY - 118;
  const bp = clamp(burstProgress, 0, 1);
  const oc = clamp(outroClear, 0, 1);

  return (
    <g pointerEvents="none">
      <defs>
        <linearGradient id={`az-s6w-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#12182C" />
          <stop offset="54%" stopColor="#262545" />
          <stop offset="100%" stopColor="#3B2B3C" />
        </linearGradient>
        <radialGradient id={`az-s6burst-${uid}`} cx="50%" cy="56%" r="52%">
          <stop offset="0%" stopColor="#FFE99E" stopOpacity={(0.18 + bp * 0.44) * (1 - oc * 0.45)} />
          <stop offset="55%" stopColor="#EE8B4D" stopOpacity={(0.08 + bp * 0.18) * (1 - oc * 0.5)} />
          <stop offset="100%" stopColor="#EE8B4D" stopOpacity={0} />
        </radialGradient>
        <linearGradient id={`az-s6f-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#6D5844" />
          <stop offset="48%" stopColor="#423428" />
          <stop offset="100%" stopColor="#18120E" />
        </linearGradient>
      </defs>

      <rect x={-260} y={-220} width={1600} height={horizonY + 220} fill={`url(#az-s6w-${uid})`} />
      <circle cx={540} cy={1040} r={540} fill={`url(#az-s6burst-${uid})`} />

      {/* Festive comic golden starburst rays exploding outward right on «طلّقت أم عزيزة وأخذتها!!» */}
      {bp > 0.02 && (
        <g
          transform={`rotate(${timeSec * 12} 540 1050)`}
          opacity={bp * 0.14 * (1 - oc * 0.72)}
        >
          {Array.from({ length: 16 }).map((_, i) => {
            const ang = (i * 22.5 * Math.PI) / 180;
            return (
              <line
                key={i}
                x1={540}
                y1={1050}
                x2={540 + Math.cos(ang) * 950}
                y2={1050 + Math.sin(ang) * 950}
                stroke="#FFE89C"
                strokeWidth={22}
              />
            );
          })}
        </g>
      )}

      {/* Calm noble framing arch (leaving upper 22%..44% open & serene for Sabeel Outro!) */}
      <path
        d={`M 192 ${horizonY} L 192 780 Q 192 520 540 440 Q 888 520 888 780 L 888 ${horizonY}`}
        fill="none"
        stroke="#E8C274"
        strokeWidth={4.5}
        opacity={0.48}
      />

      <rect x={-260} y={horizonY} width={1600} height={680} fill={`url(#az-s6f-${uid})`} />
      <line x1={-260} y1={horizonY} x2={1340} y2={horizonY} stroke="#D9B16E" strokeWidth={3} opacity={0.48} />
    </g>
  );
};

export const StorybookForegroundPiers: React.FC<{ color?: string }> = ({ color = '#120E0D' }) => (
  <g pointerEvents="none" opacity={0.72}>
    <rect x={-160} y={-220} width={220} height={2360} fill={color} />
    <rect x={1020} y={-220} width={220} height={2360} fill={color} />
  </g>
);
