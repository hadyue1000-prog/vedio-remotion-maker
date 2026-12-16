import React, { useId } from 'react';
import { UQDAT_PALETTES } from '../config';

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

function uidClean(raw: string): string {
  return raw.replace(/[^a-zA-Z0-9]/g, '');
}

/** Smooth RGB hex color interpolation for cohesive living sky & mood lighting transitions */
function lerpHex(hexA: string, hexB: string, t: number): string {
  const c = clamp(t, 0, 1);
  const pa = parseInt(hexA.slice(1), 16);
  const pb = parseInt(hexB.slice(1), 16);
  const ar = (pa >> 16) & 255;
  const ag = (pa >> 8) & 255;
  const ab = pa & 255;
  const br = (pb >> 16) & 255;
  const bg = (pb >> 8) & 255;
  const bb = pb & 255;
  const r = Math.round(ar + (br - ar) * c);
  const g = Math.round(ag + (bg - ag) * c);
  const b = Math.round(ab + (bb - ab) * c);
  return `#${((1 << 24) | (r << 16) | (g << 8) | b).toString(16).slice(1)}`;
}

/**
 * Sabeel Studio v10.1 — 100% Procedural Code-Built True 2.5D Stage-Lock Architectural Worlds (`sabeel-uqdat-alhabl`)
 * Curated Matte Painterly Gouache Color Harmony (Terracotta/Ochre + Sage-Teal + Twilight Indigo + Limestone & Antique Gold).
 * ZERO raster background images. Reduced bottom safe zone (`floorY = 1522..1532 <= 1580`).
 */

/* ============================================================================
 * ACT 1 & 5 — WARM CONTEMPORARY ARABIC HOME SALON (Scenes 1, 2, 3 & 7)
 * Harmonious Terracotta-Ochre plaster + Deep Sage-Teal drapery + Twilight Balcony Sky
 * ============================================================================ */

export const WarmSalonFarSky: React.FC<{
  timeSec?: number;
  angerHeat?: number;
}> = ({ timeSec = 0, angerHeat = 0 }) => {
  const uid = uidClean(useId());
  const drift = Math.sin(timeSec * 0.45) * 22;
  const heat = clamp(angerHeat, 0, 1);
  const skyTop = lerpHex('#0D1A29', '#241218', heat * 0.55);
  const skyMid = lerpHex('#1C3449', '#4A1E24', heat * 0.55);
  const skyBot = lerpHex('#3B5668', '#783430', heat * 0.5);

  return (
    <g pointerEvents="none">
      <defs>
        <linearGradient id={`sal-sky-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={skyTop} />
          <stop offset="56%" stopColor={skyMid} />
          <stop offset="100%" stopColor={skyBot} />
        </linearGradient>
        <radialGradient id={`sal-moon-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFF2D6" stopOpacity={0.78 - heat * 0.3} />
          <stop offset="50%" stopColor="#F5C98B" stopOpacity={0.22} />
          <stop offset="100%" stopColor="#F5C98B" stopOpacity={0} />
        </radialGradient>
      </defs>

      <rect x={-260} y={-220} width={1600} height={2360} fill={`url(#sal-sky-${uid})`} />
      {/* Soft luminous evening crescent glow visible through pointed balcony arch */}
      <circle cx={535 + drift * 0.4} cy={510} r={190} fill={`url(#sal-moon-${uid})`} />
      <path
        d={`M ${(556 + drift * 0.3).toFixed(1)} 478 A 28 28 0 1 0 ${(584 + drift * 0.3).toFixed(1)} 514 A 22 22 0 1 1 ${(556 + drift * 0.3).toFixed(1)} 478 Z`}
        fill="#FFF3D9"
        opacity={0.78 - heat * 0.25}
      />
      {/* Gentle drifting twilight clouds */}
      <ellipse cx={390 + drift} cy={630} rx={210} ry={46} fill="#2A485E" opacity={0.42} />
      <ellipse cx={690 - drift * 0.8} cy={715} rx={240} ry={52} fill="#182C3F" opacity={0.48} />
      {/* Distant quiet neighborhood rooftops & minarets below window sill */}
      <path
        d="M 160 1050 L 160 885 L 280 885 L 280 830 Q 325 795 370 830 L 370 885 L 510 885 L 510 845 L 620 845 L 620 890 L 760 890 L 760 818 Q 805 785 850 818 L 850 890 L 960 890 L 960 1050 Z"
        fill="#132230"
        opacity={0.78}
      />
      {/* Tiny warm glowing distant home windows */}
      {[
        { x: 305, y: 865 },
        { x: 332, y: 865 },
        { x: 545, y: 868 },
        { x: 578, y: 868 },
        { x: 790, y: 855 },
        { x: 816, y: 855 },
      ].map((w, i) => (
        <rect key={i} x={w.x} y={w.y} width={11} height={16} rx={2} fill="#F2C87D" opacity={0.56} />
      ))}
    </g>
  );
};

export const WarmSalonStage: React.FC<{
  floorY?: number;
  timeSec?: number;
  /** `0..1` comedic anger heat warms lantern & plaster glow cleanly into burnt-coral */
  angerHeat?: number;
  /** Show elevated carved wooden console table for the Mushaf stand (Scene 2) */
  showMushafConsole?: boolean;
  /** Show low coffee table at center-left (Scenes 1, 3, 7) */
  showCoffeeTable?: boolean;
  /** Show cozy sage-teal velvet sofa on left-center (Scene 7) */
  showSofa?: boolean;
  /** Optional subtle joy warmth glow */
  joyGlow?: number;
}> = ({
  floorY = 1525,
  timeSec = 0,
  angerHeat = 0,
  showMushafConsole = false,
  showCoffeeTable = true,
  showSofa = false,
  joyGlow = 0,
}) => {
  const uid = uidClean(useId());
  const pal = UQDAT_PALETTES.salon;
  const heat = clamp(angerHeat, 0, 1);
  const joy = clamp(joyGlow, 0, 1);

  const wallLeft = lerpHex('#35261E', '#481C1C', heat * 0.55);
  const wallMid = lerpHex(pal.wallWarmMid, '#692B24', heat * 0.45);
  const wallRight = lerpHex(pal.wallWarmLight, '#82392E', heat * 0.4);
  const lampCore = lerpHex(pal.amberLamp, '#FF7D66', heat * 0.65);

  // Tall centered-slightly-left pointed arched salon window cutout exposing 0.32x twilight sky
  const winCutout = 'M 378 962 L 378 525 Q 378 395 540 342 Q 702 395 702 525 L 702 962 Z';
  const lampSway = Math.sin(timeSec * 1.45) * 1.8;

  return (
    <g pointerEvents="none">
      <defs>
        <linearGradient id={`sw-wall-${uid}`} x1="0%" y1="0%" x2="100%" y2="25%">
          <stop offset="0%" stopColor={wallLeft} />
          <stop offset="52%" stopColor={wallMid} />
          <stop offset="100%" stopColor={wallRight} />
        </linearGradient>
        <radialGradient id={`sw-lamp-${uid}`} cx="50%" cy="32%" r="58%">
          <stop offset="0%" stopColor={lampCore} stopOpacity={0.34 + joy * 0.14 + heat * 0.12} />
          <stop offset="48%" stopColor={lampCore} stopOpacity={0.12 + joy * 0.06} />
          <stop offset="100%" stopColor={lampCore} stopOpacity={0} />
        </radialGradient>
        <linearGradient id={`sw-flr-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={pal.floorTop} />
          <stop offset="48%" stopColor="#241912" />
          <stop offset="100%" stopColor={pal.floorBot} />
        </linearGradient>
        <linearGradient id={`sw-curt-${uid}`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#1D3638" />
          <stop offset="55%" stopColor={pal.sageTeal} />
          <stop offset="100%" stopColor={pal.sageTealHighlight} />
        </linearGradient>
        <linearGradient id={`sw-rug-${uid}`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#5C2D2B" />
          <stop offset="50%" stopColor="#7C4136" />
          <stop offset="100%" stopColor="#4F2625" />
        </linearGradient>
      </defs>

      {/* 1. Matte Gouache Warm Plaster Wall with true `evenodd` pointed window cutout */}
      <path
        fillRule="evenodd"
        d={`M -260 -220 H 1340 V ${floorY} H -260 Z ${winCutout}`}
        fill={`url(#sw-wall-${uid})`}
      />

      {/* Subtle architectural wainscoting paneling along lower wall (warm ochre & walnut trim) */}
      <rect x={-260} y={floorY - 335} width={1600} height={335} fill="#2A1D16" opacity={0.48} />
      <line x1={-260} y1={floorY - 335} x2={1340} y2={floorY - 335} stroke="#A87A56" strokeWidth={3.5} opacity={0.55} />
      <line x1={-260} y1={floorY - 325} x2={1340} y2={floorY - 325} stroke="#1B120D" strokeWidth={2} opacity={0.6} />

      {/* Warm brass lamp ambient light wash across the plaster wall */}
      <ellipse cx={540} cy={720} rx={580} ry={560} fill={`url(#sw-lamp-${uid})`} />

      {/* 2. Carved Wooden Window Frame, Mashrabiya Transom & Sage-Teal Draped Curtains */}
      <path d={winCutout} fill="none" stroke="#241710" strokeWidth={14} />
      <path d={winCutout} fill="none" stroke="#B6875E" strokeWidth={2.4} opacity={0.72} />
      {/* Delicate carved mashrabiya wood mullions inside upper window arch */}
      <g stroke="#291B12" strokeWidth={4.5} opacity={0.85}>
        <line x1={540} y1={345} x2={540} y2={962} />
        <line x1={378} y1={560} x2={702} y2={560} />
        <line x1={378} y1={765} x2={702} y2={765} />
        {/* Delicate diamond lattice in upper pointed arch */}
        <path d="M 455 560 L 540 442 L 625 560" fill="none" strokeWidth={3} />
        <path d="M 412 560 L 455 495 L 540 560 L 625 495 L 668 560" fill="none" strokeWidth={2.5} />
      </g>
      {/* Window stone sill ledge */}
      <rect x={356} y={960} width={368} height={24} rx={4} fill="#3C2A1F" stroke="#B6875E" strokeWidth={1.8} />

      {/* Harmonious Deep Sage-Teal Fabric Curtains framing the window (complementary to warm terracotta!) */}
      <path
        d="M 326 320 L 408 320 Q 396 620 384 968 L 316 968 Q 328 650 326 320 Z"
        fill={`url(#sw-curt-${uid})`}
        opacity={0.94}
      />
      <path
        d="M 754 320 L 672 320 Q 684 620 696 968 L 764 968 Q 752 650 754 320 Z"
        fill={`url(#sw-curt-${uid})`}
        opacity={0.94}
      />
      {/* Soft curtain folds & brass tie-backs */}
      <path d="M 352 325 Q 348 640 342 965" fill="none" stroke="#182C2E" strokeWidth={2.4} opacity={0.5} />
      <path d="M 728 325 Q 732 640 738 965" fill="none" stroke="#182C2E" strokeWidth={2.4} opacity={0.5} />
      <rect x={312} y={310} width={456} height={14} rx={7} fill="#8C623D" stroke="#DFB984" strokeWidth={1.4} />

      {/* 3. Arched Wall Niches Left & Right with Ceramic Pitchers & Books (Cozy Home Character!) */}
      {/* Right arched bookshelf niche */}
      <g>
        <path
          d="M 796 1055 L 796 710 Q 796 635 866 604 Q 936 635 936 710 L 936 1055 Z"
          fill="#221711"
          stroke="#9E724E"
          strokeWidth={2.2}
        />
        {[775, 895, 1015].map((sy, idx) => (
          <g key={idx}>
            <rect x={802} y={sy} width={128} height={12} fill="#4D3525" stroke="#B6875E" strokeWidth={1} />
            {idx === 0 && (
              /* Terracotta ceramic vase on top shelf */
              <path
                d="M 852 775 C 838 755, 842 732, 856 720 L 856 708 L 876 708 L 876 720 C 890 732, 894 755, 880 775 Z"
                fill="#A86145"
                stroke="#DFB895"
                strokeWidth={1.4}
              />
            )}
            {idx === 1 && (
              /* Stylized colorful cloth-bound books (zero text!) */
              <g>
                <rect x={818} y={838} width={16} height={57} rx={2} fill="#2F5356" />
                <rect x={836} y={846} width={14} height={49} rx={2} fill="#8D4C3E" />
                <rect x={852} y={832} width={18} height={63} rx={2} fill="#B8874E" />
                <rect x={872} y={844} width={15} height={51} rx={2} fill="#5C3646" />
                <rect x={889} y={850} width={14} height={45} rx={2} fill="#D9C5AD" />
              </g>
            )}
          </g>
        ))}
      </g>

      {/* Left arched niche with warm potted indoor olive/ficus plant */}
      <g>
        <path
          d="M 144 1055 L 144 710 Q 144 635 214 604 Q 284 635 284 710 L 284 1055 Z"
          fill="#221711"
          stroke="#9E724E"
          strokeWidth={2.2}
        />
        <rect x={150} y={895} width={128} height={12} fill="#4D3525" stroke="#B6875E" strokeWidth={1} />
        {/* Warm ceramic pot & sage-green trailing leaves */}
        <polygon points="190,895 238,895 244,852 184,852" fill="#B57552" stroke="#E2BA95" strokeWidth={1.3} />
        <g fill="#426E61">
          <ellipse cx={200} cy={834} rx={18} ry={8} transform="rotate(-32 200 834)" />
          <ellipse cx={226} cy={830} rx={19} ry={8} transform="rotate(28 226 830)" />
          <ellipse cx={214} cy={814} rx={16} ry={7} transform="rotate(-12 214 814)" />
          <ellipse cx={188} cy={848} rx={14} ry={6} transform="rotate(-50 188 848)" />
          <ellipse cx={240} cy={846} rx={15} ry={6} transform="rotate(46 240 846)" />
        </g>
      </g>

      {/* 4. Hanging Pierced-Brass Damascene Pendant Lantern (centered cleanly above dialogue) */}
      <g transform={`translate(540, 210) rotate(${lampSway.toFixed(2)})`}>
        <line x1={0} y1={-40} x2={0} y2={76} stroke="#C99B62" strokeWidth={3} />
        <circle cx={0} cy={82} r={8} fill="#D9AE73" />
        {/* Pierced brass lantern body */}
        <path
          d="M -18 90 Q 0 74 18 90 L 32 132 Q 0 156 -32 132 Z"
          fill="#4A321F"
          stroke="#E5BC7E"
          strokeWidth={2.4}
        />
        <ellipse cx={0} cy={120} rx={16} ry={20} fill={lampCore} opacity={0.88} />
        <circle cx={0} cy={120} r={46} fill={lampCore} opacity={0.2} />
        <path d="M -10 144 L 0 162 L 10 144 Z" fill="#C99B62" />
      </g>

      {/* 5. 1.0x Stage-Locked Floor, Honed Wood/Stone Planks & Woven Kilim Rug */}
      <rect x={-260} y={floorY} width={1600} height={620} fill={`url(#sw-flr-${uid})`} />
      <line x1={-260} y1={floorY} x2={1340} y2={floorY} stroke="#B88A62" strokeWidth={2.6} opacity={0.55} />
      {/* Subtle perspective floor plank lines */}
      {[-420, -220, -40, 140, 320, 500].map((dx, i) => (
        <line
          key={i}
          x1={540 + dx * 0.45}
          y1={floorY}
          x2={540 + dx * 1.95}
          y2={1980}
          stroke="#100A07"
          strokeWidth={1.8}
          opacity={0.36}
        />
      ))}

      {/* Warm Woven Terracotta & Cream Geometric Kilim Rug anchored tightly to floorY */}
      <g>
        <polygon
          points={`190,${floorY + 2} 890,${floorY + 2} 960,${floorY + 86} 120,${floorY + 86}`}
          fill={`url(#sw-rug-${uid})`}
          stroke="#DFB888"
          strokeWidth={2.5}
        />
        <polygon
          points={`228,${floorY + 12} 852,${floorY + 12} 908,${floorY + 72} 172,${floorY + 72}`}
          fill="none"
          stroke="#F2DFC4"
          strokeWidth={1.6}
          opacity={0.62}
        />
        {/* Decorative woven diamond medallions along rug center */}
        {[340, 540, 740].map((rx, idx) => (
          <polygon
            key={idx}
            points={`${rx},${floorY + 22} ${rx + 46},${floorY + 42} ${rx},${floorY + 62} ${rx - 46},${floorY + 42}`}
            fill="#2E4F51"
            stroke="#E8C692"
            strokeWidth={1.6}
            opacity={0.82}
          />
        ))}
      </g>

      {/* Optional Carved Wooden Mushaf Console Table (elevated respectfully in Scene 2!) */}
      {showMushafConsole && (
        <g>
          {/* Console ground shadow */}
          <ellipse cx={540} cy={floorY + 4} rx={124} ry={16} fill="#0A0604" opacity={0.52} />
          {/* Carved arched walnut console stand (tabletop at floorY - 245) */}
          <rect x={442} y={floorY - 245} width={196} height={24} rx={5} fill="#5C3B24" stroke="#D9AE76" strokeWidth={2.2} />
          <rect x={456} y={floorY - 221} width={18} height={221} fill="#3A2416" stroke="#8C623D" strokeWidth={1.4} />
          <rect x={606} y={floorY - 221} width={18} height={221} fill="#3A2416" stroke="#8C623D" strokeWidth={1.4} />
          {/* Lower decorative arch brace */}
          <path
            d={`M 474 ${floorY - 135} Q 540 ${floorY - 195} 606 ${floorY - 135}`}
            fill="none"
            stroke="#B8875A"
            strokeWidth={3}
            opacity={0.68}
          />
        </g>
      )}

      {/* Optional Low Walnut Coffee Table with Brass Tea Tray (Scenes 1, 3, 7) */}
      {showCoffeeTable && (
        <g>
          <ellipse cx={540} cy={floorY + 8} rx={118} ry={15} fill="#0A0604" opacity={0.46} />
          <rect x={446} y={floorY - 92} width={188} height={18} rx={5} fill="#563722" stroke="#C99A6B" strokeWidth={1.8} />
          <rect x={464} y={floorY - 74} width={13} height={74} rx={3} fill="#342014" />
          <rect x={603} y={floorY - 74} width={13} height={74} rx={3} fill="#342014" />
          {/* Decorative hammered brass tray */}
          <ellipse cx={540} cy={floorY - 94} rx={56} ry={8} fill="#B8874B" stroke="#F0D098" strokeWidth={1.4} />
        </g>
      )}

      {/* Optional Cozy Sage-Teal Velvet Salon Sofa on Left-Center (Scene 7) */}
      {showSofa && (
        <g>
          <ellipse cx={378} cy={floorY + 6} rx={178} ry={18} fill="#0A0604" opacity={0.52} />
          {/* Backrest cushion in deep harmonious sage-teal velvet */}
          <rect x={228} y={floorY - 252} width={296} height={122} rx={26} fill="#254244" stroke="#5E8D8F" strokeWidth={2.2} />
          {/* Accent warm terracotta throw pillow */}
          <rect
            x={248}
            y={floorY - 216}
            width={62}
            height={66}
            rx={14}
            transform={`rotate(-10 279 ${floorY - 183})`}
            fill="#9A5342"
            stroke="#DFB08A"
            strokeWidth={1.8}
          />
          {/* Plush seat base & rolled walnut-trimmed armrest */}
          <rect x={218} y={floorY - 134} width={316} height={82} rx={18} fill="#2F5254" stroke="#6F9D9F" strokeWidth={2.2} />
          <rect x={208} y={floorY - 178} width={38} height={126} rx={16} fill="#1E3638" stroke="#558082" strokeWidth={2} />
          {/* Tapered walnut legs anchored strictly at floorY */}
          <rect x={236} y={floorY - 52} width={14} height={52} rx={3} fill="#3D2618" />
          <rect x={496} y={floorY - 52} width={14} height={52} rx={3} fill="#3D2618" />
        </g>
      )}
    </g>
  );
};

/* ============================================================================
 * ACT 2 — SUNLIT MADINAN HERITAGE COURTYARD (Scene 4: عقدة الحبل الذهبية)
 * Harmonious Desert Limestone + Dusty Turquoise-Ivory Sky + Antique Gold
 * ============================================================================ */

export const MadinanCourtyardFarSky: React.FC<{ timeSec?: number; bloom?: number }> = ({
  timeSec = 0,
  bloom = 0,
}) => {
  const uid = uidClean(useId());
  const pal = UQDAT_PALETTES.heritage;
  const drift = Math.sin(timeSec * 0.45) * 24;
  const b = clamp(bloom, 0, 1);

  return (
    <g pointerEvents="none">
      <defs>
        <linearGradient id={`mc-sky-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={pal.skyTurquoiseTop} />
          <stop offset="44%" stopColor={pal.skyTurquoiseMid} />
          <stop offset="78%" stopColor={pal.skyIvoryHorizon} />
          <stop offset="100%" stopColor="#B88856" />
        </linearGradient>
        <radialGradient id={`mc-sun-${uid}`} cx="50%" cy="46%" r="48%">
          <stop offset="0%" stopColor="#FFFDF5" stopOpacity={0.62 + b * 0.24} />
          <stop offset="45%" stopColor="#FFE4A4" stopOpacity={0.32 + b * 0.14} />
          <stop offset="100%" stopColor="#E8B968" stopOpacity={0} />
        </radialGradient>
      </defs>

      <rect x={-260} y={-220} width={1600} height={2360} fill={`url(#mc-sky-${uid})`} />
      <ellipse cx={540} cy={835} rx={480} ry={460} fill={`url(#mc-sun-${uid})`} />

      {/* Soft sunlit morning clouds */}
      <ellipse cx={360 + drift} cy={520} rx={220} ry={44} fill="#F7E5C8" opacity={0.28} />
      <ellipse cx={720 - drift * 0.7} cy={610} rx={240} ry={48} fill="#EFE0C6" opacity={0.24} />

      {/* Distant gentle Madinan date-palm frond silhouettes framing the horizon */}
      <g fill="#5E4632" opacity={0.34}>
        <path d="M 320 1240 Q 332 1040 356 890 L 368 890 Q 348 1040 340 1240 Z" />
        <path d="M 362 895 Q 302 862 252 892 Q 312 882 362 904 Z" />
        <path d="M 362 895 Q 320 830 282 818 Q 332 850 362 900 Z" />
        <path d="M 362 895 Q 416 842 456 864 Q 402 868 362 902 Z" />

        <path d="M 758 1240 Q 748 1060 726 920 L 714 920 Q 734 1060 740 1240 Z" />
        <path d="M 720 924 Q 780 890 828 920 Q 768 912 720 932 Z" />
        <path d="M 720 924 Q 762 862 798 852 Q 750 882 720 930 Z" />
        <path d="M 720 924 Q 668 874 630 894 Q 680 898 720 932 Z" />
      </g>
    </g>
  );
};

export const MadinanCourtyardStage: React.FC<{ floorY?: number; glow?: number }> = ({
  floorY = 1525,
  glow = 0.5,
}) => {
  const uid = uidClean(useId());
  const pal = UQDAT_PALETTES.heritage;
  const g = clamp(glow, 0, 1);

  // Monumental pointed Islamic courtyard archway exposing sunlit turquoise sky
  const archCutout = `M 235 ${floorY} L 235 660 Q 235 375 540 278 Q 845 375 845 660 L 845 ${floorY} Z`;

  return (
    <g pointerEvents="none">
      <defs>
        <linearGradient id={`mc-wall-${uid}`} x1="0%" y1="0%" x2="100%" y2="20%">
          <stop offset="0%" stopColor="#3D2E22" />
          <stop offset="50%" stopColor={pal.limestoneMid} />
          <stop offset="100%" stopColor="#35271D" />
        </linearGradient>
        <linearGradient id={`mc-flr-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#6E533B" />
          <stop offset="42%" stopColor="#3D2D20" />
          <stop offset="100%" stopColor="#1A120C" />
        </linearGradient>
        <radialGradient id={`mc-pool-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFE8B0" stopOpacity={0.34 + g * 0.22} />
          <stop offset="65%" stopColor="#D9A85E" stopOpacity={0.12} />
          <stop offset="100%" stopColor="#D9A85E" stopOpacity={0} />
        </radialGradient>
      </defs>

      {/* Limestone wall with genuine `evenodd` pointed archway */}
      <path
        fillRule="evenodd"
        d={`M -260 -220 H 1340 V ${floorY} H -260 Z ${archCutout}`}
        fill={`url(#mc-wall-${uid})`}
      />

      {/* Recessed carved arch soffit & warm antique gold geometric beading */}
      <path d={archCutout} fill="none" stroke="#241A13" strokeWidth={24} opacity={0.55} />
      <path
        d={`M 218 ${floorY} L 218 655 Q 218 352 540 250 Q 862 352 862 655 L 862 ${floorY}`}
        fill="none"
        stroke={pal.antiqueGold}
        strokeWidth={3.6}
        opacity={0.72}
      />

      {/* Subtle carved mudbrick/limestone masonry bands */}
      <g stroke="#B89166" strokeWidth={1.2} opacity={0.18}>
        {[240, 390, 540, 690, 840, 990, 1140, 1290, 1440].map((y, i) => (
          <line key={i} x1={-220} y1={y} x2={1300} y2={y} />
        ))}
      </g>

      {/* Twin engaged sandstone columns with stepped capitals */}
      {[196, 884].map((cx, i) => (
        <g key={i}>
          <rect x={cx - 26} y={640} width={52} height={floorY - 640} fill="#3A2B1F" stroke="#9E7952" strokeWidth={1.8} />
          <rect x={cx - 34} y={626} width={68} height={22} rx={3} fill="#5C4431" stroke={pal.antiqueGold} strokeWidth={1.6} />
          <rect x={cx - 34} y={floorY - 26} width={68} height={26} rx={2} fill="#4A3727" />
        </g>
      ))}

      {/* 1.0x Stage-Locked Travertine Courtyard Floor */}
      <rect x={-260} y={floorY} width={1600} height={620} fill={`url(#mc-flr-${uid})`} />
      <line x1={-260} y1={floorY} x2={1340} y2={floorY} stroke="#E8C794" strokeWidth={2.5} opacity={0.6} />
      <ellipse cx={540} cy={floorY + 34} rx={340} ry={58} fill={`url(#mc-pool-${uid})`} />
    </g>
  );
};

/* ============================================================================
 * ACT 3 — SUNLIT SALABAH COURTYARD PORCH (Scene 5: السلَبة اللي ما تتفكش!)
 * Warm Sun-Baked Ochre Plaster + Indigo-Slate Shadows + Heavy Anchor Pillar
 * ============================================================================ */

export const SunlitSalabahPorchFarSky: React.FC<{ timeSec?: number }> = ({ timeSec = 0 }) => {
  const uid = uidClean(useId());
  const drift = Math.sin(timeSec * 0.5) * 20;
  return (
    <g pointerEvents="none">
      <defs>
        <linearGradient id={`sp-sky-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#264054" />
          <stop offset="48%" stopColor="#5D8496" />
          <stop offset="82%" stopColor="#E6BE86" />
          <stop offset="100%" stopColor="#C48F55" />
        </linearGradient>
      </defs>
      <rect x={-260} y={-220} width={1600} height={2360} fill={`url(#sp-sky-${uid})`} />
      <ellipse cx={640 + drift} cy={470} rx={260} ry={54} fill="#FFF2D8" opacity={0.32} />
      <ellipse cx={360 - drift * 0.6} cy={590} rx={210} ry={44} fill="#F8E2BC" opacity={0.26} />
    </g>
  );
};

export const SunlitSalabahPorchStage: React.FC<{
  floorY?: number;
  anchorX?: number;
  ropeAnchorY?: number;
}> = ({ floorY = 1525, anchorX = 248, ropeAnchorY = 1218 }) => {
  const uid = uidClean(useId());
  const openSkyArch = `M 310 1105 L 310 560 Q 310 385 575 315 Q 840 385 840 560 L 840 1105 Z`;

  return (
    <g pointerEvents="none">
      <defs>
        <linearGradient id={`sp-wall-${uid}`} x1="0%" y1="0%" x2="100%" y2="25%">
          <stop offset="0%" stopColor="#3B2B1E" />
          <stop offset="50%" stopColor="#5C422E" />
          <stop offset="100%" stopColor="#463223" />
        </linearGradient>
        <linearGradient id={`sp-flr-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#7C5C40" />
          <stop offset="48%" stopColor="#493524" />
          <stop offset="100%" stopColor="#1B130D" />
        </linearGradient>
      </defs>

      {/* Sun-baked courtyard wall with open sunlit loggia window cutout */}
      <path
        fillRule="evenodd"
        d={`M -260 -220 H 1340 V ${floorY} H -260 Z ${openSkyArch}`}
        fill={`url(#sp-wall-${uid})`}
      />
      <path d={openSkyArch} fill="none" stroke="#241911" strokeWidth={18} opacity={0.5} />
      <path d={openSkyArch} fill="none" stroke="#DEB47D" strokeWidth={3} opacity={0.62} />

      {/* Low courtyard parapet ledge under open arch */}
      <rect x={286} y={1098} width={578} height={28} rx={4} fill="#6E5037" stroke="#E0B680" strokeWidth={2} />

      {/* Terracotta clay amphora sitting neatly on far-right edge (clear of character heels!) */}
      <g>
        <ellipse cx={862} cy={floorY + 3} rx={34} ry={8} fill="#140D08" opacity={0.48} />
        <path
          d={`M 844 ${floorY} C 828 ${floorY - 38}, 828 ${floorY - 88}, 850 ${floorY - 112} L 848 ${floorY - 130} L 876 ${floorY - 130} L 874 ${floorY - 112} C 896 ${floorY - 88}, 896 ${floorY - 38}, 880 ${floorY} Z`}
          fill="#9E563B"
          stroke="#DFB38C"
          strokeWidth={1.8}
        />
      </g>

      {/* 1.0x Stage-Locked Sandstone Floor */}
      <rect x={-260} y={floorY} width={1600} height={620} fill={`url(#sp-flr-${uid})`} />
      <line x1={-260} y1={floorY} x2={1340} y2={floorY} stroke="#E4BE8A" strokeWidth={2.5} opacity={0.58} />

      {/* Sturdy Carved Stone Rope-Anchor Pillar on Left (holds the Salabah rope firmly!) */}
      <g>
        <ellipse cx={anchorX} cy={floorY + 6} rx={58} ry={13} fill="#140D08" opacity={0.58} />
        <rect x={anchorX - 38} y={floorY - 520} width={76} height={520} rx={6} fill="#4A3627" stroke="#C99E6E" strokeWidth={2.4} />
        <rect x={anchorX - 46} y={floorY - 536} width={92} height={26} rx={4} fill="#634935" stroke="#E8C48E" strokeWidth={2} />
        <rect x={anchorX - 44} y={floorY - 30} width={88} height={30} rx={3} fill="#38281D" />
        {/* Forged bronze anchor ring mounted on right side of stone pillar at exact ropeAnchorY! */}
        <rect x={anchorX + 30} y={ropeAnchorY - 21} width={14} height={42} rx={4} fill="#8C643C" stroke="#E5BE82" strokeWidth={1.6} />
        <circle cx={anchorX + 48} cy={ropeAnchorY} r={18} fill="none" stroke="#D9A862" strokeWidth={6} />
      </g>
    </g>
  );
};

/* ============================================================================
 * ACT 4 — PASSING SEASONS SANCTUARY PAVILION (Scene 6: كيف حال العقدة؟ هي كحالها)
 * Live Cycling Sky (Noon -> Coral Sunset -> Starry Night -> Golden Dawn) behind Steady Pavilion Arch!
 * ============================================================================ */

export const PassingSeasonsSky: React.FC<{
  /** `0..1` progression across passing days/seasons: Noon (0) -> Sunset (0.35) -> Night (0.65) -> Dawn (1.0) */
  cycleProgress: number;
  timeSec?: number;
}> = ({ cycleProgress, timeSec = 0 }) => {
  const uid = uidClean(useId());
  const p = clamp(cycleProgress, 0, 1);

  let topCol: string;
  let midCol: string;
  let botCol: string;
  let starAlpha = 0;

  if (p < 0.35) {
    const t = p / 0.35; // Noon Turquoise -> Coral Sunset
    topCol = lerpHex('#1E4658', '#3B2340', t);
    midCol = lerpHex('#4B8394', '#A64D52', t);
    botCol = lerpHex('#EED4A6', '#F2A365', t);
    starAlpha = 0;
  } else if (p < 0.68) {
    const t = (p - 0.35) / 0.33; // Sunset -> Deep Sapphire Starry Night
    topCol = lerpHex('#3B2340', '#091224', t);
    midCol = lerpHex('#A64D52', '#172A4C', t);
    botCol = lerpHex('#F2A365', '#284066', t);
    starAlpha = clamp((t - 0.3) / 0.7, 0, 1);
  } else {
    const t = (p - 0.68) / 0.32; // Starry Night -> Radiant Golden Dawn («هي كحالها!»)
    topCol = lerpHex('#091224', '#2A435C', t);
    midCol = lerpHex('#172A4C', '#C47B5E', t);
    botCol = lerpHex('#284066', '#FFE5A8', t);
    starAlpha = 1 - clamp(t * 1.4, 0, 1);
  }

  // Sun / crescent arc sweeping gracefully across the open sky arch
  const sunAngle = p * Math.PI * 1.55;
  const sunX = 540 - Math.cos(sunAngle) * 260;
  const sunY = 760 - Math.sin(sunAngle) * 240;
  const sunVisible = p < 0.42 || p > 0.72;
  const dawnSunY = 860 - clamp((p - 0.72) / 0.28, 0, 1) * 190;

  return (
    <g pointerEvents="none">
      <defs>
        <linearGradient id={`ps-sky-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={topCol} />
          <stop offset="52%" stopColor={midCol} />
          <stop offset="100%" stopColor={botCol} />
        </linearGradient>
        <radialGradient id={`ps-sun-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFFDF2" stopOpacity={0.85} />
          <stop offset="45%" stopColor="#FFD88A" stopOpacity={0.35} />
          <stop offset="100%" stopColor="#FFD88A" stopOpacity={0} />
        </radialGradient>
      </defs>

      <rect x={-260} y={-220} width={1600} height={2360} fill={`url(#ps-sky-${uid})`} />

      {/* Twinkling Starfield during night passage */}
      {starAlpha > 0.02 && (
        <g opacity={starAlpha}>
          {[
            { x: 350, y: 460, r: 2.6 },
            { x: 430, y: 390, r: 2.0 },
            { x: 525, y: 365, r: 3.1 },
            { x: 618, y: 410, r: 2.2 },
            { x: 705, y: 485, r: 2.8 },
            { x: 465, y: 510, r: 1.9 },
            { x: 645, y: 545, r: 2.3 },
            { x: 392, y: 600, r: 2.1 },
            { x: 690, y: 635, r: 1.8 },
          ].map((s, idx) => (
            <circle
              key={idx}
              cx={s.x}
              cy={s.y}
              r={s.r * (0.82 + Math.sin(timeSec * 3.8 + idx * 1.7) * 0.25)}
              fill="#FFF4D8"
            />
          ))}
          {/* Peaceful silver-gold crescent moon */}
          <path
            d="M 615 470 A 30 30 0 1 0 648 510 A 24 24 0 1 1 615 470 Z"
            fill="#FFF3D2"
            opacity={0.92}
          />
        </g>
      )}

      {/* Golden Sun sweeping across afternoon & rising radiantly at Dawn */}
      {sunVisible && p < 0.42 && (
        <g opacity={1 - clamp((p - 0.3) / 0.12, 0, 1)}>
          <circle cx={sunX} cy={sunY} r={175} fill={`url(#ps-sun-${uid})`} />
          <circle cx={sunX} cy={sunY} r={34} fill="#FFF6DC" opacity={0.9} />
        </g>
      )}
      {p > 0.72 && (
        <g opacity={clamp((p - 0.72) / 0.16, 0, 1)}>
          <circle cx={540} cy={dawnSunY} r={280} fill={`url(#ps-sun-${uid})`} />
          <circle cx={540} cy={dawnSunY} r={44} fill="#FFFDF4" opacity={0.92} />
        </g>
      )}
    </g>
  );
};

export const SanctuaryPavilionStage: React.FC<{ floorY?: number; dawnGlow?: number }> = ({
  floorY = 1525,
  dawnGlow = 0.4,
}) => {
  const uid = uidClean(useId());
  const d = clamp(dawnGlow, 0, 1);
  const mainArch = `M 205 ${floorY - 120} L 205 645 Q 205 340 540 245 Q 875 340 875 645 L 875 ${floorY - 120} Z`;

  return (
    <g pointerEvents="none">
      <defs>
        <linearGradient id={`pv-wall-${uid}`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#1E1611" />
          <stop offset="50%" stopColor="#2E2219" />
          <stop offset="100%" stopColor="#1C140F" />
        </linearGradient>
        <linearGradient id={`pv-flr-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#463425" />
          <stop offset="45%" stopColor="#261B14" />
          <stop offset="100%" stopColor="#0E0A07" />
        </linearGradient>
        <radialGradient id={`pv-ped-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFE9B2" stopOpacity={0.34 + d * 0.28} />
          <stop offset="65%" stopColor="#E0AD5E" stopOpacity={0.12} />
          <stop offset="100%" stopColor="#E0AD5E" stopOpacity={0} />
        </radialGradient>
      </defs>

      {/* Grand Sanctuary Pavilion Wall with open panoramic `evenodd` arch */}
      <path
        fillRule="evenodd"
        d={`M -260 -220 H 1340 V ${floorY} H -260 Z ${mainArch}`}
        fill={`url(#pv-wall-${uid})`}
      />
      {/* Carved ornamental low balustrade across arch bottom */}
      <rect x={205} y={floorY - 126} width={670} height={18} rx={3} fill="#4D3929" stroke="#D9AE73" strokeWidth={1.8} />
      {[275, 345, 415, 485, 555, 625, 695, 765, 835].map((bx, i) => (
        <rect key={i} x={bx - 8} y={floorY - 108} width={16} height={108} fill="#36271C" stroke="#8C6846" strokeWidth={1} />
      ))}

      {/* Ornate gold double archivolt */}
      <path
        d={`M 188 ${floorY - 110} L 188 640 Q 188 318 540 220 Q 892 318 892 640 L 892 ${floorY - 110}`}
        fill="none"
        stroke="#E6C38A"
        strokeWidth={3.8}
        opacity={0.7}
      />

      {/* 1.0x Stage-Locked Pavilion Floor */}
      <rect x={-260} y={floorY} width={1600} height={620} fill={`url(#pv-flr-${uid})`} />
      <line x1={-260} y1={floorY} x2={1340} y2={floorY} stroke="#E6C38A" strokeWidth={2.5} opacity={0.58} />
      <ellipse cx={540} cy={floorY + 26} rx={360} ry={58} fill={`url(#pv-ped-${uid})`} />

      {/* Sculpted Travertine Display Plinth anchoring the Eternal Golden Knot at center */}
      <g>
        <ellipse cx={540} cy={floorY + 6} rx={138} ry={18} fill="#0D0805" opacity={0.55} />
        <polygon
          points={`436,${floorY} 644,${floorY} 624,${floorY - 224} 456,${floorY - 224}`}
          fill="#4A3728"
          stroke="#D6A96E"
          strokeWidth={2.2}
        />
        <rect x={442} y={floorY - 244} width={196} height={22} rx={4} fill="#664C37" stroke="#F0CE96" strokeWidth={2} />
        <rect x={422} y={floorY - 24} width={236} height={24} rx={3} fill="#34261B" />
      </g>
    </g>
  );
};

/* ============================================================================
 * ACT 6 — MOSQUE STUDY RIWAQ FOR FRONT-ROW BACHELORS (Scene 8 + Luminous-Float Outro)
 * Calm Open Twilight-Gold Upper Vault (y = 24%..44% clean for SnappyStingOutro!)
 * ============================================================================ */

export const MosqueRiwaqFarSky: React.FC<{ timeSec?: number; serenityBoost?: number }> = ({
  timeSec = 0,
  serenityBoost = 0,
}) => {
  const uid = uidClean(useId());
  const sb = clamp(serenityBoost, 0, 1);
  const drift = Math.sin(timeSec * 0.4) * 18;

  return (
    <g pointerEvents="none">
      <defs>
        <linearGradient id={`mr-sky-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#122132" />
          <stop offset="38%" stopColor={lerpHex('#1F3B4D', '#2A4D5E', sb)} />
          <stop offset="72%" stopColor={lerpHex('#876B53', '#C99660', sb)} />
          <stop offset="100%" stopColor="#3B291C" />
        </linearGradient>
        <radialGradient id={`mr-vault-${uid}`} cx="50%" cy="34%" r="44%">
          <stop offset="0%" stopColor="#FFE8B5" stopOpacity={0.28 + sb * 0.24} />
          <stop offset="60%" stopColor="#D6A464" stopOpacity={0.1} />
          <stop offset="100%" stopColor="#D6A464" stopOpacity={0} />
        </radialGradient>
      </defs>
      <rect x={-260} y={-220} width={1600} height={2360} fill={`url(#mr-sky-${uid})`} />
      {/* Soft luminous radiance positioned right at anchorYPercent={34} (y ≈ 652) for the closing Sabeel emblem! */}
      <ellipse cx={540} cy={650} rx={420} ry={340} fill={`url(#mr-vault-${uid})`} />
      <ellipse cx={390 + drift} cy={830} rx={240} ry={48} fill="#365A6D" opacity={0.34} />
      <ellipse cx={700 - drift} cy={890} rx={260} ry={50} fill="#294657" opacity={0.34} />
    </g>
  );
};

export const MosqueRiwaqStage: React.FC<{ floorY?: number }> = ({ floorY = 1528 }) => {
  const uid = uidClean(useId());
  // Wide noble open dome/riwaq opening so upper 24%..44% stays completely uncluttered for SnappyStingOutro!
  const riwaqArch = `M 168 ${floorY} L 168 620 Q 168 330 540 235 Q 912 330 912 620 L 912 ${floorY} Z`;

  return (
    <g pointerEvents="none">
      <defs>
        <linearGradient id={`mr-wall-${uid}`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#261C15" />
          <stop offset="50%" stopColor="#3B2C20" />
          <stop offset="100%" stopColor="#241A13" />
        </linearGradient>
        <linearGradient id={`mr-carpet-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#633238" />
          <stop offset="48%" stopColor="#482228" />
          <stop offset="100%" stopColor="#1E0E11" />
        </linearGradient>
      </defs>

      {/* Travertine Riwaq Wall with wide open central arch */}
      <path
        fillRule="evenodd"
        d={`M -260 -220 H 1340 V ${floorY} H -260 Z ${riwaqArch}`}
        fill={`url(#mr-wall-${uid})`}
      />
      <path
        d={`M 152 ${floorY} L 152 616 Q 152 308 540 212 Q 928 308 928 616 L 928 ${floorY}`}
        fill="none"
        stroke="#DFB882"
        strokeWidth={3.5}
        opacity={0.62}
      />

      {/* Recessed background side colonnade arches visible softly behind the row */}
      <g opacity={0.38} fill="none" stroke="#C89F72" strokeWidth={3}>
        <path d={`M 275 ${floorY} L 275 1040 Q 275 935 375 898 Q 475 935 475 1040 L 475 ${floorY}`} />
        <path d={`M 605 ${floorY} L 605 1040 Q 605 935 705 898 Q 805 935 805 1040 L 805 ${floorY}`} />
      </g>

      {/* Low wooden mosque study cushions / row divider strip behind the front row */}
      <rect x={198} y={floorY - 22} width={684} height={22} rx={4} fill="#4D3624" stroke="#C99D69" strokeWidth={1.6} opacity={0.78} />

      {/* 1.0x Stage-Locked Harmonious Burgundy-Gold Woven Mosque Carpet */}
      <rect x={-260} y={floorY} width={1600} height={620} fill={`url(#mr-carpet-${uid})`} />
      <line x1={-260} y1={floorY} x2={1340} y2={floorY} stroke="#E4BF88" strokeWidth={3} opacity={0.72} />
      {/* Prayer-row straight golden guiding band */}
      <line x1={-260} y1={floorY + 34} x2={1340} y2={floorY + 34} stroke="#DFB982" strokeWidth={2.2} opacity={0.48} />
      {/* Subtle vertical prayer-space arch dividers on carpet */}
      {[295, 540, 785].map((cx, i) => (
        <path
          key={i}
          d={`M ${cx - 88} ${floorY + 135} L ${cx - 88} ${floorY + 52} Q ${cx} ${floorY + 34} ${cx + 88} ${floorY + 52} L ${cx + 88} ${floorY + 135}`}
          fill="none"
          stroke="#D8AE76"
          strokeWidth={1.8}
          opacity={0.34}
        />
      ))}
    </g>
  );
};

/* ============================================================================
 * 1.55x FOREGROUND FRAMING PIERS (Strictly outside dual-UI safe band x ∈ [176, 904])
 * ============================================================================ */

export const ForegroundFramingPiers: React.FC<{
  color?: string;
  trimColor?: string;
  opacity?: number;
}> = ({ color = '#130D09', trimColor = '#8E6946', opacity = 0.78 }) => {
  return (
    <g pointerEvents="none" opacity={opacity}>
      {/* Left framing edge strictly x <= 110 */}
      <path d="M -140 -140 L 112 -140 L 82 2060 L -140 2060 Z" fill={color} />
      <line x1={108} y1={-140} x2={80} y2={2060} stroke={trimColor} strokeWidth={2.5} opacity={0.38} />
      {/* Right framing edge strictly x >= 970 */}
      <path d="M 1220 -140 L 968 -140 L 998 2060 L 1220 2060 Z" fill={color} />
      <line x1={972} y1={-140} x2={1000} y2={2060} stroke={trimColor} strokeWidth={2.5} opacity={0.38} />
    </g>
  );
};
