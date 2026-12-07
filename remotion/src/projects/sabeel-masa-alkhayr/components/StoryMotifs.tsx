import React, { useId } from 'react';

/**
 * Bespoke Sabeel Studio v7.1 Story Motifs for "مساء الخير يا أم أحمد"
 * 100% ZERO On-Screen Text, ZERO Digits, ZERO <feGaussianBlur>, Sculpted Volumetric Gradients
 *
 * Visual Storytelling Language:
 * 1. WeddingBandsEmblem    — Intertwined hammered-gold wedding rings (Act 1 opening: "من أول الزواج")
 * 2. FrostGreetingWave     — Cool slate-blue icy crescent (evening) / chilly morning sun + crystal frost stream ("مساء الخير / صباح الخير")
 * 3. SalamPeaceRibbon      — Radiant champagne-gold olive-leaf & sun-crescent peace ribbon ("السلام عليكم في الصباح وفي المساء")
 * 4. DayNightTimeArc       — Crisp architectural sky medallion flipping icy-night <-> frosty-morning during Scene 2's cold days
 * 5. SwirlingConfusionArcs — Purely abstract tangled geometric perplexity rings (ZERO "?" characters!) ("طب أنا عملت إيه؟")
 * 6. AhaLanternSpark       — Radiant warm golden brass star-burst spark ("أتكهن.. أقعد عن يساره!")
 * 7. TasleemArcDiagram     — Luminous Twin-Arc Fiqh Tasleem arcs (Right solid gold Fard vs Left dotted/zipping Sunnah!)
 * 8. SilkPeaceKnot         — Delicate golden ribbon tying gracefully into an infinity knot ("بصنعة لطافة يعني")
 */

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

/* ============================================================================
 * 1. INTERTWINED GOLD WEDDING BANDS (شرط أول الزواج)
 * ============================================================================ */
export const WeddingBandsEmblem: React.FC<{
  x: number;
  y: number;
  scale?: number;
  opacity?: number;
  timeSec?: number;
}> = ({ x, y, scale = 1, opacity = 1, timeSec = 0 }) => {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');
  if (opacity <= 0.01) return null;
  const floatY = Math.sin(timeSec * 2.1) * 5;
  const shimmer = 0.86 + Math.sin(timeSec * 3.8) * 0.14;

  return (
    <g transform={`translate(${x}, ${(y + floatY).toFixed(1)}) scale(${scale})`} opacity={opacity}>
      <defs>
        <radialGradient id={`wb-halo-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFE8A8" stopOpacity={0.38 * shimmer} />
          <stop offset="62%" stopColor="#BA855E" stopOpacity="0.12" />
          <stop offset="100%" stopColor="#BA855E" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`wb-gold-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFF7D6" />
          <stop offset="45%" stopColor="#E6B96E" />
          <stop offset="100%" stopColor="#9C6B34" />
        </linearGradient>
      </defs>

      <circle cx="0" cy="0" r="112" fill={`url(#wb-halo-${uid})`} />

      {/* Left wedding band */}
      <g transform="translate(-26, 2) rotate(-14)">
        <ellipse cx="0" cy="0" rx="40" ry="34" fill="none" stroke="#6E481F" strokeWidth="11" />
        <ellipse cx="0" cy="0" rx="40" ry="34" fill="none" stroke={`url(#wb-gold-${uid})`} strokeWidth="7.5" />
        <path d="M -28 -18 A 40 34 0 0 1 18 -29" fill="none" stroke="#FFFDF0" strokeWidth="2.4" strokeLinecap="round" opacity="0.88" />
      </g>

      {/* Right intertwined wedding band */}
      <g transform="translate(26, -2) rotate(14)">
        <ellipse cx="0" cy="0" rx="40" ry="34" fill="none" stroke="#6E481F" strokeWidth="11" />
        <ellipse cx="0" cy="0" rx="40" ry="34" fill="none" stroke={`url(#wb-gold-${uid})`} strokeWidth="7.5" />
        <path d="M -16 -30 A 40 34 0 0 1 30 -14" fill="none" stroke="#FFFDF0" strokeWidth="2.4" strokeLinecap="round" opacity="0.88" />
      </g>

      {/* Top interlocking overlap highlight */}
      <path d="M -8 -24 Q 4 -14 14 2" fill="none" stroke={`url(#wb-gold-${uid})`} strokeWidth="7.5" strokeLinecap="round" />

      {/* Delicate 4-point star glint */}
      <g transform={`translate(0, -48) scale(${(0.75 + Math.sin(timeSec * 5) * 0.25).toFixed(2)})`} fill="#FFF8DC">
        <path d="M 0 -14 L 3 -3 L 14 0 L 3 3 L 0 14 L -3 3 L -14 0 L -3 -3 Z" />
      </g>
    </g>
  );
};

/* ============================================================================
 * 2. FROST GREETING WAVE ("مساء الخير / صباح الخير" — Icy Polite Distance)
 * ============================================================================ */
export const FrostGreetingWave: React.FC<{
  x: number;
  y: number;
  /** Direction wave drifts (-1 = toward left, 1 = toward right) */
  direction?: 1 | -1;
  /** 'evening' = icy frost crescent | 'morning' = chilly pale-blue morning sun */
  variant?: 'evening' | 'morning';
  /** 0..1 entrance/expansion progress */
  progress?: number;
  scale?: number;
  timeSec?: number;
}> = ({ x, y, direction = -1, variant = 'evening', progress = 1, scale = 1, timeSec = 0 }) => {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');
  const p = clamp(progress, 0, 1);
  if (p <= 0.01) return null;

  const driftX = direction * (p * 42 + Math.sin(timeSec * 3.4) * 5);
  const floatY = Math.cos(timeSec * 2.6) * 4;

  const renderCrystal = (cx: number, cy: number, r: number, rot: number, op: number) => (
    <g transform={`translate(${cx.toFixed(1)}, ${cy.toFixed(1)}) rotate(${rot.toFixed(1)})`} opacity={op}>
      {[0, 60, 120].map((ang) => (
        <line
          key={ang}
          x1={-r}
          y1="0"
          x2={r}
          y2="0"
          stroke="#DCEEFF"
          strokeWidth="2.1"
          strokeLinecap="round"
          transform={`rotate(${ang})`}
        />
      ))}
      <circle cx="0" cy="0" r={r * 0.24} fill="#FFFFFF" />
    </g>
  );

  return (
    <g
      transform={`translate(${(x + driftX).toFixed(1)}, ${(y + floatY).toFixed(1)}) scale(${(scale * (0.65 + p * 0.35)).toFixed(3)})`}
      opacity={p}
    >
      <defs>
        <radialGradient id={`fr-glow-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#CBE8FF" stopOpacity="0.46" />
          <stop offset="52%" stopColor="#68A8E8" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#3B6DA8" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`fr-ice-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F2FAFF" />
          <stop offset="50%" stopColor="#9ED0FA" />
          <stop offset="100%" stopColor="#4F86C6" />
        </linearGradient>
        <linearGradient id={`fr-stream-${uid}`} x1={direction < 0 ? '100%' : '0%'} y1="50%" x2={direction < 0 ? '0%' : '100%'} y2="50%">
          <stop offset="0%" stopColor="#BCE2FF" stopOpacity="0.72" />
          <stop offset="65%" stopColor="#7AB5ED" stopOpacity="0.32" />
          <stop offset="100%" stopColor="#7AB5ED" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Cool icy ambient halo */}
      <ellipse cx="0" cy="0" rx="132" ry="96" fill={`url(#fr-glow-${uid})`} />

      {/* Crisp chilly breeze ribbons streaming in greeting direction */}
      <g transform={`scale(${direction}, 1)`} fill="none" stroke={`url(#fr-stream-${uid})`} strokeLinecap="round">
        <path
          d={`M -92 -24 Q -24 ${(-36 + Math.sin(timeSec * 5) * 6).toFixed(1)} 52 -16 T 132 -26`}
          strokeWidth="3.8"
          strokeDasharray="160"
          strokeDashoffset={((1 - p) * 160).toFixed(1)}
        />
        <path
          d={`M -78 18 Q -12 ${(32 + Math.cos(timeSec * 4.6) * 6).toFixed(1)} 64 14 T 124 24`}
          strokeWidth="2.8"
          strokeDasharray="150"
          strokeDashoffset={((1 - p) * 150).toFixed(1)}
        />
      </g>

      {/* Central Sculpted Emblem: Chilly Crescent (Evening) OR Frosty Pale Sun (Morning) */}
      {variant === 'evening' ? (
        <g>
          {/* Sculpted Frost Crescent Moon */}
          <path
            d="M 14 -44 A 46 46 0 1 0 42 32 A 35 35 0 1 1 14 -44 Z"
            fill={`url(#fr-ice-${uid})`}
            stroke="#E8F6FF"
            strokeWidth="2.2"
          />
          {/* Crisp inner specular arc */}
          <path
            d="M -18 -26 A 36 36 0 0 0 -10 26"
            fill="none"
            stroke="#FFFFFF"
            strokeOpacity="0.7"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
        </g>
      ) : (
        <g>
          {/* Chilly Pale-Blue Morning Sun */}
          <circle cx="0" cy="0" r="30" fill={`url(#fr-ice-${uid})`} stroke="#F0F9FF" strokeWidth="2.2" />
          <circle cx="-8" cy="-8" r="10" fill="#FFFFFF" opacity="0.45" />
          {Array.from({ length: 8 }).map((_, idx) => {
            const ang = idx * 45 + timeSec * 14;
            return (
              <line
                key={idx}
                x1="0"
                y1="-40"
                x2="0"
                y2="-52"
                stroke="#CFE9FF"
                strokeWidth="3.4"
                strokeLinecap="round"
                transform={`rotate(${ang.toFixed(1)})`}
              />
            );
          })}
        </g>
      )}

      {/* Drifting crystalline frost stars */}
      {renderCrystal(-76 * direction, -32, 10, timeSec * 28, 0.85 * p)}
      {renderCrystal(68 * direction, -36, 13, -timeSec * 22 + 20, 0.92 * p)}
      {renderCrystal(86 * direction, 26, 9, timeSec * 34 + 12, 0.78 * p)}
      {renderCrystal(-54 * direction, 38, 7.5, -timeSec * 30, 0.72 * p)}
    </g>
  );
};

/* ============================================================================
 * 3. SALAM PEACE RIBBON ("السلام عليكم" — Radiant Golden Affection & Sakina)
 * ============================================================================ */
export const SalamPeaceRibbon: React.FC<{
  x: number;
  y: number;
  direction?: 1 | -1;
  /** Show both warm morning sun & golden evening crescent ("في الصباح وفي المساء") */
  showDayNightPair?: number;
  progress?: number;
  scale?: number;
  timeSec?: number;
}> = ({ x, y, direction = -1, showDayNightPair = 0, progress = 1, scale = 1, timeSec = 0 }) => {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');
  const p = clamp(progress, 0, 1);
  if (p <= 0.01) return null;

  const pairP = clamp(showDayNightPair, 0, 1);
  const floatY = Math.sin(timeSec * 2.4) * 5;
  const pulse = 0.92 + Math.sin(timeSec * 4.2) * 0.08;

  return (
    <g
      transform={`translate(${x}, ${(y + floatY).toFixed(1)}) scale(${(scale * (0.72 + p * 0.28)).toFixed(3)})`}
      opacity={p}
    >
      <defs>
        <radialGradient id={`sp-halo-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFF5CC" stopOpacity={0.54 * pulse} />
          <stop offset="50%" stopColor="#F2BC68" stopOpacity="0.24" />
          <stop offset="100%" stopColor="#BA855E" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`sp-gold-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFF9DF" />
          <stop offset="50%" stopColor="#F5CA72" />
          <stop offset="100%" stopColor="#C4833F" />
        </linearGradient>
        <linearGradient id={`sp-ribbon-${uid}`} x1="0%" y1="50%" x2="100%" y2="50%">
          <stop offset="0%" stopColor="#FFE49C" stopOpacity="0" />
          <stop offset="28%" stopColor="#FFF0B8" stopOpacity="0.88" />
          <stop offset="72%" stopColor="#F2BD66" stopOpacity="0.88" />
          <stop offset="100%" stopColor="#FFE49C" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Lush honey-gold ambient warmth */}
      <ellipse cx="0" cy="0" rx="165" ry="110" fill={`url(#sp-halo-${uid})`} />

      {/* Flowing warm golden silk ribbon bridging husband & wife */}
      <g transform={`scale(${direction}, 1)`} fill="none" strokeLinecap="round">
        <path
          d={`M -138 14 C -74 -28, -14 28, 56 -10 C 94 -30, 122 -14, 142 -2`}
          stroke={`url(#sp-ribbon-${uid})`}
          strokeWidth="6.5"
          strokeDasharray="340"
          strokeDashoffset={((1 - p) * 340).toFixed(1)}
        />
        <path
          d={`M -124 28 C -58 -8, 4 38, 72 4 C 102 -12, 124 2, 136 12`}
          stroke="#FFF6D4"
          strokeOpacity="0.58"
          strokeWidth="2.4"
          strokeDasharray="310"
          strokeDashoffset={((1 - p) * 310).toFixed(1)}
        />
      </g>

      {/* Sculpted Golden Olive-Leaf Peace Sprig in center */}
      <g transform="translate(0, -6)">
        <path d="M -36 16 Q -4 4 38 -18" fill="none" stroke={`url(#sp-gold-${uid})`} strokeWidth="4" strokeLinecap="round" />
        {/* Delicate paired olive leaves */}
        {[
          { lx: -20, ly: 8, rot: -42 },
          { lx: -4, ly: 2, rot: 26 },
          { lx: 8, ly: -5, rot: -48 },
          { lx: 22, ly: -10, rot: 22 },
        ].map((leaf, idx) => (
          <path
            key={idx}
            d="M 0 0 Q 10 -12 24 -4 Q 12 10 0 0 Z"
            fill={`url(#sp-gold-${uid})`}
            stroke="#FFF9E0"
            strokeWidth="1.2"
            transform={`translate(${leaf.lx}, ${leaf.ly}) rotate(${leaf.rot}) scale(0.95)`}
          />
        ))}
      </g>

      {/* Warm Golden Sun & Evening Crescent Harmony Pair ("في الصباح وفي المساء") */}
      {pairP > 0.02 && (
        <g opacity={pairP}>
          {/* Warm Morning Sun (left orbit) */}
          <g transform={`translate(${(-72 * pairP).toFixed(1)}, -56) scale(${(0.75 + pairP * 0.25).toFixed(2)})`}>
            <circle cx="0" cy="0" r="16" fill={`url(#sp-gold-${uid})`} stroke="#FFF8DE" strokeWidth="1.6" />
            {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
              <line
                key={a}
                x1="0"
                y1="-22"
                x2="0"
                y2="-28"
                stroke="#FFE8A6"
                strokeWidth="2.4"
                strokeLinecap="round"
                transform={`rotate(${(a + timeSec * 16).toFixed(1)})`}
              />
            ))}
          </g>
          {/* Warm Golden Evening Crescent (right orbit) */}
          <g transform={`translate(${(72 * pairP).toFixed(1)}, -56) scale(${(0.75 + pairP * 0.25).toFixed(2)})`}>
            <path
              d="M 5 -22 A 22 22 0 1 0 19 16 A 17 17 0 1 1 5 -22 Z"
              fill={`url(#sp-gold-${uid})`}
              stroke="#FFF8DE"
              strokeWidth="1.6"
            />
          </g>
        </g>
      )}

      {/* Rising golden warmth motes */}
      {[
        { ox: -56, oy: -28, s: 5 },
        { ox: 46, oy: -34, s: 6 },
        { ox: 12, oy: 36, s: 4.5 },
        { ox: -34, oy: 40, s: 4 },
      ].map((m, idx) => (
        <circle
          key={idx}
          cx={m.ox + Math.sin(timeSec * 3 + idx) * 6}
          cy={m.oy - ((timeSec * 14 + idx * 12) % 24)}
          r={m.s}
          fill="#FFF4C8"
          opacity={0.75 * p}
        />
      ))}
    </g>
  );
};

/* ============================================================================
 * 4. DAY/NIGHT SKY MEDALLION (Scene 2 Time-Lapse: "مساء الخير! صباح الخير!")
 * ============================================================================ */
export const DayNightTimeArc: React.FC<{
  x: number;
  y: number;
  /** 0 = chilly evening crescent, 1 = frosty pale morning sun */
  dayMix: number;
  opacity?: number;
  timeSec?: number;
}> = ({ x, y, dayMix, opacity = 1, timeSec = 0 }) => {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');
  const d = clamp(dayMix, 0, 1);
  if (opacity <= 0.01) return null;

  // Smooth orbital flip between crescent & chilly sun
  const moonAngle = -d * 180;
  const sunAngle = (1 - d) * 180;

  return (
    <g transform={`translate(${x}, ${y})`} opacity={opacity}>
      <defs>
        <clipPath id={`dn-clip-${uid}`}>
          <path d="M -112 40 L -112 -20 A 112 112 0 0 1 112 -20 L 112 40 Z" />
        </clipPath>
        <linearGradient id={`dn-sky-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={d < 0.5 ? '#0C172C' : '#3A628F'} />
          <stop offset="100%" stopColor={d < 0.5 ? '#1D3354' : '#85B3DC'} />
        </linearGradient>
      </defs>

      {/* Architectural arched clerestory skylight frame */}
      <g clipPath={`url(#dn-clip-${uid})`}>
        <rect x="-120" y="-135" width="240" height="185" fill={`url(#dn-sky-${uid})`} />

        {/* Orbiting icy crescent moon */}
        <g transform={`translate(0, 38) rotate(${moonAngle.toFixed(1)}) translate(0, -82)`} opacity={1 - d * 0.85}>
          <path
            d="M 8 -28 A 28 28 0 1 0 24 20 A 21 21 0 1 1 8 -28 Z"
            fill="#DCEEFF"
            stroke="#FFFFFF"
            strokeWidth="1.8"
          />
        </g>

        {/* Orbiting frosty morning sun */}
        <g transform={`translate(0, 38) rotate(${sunAngle.toFixed(1)}) translate(0, -82)`} opacity={d}>
          <circle cx="0" cy="0" r="24" fill="#E8F5FF" stroke="#FFFFFF" strokeWidth="2" />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
            <line
              key={a}
              x1="0"
              y1="-30"
              x2="0"
              y2="-40"
              stroke="#D2EBFF"
              strokeWidth="2.8"
              strokeLinecap="round"
              transform={`rotate(${(a + timeSec * 18).toFixed(1)})`}
            />
          ))}
        </g>
      </g>

      {/* Sculpted arched bronze-slate transom mullion */}
      <path
        d="M -112 40 L -112 -20 A 112 112 0 0 1 112 -20 L 112 40 Z"
        fill="none"
        stroke="#7A8CA6"
        strokeWidth="7"
      />
      <line x1="0" y1="-130" x2="0" y2="40" stroke="#53637A" strokeWidth="4" />
      <line x1="-112" y1="-18" x2="112" y2="-18" stroke="#53637A" strokeWidth="4" />
    </g>
  );
};

/* ============================================================================
 * 5. SWIRLING CONFUSION ARCS (ZERO "?" TEXT! Pure Geometric Perplexity)
 * ============================================================================ */
export const SwirlingConfusionArcs: React.FC<{
  x: number;
  y: number;
  intensity: number;
  /** 0 = actively spinning puzzled, 1 = stalled dead-end ("ما حصلش") */
  stalled?: number;
  timeSec?: number;
}> = ({ x, y, intensity, stalled = 0, timeSec = 0 }) => {
  const p = clamp(intensity, 0, 1);
  if (p <= 0.01) return null;
  const st = clamp(stalled, 0, 1);
  const spin = timeSec * (1 - st * 0.88);

  return (
    <g transform={`translate(${x}, ${y}) scale(${(0.7 + p * 0.3).toFixed(3)})`} opacity={p}>
      {/* Tangled opposing segmented rings conveying mental bewilderment without any letters */}
      <g transform={`rotate(${(spin * 52).toFixed(1)})`}>
        <circle
          cx="0"
          cy="0"
          r="64"
          fill="none"
          stroke={st > 0.5 ? '#849BB8' : '#E6C9A8'}
          strokeWidth="3.6"
          strokeDasharray="48 26 18 28"
          strokeLinecap="round"
        />
      </g>
      <g transform={`rotate(${(-spin * 74).toFixed(1)})`}>
        <circle
          cx="0"
          cy="0"
          r="44"
          fill="none"
          stroke="#9CC6F2"
          strokeWidth="3.2"
          strokeDasharray="34 22 14 24"
          strokeLinecap="round"
        />
      </g>
      <g transform={`rotate(${(spin * 95).toFixed(1)})`}>
        <circle
          cx="0"
          cy="0"
          r="24"
          fill="none"
          stroke="#FFE49C"
          strokeWidth="2.8"
          strokeDasharray="20 18"
          strokeLinecap="round"
        />
      </g>

      {/* Orbiting puzzled spark dots */}
      {[0, 1, 2].map((i) => {
        const a = spin * 2.2 + i * 2.1;
        const r = 78 + Math.sin(timeSec * 3 + i) * 6;
        return (
          <circle
            key={i}
            cx={Math.cos(a) * r}
            cy={Math.sin(a) * r * 0.62}
            r={4.6 - st * 1.4}
            fill={i === 1 ? '#FFE49C' : '#A8D0F5'}
            opacity={0.85}
          />
        );
      })}
    </g>
  );
};

/* ============================================================================
 * 6. AHA! GOLDEN LANTERN SPARK (Scene 3 Realization: "أقوم قاعدة عن يساره!")
 * ============================================================================ */
export const AhaLanternSpark: React.FC<{
  x: number;
  y: number;
  progress: number;
  timeSec?: number;
}> = ({ x, y, progress, timeSec = 0 }) => {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');
  const p = clamp(progress, 0, 1);
  if (p <= 0.01) return null;

  const pulse = 0.92 + Math.sin(timeSec * 7.5) * 0.08;

  return (
    <g transform={`translate(${x}, ${y}) scale(${(p * pulse).toFixed(3)})`} opacity={p}>
      <defs>
        <radialGradient id={`aha-glow-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFFBE6" stopOpacity="0.88" />
          <stop offset="42%" stopColor="#FFE084" stopOpacity="0.42" />
          <stop offset="100%" stopColor="#D69442" stopOpacity="0" />
        </radialGradient>
      </defs>

      <circle cx="0" cy="0" r="92" fill={`url(#aha-glow-${uid})`} />

      {/* 8-point sculpted brass star burst */}
      <g transform={`rotate(${(timeSec * 18).toFixed(1)})`}>
        <path
          d="M 0 -46 L 8 -10 L 44 0 L 8 10 L 0 46 L -8 10 L -44 0 L -8 -10 Z"
          fill="#FFF6D0"
          stroke="#F0B85A"
          strokeWidth="2"
        />
        <path
          d="M 0 -28 L 5 -6 L 28 0 L 5 6 L 0 28 L -5 6 L -28 0 L -5 -6 Z"
          fill="#FFE084"
          transform="rotate(45)"
        />
      </g>

      {/* Crisp expanding spark ring */}
      <circle
        cx="0"
        cy="0"
        r={(34 + p * 36).toFixed(1)}
        fill="none"
        stroke="#FFF4C4"
        strokeWidth="2.4"
        strokeDasharray="10 10"
        opacity={0.72}
      />
    </g>
  );
};

/* ============================================================================
 * 7. TASLEEM TWIN-ARC DIAGRAM (Scene 3 Dream & Scene 4 Fiqh Reveal — ZERO TEXT!)
 * ============================================================================ */
export const TasleemTwinArcs: React.FC<{
  x: number;
  y: number;
  /** 0..1 Right Tasleem golden highlight (Obligatory First Tasleem) */
  rightProgress: number;
  /** 0..1 Left Tasleem visibility (Second Tasleem — optional!) */
  leftProgress: number;
  /** 0..1 Left arc gracefully sealing/vanishing in Scene 4 ("ممكن ما تقولش التانية!") */
  leftDismiss?: number;
  /** Emphasize Right Fard golden crown seal */
  fardSeal?: number;
  scale?: number;
  timeSec?: number;
}> = ({
  x,
  y,
  rightProgress,
  leftProgress,
  leftDismiss = 0,
  fardSeal = 0,
  scale = 1,
  timeSec = 0,
}) => {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');
  const rp = clamp(rightProgress, 0, 1);
  const lp = clamp(leftProgress, 0, 1);
  const ld = clamp(leftDismiss, 0, 1);
  const fs = clamp(fardSeal, 0, 1);

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      <defs>
        <linearGradient id={`ta-gold-${uid}`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#FFE49C" />
          <stop offset="55%" stopColor="#FFF4CC" />
          <stop offset="100%" stopColor="#E6A94C" />
        </linearGradient>
        <radialGradient id={`ta-seal-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFFBE0" stopOpacity={0.75 * fs} />
          <stop offset="55%" stopColor="#FFD872" stopOpacity={0.32 * fs} />
          <stop offset="100%" stopColor="#FFD872" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* RIGHT TASLEEM ARC — Solid Radiant Gold (Fard / First Tasleem) */}
      {rp > 0.01 && (
        <g opacity={rp}>
          {fs > 0.02 && <circle cx="155" cy="-42" r={88 + Math.sin(timeSec * 6) * 8} fill={`url(#ta-seal-${uid})`} />}
          <path
            d="M 18 14 C 54 -54, 128 -68, 186 -26"
            fill="none"
            stroke={`url(#ta-gold-${uid})`}
            strokeWidth={7 + fs * 4}
            strokeLinecap="round"
            strokeDasharray="240"
            strokeDashoffset={((1 - rp) * 240).toFixed(1)}
          />
          {/* Sculpted arrowhead pointing right */}
          <path
            d="M 164 -44 L 194 -22 L 160 -12"
            fill="none"
            stroke="#FFF8DC"
            strokeWidth={6 + fs * 2.5}
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity={rp}
          />
          {/* Gleaming Fard Check-Seal Jewel on the Right Arc */}
          {fs > 0.05 && (
            <g transform={`translate(152, -74) scale(${(0.5 + fs * 0.55).toFixed(2)})`} opacity={fs}>
              <circle cx="0" cy="0" r="24" fill="#2A1D12" stroke="#FFE49C" strokeWidth="3.5" />
              {/* Clean graphical checkmark (ZERO letters!) */}
              <path
                d="M -10 1 L -3 9 L 11 -9"
                fill="none"
                stroke="#FFF7D6"
                strokeWidth="4.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </g>
          )}
        </g>
      )}

      {/* LEFT TASLEEM ARC — Dotted / Optional -> Vanishes with crisp visual dismiss in Scene 4 */}
      {lp > 0.01 && (
        <g opacity={lp * (1 - ld * 0.88)}>
          <path
            d="M -18 14 C -54 -54, -128 -68, -186 -26"
            fill="none"
            stroke={ld > 0.05 ? '#8FA9C8' : '#FFE49C'}
            strokeWidth={ld > 0.05 ? 4.5 : 6.5}
            strokeDasharray={ld > 0.05 ? '11 11' : '240'}
            strokeDashoffset={ld > 0.05 ? (timeSec * 22).toFixed(1) : ((1 - lp) * 240).toFixed(1)}
            strokeLinecap="round"
          />
          <path
            d="M -164 -44 L -194 -22 L -160 -12"
            fill="none"
            stroke={ld > 0.05 ? '#8FA9C8' : '#FFF8DC'}
            strokeWidth="5.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      )}

      {/* Crisp silver-crimson graphic cross-dismiss shimmer when Left Arc is skipped */}
      {ld > 0.12 && (
        <g transform={`translate(-138, -52) scale(${(0.7 + ld * 0.35).toFixed(2)})`} opacity={Math.sin(ld * Math.PI * 0.85) * 0.92 + 0.1}>
          <circle cx="0" cy="0" r="22" fill="rgba(22, 28, 42, 0.82)" stroke="#9CC2E8" strokeWidth="2.8" />
          <line x1="-9" y1="-9" x2="9" y2="9" stroke="#D8ECFF" strokeWidth="3.8" strokeLinecap="round" />
          <line x1="9" y1="-9" x2="-9" y2="9" stroke="#D8ECFF" strokeWidth="3.8" strokeLinecap="round" />
        </g>
      )}
    </g>
  );
};

/* ============================================================================
 * 8. SILK RECONCILIATION BOW (Scene 3 Dream Finale: "بصنعة لطافة يعني")
 * ============================================================================ */
export const SilkPeaceKnot: React.FC<{
  x: number;
  y: number;
  progress: number;
  scale?: number;
  timeSec?: number;
}> = ({ x, y, progress, scale = 1, timeSec = 0 }) => {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');
  const p = clamp(progress, 0, 1);
  if (p <= 0.01) return null;

  const floatY = Math.sin(timeSec * 2.4) * 4;

  return (
    <g transform={`translate(${x}, ${(y + floatY).toFixed(1)}) scale(${(scale * (0.7 + p * 0.3)).toFixed(3)})`} opacity={p}>
      <defs>
        <linearGradient id={`sk-gold-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFF8DE" />
          <stop offset="50%" stopColor="#F5C772" />
          <stop offset="100%" stopColor="#C2813D" />
        </linearGradient>
      </defs>
      {/* Graceful infinity silk bow */}
      <path
        d="M 0 0 C -26 -38, -84 -32, -80 0 C -76 32, -24 28, 0 0 C 24 -28, 76 -32, 80 0 C 84 32, 26 38, 0 0 Z"
        fill="none"
        stroke={`url(#sk-gold-${uid})`}
        strokeWidth="7.5"
        strokeLinecap="round"
        strokeDasharray="420"
        strokeDashoffset={((1 - p) * 420).toFixed(1)}
      />
      {/* Trailing gentle silk ribbons */}
      <path
        d="M -6 6 Q -24 32 -44 48 M 6 6 Q 24 32 44 48"
        fill="none"
        stroke="#FFE8A8"
        strokeWidth="4.5"
        strokeLinecap="round"
        opacity={p * 0.85}
      />
      <circle cx="0" cy="0" r="9.5" fill="#FFF7D8" stroke="#C88740" strokeWidth="2.5" />
    </g>
  );
};
