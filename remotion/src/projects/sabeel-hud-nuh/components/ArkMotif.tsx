import React from 'react';

export interface ArkMotifProps {
  x: number;
  y: number;
  scale?: number;
  pitchDeg?: number;
  sailBillow?: number;
  flagWave?: number;
  lanternGlow?: number;
  opacity?: number;
  hullTone?: 'warm' | 'dark';
}

/**
 * Reusable layered Wooden Ark vector object with ribs, deck cabins, glowing lanterns,
 * billowing woven sail, masthead pennant, and rudder for smooth multi-scene animation.
 */
export const ArkMotif: React.FC<ArkMotifProps> = ({
  x,
  y,
  scale = 1,
  pitchDeg = 0,
  sailBillow = 12,
  flagWave = 0,
  lanternGlow = 0.85,
  opacity = 1,
  hullTone = 'warm',
}) => {
  const hullTop = hullTone === 'warm' ? '#C78E63' : '#584438';
  const hullMid = hullTone === 'warm' ? '#7D4D32' : '#352822';
  const hullDark = hullTone === 'warm' ? '#412517' : '#1E1512';
  const sailStart = hullTone === 'warm' ? '#FFF6E5' : '#A99C91';
  const sailEnd = hullTone === 'warm' ? '#D4AC7D' : '#655950';

  return (
    <g
      transform={`translate(${x} ${y}) scale(${scale}) rotate(${pitchDeg})`}
      opacity={opacity}
    >
      {/* Main Timber Masts */}
      <rect x="-8" y="-215" width="16" height="190" rx="5" fill="#7D4D32" stroke="#E6C9A8" strokeWidth="2.5" />
      <rect x="-112" y="-145" width="11" height="125" rx="4" fill="#633A25" stroke="#BA855E" strokeWidth="2" />

      {/* Fluttering Pennant at Main Mast Top */}
      <path
        d={`M 6 -212 Q 36 ${-220 + flagWave * 6} 68 ${-208 - flagWave * 8} Q 42 ${-194 + flagWave * 4} 6 -194 Z`}
        fill="#E6C9A8"
        stroke="#BA855E"
        strokeWidth="2"
      />

      {/* Giant Billowing Woven Main Sail */}
      <path
        d={`M -6 -196 Q ${82 + sailBillow} -125 6 -34 L -94 -46 Q ${-30 + sailBillow * 0.45} -120 -94 -184 Z`}
        fill={sailStart}
        fillOpacity="0.92"
        stroke={sailEnd}
        strokeWidth="3.5"
        strokeLinejoin="round"
      />
      {/* Sail Seam Curves */}
      <path
        d={`M -30 -186 Q ${40 + sailBillow * 0.75} -118 -26 -42`}
        fill="none"
        stroke={hullTop}
        strokeWidth="2"
        opacity="0.45"
      />
      <path
        d={`M -62 -184 Q ${6 + sailBillow * 0.55} -118 -58 -45`}
        fill="none"
        stroke={hullTop}
        strokeWidth="2"
        opacity="0.35"
      />

      {/* Secondary Fore-Sail */}
      <path
        d={`M -108 -136 Q ${-58 + sailBillow * 0.4} -95 -108 -42 L -164 -52 Q ${-128 + sailBillow * 0.25} -95 -162 -128 Z`}
        fill={sailStart}
        fillOpacity="0.82"
        stroke={sailEnd}
        strokeWidth="2.8"
      />

      {/* Rigging Lines */}
      <line x1="0" y1="-210" x2="178" y2="-40" stroke="rgba(230, 201, 168, 0.55)" strokeWidth="2" />
      <line x1="0" y1="-210" x2="-190" y2="-38" stroke="rgba(230, 201, 168, 0.55)" strokeWidth="2" />

      {/* Multi-Deck Covered Ark Cabin Structure */}
      <path
        d="M -138 -36 L -120 -78 L 122 -78 L 138 -36 Z"
        fill={hullMid}
        stroke="#E6C9A8"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path
        d="M -100 -78 L -84 -108 L 88 -108 L 102 -78 Z"
        fill={hullDark}
        stroke="#BA855E"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />

      {/* Glowing Cabin Lantern Windows */}
      {[-76, -26, 26, 76].map((wx, idx) => (
        <g key={idx} transform={`translate(${wx} -57)`}>
          <circle r="13" fill="#FFE7A3" opacity={0.28 * lanternGlow} />
          <rect
            x="-7"
            y="-9"
            width="14"
            height="18"
            rx="7"
            fill="#FFE7A3"
            opacity={lanternGlow}
            stroke="#FFF7EA"
            strokeWidth="1.5"
          />
        </g>
      ))}

      {/* Monumental Curved Wooden Ark Hull */}
      <path
        d="M -212 -44 C -160 -28 160 -28 212 -44 L 182 32 C 110 64 -110 64 -182 32 Z"
        fill={hullTop}
        stroke="#FFE7A3"
        strokeWidth="4"
        strokeLinejoin="round"
      />
      {/* Lower Dark Keel Band */}
      <path
        d="M -194 -4 C -90 12 90 12 194 -4 L 182 32 C 110 64 -110 64 -182 32 Z"
        fill={hullDark}
        opacity="0.92"
      />
      {/* Curved Timber Planks & Ribs */}
      <path
        d="M -196 -14 Q 0 6 196 -14"
        fill="none"
        stroke="#FFE7A3"
        strokeWidth="2.5"
        opacity="0.55"
      />
      {[-120, -60, 0, 60, 120].map((rx) => (
        <line
          key={rx}
          x1={rx}
          y1="-28"
          x2={rx * 0.9}
          y2="46"
          stroke="rgba(255, 231, 163, 0.25)"
          strokeWidth="2.5"
        />
      ))}

      {/* Ornamental Prow Stem & Aft Sternpost */}
      <path d="M 192 -38 Q 222 -64 214 -88" fill="none" stroke="#FFE7A3" strokeWidth="6" strokeLinecap="round" />
      <path d="M -192 -38 Q -220 -60 -212 -82" fill="none" stroke="#E6C9A8" strokeWidth="5" strokeLinecap="round" />
    </g>
  );
};
