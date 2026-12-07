import React, { useId } from 'react';
import {
  SoftGroundShadow,
  VISUAL_STYLE_TOKENS,
  computeBallisticArc,
  computeGravityDrop,
} from '../../../shared';

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

const STROKE = VISUAL_STYLE_TOKENS.strokeWidth.base; // 2.4px unified Flat Minimal Luminous

/**
 * Shared Flat Minimal Smartphone icon (proportional, clean, zero text, supports ringing pulse & face-down dark state)
 */
export const MinimalFlatPhone: React.FC<{
  x: number;
  y: number;
  scale?: number;
  rotationDeg?: number;
  scaleX?: number;
  scaleY?: number;
  glowIntensity?: number; // 0 = dark/off, 1 = glowing tempting rose-amber call
  ringing?: number; // 0..1 radiating call ripples
  timeSec: number;
}> = ({
  x,
  y,
  scale = 1,
  rotationDeg = 0,
  scaleX = 1,
  scaleY = 1,
  glowIntensity = 0.85,
  ringing = 0,
  timeSec,
}) => {
  const g = clamp(glowIntensity, 0, 1);
  const r = clamp(ringing, 0, 1);
  const vibX = r > 0.1 ? Math.sin(timeSec * 48) * 2.2 * r : 0;

  return (
    <g
      transform={`translate(${(x + vibX).toFixed(1)}, ${y.toFixed(1)}) rotate(${rotationDeg.toFixed(1)}) scale(${(scale * scaleX).toFixed(3)}, ${(scale * scaleY).toFixed(3)})`}
    >
      {/* Radiating call-temptation ripples */}
      {r > 0.04 &&
        [0, 1].map((idx) => {
          const p = (timeSec * 1.45 + idx * 0.5) % 1;
          return (
            <circle
              key={idx}
              cx="0"
              cy="0"
              r={26 + p * 74}
              fill="none"
              stroke="#F39BB2"
              strokeWidth={2.2 * (1 - p)}
              opacity={(1 - p) * 0.72 * r}
            />
          );
        })}

      {/* Soft ambient screen aura */}
      {g > 0.05 && <circle cx="0" cy="0" r={46} fill="#F39BB2" opacity={0.22 * g} />}

      {/* Sleek minimalist phone body */}
      <rect
        x="-17"
        y="-30"
        width="34"
        height="60"
        rx="7"
        fill="#16141B"
        stroke={g > 0.25 ? '#F6B8C8' : '#6A6572'}
        strokeWidth={STROKE * 0.88}
      />
      {/* Illuminated screen surface */}
      <rect
        x="-13"
        y="-24"
        width="26"
        height="48"
        rx="4"
        fill={g > 0.1 ? '#3A1E2D' : '#100F14'}
      />
      {g > 0.1 && (
        <g opacity={g}>
          {/* Minimalist caller avatar circle + incoming call receiver arc (zero text!) */}
          <circle cx="0" cy="-7" r="7" fill="none" stroke="#FFD6E0" strokeWidth="1.8" />
          <path
            d="M -6 11 Q 0 5 6 11"
            fill="none"
            stroke="#52D69A"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
        </g>
      )}
    </g>
  );
};

/**
 * 1. MinimalShaytanChaosWheel (Scenes 1 & 5)
 * - Erratic crimson wheel rapidly cycling through 4 DIFFERENT traps (Anger Bolt -> Stone -> Phone -> Coin)
 * - Visually captures "الشيطان عايز يلبّسك في أي حرام" with ZERO text!
 */
export const MinimalShaytanChaosWheel: React.FC<{
  cx: number;
  cy: number;
  presence: number;
  timeSec: number;
}> = ({ cx, cy, presence, timeSec }) => {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');
  const p = clamp(presence, 0, 1);
  if (p <= 0.02) return null;

  // Switches abruptly every 0.52s to telegraph chaotic "ANY sin!" strategy
  const activeIdx = Math.floor(timeSec / 0.52) % 4;
  const jitterX = Math.sin(timeSec * 29) * 3.2;
  const jitterY = Math.cos(timeSec * 23) * 2.5;

  return (
    <g opacity={p} transform={`translate(${(cx + jitterX).toFixed(1)}, ${(cy + jitterY).toFixed(1)})`}>
      <defs>
        <radialGradient id={`shaytan-glow-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FF524A" stopOpacity={0.34 * p} />
          <stop offset="55%" stopColor="#A61D19" stopOpacity={0.14 * p} />
          <stop offset="100%" stopColor="#A61D19" stopOpacity="0" />
        </radialGradient>
      </defs>

      <circle cx="0" cy="0" r="142" fill={`url(#shaytan-glow-${uid})`} />

      {/* Erratic jagged dashed ring spinning fast */}
      <circle
        cx="0"
        cy="0"
        r="88"
        fill="#190B0C"
        fillOpacity="0.62"
        stroke="#FF6B63"
        strokeWidth={STROKE}
        strokeDasharray="18 9 6 9"
        strokeDashoffset={-timeSec * 92}
      />
      <circle
        cx="0"
        cy="0"
        r="108"
        fill="none"
        stroke="#FF857D"
        strokeWidth="1.5"
        strokeDasharray="8 14"
        strokeDashoffset={timeSec * 65}
        opacity="0.58"
      />

      {/* Rapidly switching trap icons (0: Anger Bolt | 1: Stone | 2: Phone | 3: Broken Coin) */}
      {activeIdx === 0 && (
        <path
          d="M 8 -34 L -18 2 L -2 2 L -10 34 L 20 -4 L 4 -4 Z"
          fill="#FF6B63"
          fillOpacity="0.24"
          stroke="#FFE0DD"
          strokeWidth={STROKE}
          strokeLinejoin="round"
        />
      )}
      {activeIdx === 1 && (
        <path
          d="M -26 6 L -12 -24 L 18 -18 L 28 8 L 8 24 L -18 20 Z"
          fill="#2B1416"
          stroke="#FF8A80"
          strokeWidth={STROKE}
          strokeLinejoin="round"
        />
      )}
      {activeIdx === 2 && (
        <g>
          <rect x="-15" y="-26" width="30" height="52" rx="6" fill="#2A1215" stroke="#FF8A80" strokeWidth={STROKE} />
          <line x1="-7" y1="16" x2="7" y2="16" stroke="#FFE0DD" strokeWidth="2.2" strokeLinecap="round" />
        </g>
      )}
      {activeIdx === 3 && (
        <g>
          <circle cx="0" cy="0" r="24" fill="#2A1215" stroke="#FF8A80" strokeWidth={STROKE} />
          <path d="M -8 -12 L 8 12 M 8 -12 L -8 12" stroke="#FFE0DD" strokeWidth="2.4" strokeLinecap="round" />
        </g>
      )}

      {/* Chaotic outer darting sparks */}
      {[0, 1, 2, 3].map((i) => {
        const ang = (i * Math.PI) / 2 + timeSec * 2.8;
        const dist = 114 + Math.sin(timeSec * 8 + i) * 10;
        return (
          <circle
            key={i}
            cx={(Math.cos(ang) * dist).toFixed(1)}
            cy={(Math.sin(ang) * dist).toFixed(1)}
            r="4.2"
            fill="#FF6B63"
          />
        );
      })}
    </g>
  );
};

/**
 * 2. MinimalNafsMagnetLure (Scenes 1 & 5)
 * - Steady, persistent, hypnotic rose-gold single-target lure (NEVER changes target!)
 * - Visually captures "إنما النفس ليها هوى" with ZERO text!
 */
export const MinimalNafsMagnetLure: React.FC<{
  cx: number;
  cy: number;
  targetX: number;
  targetY: number;
  presence: number;
  timeSec: number;
}> = ({ cx, cy, targetX, targetY, presence, timeSec }) => {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');
  const p = clamp(presence, 0, 1);
  if (p <= 0.02) return null;

  const pulse = 0.94 + Math.sin(timeSec * 3.2) * 0.06;

  return (
    <g opacity={p}>
      <defs>
        <radialGradient id={`nafs-glow-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#F5A4BC" stopOpacity={0.36 * p} />
          <stop offset="55%" stopColor="#B86B84" stopOpacity={0.14 * p} />
          <stop offset="100%" stopColor="#B86B84" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Persistent hypnotic pull thread reaching gently from the single desire toward hero */}
      <path
        d={`M ${(cx - 72).toFixed(1)} ${cy.toFixed(1)} Q ${((cx + targetX) * 0.5).toFixed(1)} ${(cy + 42).toFixed(1)} ${targetX.toFixed(1)} ${targetY.toFixed(1)}`}
        fill="none"
        stroke="#F3A2BA"
        strokeWidth="2.0"
        strokeDasharray="10 10"
        strokeDashoffset={timeSec * 34}
        opacity="0.65"
        strokeLinecap="round"
      />

      <g transform={`translate(${cx}, ${cy}) scale(${pulse.toFixed(3)})`}>
        <circle cx="0" cy="0" r="142" fill={`url(#nafs-glow-${uid})`} />
        <circle cx="0" cy="0" r="88" fill="#1E121A" fillOpacity="0.62" stroke="#F3A2BA" strokeWidth={STROKE} />
        <circle
          cx="0"
          cy="0"
          r="106"
          fill="none"
          stroke="#FFE2EC"
          strokeWidth="1.4"
          opacity="0.48"
        />
        {/* Single unchanging desire emblem: minimalist glowing phone + soft heart spark */}
        <MinimalFlatPhone x={0} y={2} scale={0.96} glowIntensity={0.95} ringing={0.55} timeSec={timeSec} />
      </g>
    </g>
  );
};

/**
 * 3. MinimalNightTableAndChair (Scenes 2 & 3 Contemporary Room Props)
 * - Clean minimalist walnut side table + optional cushioned stool/chair on far right for tossing the phone!
 */
export const MinimalNightSideTable: React.FC<{
  x: number;
  groundY: number;
  moodPreset?: 'serenity' | 'sorrow' | 'awe' | 'hope' | 'comedic' | 'neutral';
}> = ({ x, groundY, moodPreset = 'comedic' }) => {
  const tableTopY = groundY - 196;
  const w = 152;
  return (
    <g>
      <SoftGroundShadow cx={x} cy={groundY + 4} rx={88} ry={13} moodPreset={moodPreset} intensity={0.48} />
      {/* Slender minimalist wooden legs */}
      <line x1={x - 56} y1={tableTopY + 12} x2={x - 62} y2={groundY} stroke="#5B4232" strokeWidth="5.5" strokeLinecap="round" />
      <line x1={x + 56} y1={tableTopY + 12} x2={x + 62} y2={groundY} stroke="#5B4232" strokeWidth="5.5" strokeLinecap="round" />
      {/* Lower minimalist shelf */}
      <line x1={x - 56} y1={groundY - 58} x2={x + 56} y2={groundY - 58} stroke="#6E513E" strokeWidth="4" strokeLinecap="round" />
      {/* Tabletop */}
      <rect
        x={x - w / 2}
        y={tableTopY}
        width={w}
        height="16"
        rx="4"
        fill="#3A281E"
        stroke="#B88E6E"
        strokeWidth="2.0"
      />
    </g>
  );
};

/**
 * 4. MinimalNostalgiaHalo (Scene 3A: «الله! فين أيام فلانة؟ مكنش حد أحنّ عليك منها!»)
 * - Floating dreamy rose-gold memory halo drifting above the phone as Nafs sneaks back!
 */
export const MinimalNostalgiaHalo: React.FC<{
  cx: number;
  cy: number;
  reveal: number;
  timeSec: number;
}> = ({ cx, cy, reveal, timeSec }) => {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');
  const r = clamp(reveal, 0, 1);
  if (r <= 0.02) return null;

  const hoverY = Math.sin(timeSec * 2.2) * 8;

  return (
    <g opacity={r} transform={`translate(${cx}, ${(cy + hoverY).toFixed(1)}) scale(${(0.75 + r * 0.25).toFixed(3)})`}>
      <defs>
        <radialGradient id={`nost-glow-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFD6E2" stopOpacity={0.44 * r} />
          <stop offset="55%" stopColor="#D67C96" stopOpacity={0.18 * r} />
          <stop offset="100%" stopColor="#D67C96" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="0" cy="0" r="126" fill={`url(#nost-glow-${uid})`} />
      {/* Twin interlocking nostalgic rings */}
      <circle cx="-22" cy="0" r="42" fill="none" stroke="#F6B8C8" strokeWidth={STROKE} opacity="0.82" />
      <circle cx="22" cy="0" r="42" fill="none" stroke="#FFE49C" strokeWidth={STROKE} opacity="0.72" />
      {/* Soft luminous heart silhouette at overlap center */}
      <path
        d="M 0 18 C -22 2, -26 -18, -11 -22 C -4 -24, 0 -16, 0 -12 C 0 -16, 4 -24, 11 -22 C 26 -18, 22 2, 0 18 Z"
        fill="#F6A2BA"
        fillOpacity="0.34"
        stroke="#FFE4EE"
        strokeWidth="2.0"
      />
    </g>
  );
};

/**
 * 5. MinimalWarningEmbersFloor (Scene 3C: «هتودينا جهنم!»)
 * - Brief comedic-dramatic crimson ember glow rising subtly along the lower rim
 */
export const MinimalWarningEmbersFloor: React.FC<{
  groundY: number;
  intensity: number;
  timeSec: number;
}> = ({ groundY, intensity, timeSec }) => {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');
  const k = clamp(intensity, 0, 1);
  if (k <= 0.02) return null;

  const embers = [160, 290, 420, 560, 710, 845, 930];

  return (
    <g opacity={k}>
      <defs>
        <linearGradient id={`ember-wash-${uid}`} x1="50%" y1="100%" x2="50%" y2="0%">
          <stop offset="0%" stopColor="#FF4F3B" stopOpacity={0.38 * k} />
          <stop offset="55%" stopColor="#BA241A" stopOpacity={0.12 * k} />
          <stop offset="100%" stopColor="#BA241A" stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect x="0" y={groundY - 280} width="1080" height={1960 - (groundY - 280)} fill={`url(#ember-wash-${uid})`} />
      {embers.map((ex, i) => {
        const cyc = (timeSec * (1.2 + (i % 3) * 0.35) + i * 0.21) % 1;
        const ey = groundY + 12 - cyc * 310;
        const drift = Math.sin(timeSec * 5 + i * 2) * 18;
        return (
          <circle
            key={i}
            cx={(ex + drift).toFixed(1)}
            cy={ey.toFixed(1)}
            r={3.2 + (1 - cyc) * 3.5}
            fill={i % 2 === 0 ? '#FF8B5E' : '#FFE08A'}
            opacity={Math.sin(cyc * Math.PI) * 0.85}
          />
        );
      })}
    </g>
  );
};

/**
 * 6. MinimalShaytanStreetTraps (Scene 4: Street Parable — Insult -> Ballistic Stone -> Random Phone/Chaos!)
 * - Demonstrates real `computeGravityDrop` + `computeBallisticArc` physics directly illustrating every spoken beat!
 */
export const MinimalShaytanStreetTraps: React.FC<{
  heroX: number;
  passerbyX: number;
  groundY: number;
  localSec: number;
}> = ({ heroX, passerbyX, groundY, localSec }) => {
  // Phase 1 (0.8s..4.55s): «اشتم فلان!» — Jagged crimson speech-bolt crackling between Hero & Passerby
  const insultAlpha =
    clamp((localSec - 0.8) / 0.35, 0, 1) * (1 - clamp((localSec - 4.25) / 0.35, 0, 1));

  // Phase 2 (4.65s..7.15s): «طب احدفه بطوبة!» — Stone drops with real gravity + bounce, dotted aim arc, then Hero calmly kicks it harmlessly away!
  const stoneDrop = computeGravityDrop({
    localSec,
    startSec: 4.65,
    durationSec: 0.42,
    x: heroX + 74,
    driftX: 12,
    startY: groundY - 265,
    groundY: groundY - 12,
    bounces: 2,
    restitution: 0.36,
    initialRotationDeg: -20,
    restRotationDeg: 14,
  });
  const stoneKicked = computeBallisticArc({
    localSec,
    startSec: 6.25,
    flightDurationSec: 0.55,
    startX: stoneDrop.x,
    startY: groundY - 12,
    landX: stoneDrop.x + 175,
    groundY: groundY - 12,
    arcHeightPx: 42,
    bounces: 2,
    restitution: 0.32,
    spinDegPerSec: 320,
    initialRotationDeg: 14,
    restRotationDeg: 145,
  });
  const stoneActive = localSec >= 4.65 && localSec < 7.65;
  const stoneFade = localSec > 7.0 ? Math.max(0, 1 - (localSec - 7.0) / 0.55) : 1;
  const stonePos = localSec < 6.25 ? stoneDrop : stoneKicked;
  const aimArcAlpha =
    clamp((localSec - 5.05) / 0.25, 0, 1) * (1 - clamp((localSec - 6.15) / 0.2, 0, 1));

  // Phase 3 (7.15s..10.8s): «امسك التليفون وقول أي حاجة.. اعمل أي حاجة!» — Frantic 3-bait crimson carousel swept away!
  const carouselEnter = clamp((localSec - 7.15) / 0.35, 0, 1);
  const sweepClear = clamp((localSec - 9.35) / 0.55, 0, 1);
  const carouselAlpha = carouselEnter * (1 - sweepClear);

  return (
    <g>
      {/* Floating erratic crimson Shaytan whisper orb darting near Hero's upper shoulder */}
      <g
        opacity={1 - sweepClear * 0.8}
        transform={`translate(${(heroX - 42 + Math.sin(localSec * 5.2) * 18).toFixed(1)}, ${(groundY - 435 + Math.cos(localSec * 4.4) * 14).toFixed(1)})`}
      >
        <circle cx="0" cy="0" r="34" fill="#FF524A" opacity="0.22" />
        <path
          d="M 0 -22 L 16 -6 L 22 0 L 16 6 L 0 22 L -16 6 L -22 0 L -16 -6 Z"
          fill="#260D10"
          stroke="#FF6B63"
          strokeWidth="2.0"
          transform={`rotate(${(localSec * 85).toFixed(1)})`}
        />
        <circle cx="0" cy="0" r="5" fill="#FFE0DD" />
      </g>

      {/* TRAP 1: Jagged Crimson Insult Speech-Bolt ("اشتم فلان!") */}
      {insultAlpha > 0.02 && (
        <g
          opacity={insultAlpha}
          transform={`translate(${((heroX + passerbyX) * 0.5).toFixed(1)}, ${(groundY - 365 + Math.sin(localSec * 12) * 6).toFixed(1)})`}
        >
          <path
            d="M -52 -32 L 52 -32 Q 66 -32 66 -18 L 66 18 Q 66 32 52 32 L -12 32 L -36 52 L -28 32 L -52 32 Q -66 32 -66 18 L -66 -18 Q -66 -32 -52 -32 Z"
            fill="#240D10"
            fillOpacity="0.88"
            stroke="#FF6B63"
            strokeWidth={STROKE}
            strokeLinejoin="round"
          />
          {/* Jagged lightning anger bolt inside speech bubble (zero text!) */}
          <path
            d="M 6 -20 L -12 2 L 0 2 L -6 20 L 14 -2 L 2 -2 Z"
            fill="#FF6B63"
            stroke="#FFE0DD"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
        </g>
      )}

      {/* TRAP 2: Real Gravity-Dropped Stone + Dashed Crimson Aim Arc ("طب احدفه بطوبة!") */}
      {aimArcAlpha > 0.02 && (
        <path
          d={`M ${stonePos.x.toFixed(1)} ${(stonePos.y - 16).toFixed(1)} Q ${((stonePos.x + passerbyX) * 0.5).toFixed(1)} ${(groundY - 430).toFixed(1)} ${passerbyX.toFixed(1)} ${(groundY - 290).toFixed(1)}`}
          fill="none"
          stroke="#FF6B63"
          strokeWidth="2.4"
          strokeDasharray="12 10"
          strokeDashoffset={-localSec * 65}
          opacity={aimArcAlpha * 0.78}
          strokeLinecap="round"
        />
      )}
      {stoneActive && stoneFade > 0.02 && (
        <g
          opacity={stoneFade}
          transform={`translate(${stonePos.x.toFixed(1)}, ${stonePos.y.toFixed(1)}) rotate(${stonePos.rotationDeg.toFixed(1)}) scale(${stonePos.scaleX.toFixed(3)}, ${stonePos.scaleY.toFixed(3)})`}
        >
          <path
            d="M -18 4 L -10 -15 L 11 -12 L 19 4 L 6 14 L -12 12 Z"
            fill="#2C1A1C"
            stroke="#FF857D"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
        </g>
      )}

      {/* TRAP 3: Frantic Whirling 3-Bait Carousel ("امسك التليفون.. اعمل أي حاجة!") */}
      {carouselAlpha > 0.02 && (
        <g opacity={carouselAlpha}>
          {[0, 1, 2].map((idx) => {
            const ang = localSec * 4.2 + (idx * Math.PI * 2) / 3;
            const rad = 115 + sweepClear * 180;
            const bx = heroX + 45 + Math.cos(ang) * rad;
            const by = groundY - 265 + Math.sin(ang) * (rad * 0.58);
            return (
              <g key={idx} transform={`translate(${bx.toFixed(1)}, ${by.toFixed(1)})`}>
                <circle cx="0" cy="0" r="28" fill="#240E11" fillOpacity="0.82" stroke="#FF6B63" strokeWidth="2.0" />
                {idx === 0 && (
                  <rect x="-8" y="-14" width="16" height="28" rx="3" fill="none" stroke="#FFE0DD" strokeWidth="2.0" />
                )}
                {idx === 1 && (
                  <path d="M 3 -12 L -7 1 L 0 1 L -3 12 L 8 -1 L 1 -1 Z" fill="#FF6B63" />
                )}
                {idx === 2 && (
                  <path d="M -10 2 L -5 -9 L 7 -7 L 11 3 L 2 9 L -8 8 Z" fill="none" stroke="#FFE0DD" strokeWidth="2.0" />
                )}
              </g>
            );
          })}
        </g>
      )}
    </g>
  );
};
