import React, { useId } from 'react';

/**
 * Sabeel Studio v7.0 — Contemporary Everyday Real-Life Scenarios Toolkit
 * (مكتبة تجسيد مشاهد واقعنا المعاصر — 100% بدون أي نصوص أو أرقام)
 *
 * Designed so sermons & reflections that give real-world modern examples (late-night phone
 * scrolling, locked room solitude, office burnout, rainy car commute, family home, returning
 * to the prayer mat at dawn) are depicted with immediate, relatable, cinema-grade realism!
 *
 * Components:
 *   1. GlowingSmartphone      — Held/table phone with cold blue face-glow cone & abstract scrolling feed
 *   2. ModernWorkDesk         — Wooden desk, glowing open laptop, steaming coffee mug, desk lamp & notebooks
 *   3. CarWindshieldScene     — Rainy night commute POV: windshield wipers, traffic taillight bokeh & steering wheel
 *   4. ModernWallClock        — Minimalist analog wall clock (zero digits!) with crisp ticking/sweeping hands
 *   5. LockedRoomDoor         — Paneled wooden bedroom door with brass handle, rotating deadbolt & under-door light slit
 *   6. ModernWindowBlinds     — Apartment window with slatted blinds, rain droplets & moonlight/Fajr dawn shafts
 *   7. PrayerMatSanctuary     — Perspective woven prayer rug (`سجادة صلاة`) with Mihrab border & fringes
 *   8. NotificationSwarm      — Swarming modern alert/bell/heart bubbles crowding a distracted mind (zero text!)
 *   9. ModernSeatingFurniture — Grounded bed-edge, modern desk chair, or armchair for seated Thobe poses
 */

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

/* ============================================================================
 * 1. GLOWING SMARTPHONE (الهاتف الذكي المضيء في الليل / التصفح والتشتت)
 * ============================================================================ */

export interface WallCastShadowProps {
  /** Shape of the wall-mounted fixture */
  shape?: 'rect' | 'circle';
  x: number;
  y: number;
  width?: number;
  height?: number;
  radius?: number;
  rx?: number;
  offsetX?: number;
  offsetY?: number;
  spread?: number;
  color?: string;
  opacity?: number;
}

/**
 * Fast zero-blur feathered ambient occlusion shadow anchoring 2D props (clocks, doors, windows) onto walls.
 */
export const WallCastShadow: React.FC<WallCastShadowProps> = ({
  shape = 'rect',
  x,
  y,
  width = 120,
  height = 120,
  radius = 84,
  rx = 10,
  offsetX = 6,
  offsetY = 12,
  spread = 18,
  color = '#090604',
  opacity = 0.48,
}) => {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');
  if (shape === 'circle') {
    const gradId = `wcs-c-${uid}`;
    return (
      <g pointerEvents="none">
        <defs>
          <radialGradient id={gradId} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={color} stopOpacity={opacity * 0.92} />
            <stop offset="68%" stopColor={color} stopOpacity={opacity * 0.62} />
            <stop offset="86%" stopColor={color} stopOpacity={opacity * 0.22} />
            <stop offset="100%" stopColor={color} stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx={x + offsetX} cy={y + offsetY} r={radius + spread} fill={`url(#${gradId})`} />
      </g>
    );
  }
  return (
    <g pointerEvents="none">
      {[
        { pad: spread, a: opacity * 0.14 },
        { pad: spread * 0.58, a: opacity * 0.24 },
        { pad: spread * 0.24, a: opacity * 0.38 },
      ].map((layer, idx) => (
        <rect
          key={idx}
          x={x + offsetX - layer.pad}
          y={y + offsetY - layer.pad * 0.5}
          width={width + layer.pad * 2}
          height={height + layer.pad * 1.35}
          rx={rx + layer.pad * 0.35}
          fill={color}
          opacity={layer.a}
        />
      ))}
    </g>
  );
};

export interface PropGroundShadowProps {
  cx: number;
  cy: number;
  rx: number;
  ry?: number;
  color?: string;
  opacity?: number;
}

/** Fast zero-blur feathered contact AO oval grounding tables, lanterns, phones, and keys onto floors/surfaces */
export const PropGroundShadow: React.FC<PropGroundShadowProps> = ({
  cx,
  cy,
  rx,
  ry = Math.max(4, rx * 0.22),
  color = '#090604',
  opacity = 0.54,
}) => {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');
  const gradId = `pgs-${uid}`;
  return (
    <g pointerEvents="none">
      <defs>
        <radialGradient id={gradId} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={color} stopOpacity={opacity} />
          <stop offset="48%" stopColor={color} stopOpacity={opacity * 0.45} />
          <stop offset="82%" stopColor={color} stopOpacity={opacity * 0.12} />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill={`url(#${gradId})`} />
    </g>
  );
};

export interface GlowingSmartphoneProps {
  x: number;
  y: number;
  scale?: number;
  rotateDeg?: number;
  /**
   * Physical orientation:
   * - `'handheld'` (default): upright/angled held in hand
   * - `'tabletopFlat'`: realistic foreshortened perspective lying screen-UP on a table/rug with contact shadow
   * - `'tabletopFaceDown'`: resting screen-DOWN on a table/rug with subtle ambient glow leaking along edge
   */
  placement?: 'handheld' | 'tabletopFlat' | 'tabletopFaceDown';
  /** `0` = screen off / put away, `1` = full bright distracting screen glow */
  screenGlow?: number;
  /** Direction of light cone shining onto character's face (`-1` = shines up-left, `1` = shines up-right) */
  glowFacing?: 1 | -1;
  /** Color of screen light (`#64B5FF` cold night blue, `#FF6B63` temptation crimson) */
  screenColor?: string;
  /** Abstract social feed layout alignment (`'rtl'` default: right-aligned bars + left heart dot for Arabic apps) */
  dir?: 'rtl' | 'ltr';
  timeSec?: number;
  frame?: number;
}

export const GlowingSmartphone: React.FC<GlowingSmartphoneProps> = ({
  x,
  y,
  scale = 1,
  rotateDeg = -28,
  placement = 'handheld',
  screenGlow = 1,
  glowFacing = -1,
  screenColor = '#64B5FF',
  dir = 'rtl',
  timeSec,
  frame = 0,
}) => {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');
  const tSec = timeSec !== undefined ? timeSec : frame / 60;
  const g = clamp(screenGlow, 0, 1);
  const flicker = 0.94 + 0.06 * Math.sin(tSec * 14.5) * Math.cos(tSec * 6.3);
  const scrollOffset = (tSec * 34) % 44;

  if (placement === 'tabletopFlat' || placement === 'tabletopFaceDown') {
    const isFaceDown = placement === 'tabletopFaceDown';
    const upGlowId = `ph-up-${uid}`;
    const edgeGlowId = `ph-ed-${uid}`;
    return (
      <g transform={`translate(${x}, ${y}) scale(${scale})`}>
        <defs>
          <radialGradient id={upGlowId} cx="50%" cy="85%" r="65%">
            <stop offset="0%" stopColor={screenColor} stopOpacity={(isFaceDown ? 0.24 : 0.46) * g * flicker} />
            <stop offset="55%" stopColor={screenColor} stopOpacity={(isFaceDown ? 0.08 : 0.16) * g * flicker} />
            <stop offset="100%" stopColor={screenColor} stopOpacity="0" />
          </radialGradient>
          <linearGradient id={edgeGlowId} x1="50%" y1="100%" x2="50%" y2="0%">
            <stop offset="0%" stopColor={screenColor} stopOpacity={0.42 * g * flicker} />
            <stop offset="100%" stopColor={screenColor} stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Grounded contact shadow resting directly on tabletop/rug */}
        <PropGroundShadow cx={2} cy={6} rx={52} ry={11} opacity={0.62} />

        {/* Subtle upward ambient screen glow */}
        {g > 0.04 && (
          <>
            <ellipse cx="0" cy={isFaceDown ? 2 : -14} rx={isFaceDown ? 64 : 74} ry={isFaceDown ? 18 : 44} fill={`url(#${upGlowId})`} />
            {!isFaceDown && (
              <polygon
                points="-32,-2 32,-2 68,-112 -68,-112"
                fill={`url(#${edgeGlowId})`}
                opacity={0.75}
              />
            )}
          </>
        )}

        {/* Perspective-foreshortened metallic edge chassis */}
        <polygon points="-38,2 38,2 32,7 -32,7" fill="#101216" />
        <polygon
          points="-38,2 -28,-12 28,-12 38,2"
          fill={isFaceDown ? '#22262E' : '#181A20'}
          stroke="#6E788A"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        {isFaceDown ? (
          /* Minimalist rear camera bump */
          <polygon points="-24,-10 -12,-10 -14,-5 -26,-5" fill="#14161B" stroke="#4F5868" strokeWidth="1" />
        ) : (
          /* Foreshortened glowing screen lying flat on table */
          <polygon
            points="-32,0 -24,-10 24,-10 32,0"
            fill={g > 0.05 ? screenColor : '#0E1015'}
            fillOpacity={g > 0.05 ? 0.35 + g * 0.45 * flicker : 1}
          />
        )}
      </g>
    );
  }

  return (
    <g transform={`translate(${x}, ${y}) rotate(${rotateDeg}) scale(${scale})`}>
      <defs>
        <linearGradient id={`ph-cone-${uid}`} x1="50%" y1="100%" x2="50%" y2="0%">
          <stop offset="0%" stopColor="#E6F4FF" stopOpacity={0.58 * g * flicker} />
          <stop offset="45%" stopColor={screenColor} stopOpacity={0.26 * g * flicker} />
          <stop offset="100%" stopColor={screenColor} stopOpacity="0" />
        </linearGradient>
        <radialGradient id={`ph-halo-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#E6F4FF" stopOpacity={0.62 * g} />
          <stop offset="55%" stopColor={screenColor} stopOpacity={0.22 * g} />
          <stop offset="100%" stopColor={screenColor} stopOpacity="0" />
        </radialGradient>
        <clipPath id={`ph-screen-${uid}`}>
          <rect x="-15" y="-32" width="30" height="64" rx="4" />
        </clipPath>
      </defs>

      {/* Cold blue/cyan illumination cone projecting toward the viewer's face */}
      {g > 0.04 && (
        <g>
          <polygon
            points={`-14,-28 14,-28 ${(glowFacing * 96 + 85).toFixed(1)},-220 ${(glowFacing * 96 - 85).toFixed(1)},-220`}
            fill={`url(#ph-cone-${uid})`}
          />
          <circle cx="0" cy="0" r={62 * g} fill={`url(#ph-halo-${uid})`} />
        </g>
      )}

      {/* Sleek titanium smartphone chassis */}
      <rect x="-18" y="-36" width="36" height="72" rx="7" fill="#181A20" stroke="#6E788A" strokeWidth="2.2" />
      <rect x="-15" y="-32" width="30" height="64" rx="4" fill={g > 0.05 ? '#1B2D4A' : '#0D0E12'} />

      {/* Abstract scrolling vertical social feed blocks (100% ZERO text, Arabic RTL aligned by default!) */}
      {g > 0.08 && (
        <g clipPath={`url(#ph-screen-${uid})`} opacity={g}>
          {[0, 1, 2, 3].map((idx) => {
            const cy = -36 + idx * 32 - (scrollOffset % 32);
            const isRtl = dir !== 'ltr';
            return (
              <g key={idx}>
                <rect x="-12" y={cy} width="24" height="17" rx="2.5" fill={screenColor} opacity="0.58" />
                <rect x={isRtl ? -4 : -12} y={cy + 20} width="16" height="3" rx="1.5" fill="#E6F4FF" opacity="0.72" />
                <rect x={isRtl ? 2 : -12} y={cy + 25} width="10" height="2.4" rx="1.2" fill="#A6CEF0" opacity="0.52" />
                <circle cx={isRtl ? -9 : 9} cy={cy + 22} r="2.2" fill="#FF5D66" opacity="0.88" />
              </g>
            );
          })}
        </g>
      )}

      {/* Subtle speaker notch */}
      <rect x="-5" y="-34.2" width="10" height="2" rx="1" fill="#0B0C10" />
    </g>
  );
};

/* ============================================================================
 * 2. MODERN WORK DESK (مكتب العمل المعاصر: لابتوب + كوب قهوة ساخن + مصباح مكتب)
 * ============================================================================ */

export interface ModernWorkDeskProps {
  x: number;
  groundY: number;
  scale?: number;
  facing?: 1 | -1;
  laptopGlow?: number;
  lampOn?: boolean;
  timeSec?: number;
  frame?: number;
}

export const ModernWorkDesk: React.FC<ModernWorkDeskProps> = ({
  x,
  groundY,
  scale = 1,
  facing = 1,
  laptopGlow = 0.9,
  lampOn = true,
  timeSec,
  frame = 0,
}) => {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');
  const tSec = timeSec !== undefined ? timeSec : frame / 60;
  const deskH = 195;

  return (
    <g transform={`translate(${x}, ${groundY}) scale(${(facing * scale).toFixed(3)}, ${scale.toFixed(3)})`}>
      <defs>
        <linearGradient id={`dk-wood-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#5C3C26" />
          <stop offset="100%" stopColor="#2B1B11" />
        </linearGradient>
        <linearGradient id={`dk-lamp-${uid}`} x1="50%" y1="0%" x2="50%" y2="100%">
          <stop offset="0%" stopColor="#FFF4CC" stopOpacity="0.46" />
          <stop offset="55%" stopColor="#FFD278" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#FFD278" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={`dk-lap-${uid}`} x1="100%" y1="80%" x2="0%" y2="20%">
          <stop offset="0%" stopColor="#A6D8FF" stopOpacity={0.44 * laptopGlow} />
          <stop offset="100%" stopColor="#5CA4E8" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Warm desk lamp light cone */}
      {lampOn && <polygon points="102,-324 148,-324 215,-195 -45,-195" fill={`url(#dk-lamp-${uid})`} />}

      {/* Laptop blue screen light wash toward worker (clean non-crossing beam polygon) */}
      {laptopGlow > 0.05 && <polygon points="56,-282 36,-202 -130,-195 -158,-345" fill={`url(#dk-lap-${uid})`} />}

      {/* Desk metal frame legs */}
      <rect x="-126" y={-deskH + 16} width="12" height={deskH - 16} rx="3" fill="#1E1A18" stroke="#4D423A" strokeWidth="1.5" />
      <rect x="136" y={-deskH + 16} width="12" height={deskH - 16} rx="3" fill="#1E1A18" stroke="#4D423A" strokeWidth="1.5" />
      {/* Solid wood tabletop */}
      <rect x="-148" y={-deskH} width="318" height="20" rx="5" fill={`url(#dk-wood-${uid})`} stroke="#9E704D" strokeWidth="1.8" />
      {/* Under-desk storage drawer */}
      <rect x="44" y={-deskH + 20} width="94" height="58" rx="4" fill="#2A1C14" stroke="#6E4B32" strokeWidth="1.5" />
      <rect x="78" y={-deskH + 45} width="26" height="5" rx="2.5" fill="#BA855E" />

      {/* Open sleek modern laptop */}
      <g transform={`translate(-8, ${-deskH})`}>
        {/* Base deck */}
        <path d="M -52 0 L 42 0 L 46 -7 L -48 -7 Z" fill="#3B404C" stroke="#808AA0" strokeWidth="1.4" />
        {/* Angled display lid */}
        <path d="M 38 -6 L 62 -92 L 70 -90 L 46 -4 Z" fill="#222630" stroke="#7A869E" strokeWidth="1.6" />
        {/* Screen inner edge luminance */}
        {laptopGlow > 0.05 && (
          <line x1="39" y1="-10" x2="60" y2="-88" stroke="#C8EAFF" strokeWidth="3.2" strokeLinecap="round" opacity={laptopGlow} />
        )}
      </g>

      {/* Steaming ceramic coffee mug */}
      <g transform={`translate(-86, ${-deskH})`}>
        <path d="M -14 0 L -16 -30 L 14 -30 L 12 0 Z" fill="#E6D5C0" stroke="#A68B6B" strokeWidth="1.6" />
        <path d="M 13 -24 C 24 -24, 24 -8, 12 -8" fill="none" stroke="#D8C2A8" strokeWidth="3.8" strokeLinecap="round" />
        {/* Organic rising hot coffee steam wisps */}
        {[0, 1, 2].map((s) => {
          const sp = (tSec * 0.45 + s * 0.33) % 1;
          const sx = (s - 1) * 7 + Math.sin(tSec * 3.2 + s * 2.1) * 5;
          const sy = -36 - sp * 42;
          return (
            <path
              key={s}
              d={`M ${sx.toFixed(1)} ${sy.toFixed(1)} Q ${(sx + 5).toFixed(1)} ${(sy - 9).toFixed(1)} ${(sx - 2).toFixed(1)} ${(sy - 18).toFixed(1)}`}
              fill="none"
              stroke="#FFF6E8"
              strokeWidth="2"
              strokeLinecap="round"
              opacity={Math.sin(sp * Math.PI) * 0.55}
            />
          );
        })}
      </g>

      {/* Stacked office papers / notebooks */}
      <g transform={`translate(76, ${-deskH})`}>
        <rect x="-32" y="-10" width="62" height="10" rx="2" fill="#DCD0BE" stroke="#8C7A68" strokeWidth="1.2" />
        <rect x="-28" y="-19" width="58" height="9" rx="2" fill="#C4B29B" stroke="#7A6856" strokeWidth="1.2" />
        <rect x="-30" y="-27" width="54" height="8" rx="2" fill="#EFE4D4" stroke="#9C8872" strokeWidth="1.2" />
      </g>

      {/* Articulated brass architect desk lamp */}
      <g transform={`translate(132, ${-deskH})`}>
        <ellipse cx="0" cy="-2" rx="22" ry="6" fill="#2A2420" stroke="#BA855E" strokeWidth="1.6" />
        <path d="M 0 -4 L 18 -68 L -10 -128" fill="none" stroke="#8C6A4A" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="18" cy="-68" r="5" fill="#E6C9A8" />
        <path d="M -32 -122 L 10 -132 L 2 -110 L -26 -104 Z" fill="#261F1B" stroke="#D4A46A" strokeWidth="2" />
        {lampOn && <ellipse cx="-12" cy="-112" rx="14" ry="5" fill="#FFFDF4" />}
      </g>
    </g>
  );
};

/* ============================================================================
 * 3. CAR WINDSHIELD NIGHT COMMUTE (داخل السيارة في زحام المطر والليل)
 * ============================================================================ */

export interface CarWindshieldSceneProps {
  /** Rain & wiper activity `0..1` */
  rainIntensity?: number;
  timeSec?: number;
  frame?: number;
}

export const CarWindshieldScene: React.FC<CarWindshieldSceneProps> = ({
  rainIntensity = 0.85,
  timeSec,
  frame = 0,
}) => {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');
  const tSec = timeSec !== undefined ? timeSec : frame / 60;
  const wiperAngle = -52 + Math.sin(tSec * 2.8) * 54;

  return (
    <g>
      <defs>
        <radialGradient id={`cw-red-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FF524A" stopOpacity="0.88" />
          <stop offset="48%" stopColor="#D61E24" stopOpacity="0.34" />
          <stop offset="100%" stopColor="#D61E24" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`cw-amb-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFE29A" stopOpacity="0.85" />
          <stop offset="48%" stopColor="#E69A38" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#E69A38" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Distant blurred traffic brake taillights & amber city streetlamps through windshield */}
      {[
        { x: 240, y: 740, r: 54, type: 'red' },
        { x: 350, y: 740, r: 54, type: 'red' },
        { x: 640, y: 710, r: 46, type: 'red' },
        { x: 735, y: 710, r: 46, type: 'red' },
        { x: 180, y: 470, r: 62, type: 'amb' },
        { x: 520, y: 430, r: 56, type: 'amb' },
        { x: 890, y: 460, r: 66, type: 'amb' },
      ].map((b, idx) => {
        const drift = Math.sin(tSec * 1.4 + idx) * 8;
        return (
          <circle
            key={idx}
            cx={b.x + drift}
            cy={b.y}
            r={b.r}
            fill={b.type === 'red' ? `url(#cw-red-${uid})` : `url(#cw-amb-${uid})`}
          />
        );
      })}

      {/* Animated rain droplets streaking down windshield */}
      {rainIntensity > 0.05 &&
        Array.from({ length: 28 }).map((_, i) => {
          const rx = 90 + ((i * 137) % 900);
          const ry = 220 + ((i * 89 + tSec * (110 + (i % 4) * 35)) % 920);
          return (
            <line
              key={i}
              x1={rx}
              y1={ry}
              x2={rx - 4}
              y2={ry + 18 + (i % 3) * 8}
              stroke="#C8E4FF"
              strokeWidth="2.2"
              strokeLinecap="round"
              opacity={0.42 * rainIntensity}
            />
          );
        })}

      {/* Twin animated windshield wipers */}
      <g transform={`translate(280, 1210) rotate(${wiperAngle.toFixed(1)})`}>
        <line x1="0" y1="0" x2="0" y2="-460" stroke="#101218" strokeWidth="9" strokeLinecap="round" />
        <line x1="0" y1="-150" x2="0" y2="-460" stroke="#2D3340" strokeWidth="14" strokeLinecap="round" />
      </g>
      <g transform={`translate(760, 1210) rotate(${(wiperAngle - 8).toFixed(1)})`}>
        <line x1="0" y1="0" x2="0" y2="-440" stroke="#101218" strokeWidth="9" strokeLinecap="round" />
        <line x1="0" y1="-140" x2="0" y2="-440" stroke="#2D3340" strokeWidth="14" strokeLinecap="round" />
      </g>

      {/* Car interior frame (roofline, A-pillars, rearview mirror) */}
      <path d="M 0 0 L 1080 0 L 1080 230 Q 540 165 0 230 Z" fill="#0B0C10" />
      <polygon points="0,180 115,215 62,1260 0,1260" fill="#0D0F14" />
      <polygon points="1080,180 965,215 1018,1260 1080,1260" fill="#0D0F14" />
      <rect x="442" y="210" width="196" height="58" rx="16" fill="#14171F" stroke="#363D4D" strokeWidth="3" />
      <rect x="532" y="165" width="16" height="48" fill="#101218" />

      {/* Dashboard silhouette + subtle glowing minimalist cluster arcs (ZERO numbers/text!) */}
      <path d="M 0 1230 Q 540 1135 1080 1230 L 1080 1920 L 0 1920 Z" fill="#0E1016" stroke="#2B3140" strokeWidth="3" />
      <circle cx="330" cy="1335" r="54" fill="#090B10" stroke="#64B5FF" strokeWidth="2.6" opacity="0.65" />
      <circle cx="460" cy="1335" r="46" fill="#090B10" stroke="#FFE08A" strokeWidth="2.4" opacity="0.55" />

      {/* Sculpted steering wheel */}
      <g transform="translate(390, 1465)">
        <circle cx="0" cy="0" r="215" fill="none" stroke="#1C2029" strokeWidth="34" />
        <circle cx="0" cy="0" r="215" fill="none" stroke="#3B4354" strokeWidth="3" opacity="0.55" />
        <path d="M -195 -10 L -55 10 L 55 10 L 195 -10" fill="none" stroke="#181C24" strokeWidth="28" strokeLinecap="round" />
        <line x1="0" y1="30" x2="0" y2="205" stroke="#181C24" strokeWidth="30" />
        <circle cx="0" cy="8" r="68" fill="#161A22" stroke="#3A4252" strokeWidth="2.5" />
      </g>
    </g>
  );
};

/* ============================================================================
 * 4. MODERN WALL CLOCK (ساعة حائط عصرية — مرور الوقت بلا أي أرقام!)
 * ============================================================================ */

export interface ModernWallClockProps {
  x: number;
  y: number;
  scale?: number;
  /** Time progression multiplier (1 = real-time seconds; 60 = fast-forwarding hours!) */
  speedMultiplier?: number;
  accentColor?: string;
  timeSec?: number;
  frame?: number;
}

export const ModernWallClock: React.FC<ModernWallClockProps> = ({
  x,
  y,
  scale = 1,
  speedMultiplier = 1,
  accentColor = '#FFE08A',
  timeSec,
  frame = 0,
}) => {
  const tSec = timeSec !== undefined ? timeSec : frame / 60;
  // Crisp discrete mechanical second tick when speedMultiplier === 1, smooth sweep when fast-forwarding
  const effectiveSec = speedMultiplier <= 1.2 ? Math.floor(tSec) : tSec * speedMultiplier;
  const secDeg = (effectiveSec % 60) * 6;
  const minDeg = ((tSec * speedMultiplier) / 60) * 6 + 112;
  const hrDeg = ((tSec * speedMultiplier) / 720) * 6 + 318;

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      <WallCastShadow shape="circle" x={0} y={0} radius={84} offsetX={8} offsetY={16} spread={22} opacity={0.56} />
      <circle cx="0" cy="0" r="84" fill="#1C1917" stroke="#BA855E" strokeWidth="6" />
      <circle cx="0" cy="0" r="74" fill="#26211E" stroke="#E6C9A8" strokeWidth="1.5" opacity="0.9" />

      {/* 12 pure minimalist geometric hour markers (ZERO digits!) */}
      {Array.from({ length: 12 }).map((_, i) => {
        const a = (i * 30 * Math.PI) / 180;
        const isQuarter = i % 3 === 0;
        const r1 = isQuarter ? 54 : 61;
        const r2 = 68;
        return (
          <line
            key={i}
            x1={(Math.sin(a) * r1).toFixed(1)}
            y1={(-Math.cos(a) * r1).toFixed(1)}
            x2={(Math.sin(a) * r2).toFixed(1)}
            y2={(-Math.cos(a) * r2).toFixed(1)}
            stroke={isQuarter ? accentColor : '#A89886'}
            strokeWidth={isQuarter ? 3.5 : 2}
            strokeLinecap="round"
          />
        );
      })}

      {/* Hour hand */}
      <line x1="0" y1="6" x2="0" y2="-38" stroke="#F6F1EA" strokeWidth="5.2" strokeLinecap="round" transform={`rotate(${hrDeg.toFixed(1)})`} />
      {/* Minute hand */}
      <line x1="0" y1="8" x2="0" y2="-54" stroke="#E6C9A8" strokeWidth="3.4" strokeLinecap="round" transform={`rotate(${minDeg.toFixed(1)})`} />
      {/* Second hand */}
      <line x1="0" y1="14" x2="0" y2="-60" stroke="#FF6B63" strokeWidth="1.8" strokeLinecap="round" transform={`rotate(${secDeg.toFixed(1)})`} />
      <circle cx="0" cy="0" r="5.5" fill={accentColor} stroke="#14110F" strokeWidth="1.8" />
    </g>
  );
};

/* ============================================================================
 * 5. LOCKED ROOM DOOR (باب الغرفة المغلق بالقفل — الخلوة أو إغلاق الأبواب)
 * ============================================================================ */

export interface LockedRoomDoorProps {
  x: number;
  bottomY: number;
  width?: number;
  height?: number;
  /** `0` = unlocked, `1` = deadbolt locked shut */
  lockProgress?: number;
  /** Hallway warm light intensity peeking from beneath the door `0..1` */
  underLight?: number;
  /** Which side of the door leaf carries the lever handle & deadbolt (`'right'` default, `'left'` for right-wall RTL staging) */
  handleSide?: 'right' | 'left';
}

export const LockedRoomDoor: React.FC<LockedRoomDoorProps> = ({
  x,
  bottomY,
  width = 250,
  height = 540,
  lockProgress = 1,
  underLight = 0.75,
  handleSide = 'right',
}) => {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');
  const halfW = width / 2;
  const lk = clamp(lockProgress, 0, 1);

  return (
    <g transform={`translate(${x}, ${bottomY})`}>
      <defs>
        <linearGradient id={`dr-light-${uid}`} x1="50%" y1="0%" x2="50%" y2="100%">
          <stop offset="0%" stopColor="#FFE49C" stopOpacity={0.62 * underLight} />
          <stop offset="100%" stopColor="#FFE49C" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Hallway light spilling through threshold gap under closed door */}
      {underLight > 0.02 && (
        <polygon points={`${-halfW + 6},0 ${halfW - 6},0 ${halfW + 65},95 ${-halfW - 65},95`} fill={`url(#dr-light-${uid})`} />
      )}

      {/* Soft recessed wall cast shadow anchoring door frame */}
      <WallCastShadow shape="rect" x={-halfW} y={-height} width={width} height={height} offsetX={6} offsetY={8} spread={14} opacity={0.44} />

      {/* Door frame trim */}
      <rect x={-halfW - 14} y={-height - 14} width={width + 28} height={height + 14} rx="4" fill="#18120E" stroke="#6E4E38" strokeWidth="3" />
      {/* Solid wooden door leaf */}
      <rect x={-halfW} y={-height} width={width} height={height} fill="#2A1E17" stroke="#856046" strokeWidth="2.4" />
      {/* Recessed modern door panels */}
      <rect x={-halfW + 24} y={-height + 28} width={width - 48} height={height * 0.42} rx="4" fill="#211712" stroke="#5C412E" strokeWidth="2" />
      <rect x={-halfW + 24} y={-height * 0.44} width={width - 48} height={height * 0.36} rx="4" fill="#211712" stroke="#5C412E" strokeWidth="2" />

      {/* Brass lever handle & deadbolt lock thumb-turn */}
      <g
        transform={`translate(${handleSide === 'left' ? -halfW + 34 : halfW - 34}, ${-height * 0.48}) scale(${handleSide === 'left' ? -1 : 1}, 1)`}
      >
        <rect x="-10" y="-44" width="20" height="80" rx="6" fill="#8C643E" stroke="#E6C9A8" strokeWidth="1.5" />
        {/* Lever handle */}
        <path d="M 0 12 L -28 12" stroke="#FFE08A" strokeWidth="7" strokeLinecap="round" />
        <circle cx="0" cy="12" r="6" fill="#E6C9A8" />
        {/* Rotating deadbolt lock thumb-turn */}
        <g transform={`translate(0, -22) rotate(${(lk * 90).toFixed(1)})`}>
          <circle cx="0" cy="0" r="8" fill="#5A3E24" stroke="#FFE08A" strokeWidth="1.6" />
          <rect x="-2.6" y="-8" width="5.2" height="16" rx="2" fill="#FFE49C" />
        </g>
      </g>

      {/* Crisp glowing line under door */}
      {underLight > 0.02 && <line x1={-halfW + 4} y1="-1" x2={halfW - 4} y2="-1" stroke="#FFF6D6" strokeWidth="3.5" opacity={underLight} />}
    </g>
  );
};

/* ============================================================================
 * 6. MODERN WINDOW WITH BLINDS (نافذة الغرفة بالستائر — ليل ومطر أو إشراق الفجر)
 * ============================================================================ */

export interface ModernWindowBlindsProps {
  x: number;
  y: number;
  width?: number;
  height?: number;
  mode?: 'nightRain' | 'dawnRays';
  /** Direction the diagonal light shaft spills across the room (`'right'` default, `'left'` for right-wall RTL light flow) */
  beamSide?: 'right' | 'left';
  timeSec?: number;
  frame?: number;
}

export const ModernWindowBlinds: React.FC<ModernWindowBlindsProps> = ({
  x,
  y,
  width = 300,
  height = 380,
  mode = 'nightRain',
  beamSide = 'right',
  timeSec,
  frame = 0,
}) => {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');
  const tSec = timeSec !== undefined ? timeSec : frame / 60;
  const isDawn = mode === 'dawnRays';
  const halfW = width / 2;
  const halfH = height / 2;
  const beamLeft = beamSide === 'left';

  return (
    <g transform={`translate(${x}, ${y})`}>
      <defs>
        <linearGradient id={`wb-sky-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={isDawn ? '#FFE8A8' : '#0E182B'} />
          <stop offset="60%" stopColor={isDawn ? '#F0AE68' : '#192944'} />
          <stop offset="100%" stopColor={isDawn ? '#D48A5A' : '#101826'} />
        </linearGradient>
        <linearGradient id={`wb-ray-${uid}`} x1={beamLeft ? '100%' : '0%'} y1="0%" x2={beamLeft ? '0%' : '100%'} y2="100%">
          <stop offset="0%" stopColor={isDawn ? '#FFF5CC' : '#8CB6F0'} stopOpacity={isDawn ? 0.34 : 0.16} />
          <stop offset="100%" stopColor={isDawn ? '#FFE08A' : '#8CB6F0'} stopOpacity="0" />
        </linearGradient>
        <clipPath id={`wb-clip-${uid}`}>
          <rect x={-halfW} y={-halfH} width={width} height={height} rx="4" />
        </clipPath>
      </defs>

      {/* Diagonal light beam streaming into the room from the window */}
      <polygon
        points={
          beamLeft
            ? `${-halfW},${-halfH} ${halfW},${-halfH} ${halfW - 160},${halfH + 420} ${-halfW - 320},${halfH + 420}`
            : `${-halfW},${-halfH} ${halfW},${-halfH} ${halfW + 320},${halfH + 420} ${-halfW + 160},${halfH + 420}`
        }
        fill={`url(#wb-ray-${uid})`}
      />

      {/* Soft recessed wall cast shadow anchoring window casing */}
      <WallCastShadow shape="rect" x={-halfW} y={-halfH} width={width} height={height} offsetX={6} offsetY={10} spread={14} opacity={0.42} />

      {/* Window glass sky & distant city skyline */}
      <g clipPath={`url(#wb-clip-${uid})`}>
        <rect x={-halfW} y={-halfH} width={width} height={height} fill={`url(#wb-sky-${uid})`} />

        {/* Distant subtle modern city skyline silhouette */}
        <path
          d={`M ${-halfW} ${halfH} L ${-halfW} ${halfH - 95} L ${-halfW + 46} ${halfH - 95} L ${-halfW + 46} ${halfH - 135} L ${-halfW + 92} ${halfH - 135} L ${-halfW + 92} ${halfH - 78} L ${-halfW + 150} ${halfH - 78} L ${-halfW + 150} ${halfH - 150} L ${-halfW + 205} ${halfH - 150} L ${-halfW + 205} ${halfH - 108} L ${halfW} ${halfH - 108} L ${halfW} ${halfH} Z`}
          fill={isDawn ? '#5C3B28' : '#090E18'}
          opacity="0.72"
        />

        {/* Animated sliding rain droplets on window glass in nightRain mode */}
        {!isDawn &&
          Array.from({ length: 14 }).map((_, i) => {
            const dx = -halfW + 22 + ((i * 53) % (width - 44));
            const dy = -halfH + ((i * 67 + tSec * (38 + (i % 3) * 16)) % height);
            return (
              <ellipse key={i} cx={dx} cy={dy} rx="2.2" ry="6.5" fill="#B8DCFF" opacity="0.58" />
            );
          })}

        {/* Horizontal Venetian window blinds across upper 42% */}
        {Array.from({ length: 7 }).map((_, i) => (
          <rect
            key={i}
            x={-halfW}
            y={-halfH + 10 + i * 20}
            width={width}
            height="9"
            fill={isDawn ? '#3B2C22' : '#12161E'}
            opacity="0.82"
          />
        ))}
      </g>

      {/* Window casing frame & central mullion */}
      <rect x={-halfW} y={-halfH} width={width} height={height} rx="4" fill="none" stroke="#4D3E34" strokeWidth="10" />
      <line x1="0" y1={-halfH} x2="0" y2={halfH} stroke="#3D3129" strokeWidth="6" />
      <rect x={-halfW - 14} y={halfH} width={width + 28} height="14" rx="3" fill="#5A463A" stroke="#9C7A62" strokeWidth="1.5" />
    </g>
  );
};

/* ============================================================================
 * 7. PRAYER MAT SANCTUARY (سجادة الصلاة المفروشة في الغرفة / البيت)
 * ============================================================================ */

export interface PrayerMatSanctuaryProps {
  x: number;
  groundY: number;
  scale?: number;
  /** Warm serenity light bathing the prayer rug `0..1` */
  glow?: number;
  color?: string;
  /** Direction the Mihrab arch points (`1` = right, `-1` = left for Arabic RTL forward-facing prayer) */
  facing?: 1 | -1;
}

export const PrayerMatSanctuary: React.FC<PrayerMatSanctuaryProps> = ({
  x,
  groundY,
  scale = 1,
  glow = 0.65,
  color = '#244A3E',
  facing = 1,
}) => {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');

  return (
    <g transform={`translate(${x}, ${groundY}) scale(${(facing * scale).toFixed(3)}, ${scale.toFixed(3)})`}>
      <defs>
        <radialGradient id={`pm-glow-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFE6A8" stopOpacity={0.38 * glow} />
          <stop offset="100%" stopColor="#FFE6A8" stopOpacity="0" />
        </radialGradient>
      </defs>

      {glow > 0.04 && <ellipse cx="0" cy="-2" rx="220" ry="44" fill={`url(#pm-glow-${uid})`} />}

      {/* Perspective woven prayer rug base */}
      <polygon points="-145,-14 145,-14 185,22 -185,22" fill={color} stroke="#D4A662" strokeWidth="2.8" />
      {/* Inner woven Mihrab arch frame */}
      <polygon points="-122,-8 122,-8 154,15 -154,15" fill="none" stroke="#FFE49C" strokeWidth="1.6" opacity="0.72" />
      {/* Pointed Mihrab direction arch on right side */}
      <path d="M 35 -6 L 105 -6 Q 134 3 118 13 L 35 13" fill="none" stroke="#FFE49C" strokeWidth="2" opacity="0.78" />
      {/* Central geometric diamond rosette */}
      <polygon points="-18,-3 8,3 -18,9 -44,3" fill="#BA855E" opacity="0.65" />

      {/* Delicate golden tassels on left & right short edges */}
      {[-10, -2, 6, 14].map((ty, idx) => (
        <g key={idx} stroke="#E6C9A8" strokeWidth="1.6" strokeLinecap="round" opacity="0.78">
          <line x1={-152 - idx * 9} y1={ty} x2={-166 - idx * 9} y2={ty + 1} />
          <line x1={152 + idx * 9} y1={ty} x2={166 + idx * 9} y2={ty + 1} />
        </g>
      ))}
    </g>
  );
};

/* ============================================================================
 * 8. NOTIFICATION SWARM (سرب الإشعارات والضجيج الرقمي المعاصر — صفر نصوص!)
 * ============================================================================ */

export interface NotificationSwarmProps {
  centerX: number;
  centerY: number;
  /** `0` = quiet & clear mind, `1` = overwhelming swarming pings */
  intensity: number;
  timeSec?: number;
  frame?: number;
}

export const NotificationSwarm: React.FC<NotificationSwarmProps> = ({
  centerX,
  centerY,
  intensity,
  timeSec,
  frame = 0,
}) => {
  const tSec = timeSec !== undefined ? timeSec : frame / 60;
  const p = clamp(intensity, 0, 1);
  if (p <= 0.02) return null;

  const bubbles = [
    { ox: -135, oy: -120, color: '#FF5A64', icon: 'bell', phase: 0.2 },
    { ox: 128, oy: -145, color: '#64B5FF', icon: 'mail', phase: 1.4 },
    { ox: -175, oy: -18, color: '#FF7068', icon: 'heart', phase: 2.6 },
    { ox: 162, oy: -32, color: '#FF5A64', icon: 'bell', phase: 3.8 },
    { ox: -78, oy: -210, color: '#64B5FF', icon: 'mail', phase: 4.7 },
    { ox: 72, oy: -220, color: '#FF7068', icon: 'heart', phase: 5.5 },
  ];

  return (
    <g transform={`translate(${centerX}, ${centerY})`} opacity={p}>
      {bubbles.map((b, i) => {
        const bobX = Math.sin(tSec * 3.1 + b.phase) * 12;
        const bobY = Math.cos(tSec * 2.6 + b.phase) * 10;
        const pop = 0.92 + Math.sin(tSec * 6.4 + b.phase * 2) * 0.1;
        return (
          <g key={i} transform={`translate(${(b.ox + bobX).toFixed(1)}, ${(b.oy + bobY).toFixed(1)}) scale(${(p * pop).toFixed(3)})`}>
            {/* Rounded notification pill */}
            <rect x="-26" y="-22" width="52" height="44" rx="14" fill="rgba(22, 26, 38, 0.88)" stroke={b.color} strokeWidth="2.4" />
            {/* Tiny red unread badge dot (no numbers!) */}
            <circle cx="22" cy="-18" r="6" fill="#FF4852" stroke="#141720" strokeWidth="2" />

            {/* Pure graphic icon inside bubble (ZERO text!) */}
            {b.icon === 'bell' && (
              <g fill={b.color}>
                <path d="M 0 -10 C -6 -10, -9 -5, -9 2 L -11 6 L 11 6 L 9 2 C 9 -5, 6 -10, 0 -10 Z" />
                <circle cx="0" cy="9" r="3" />
              </g>
            )}
            {b.icon === 'mail' && (
              <g fill="none" stroke={b.color} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                <rect x="-11" y="-8" width="22" height="16" rx="2.5" />
                <polyline points="-10,-6 0,2 10,-6" />
              </g>
            )}
            {b.icon === 'heart' && (
              <path
                d="M 0 -4 C -3 -10, -11 -10, -11 -3 C -11 3, 0 10, 0 10 C 0 10, 11 3, 11 -3 C 11 -10, 3 -10, 0 -4 Z"
                fill={b.color}
              />
            )}
          </g>
        );
      })}
    </g>
  );
};

/* ============================================================================
 * 9. MODERN SEATING FURNITURE (سرير / كرسي مكتب / أريكة لجلسة الشخصية بالثوب)
 * ============================================================================ */

export interface ModernSeatingFurnitureProps {
  x: number;
  groundY: number;
  variant: 'bed' | 'chair' | 'sofa';
  scale?: number;
  facing?: 1 | -1;
}

export const ModernSeatingFurniture: React.FC<ModernSeatingFurnitureProps> = ({
  x,
  groundY,
  variant,
  scale = 1,
  facing = 1,
}) => {
  return (
    <g transform={`translate(${x}, ${groundY}) scale(${(facing * scale).toFixed(3)}, ${scale.toFixed(3)})`}>
      {variant === 'bed' && (
        <g>
          {/* Wooden bed frame & headboard */}
          <rect x="-195" y="-210" width="22" height="210" rx="5" fill="#2A1D16" stroke="#6E4E38" strokeWidth="2" />
          <rect x="-185" y="-92" width="250" height="54" rx="6" fill="#34251E" stroke="#7A5842" strokeWidth="2" />
          <rect x="46" y="-42" width="14" height="42" rx="3" fill="#221712" />
          {/* Mattress & soft folded blanket */}
          <rect x="-172" y="-128" width="236" height="40" rx="10" fill="#3E3A42" stroke="#7E7886" strokeWidth="1.8" />
          <path d="M -170 -128 Q -120 -142 -96 -128 L -96 -110 L -170 -110 Z" fill="#D4C9BC" opacity="0.85" />
        </g>
      )}
      {variant === 'chair' && (
        <g>
          {/* Sleek modern office / study chair */}
          <path d="M -68 -245 Q -76 -165 -64 -105 L 34 -105" fill="none" stroke="#2C282C" strokeWidth="18" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M -68 -245 Q -76 -165 -64 -105 L 34 -105" fill="none" stroke="#685E66" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="-18" y1="-98" x2="-18" y2="-16" stroke="#363238" strokeWidth="11" />
          <path d="M -62 0 L -18 -16 L 26 0" fill="none" stroke="#363238" strokeWidth="9" strokeLinecap="round" />
        </g>
      )}
      {variant === 'sofa' && (
        <g>
          <rect x="-150" y="-195" width="215" height="92" rx="18" fill="#2B2420" stroke="#6B5444" strokeWidth="2.2" />
          <rect x="-155" y="-114" width="230" height="72" rx="14" fill="#382F29" stroke="#7E6452" strokeWidth="2.2" />
          <rect x="-140" y="-42" width="14" height="42" rx="4" fill="#1C1613" />
          <rect x="46" y="-42" width="14" height="42" rx="4" fill="#1C1613" />
        </g>
      )}
    </g>
  );
};
