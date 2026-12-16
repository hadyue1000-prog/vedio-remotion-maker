import React, { useId } from 'react';

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

function uidClean(raw: string): string {
  return raw.replace(/[^a-zA-Z0-9]/g, '');
}

/**
 * Sabeel Studio v10.0 — 100% Procedural Code-Built Multi-Plane Architectural Worlds (`sabeel-hukm-almusiqa-v10`)
 *
 * TRUE 2.5D STAGE-LOCK ARCHITECTURE (Zero Floating / Zero Floor-Gap Guarantee!):
 *  - `*FarSky` components render in `CinemaCameraShell.background` (`0.32×` deep parallax):
 *    distant skies, drifting clouds, crimson horizon slits, and sunset domes visible THROUGH open arches & windows.
 *  - `*Stage` components render in `CinemaCameraShell.midground` (`1.00×` hero camera plane, right behind characters & props):
 *    walls with genuine `evenodd` arch/window cutouts, alcove shelves, bookshelves, floors, carpets, puddles, & tabletops.
 *    Because walls, floors, shelves, and characters share the EXACT SAME `1.00×` camera transform,
 *    feet & props stay 100% physically anchored to the architecture under every zoom, pan, or punch-in!
 */

/* ============================================================================
 * SCENE 1 — SANCTUARY QUESTION HALL (رواق السؤال والميزان)
 * ============================================================================ */

export const SanctuaryFarSky: React.FC<{
  decisionStrength?: number;
  rms?: number;
}> = ({ decisionStrength = 0, rms = 0 }) => {
  const uid = uidClean(useId());
  const d = clamp(decisionStrength, 0, 1);
  return (
    <g pointerEvents="none">
      <defs>
        <linearGradient id={`s1-far-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#120E0B" />
          <stop offset="46%" stopColor="#261B13" />
          <stop offset="100%" stopColor="#16100C" />
        </linearGradient>
        <radialGradient id={`s1-oc-${uid}`} cx="50%" cy="22%" r="52%">
          <stop offset="0%" stopColor="#FFF7DF" stopOpacity={0.44 + d * 0.16 + rms * 0.08} />
          <stop offset="45%" stopColor="#E6C28E" stopOpacity={0.18 + d * 0.08} />
          <stop offset="100%" stopColor="#E6C28E" stopOpacity={0} />
        </radialGradient>
      </defs>
      <rect x={-220} y={-200} width={1520} height={2320} fill={`url(#s1-far-${uid})`} />
      <ellipse cx={540} cy={360} rx={520} ry={390} fill={`url(#s1-oc-${uid})`} />
    </g>
  );
};

export const SanctuaryQuestionHallStage: React.FC<{
  floorY?: number;
  decisionStrength?: number;
  timeSec?: number;
}> = ({ floorY = 1356, decisionStrength = 0, timeSec = 0 }) => {
  const uid = uidClean(useId());
  const d = clamp(decisionStrength, 0, 1);
  const sconceFlicker = 0.88 + 0.12 * Math.sin(timeSec * 5.2) * Math.cos(timeSec * 3.1);

  return (
    <g pointerEvents="none">
      <defs>
        {/* Split RTL gouache plaster wall: cool hesitant slate LEFT -> warm golden travertine RIGHT */}
        <linearGradient id={`s1-wall-${uid}`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#141722" />
          <stop offset="35%" stopColor="#241C16" />
          <stop offset="68%" stopColor="#38281B" />
          <stop offset="100%" stopColor="#523A25" />
        </linearGradient>
        <linearGradient id={`s1-vert-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#0C0907" stopOpacity={0.72} />
          <stop offset="30%" stopColor="#1B140F" stopOpacity={0.14} />
          <stop offset="82%" stopColor="#2B1F16" stopOpacity={0.08} />
          <stop offset="100%" stopColor="#0E0A07" stopOpacity={0.48} />
        </linearGradient>
        <linearGradient id={`s1-flr-${uid}`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#131620" />
          <stop offset="48%" stopColor="#241B14" />
          <stop offset="100%" stopColor="#3B291B" />
        </linearGradient>
        <radialGradient id={`s1-pool-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFE9B5" stopOpacity={0.3 + d * 0.16} />
          <stop offset="65%" stopColor="#BA855E" stopOpacity={0.1} />
          <stop offset="100%" stopColor="#BA855E" stopOpacity={0} />
        </radialGradient>
      </defs>

      {/* Plaster hall wall with TRUE `evenodd` central pointed arch opening exposing 0.32x depth vault behind! */}
      <path
        fillRule="evenodd"
        d={`M -220 -200 H 1300 V ${floorY} H -220 Z M 292 ${floorY} L 292 618 Q 292 385 540 285 Q 788 385 788 618 L 788 ${floorY} Z`}
        fill={`url(#s1-wall-${uid})`}
      />
      <path
        fillRule="evenodd"
        d={`M -220 -200 H 1300 V ${floorY} H -220 Z M 292 ${floorY} L 292 618 Q 292 385 540 285 Q 788 385 788 618 L 788 ${floorY} Z`}
        fill={`url(#s1-vert-${uid})`}
      />

      {/* Subtle travertine ashlar stone block courses */}
      <g opacity={0.13} stroke="#E6C9A8" strokeWidth={1.2}>
        {[240, 390, 540, 690, 840, 990, 1140, 1280].map((y, row) => (
          <g key={row}>
            <line x1={-180} y1={y} x2={292} y2={y} />
            <line x1={788} y1={y} x2={1260} y2={y} />
          </g>
        ))}
      </g>

      {/* Upper carved plaster cornice & geometric frieze band (zero text) */}
      <rect x={-220} y={142} width={1520} height={36} fill="#140F0B" opacity={0.62} />
      <line x1={-220} y1={142} x2={1300} y2={142} stroke="#BA855E" strokeWidth={2} opacity={0.42} />
      <line x1={-220} y1={178} x2={1300} y2={178} stroke="#E6C9A8" strokeWidth={1.6} opacity={0.32} />
      {Array.from({ length: 16 }).map((_, i) => {
        const cx = -60 + i * 82;
        return (
          <polygon
            key={i}
            points={`${cx},150 ${cx + 12},160 ${cx},170 ${cx - 12},160`}
            fill="none"
            stroke="#D8B68C"
            strokeWidth={1.2}
            opacity={0.28}
          />
        );
      })}

      {/* Flanking recessed side arches */}
      {[
        { cx: 145, w: 180, warm: false },
        { cx: 935, w: 180, warm: true },
      ].map((side, idx) => (
        <g key={idx}>
          <path
            d={`M ${side.cx - side.w / 2} ${floorY} L ${side.cx - side.w / 2} 660 Q ${side.cx - side.w / 2} 490 ${side.cx} 425 Q ${side.cx + side.w / 2} 490 ${side.cx + side.w / 2} 660 L ${side.cx + side.w / 2} ${floorY} Z`}
            fill={side.warm ? '#2A1D13' : '#10131C'}
            stroke={side.warm ? '#C49A74' : '#4A556B'}
            strokeWidth={3}
            opacity={0.8}
          />
          {side.warm && (
            <g opacity={0.8 * sconceFlicker}>
              <circle cx={side.cx} cy={740} r={66} fill="#FFE2A0" opacity={0.14} />
              <path
                d={`M ${side.cx - 14} 758 L ${side.cx + 14} 758 L ${side.cx + 8} 776 L ${side.cx - 8} 776 Z`}
                fill="#8C6239"
                stroke="#E6C9A8"
                strokeWidth={1.5}
              />
              <ellipse cx={side.cx} cy={746} rx={5} ry={11} fill="#FFF2C6" />
            </g>
          )}
        </g>
      ))}

      {/* Sculpted arch soffit & bronze archivolts */}
      <path
        d={`M 292 ${floorY} L 292 618 Q 292 385 540 285 Q 788 385 788 618 L 788 ${floorY}`}
        fill="none"
        stroke="#120C08"
        strokeWidth={26}
        opacity={0.55}
      />
      <path
        d={`M 274 ${floorY} L 274 608 Q 274 365 540 258 Q 806 365 806 608 L 806 ${floorY}`}
        fill="none"
        stroke="#C49A74"
        strokeWidth={4}
        opacity={0.54}
      />
      <path
        d={`M 308 ${floorY} L 308 620 Q 308 402 540 308 Q 772 402 772 620 L 772 ${floorY}`}
        fill="none"
        stroke="#FFE4A6"
        strokeWidth={2}
        opacity={0.46 + d * 0.22}
      />

      {/* Spandrel geometric rosettes */}
      {[
        { cx: 342, cy: 360 },
        { cx: 738, cy: 360 },
      ].map((m, i) => (
        <g key={i} opacity={0.34}>
          <circle cx={m.cx} cy={m.cy} r={24} fill="none" stroke="#E6C9A8" strokeWidth={1.6} />
          <polygon
            points={`${m.cx},${m.cy - 18} ${m.cx + 18},${m.cy} ${m.cx},${m.cy + 18} ${m.cx - 18},${m.cy}`}
            fill="none"
            stroke="#BA855E"
            strokeWidth={1.4}
          />
          <circle cx={m.cx} cy={m.cy} r={5} fill="#E6C9A8" />
        </g>
      ))}

      {/* Engaged inner stone columns meeting the floor directly */}
      <rect x={254} y={582} width={34} height={floorY - 582} fill="#1B140F" stroke="#5E4634" strokeWidth={1.6} />
      <rect x={792} y={582} width={34} height={floorY - 582} fill="#2C1F15" stroke="#8C6A4A" strokeWidth={1.6} />
      <path d="M 246 582 L 296 582 L 288 614 L 254 614 Z" fill="#3B2C20" stroke="#BA855E" strokeWidth={1.4} />
      <path d="M 784 582 L 834 582 L 826 614 L 792 614 Z" fill="#4D3726" stroke="#D4A66E" strokeWidth={1.4} />

      {/* 1.0x Honed travertine stone floor locked strictly at floorY (ZERO foot floating!) */}
      <rect x={-220} y={floorY} width={1520} height={820} fill={`url(#s1-flr-${uid})`} />
      <line x1={-220} y1={floorY} x2={1300} y2={floorY} stroke="#C49A74" strokeWidth={2.4} opacity={0.48} />
      {[-520, -300, -110, 80, 270, 480].map((dx, i) => (
        <line
          key={i}
          x1={540 + dx * 0.42}
          y1={floorY}
          x2={540 + dx * 2.05}
          y2={1980}
          stroke="#0A0705"
          strokeWidth={1.8}
          opacity={0.34}
        />
      ))}
      {[floorY + 54, floorY + 130, floorY + 235].map((hy, i) => (
        <line key={i} x1={-220} y1={hy} x2={1300} y2={hy} stroke="#0A0705" strokeWidth={1.5} opacity={0.26} />
      ))}
      <ellipse cx={540} cy={floorY + 28} rx={360} ry={64} fill={`url(#s1-pool-${uid})`} />
    </g>
  );
};

/* ============================================================================
 * SCENE 2 — BASALT CLOISTER GALLERY (رواق الأربعة المحرّمات — RTL)
 * All 4 alcoves positioned strictly inside dual-UI safe band (`x = 766, 614, 462, 310`)
 * AND rendered in 1.0x midground so all 4 symbolic props rest 100% flush ON THEIR SHELVES!
 * ============================================================================ */

export const BasaltCloisterFarSky: React.FC = () => {
  const uid = uidClean(useId());
  return (
    <g pointerEvents="none">
      <defs>
        <linearGradient id={`s2-far-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#1C1716" />
          <stop offset="45%" stopColor="#3B2B22" />
          <stop offset="100%" stopColor="#09080A" />
        </linearGradient>
      </defs>
      <rect x={-220} y={-200} width={1520} height={2320} fill={`url(#s2-far-${uid})`} />
    </g>
  );
};

export const S2_ALCOVE_XS = [766, 614, 462, 310] as const;

export const BasaltCloisterGalleryStage: React.FC<{
  floorY?: number;
  shelfY?: number;
  alcoveGlows: readonly [number, number, number, number];
  timeSec?: number;
}> = ({ floorY = 1365, shelfY = 1148, alcoveGlows, timeSec = 0 }) => {
  const uid = uidClean(useId());
  const alcoves = [
    { cx: S2_ALCOVE_XS[0], tint: '#D4A46A' }, // Rightmost: الحر
    { cx: S2_ALCOVE_XS[1], tint: '#B84A58' }, // الحرير
    { cx: S2_ALCOVE_XS[2], tint: '#C46E42' }, // الخمر
    { cx: S2_ALCOVE_XS[3], tint: '#FF6B63' }, // Leftmost climax: المعازف
  ];

  // Evenodd wall path cutting open the 4 high lancet clerestory slits to reveal 0.32x sky behind!
  const lancetCutouts = [240, 440, 640, 840]
    .map((sx) => `M ${sx - 12} 418 L ${sx - 12} 265 Q ${sx} 236 ${sx + 12} 265 L ${sx + 12} 418 Z`)
    .join(' ');

  return (
    <g pointerEvents="none">
      <defs>
        <linearGradient id={`s2-wall-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#08080A" />
          <stop offset="35%" stopColor="#141316" />
          <stop offset="78%" stopColor="#1E191B" />
          <stop offset="100%" stopColor="#0E0B0C" />
        </linearGradient>
        <linearGradient id={`s2-flr-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#1B1719" />
          <stop offset="52%" stopColor="#0E0C0D" />
          <stop offset="100%" stopColor="#050405" />
        </linearGradient>
        <linearGradient id={`s2-slit-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#E6C9A8" stopOpacity={0.26} />
          <stop offset="65%" stopColor="#8C6B52" stopOpacity={0.08} />
          <stop offset="100%" stopColor="#8C6B52" stopOpacity={0} />
        </linearGradient>
      </defs>

      {/* Dark matte basalt corridor wall with pierced lancet windows */}
      <path
        fillRule="evenodd"
        d={`M -240 -200 H 1320 V ${floorY} H -240 Z ${lancetCutouts}`}
        fill={`url(#s2-wall-${uid})`}
      />

      {/* Subtle basalt block masonry courses */}
      <g opacity={0.18} stroke="#3B3538" strokeWidth={1.3}>
        {[220, 340, 460, 580, 700, 820, 940, 1060, 1180, 1300].map((y, r) => (
          <line key={r} x1={-220} y1={y} x2={1300} y2={y} />
        ))}
      </g>

      {/* Lancet window trim + diagonal grazing light ribbons */}
      {[240, 440, 640, 840].map((sx, idx) => (
        <g key={idx}>
          <path
            d={`M ${sx - 12} 418 L ${sx - 12} 265 Q ${sx} 236 ${sx + 12} 265 L ${sx + 12} 418 Z`}
            fill="none"
            stroke="#6E5646"
            strokeWidth={2.2}
          />
          <polygon
            points={`${sx - 10},418 ${sx + 10},418 ${sx - 92},1030 ${sx - 140},1030`}
            fill={`url(#s2-slit-${uid})`}
            opacity={0.46 + 0.08 * Math.sin(timeSec * 1.4 + idx)}
          />
        </g>
      ))}

      {/* Heavy stone gallery cornice */}
      <rect x={-240} y={482} width={1560} height={24} fill="#0B0A0C" stroke="#453A36" strokeWidth={1.6} />

      {/* 4 Recessed Pointed Basalt Alcoves inside safe zone (`x = 766, 614, 462, 310`) */}
      {alcoves.map((a, idx) => {
        const g = clamp(alcoveGlows[idx] ?? 0, 0, 1);
        const w = 124;
        const hw = w / 2;
        const alcoveTop = 668;
        const alcoveSpring = 782;
        const glowId = `s2-ag-${idx}-${uid}`;

        return (
          <g key={idx}>
            <defs>
              <radialGradient id={glowId} cx="50%" cy="46%" r="54%">
                <stop offset="0%" stopColor={a.tint} stopOpacity={0.36 * g} />
                <stop offset="55%" stopColor={a.tint} stopOpacity={0.12 * g} />
                <stop offset="100%" stopColor={a.tint} stopOpacity={0} />
              </radialGradient>
            </defs>

            <path
              d={`M ${a.cx - hw} ${floorY} L ${a.cx - hw} ${alcoveSpring} Q ${a.cx - hw} ${alcoveTop + 34} ${a.cx} ${alcoveTop} Q ${a.cx + hw} ${alcoveTop + 34} ${a.cx + hw} ${alcoveSpring} L ${a.cx + hw} ${floorY} Z`}
              fill="#0A090B"
              stroke={g > 0.15 ? a.tint : '#342E30'}
              strokeWidth={g > 0.15 ? 3 : 2}
              strokeOpacity={0.38 + g * 0.56}
            />
            {g > 0.02 && (
              <ellipse cx={a.cx} cy={990} rx={96} ry={200} fill={`url(#${glowId})`} />
            )}
            {/* Stone display shelf locked at exact `shelfY` in 1.0x midground */}
            <rect
              x={a.cx - hw + 3}
              y={shelfY}
              width={w - 6}
              height={18}
              rx={2}
              fill="#262122"
              stroke={g > 0.15 ? a.tint : '#4D423E'}
              strokeOpacity={0.4 + g * 0.48}
              strokeWidth={1.6}
            />
            <rect x={a.cx - hw + 9} y={shelfY + 18} width={w - 18} height={floorY - shelfY - 18} fill="#121012" />
          </g>
        );
      })}

      {/* Dividing basalt pilasters between alcoves */}
      {[234, 386, 538, 690, 842].map((px, i) => (
        <g key={i}>
          <rect x={px - 12} y={506} width={24} height={floorY - 506} fill="#191618" stroke="#362F30" strokeWidth={1.4} />
          <rect x={px - 16} y={506} width={32} height={18} fill="#262122" />
          <rect x={px - 16} y={floorY - 24} width={32} height={24} fill="#221D1F" />
        </g>
      ))}

      {/* 1.0x Dark matte basalt flagstone floor locked at exact `floorY` */}
      <rect x={-240} y={floorY} width={1560} height={820} fill={`url(#s2-flr-${uid})`} />
      <line x1={-240} y1={floorY} x2={1320} y2={floorY} stroke="#69564C" strokeWidth={2.2} opacity={0.46} />
      {[-440, -240, -60, 120, 310, 500].map((dx, i) => (
        <line
          key={i}
          x1={540 + dx * 0.44}
          y1={floorY}
          x2={540 + dx * 1.95}
          y2={1980}
          stroke="#2D2629"
          strokeWidth={1.6}
          opacity={0.34}
        />
      ))}
    </g>
  );
};

/* ============================================================================
 * SCENE 3 — NOCTURNAL STORM COLONNADE (ليل الغفلة وصخب القيان الرمزي)
 * ============================================================================ */

export const NocturnalStormFarSky: React.FC<{ timeSec: number }> = ({ timeSec }) => {
  const uid = uidClean(useId());
  const cloudDrift = timeSec * 14;
  return (
    <g pointerEvents="none">
      <defs>
        <linearGradient id={`s3-sky-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#04070F" />
          <stop offset="52%" stopColor="#0D172B" />
          <stop offset="86%" stopColor="#162136" />
          <stop offset="100%" stopColor="#1C1A24" />
        </linearGradient>
      </defs>
      <rect x={-240} y={-200} width={1560} height={2320} fill={`url(#s3-sky-${uid})`} />
      {[
        { y: 220, rx: 480, ry: 96, x: 260 + ((cloudDrift * 0.7) % 140), col: '#09101E', op: 0.78 },
        { y: 330, rx: 540, ry: 108, x: 760 - ((cloudDrift * 0.55) % 130), col: '#111B30', op: 0.72 },
        { y: 455, rx: 490, ry: 90, x: 420 + ((cloudDrift * 0.9) % 150), col: '#0A1222', op: 0.68 },
        { y: 565, rx: 580, ry: 82, x: 640 - ((cloudDrift * 0.45) % 110), col: '#141E33', op: 0.56 },
      ].map((c, i) => (
        <ellipse key={i} cx={c.x} cy={c.y} rx={c.rx} ry={c.ry} fill={c.col} opacity={c.op} />
      ))}
    </g>
  );
};

export const NocturnalStormCourtyardStage: React.FC<{
  floorY?: number;
  timeSec: number;
  rms?: number;
}> = ({ floorY = 1365, timeSec, rms = 0 }) => {
  const uid = uidClean(useId());
  const emberFlicker = 0.62 + 0.28 * Math.sin(timeSec * 8.4) * Math.cos(timeSec * 4.7) + rms * 0.25;

  return (
    <g pointerEvents="none">
      <defs>
        <radialGradient id={`s3-ember-${uid}`} cx="50%" cy="62%" r="52%">
          <stop offset="0%" stopColor="#D9733C" stopOpacity={0.34 * emberFlicker} />
          <stop offset="50%" stopColor="#7A241E" stopOpacity={0.16 * emberFlicker} />
          <stop offset="100%" stopColor="#0D172B" stopOpacity={0} />
        </radialGradient>
        <linearGradient id={`s3-flr-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#141B2B" />
          <stop offset="45%" stopColor="#0B0F1A" />
          <stop offset="100%" stopColor="#04060B" />
        </linearGradient>
        <radialGradient id={`s3-puddle-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#2C3D5E" stopOpacity={0.68} />
          <stop offset="55%" stopColor="#162036" stopOpacity={0.5} />
          <stop offset="100%" stopColor="#0B0F1A" stopOpacity={0} />
        </radialGradient>
      </defs>

      {/* Distant basalt courtyard wall + ember-lit Mashrabiya pavilion (anchored firmly to `floorY`!) */}
      <rect x={-220} y={980} width={1520} height={floorY - 980} fill="#0D111C" />
      <rect x={235} y={765} width={610} height={floorY - 765} fill="#111623" stroke="#252E42" strokeWidth={2} />
      <ellipse cx={455} cy={1040} rx={270} ry={210} fill={`url(#s3-ember-${uid})`} />

      {/* 3 recessed arched pavilion lattice windows (100% modest geometric Mashrabiya!) */}
      {[335, 470, 605].map((wx, i) => (
        <g key={i}>
          <path
            d={`M ${wx - 36} 1130 L ${wx - 36} 932 Q ${wx} 888 ${wx + 36} 932 L ${wx + 36} 1130 Z`}
            fill={i < 2 ? '#542619' : '#261A1C'}
            opacity={0.58 + emberFlicker * 0.25}
          />
          <g stroke="#0D111C" strokeWidth={3}>
            <line x1={wx - 14} y1={908} x2={wx - 14} y2={1130} />
            <line x1={wx + 14} y1={908} x2={wx + 14} y2={1130} />
            <line x1={wx - 36} y1={972} x2={wx + 36} y2={972} />
            <line x1={wx - 36} y1={1032} x2={wx + 36} y2={1032} />
            <line x1={wx - 36} y1={1092} x2={wx + 36} y2={1092} />
          </g>
        </g>
      ))}
      {/* Raised low pavilion stone step where distant figures sit cleanly */}
      <rect x={245} y={1282} width={590} height={floorY - 1282} fill="#151C2C" stroke="#2C3852" strokeWidth={1.6} />

      {/* Monumental flanking fluted basalt colonnade columns meeting exact `floorY` */}
      {[92, 218, 862, 988].map((cx, idx) => {
        const isOuter = idx === 0 || idx === 3;
        const w = isOuter ? 78 : 54;
        return (
          <g key={idx}>
            <rect
              x={cx - w / 2}
              y={140}
              width={w}
              height={floorY - 140}
              fill={isOuter ? '#0A0E17' : '#121826'}
              stroke="#28344B"
              strokeWidth={1.6}
            />
            <line x1={cx - w * 0.2} y1={180} x2={cx - w * 0.2} y2={floorY - 30} stroke="#05070C" strokeWidth={3} opacity={0.6} />
            <line x1={cx + w * 0.2} y1={180} x2={cx + w * 0.2} y2={floorY - 30} stroke="#364663" strokeWidth={1.5} opacity={0.35} />
            <rect x={cx - w * 0.62} y={floorY - 30} width={w * 1.24} height={30} rx={3} fill="#182032" />
          </g>
        );
      })}
      {/* Overhead stone entablature beam */}
      <rect x={-240} y={88} width={1560} height={82} fill="#070A12" stroke="#243047" strokeWidth={2} />

      {/* Nocturnal mist ribbon */}
      <ellipse
        cx={540 + Math.sin(timeSec * 0.8) * 65}
        cy={floorY - 36}
        rx={620}
        ry={72}
        fill="#243554"
        opacity={0.2}
      />

      {/* 1.0x Wet dark basalt stone courtyard floor + reflecting rainwater basin locked to `floorY` */}
      <rect x={-240} y={floorY} width={1560} height={820} fill={`url(#s3-flr-${uid})`} />
      <line x1={-240} y1={floorY} x2={1320} y2={floorY} stroke="#3E5073" strokeWidth={2.2} opacity={0.44} />
      <ellipse cx={455} cy={floorY + 32} rx={330} ry={58} fill={`url(#s3-puddle-${uid})`} />
      <ellipse
        cx={455}
        cy={floorY + 30}
        rx={115 + rms * 28}
        ry={16}
        fill="#D9733C"
        opacity={0.14 * emberFlicker}
      />
    </g>
  );
};

/* ============================================================================
 * SCENE 4 — BLEAK DAWN RUINS (فجر الرهبة والانطفاء)
 * ============================================================================ */

export const BleakDawnFarSky: React.FC<{ fractureIntensity?: number }> = ({
  fractureIntensity = 0,
}) => {
  const uid = uidClean(useId());
  const f = clamp(fractureIntensity, 0, 1);
  return (
    <g pointerEvents="none">
      <defs>
        <linearGradient id={`s4-sky-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#0A0B0F" />
          <stop offset="46%" stopColor="#191B22" />
          <stop offset="56%" stopColor="#2F2427" />
          <stop offset="60%" stopColor="#7A2026" />
          <stop offset="63%" stopColor="#B03234" />
          <stop offset="67%" stopColor="#2A1A1D" />
          <stop offset="100%" stopColor="#111216" />
        </linearGradient>
        <radialGradient id={`s4-slit-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#D44640" stopOpacity={0.56 + f * 0.24} />
          <stop offset="55%" stopColor="#7A0E1C" stopOpacity={0.28} />
          <stop offset="100%" stopColor="#121317" stopOpacity={0} />
        </radialGradient>
      </defs>
      <rect x={-240} y={-200} width={1560} height={2320} fill={`url(#s4-sky-${uid})`} />
      <path
        d="M -240 360 Q 260 295 580 365 Q 920 415 1320 325 L 1320 -200 L -240 -200 Z"
        fill="#0D0F14"
        opacity={0.74}
      />
      <path
        d="M -240 650 Q 220 590 540 645 Q 880 695 1320 610 L 1320 440 Q 820 490 440 450 Q 120 420 -240 490 Z"
        fill="#161820"
        opacity={0.68}
      />
      <ellipse cx={540} cy={1010} rx={720} ry={82} fill={`url(#s4-slit-${uid})`} />
    </g>
  );
};

export const BleakDawnRuinsStage: React.FC<{
  floorY?: number;
  fractureIntensity?: number;
  timeSec?: number;
}> = ({ floorY = 1356, fractureIntensity = 0, timeSec = 0 }) => {
  const uid = uidClean(useId());
  const f = clamp(fractureIntensity, 0, 1);
  return (
    <g pointerEvents="none">
      <defs>
        <linearGradient id={`s4-flr-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#20222A" />
          <stop offset="45%" stopColor="#13141A" />
          <stop offset="100%" stopColor="#070709" />
        </linearGradient>
      </defs>

      {/* Razor-thin crimson horizon rim sitting directly above the ruined parapet */}
      <line x1={-220} y1={1006} x2={1300} y2={1006} stroke="#E05A50" strokeWidth={2.4} opacity={0.5 + f * 0.26} />

      {/* Distant ruined flat parapet grounded cleanly to `floorY` */}
      <path
        d={`M -240 ${floorY} L -240 1012 L 140 1012 L 155 1036 L 285 1036 L 298 1012 L 785 1012 L 802 1042 L 945 1042 L 962 1012 L 1320 1012 L 1320 ${floorY} Z`}
        fill="#121319"
      />

      {/* Weathered broken basalt pillars flanking the ruins */}
      <path d={`M 88 ${floorY} L 88 555 L 122 585 L 145 540 L 168 575 L 168 ${floorY} Z`} fill="#161820" stroke="#303442" strokeWidth={1.6} />
      <path d={`M 912 ${floorY} L 912 625 L 940 595 L 968 642 L 992 615 L 992 ${floorY} Z`} fill="#161820" stroke="#303442" strokeWidth={1.6} />

      {/* Drifting dry ash streaks across desolate courtyard */}
      {Array.from({ length: 12 }).map((_, i) => {
        const ax = ((1220 - ((timeSec * (52 + (i % 4) * 18) + i * 163) % 1460)) + 1460) % 1460 - 160;
        const ay = 1045 + (i * 47) % 290;
        return (
          <line
            key={i}
            x1={ax}
            y1={ay}
            x2={ax + 44 + (i % 3) * 26}
            y2={ay - 4}
            stroke="#8C919E"
            strokeWidth={1.6}
            strokeLinecap="round"
            opacity={0.18 + (i % 3) * 0.06}
          />
        );
      })}

      {/* 1.0x Cold weathered slate floor & raised central monolith dais locked strictly at `floorY`! */}
      <rect x={-240} y={floorY} width={1560} height={820} fill={`url(#s4-flr-${uid})`} />
      <line x1={-240} y1={floorY} x2={1320} y2={floorY} stroke="#504C52" strokeWidth={2.2} opacity={0.46} />
      <path
        d={`M 335 ${floorY + 14} L 365 ${floorY - 8} L 595 ${floorY - 8} L 625 ${floorY + 14} Z`}
        fill="#242731"
        stroke="#4F5363"
        strokeWidth={1.8}
      />
    </g>
  );
};

/* ============================================================================
 * SCENE 5 — CLASSICAL SCHOLARLY LIBRARY (مكتبة العلم والمشربية)
 * ============================================================================ */

export const ScholarlyLibraryFarSky: React.FC = () => {
  const uid = uidClean(useId());
  return (
    <g pointerEvents="none">
      <defs>
        <linearGradient id={`s5-far-${uid}`} x1="100%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FFF9E2" />
          <stop offset="52%" stopColor="#F0C882" />
          <stop offset="100%" stopColor="#4A321E" />
        </linearGradient>
      </defs>
      <rect x={-220} y={-200} width={1520} height={2320} fill={`url(#s5-far-${uid})`} />
    </g>
  );
};

export const ClassicalScholarlyLibraryStage: React.FC<{
  floorY?: number;
  timeSec?: number;
  rms?: number;
}> = ({ floorY = 1365, timeSec = 0, rms = 0 }) => {
  const uid = uidClean(useId());
  const bookColors = ['#6E3524', '#244A3E', '#7D5836', '#4A2B20', '#2D3E52', '#8C6A42', '#5C2C26'];

  const renderBookshelfWing = (xStart: number, width: number) => (
    <g>
      <path
        d={`M ${xStart} ${floorY - 12} L ${xStart} 560 Q ${xStart + width / 2} 475 ${xStart + width} 560 L ${xStart + width} ${floorY - 12} Z`}
        fill="#19110B"
        stroke="#6B4A31"
        strokeWidth={4}
      />
      {[680, 815, 950, 1085, 1220].map((sy, sIdx) => (
        <g key={sIdx}>
          <rect x={xStart + 6} y={sy} width={width - 12} height={11} fill="#4A301D" stroke="#7A5437" strokeWidth={1} />
          {Array.from({ length: 8 }).map((_, bIdx) => {
            const bw = (width - 34) / 8;
            const bx = xStart + 17 + bIdx * bw;
            const bh = 68 + ((sIdx * 7 + bIdx * 13) % 34);
            const col = bookColors[(sIdx * 3 + bIdx * 5) % bookColors.length];
            const lean = bIdx === 7 && sIdx % 2 === 1 ? -10 : 0;
            return (
              <g key={bIdx} transform={lean ? `rotate(${lean} ${bx} ${sy})` : undefined}>
                <rect
                  x={bx + 1}
                  y={sy - bh}
                  width={bw - 3}
                  height={bh}
                  rx={2}
                  fill={col}
                  stroke="#120B07"
                  strokeWidth={1.1}
                />
                <line x1={bx + 3} y1={sy - bh + 14} x2={bx + bw - 4} y2={sy - bh + 14} stroke="#E6C9A8" strokeWidth={1.6} opacity={0.45} />
                <line x1={bx + 3} y1={sy - 14} x2={bx + bw - 4} y2={sy - 14} stroke="#E6C9A8" strokeWidth={1.4} opacity={0.35} />
              </g>
            );
          })}
        </g>
      ))}
    </g>
  );

  return (
    <g pointerEvents="none">
      <defs>
        <linearGradient id={`s5-wall-${uid}`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#261B13" />
          <stop offset="48%" stopColor="#3D2B1D" />
          <stop offset="100%" stopColor="#5C412B" />
        </linearGradient>
        <linearGradient id={`s5-beam-${uid}`} x1="100%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FFF6D6" stopOpacity={0.34 + rms * 0.08} />
          <stop offset="55%" stopColor="#FFE09C" stopOpacity={0.14} />
          <stop offset="100%" stopColor="#FFE09C" stopOpacity={0} />
        </linearGradient>
        <linearGradient id={`s5-flr-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#3D2C1F" />
          <stop offset="55%" stopColor="#261B12" />
          <stop offset="100%" stopColor="#140E09" />
        </linearGradient>
      </defs>

      {/* Plaster library wall with TRUE `evenodd` Mashrabiya window aperture letting 0.32x golden morning sky glow through! */}
      <path
        fillRule="evenodd"
        d={`M -240 -200 H 1320 V ${floorY} H -240 Z M 806 660 L 806 390 Q 908 310 1010 390 L 1010 660 Z`}
        fill={`url(#s5-wall-${uid})`}
      />

      {/* Central pointed sanctuary plaster arch behind the scholars */}
      <path
        d={`M 305 ${floorY} L 305 585 Q 305 340 540 245 Q 775 340 775 585 L 775 ${floorY} Z`}
        fill="#2C1F15"
        stroke="#C49A74"
        strokeWidth={3.5}
        opacity={0.86}
      />
      <path
        d={`M 332 ${floorY} L 332 595 Q 332 372 540 285 Q 748 372 748 595 L 748 ${floorY} Z`}
        fill="#3B2A1C"
        opacity={0.62}
      />

      {/* Left recessed bookcase meeting the floor */}
      {renderBookshelfWing(62, 212)}

      {/* Right Mashrabiya lattice window frame + lower bookcase */}
      <g>
        <path
          d="M 806 660 L 806 390 Q 908 310 1010 390 L 1010 660 Z"
          fill="none"
          stroke="#4A2E1B"
          strokeWidth={10}
        />
        <g stroke="#3A2314" strokeWidth={4} opacity={0.88}>
          {[842, 878, 914, 950, 982].map((lx) => (
            <line key={lx} x1={lx} y1={355} x2={lx} y2={660} />
          ))}
          {[410, 458, 506, 554, 602, 646].map((ly) => (
            <line key={ly} x1={806} y1={ly} x2={1010} y2={ly} />
          ))}
          {[430, 526, 616].map((dy, i) => (
            <polygon
              key={i}
              points={`908,${dy - 24} 936,${dy} 908,${dy + 24} 880,${dy}`}
              fill="none"
              stroke="#4A2E1B"
              strokeWidth={3.2}
            />
          ))}
        </g>
        <rect x={806} y={715} width={204} height={floorY - 727} fill="#19110B" stroke="#6B4A31" strokeWidth={4} />
        {[865, 1020, 1185].map((sy, idx) => (
          <g key={idx}>
            <rect x={812} y={sy} width={192} height={10} fill="#4A301D" />
            {Array.from({ length: 7 }).map((_, b) => {
              const bx = 822 + b * 24;
              const bh = 74 + ((idx * 11 + b * 17) % 30);
              return (
                <rect
                  key={b}
                  x={bx}
                  y={sy - bh}
                  width={20}
                  height={bh}
                  rx={2}
                  fill={bookColors[(idx * 2 + b * 3) % bookColors.length]}
                  stroke="#120B07"
                  strokeWidth={1}
                />
              );
            })}
          </g>
        ))}
      </g>

      {/* Diagonal golden morning sunbeam streaming Right -> Left straight onto the open Mushaf */}
      <polygon
        points="806,390 1010,660 360,1365 80,1260"
        fill={`url(#s5-beam-${uid})`}
        opacity={0.86 + Math.sin(timeSec * 1.6) * 0.06}
      />

      {/* 1.0x Honed floor + woven scholarly rug anchored DIRECTLY beneath the characters' feet (`floorY`)! */}
      <rect x={-240} y={floorY} width={1560} height={820} fill={`url(#s5-flr-${uid})`} />
      <line x1={-240} y1={floorY} x2={1320} y2={floorY} stroke="#D4A66E" strokeWidth={2.4} opacity={0.48} />
      <polygon
        points={`215,${floorY - 4} 865,${floorY - 4} 975,${floorY + 150} 105,${floorY + 150}`}
        fill="#4D261D"
        stroke="#C49A74"
        strokeWidth={3}
        opacity={0.86}
      />
      <polygon
        points={`248,${floorY + 8} 832,${floorY + 8} 920,${floorY + 132} 160,${floorY + 132}`}
        fill="none"
        stroke="#E6C9A8"
        strokeWidth={2}
        opacity={0.58}
      />
    </g>
  );
};

/* ============================================================================
 * SCENE 6 — ARTISAN STUDY TABLE CHAMBER (طاولة المقارنة والدُّفّ المُصمَت)
 * Wall, niche, lantern ceiling anchor, AND walnut tabletop all live cleanly at `1.0x`!
 * ============================================================================ */

export const ArtisanStudyWallStage: React.FC<{
  tableTopY?: number;
  duffSpotlight?: number;
}> = ({ tableTopY = 1175, duffSpotlight = 0.5 }) => {
  const uid = uidClean(useId());
  const sp = clamp(duffSpotlight, 0, 1);
  const spotX = 635 - sp * 45;

  return (
    <g pointerEvents="none">
      <defs>
        <linearGradient id={`s6-wall-${uid}`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#121622" />
          <stop offset="38%" stopColor="#1D1716" />
          <stop offset="72%" stopColor="#352519" />
          <stop offset="100%" stopColor="#4D3623" />
        </linearGradient>
        <radialGradient id={`s6-spot-${uid}`} cx="50%" cy="48%" r="52%">
          <stop offset="0%" stopColor="#FFF5D6" stopOpacity={0.36 + sp * 0.16} />
          <stop offset="48%" stopColor="#E6BA7A" stopOpacity={0.14 + sp * 0.08} />
          <stop offset="100%" stopColor="#E6BA7A" stopOpacity={0} />
        </radialGradient>
      </defs>

      <rect x={-260} y={-220} width={1600} height={tableTopY + 260} fill={`url(#s6-wall-${uid})`} />

      {/* Left dim shuttered walnut panel */}
      <g opacity={0.58 - sp * 0.14}>
        <rect x={68} y={360} width={316} height={740} rx={6} fill="#141722" stroke="#32384B" strokeWidth={2.5} />
        <rect x={96} y={396} width={260} height={300} rx={4} fill="#0F121B" stroke="#282E3E" strokeWidth={1.6} />
        <rect x={96} y={726} width={260} height={320} rx={4} fill="#0F121B" stroke="#282E3E" strokeWidth={1.6} />
      </g>

      {/* Right warm recessed arched plaster niche framing the Duff & hero */}
      <path
        d={`M 420 ${tableTopY} L 420 620 Q 420 435 635 352 Q 850 435 850 620 L 850 ${tableTopY} Z`}
        fill="#2C1F15"
        stroke="#C49A74"
        strokeWidth={3.2}
        opacity={0.78}
      />
      <path
        d={`M 448 ${tableTopY} L 448 630 Q 448 465 635 390 Q 822 465 822 630 L 822 ${tableTopY} Z`}
        fill="#3C2B1D"
        opacity={0.56}
      />

      <ellipse cx={spotX} cy={920} rx={410} ry={420} fill={`url(#s6-spot-${uid})`} />
    </g>
  );
};

export const ArtisanTabletopMidground: React.FC<{
  tableTopY?: number;
  duffSpotlight?: number;
  timeSec?: number;
}> = ({ tableTopY = 1175, duffSpotlight = 0.5, timeSec = 0 }) => {
  const uid = uidClean(useId());
  const sp = clamp(duffSpotlight, 0, 1);
  const spotX = 602;

  return (
    <g pointerEvents="none">
      <defs>
        <linearGradient id={`s6m-tbl-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#3B271A" />
          <stop offset="55%" stopColor="#26180F" />
          <stop offset="100%" stopColor="#160E09" />
        </linearGradient>
        <radialGradient id={`s6m-tpool-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFE6AE" stopOpacity={0.32 + sp * 0.14} />
          <stop offset="65%" stopColor="#BA855E" stopOpacity={0.09} />
          <stop offset="100%" stopColor="#BA855E" stopOpacity={0} />
        </radialGradient>
      </defs>

      <polygon
        points={`-280,${tableTopY} 1360,${tableTopY} 1420,${tableTopY + 235} -340,${tableTopY + 235}`}
        fill={`url(#s6m-tbl-${uid})`}
      />
      <g stroke="#523724" strokeWidth={1.6} opacity={0.34} fill="none">
        {[tableTopY + 34, tableTopY + 78, tableTopY + 128, tableTopY + 178].map((gy, idx) => (
          <path
            key={idx}
            d={`M -220 ${gy} Q 260 ${gy + (idx % 2 === 0 ? 8 : -7)} 640 ${gy + 3} Q 960 ${gy - 6} 1300 ${gy + 4}`}
          />
        ))}
      </g>
      <rect x={-300} y={tableTopY + 235} width={1680} height={24} fill="#422C1D" stroke="#7A563A" strokeWidth={1.6} />
      <rect x={-300} y={tableTopY + 259} width={1680} height={640} fill="#0B0806" />
      <line x1={-280} y1={tableTopY} x2={1360} y2={tableTopY} stroke="#967050" strokeWidth={2.2} opacity={0.48} />

      <ellipse
        cx={spotX + Math.sin(timeSec * 1.2) * 4}
        cy={tableTopY + 86}
        rx={290}
        ry={64}
        fill={`url(#s6m-tpool-${uid})`}
      />
    </g>
  );
};

/* ============================================================================
 * SCENE 7 — GOLDEN MOSQUE FELLOWSHIP HALL (مسجد الأنس وحلقة العلم)
 * Golden-hour sunset sky & distant courtyard dome/minaret live in `0.32×` FarSky
 * shining live through a true `evenodd` pointed arch cutout in `1.00×` MosqueStage!
 * ============================================================================ */

export const GoldenMosqueFarSunsetSky: React.FC<{
  warmthBoost?: number;
  rms?: number;
}> = ({ warmthBoost = 0, rms = 0 }) => {
  const uid = uidClean(useId());
  const w = clamp(warmthBoost, 0, 1);

  return (
    <g pointerEvents="none">
      <defs>
        <linearGradient id={`s7-sunset-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#6E4627" />
          <stop offset="48%" stopColor="#D69C5A" />
          <stop offset="68%" stopColor="#F5D396" />
          <stop offset="84%" stopColor="#FFEAC2" />
          <stop offset="100%" stopColor="#C49A6A" />
        </linearGradient>
        <radialGradient id={`s7-sun-${uid}`} cx="50%" cy="62%" r="48%">
          <stop offset="0%" stopColor="#FFFDF4" stopOpacity={0.78 + w * 0.16 + rms * 0.08} />
          <stop offset="46%" stopColor="#FFE09C" stopOpacity={0.38 + w * 0.12} />
          <stop offset="100%" stopColor="#E6A962" stopOpacity={0} />
        </radialGradient>
      </defs>

      <rect x={-240} y={-200} width={1560} height={2320} fill={`url(#s7-sunset-${uid})`} />
      <ellipse cx={540} cy={1135} rx={360} ry={270} fill={`url(#s7-sun-${uid})`} />

      {/* Distant calm courtyard silhouette: low garden wall + gentle dome + slender minaret */}
      <path
        d="M 160 1500 L 160 1235 L 365 1235 Q 405 1175 445 1235 L 616 1235 L 616 1142 L 627 1112 L 638 1142 L 638 1235 L 920 1235 L 920 1500 Z"
        fill="#6E4A2E"
        opacity={0.56}
      />
    </g>
  );
};

export const GoldenMosqueHallStage: React.FC<{
  floorY?: number;
  warmthBoost?: number;
  timeSec?: number;
  rms?: number;
}> = ({ floorY = 1368, warmthBoost = 0, timeSec = 0, rms = 0 }) => {
  const uid = uidClean(useId());
  const w = clamp(warmthBoost, 0, 1);
  const archPath = `M 258 ${floorY} L 258 1012 Q 258 834 540 754 Q 822 834 822 1012 L 822 ${floorY} Z`;
  const archClipId = `s7-aclip-${uid}`;

  return (
    <g pointerEvents="none">
      <defs>
        <linearGradient id={`s7-vault-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#120D0A" />
          <stop offset="28%" stopColor="#1E1610" />
          <stop offset="56%" stopColor="#322317" />
          <stop offset="100%" stopColor="#261B12" />
        </linearGradient>
        <linearGradient id={`s7-carpet-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#3E3023" />
          <stop offset="45%" stopColor="#281E16" />
          <stop offset="100%" stopColor="#120D0A" />
        </linearGradient>
        <radialGradient id={`s7-fpool-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFE6AA" stopOpacity={0.36 + w * 0.16} />
          <stop offset="60%" stopColor="#BA855E" stopOpacity={0.12} />
          <stop offset="100%" stopColor="#BA855E" stopOpacity={0} />
        </radialGradient>
        <linearGradient id={`s7-ray-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FFF5D4" stopOpacity={0} />
          <stop offset="22%" stopColor="#FFE8AE" stopOpacity={0.28 + w * 0.14 + rms * 0.08} />
          <stop offset="72%" stopColor="#FFE09C" stopOpacity={0.14 + w * 0.08} />
          <stop offset="100%" stopColor="#FFE09C" stopOpacity={0} />
        </linearGradient>
        <clipPath id={archClipId}>
          <path d={archPath} />
        </clipPath>
      </defs>

      {/* Soft feathered golden sunbeams clipped cleanly INSIDE the pointed arch (ZERO sharp flat top bar under Outro!) */}
      <g clipPath={`url(#${archClipId})`}>
        <polygon points="410,750 670,750 830,1372 250,1372" fill={`url(#s7-ray-${uid})`} />
        <polygon points="480,750 600,750 700,1372 380,1372" fill={`url(#s7-ray-${uid})`} opacity={0.75} />
      </g>

      {/* Tall calm matte sandstone vault wall with TRUE `evenodd` pointed archway opening! */}
      <path
        fillRule="evenodd"
        d={`M -260 -220 H 1340 V ${floorY} H -260 Z ${archPath}`}
        fill={`url(#s7-vault-${uid})`}
      />

      {/* Soft recessed vault arch rib high up */}
      <path d="M -40 760 Q 540 160 1120 760" fill="none" stroke="#6E523A" strokeWidth={3} opacity={0.2} />

      {/* Sculpted sandstone archway surround & soffit */}
      <path d={archPath} fill="none" stroke="#1C130D" strokeWidth={22} opacity={0.48} />
      <path
        d={`M 238 ${floorY} L 238 1004 Q 238 812 540 726 Q 842 812 842 1004 L 842 ${floorY}`}
        fill="none"
        stroke="#D4A66E"
        strokeWidth={3.5}
        opacity={0.52}
      />

      {/* Flanking sandstone mosque columns meeting exact `floorY` */}
      {[138, 942].map((px, i) => (
        <g key={i}>
          <rect x={px - 36} y={420} width={72} height={floorY - 420} fill="#211811" stroke="#5C4430" strokeWidth={1.8} />
          <path
            d={`M ${px - 44} 420 L ${px + 44} 420 L ${px + 36} 458 L ${px - 36} 458 Z`}
            fill="#34251A"
            stroke="#9C7552"
            strokeWidth={1.6}
          />
          <rect x={px - 44} y={floorY - 26} width={88} height={26} rx={3} fill="#302218" />
        </g>
      ))}

      {/* Subtle swaying warm brass side-aisle pendant lamps (outside central Outro negative space) */}
      {[168, 912].map((lx, idx) => {
        const sway = Math.sin(timeSec * 1.4 + idx * 2.1) * 5;
        return (
          <g key={idx} transform={`translate(${lx}, 680) rotate(${sway.toFixed(2)})`} opacity={0.84}>
            <line x1={0} y1={-360} x2={0} y2={0} stroke="#8C6746" strokeWidth={2.2} strokeDasharray="6 4" />
            <circle cx={0} cy={22} r={54} fill="#FFE2A0" opacity={0.16 + w * 0.08} />
            <path d="M -14 4 L 14 4 L 10 38 L -10 38 Z" fill="#4A321E" stroke="#E6C9A8" strokeWidth={1.8} />
            <ellipse cx={0} cy={21} rx={5} ry={10} fill="#FFF3CC" />
          </g>
        );
      })}

      {/* 1.0x Warm woven mosque carpet floor anchored DIRECTLY beneath the seated study circle (`floorY`)! */}
      <rect x={-260} y={floorY} width={1600} height={820} fill={`url(#s7-carpet-${uid})`} />
      <line x1={-260} y1={floorY} x2={1340} y2={floorY} stroke="#D4A66E" strokeWidth={2.4} opacity={0.48} />
      {[floorY + 38, floorY + 106, floorY + 196].map((ry, i) => (
        <g key={i} opacity={0.34 - i * 0.06}>
          <line x1={-200} y1={ry} x2={1280} y2={ry} stroke="#C49A74" strokeWidth={2.2} />
          <line x1={-200} y1={ry + 6} x2={1280} y2={ry + 6} stroke="#244A3E" strokeWidth={4} />
        </g>
      ))}
      <ellipse cx={540} cy={floorY + 26} rx={420} ry={66} fill={`url(#s7-fpool-${uid})`} />
    </g>
  );
};

/* ============================================================================
 * FOREGROUND ARCHITECTURAL PARALLAX FRAMING (`1.55×` depth layer)
 * ============================================================================ */

export const ForegroundArchPiers: React.FC<{
  color?: string;
  rimColor?: string;
  opacity?: number;
}> = ({ color = '#0A0706', rimColor = '#8C674A', opacity = 0.72 }) => (
  <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ pointerEvents: 'none' }}>
    <g opacity={opacity}>
      <path d="M -90 -90 L 82 -90 Q 38 260 22 720 L 22 2010 L -90 2010 Z" fill={color} />
      <path d="M 82 -90 Q 38 260 22 720 L 22 2010" fill="none" stroke={rimColor} strokeWidth={2.5} opacity={0.3} />
      <path d="M 1170 -90 L 998 -90 Q 1042 260 1058 720 L 1058 2010 L 1170 2010 Z" fill={color} />
      <path d="M 998 -90 Q 1042 260 1058 720 L 1058 2010" fill="none" stroke={rimColor} strokeWidth={2.5} opacity={0.3} />
    </g>
  </svg>
);
