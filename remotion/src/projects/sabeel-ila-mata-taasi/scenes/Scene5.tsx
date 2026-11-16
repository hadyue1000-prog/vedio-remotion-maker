import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { BRAND_THEME, CameraRig } from '../../../shared';
import { BottomCaptionStage } from '../components/BottomCaptionStage';
import { ParticleField } from '../components/ParticleField';
import { VisualStageCard } from '../components/VisualStageCard';
import { PHRASES, getVoiceRmsAtTime } from '../config';

export const Scene5: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const phrase = PHRASES[5];
  const globalSec = phrase.sceneStartSec + frame / fps;
  const rms = getVoiceRmsAtTime(globalSec);

  // Mortality cut & flatline trigger at 21.15s
  const mortTrigger = spring({
    frame: Math.max(0, frame - Math.round((21.15 - phrase.sceneStartSec) * fps)),
    fps,
    config: { damping: 12, stiffness: 120, mass: 0.9 },
  });

  const slashDraw = interpolate(mortTrigger, [0, 0.75], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const ecgDraw = interpolate(mortTrigger, [0.1, 1], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const sandBottom = interpolate(frame, [0, 310], [0.25, 0.94], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const mirageFade = interpolate(mortTrigger, [0, 1], [1, 0.42], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <CameraRig theme="dark" zoomFrom={1.0} zoomTo={1.055} driftPhaseOffset={2.2}>
      <ParticleField color="#E6C9A8" count={22} speed={0.9} seedOffset={5} />

      <VisualStageCard phrase={phrase}>
        <div
          style={{
            position: 'relative',
            width: 880,
            height: 860,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <svg width="880" height="860" viewBox="0 0 880 860">
            <defs>
              <linearGradient id="s5-mirage" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#FFE7A3" stopOpacity="0.65" />
                <stop offset="60%" stopColor="#BA855E" stopOpacity="0.28" />
                <stop offset="100%" stopColor="#14110F" stopOpacity="0" />
              </linearGradient>
              <linearGradient id="s5-gold" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FFF0CF" />
                <stop offset="55%" stopColor="#E6C9A8" />
                <stop offset="100%" stopColor="#BA855E" />
              </linearGradient>
              <clipPath id="s5-hg-top">
                <path d="M 190 420 L 330 420 C 330 505 280 555 266 575 L 254 575 C 240 555 190 505 190 420 Z" />
              </clipPath>
              <clipPath id="s5-hg-bot">
                <path d="M 254 595 L 266 595 C 280 615 330 665 330 755 L 190 755 C 190 665 240 615 254 595 Z" />
              </clipPath>
            </defs>

            {/* UPPER HALF: Shimmering Golden Mirage Domes & Stairway + Infinity Loop (∞) */}
            <g opacity={mirageFade}>
              {/* Mirage Skyline Dome & Stairway Silhouettes */}
              <path
                d="M 110 340 L 180 340 L 180 295 L 250 295 L 250 250 L 340 250 Q 440 120 540 250 L 630 250 L 630 295 L 700 295 L 700 340 L 770 340 L 770 365 L 110 365 Z"
                fill="url(#s5-mirage)"
                stroke="rgba(230, 201, 168, 0.42)"
                strokeWidth="2.5"
                strokeDasharray="8 6"
              />
              {/* Shimmering Mirage Horizon Ripples */}
              <line x1="120" y1="365" x2="760" y2="365" stroke="#E6C9A8" strokeWidth="2" opacity="0.45" />
              <line x1="200" y1="382" x2="680" y2="382" stroke="#E6C9A8" strokeWidth="1.5" strokeDasharray="18 12" opacity="0.35" />

              {/* Glowing Infinity Loop (∞) */}
              <g transform="translate(440 205)">
                <path
                  d="M 0 0 C 48 -68 134 -68 134 0 C 134 68 48 68 0 0 C -48 -68 -134 -68 -134 0 C -134 68 -48 68 0 0 Z"
                  fill="none"
                  stroke="#FFE7A3"
                  strokeWidth="18"
                  strokeLinecap="round"
                  opacity="0.88"
                />
              </g>
            </g>

            {/* Bold Crimson-Gold Diagonal Slash Severing the Infinity Loop */}
            {slashDraw > 0.04 && (
              <g transform="translate(440 205)">
                <line
                  x1="-155"
                  y1="82"
                  x2={-155 + 310 * slashDraw}
                  y2={82 - 164 * slashDraw}
                  stroke="#D94E4E"
                  strokeWidth="16"
                  strokeLinecap="round"
                />
                <line
                  x1="-155"
                  y1="82"
                  x2={-155 + 310 * slashDraw}
                  y2={82 - 164 * slashDraw}
                  stroke="#FFE7A3"
                  strokeWidth="5"
                  strokeLinecap="round"
                />
              </g>
            )}

            {/* LOWER FOREGROUND LEFT: Towering Running-Out Hourglass (400px tall) */}
            <g transform={`translate(0 ${(1 - mortTrigger) * 18})`}>
              {/* Outer Frame Pillars */}
              <rect x="162" y="396" width="196" height="22" rx="11" fill="url(#s5-gold)" />
              <rect x="162" y="758" width="196" height="22" rx="11" fill="url(#s5-gold)" />
              <line x1="176" y1="418" x2="176" y2="758" stroke="#BA855E" strokeWidth="6" />
              <line x1="344" y1="418" x2="344" y2="758" stroke="#BA855E" strokeWidth="6" />

              {/* Hourglass Glass Shell */}
              <path
                d="M 188 418 L 332 418 C 332 508 282 558 267 580 L 267 592 C 282 614 332 664 332 758 L 188 758 C 188 664 238 614 253 592 L 253 580 C 238 558 188 508 188 418 Z"
                fill="rgba(255, 240, 207, 0.08)"
                stroke="url(#s5-gold)"
                strokeWidth="4.5"
              />
              {/* Almost Empty Top Sand */}
              <g clipPath="url(#s5-hg-top)">
                <rect x="180" y={425 + sandBottom * 125} width="160" height="160" fill="#FFE7A3" opacity="0.88" />
              </g>
              {/* Draining Sand Stream */}
              <line
                x1="260"
                y1="586"
                x2="260"
                y2="750"
                stroke="#FFE7A3"
                strokeWidth="4"
                strokeDasharray="6 6"
                strokeDashoffset={-frame * 3.5}
              />
              {/* Nearly Full Bottom Sand Pile */}
              <g clipPath="url(#s5-hg-bot)">
                <path d={`M 180 758 L 260 ${740 - sandBottom * 100} L 340 758 Z`} fill="url(#s5-gold)" />
              </g>
            </g>

            {/* LOWER FOREGROUND RIGHT: ECG Heartbeat Monitor -> Terminal Flatline */}
            <g transform="translate(390 422)">
              <rect
                x="0"
                y="0"
                width="430"
                height="310"
                rx="28"
                fill="rgba(16, 13, 11, 0.92)"
                stroke={mortTrigger > 0.35 ? '#E06D53' : 'rgba(230, 201, 168, 0.4)'}
                strokeWidth="3.5"
              />
              {/* Subtle Monitor Grid */}
              {[62, 124, 186, 248].map((gy) => (
                <line key={gy} x1="22" y1={gy} x2="408" y2={gy} stroke="rgba(230,201,168,0.1)" strokeWidth="1.5" />
              ))}
              {[86, 172, 258, 344].map((gx) => (
                <line key={gx} x1={gx} y1="20" x2={gx} y2="290" stroke="rgba(230,201,168,0.1)" strokeWidth="1.5" />
              ))}

              {/* Animated Pulse Spike -> Flatline */}
              <path
                d="M 32 165 L 88 165 L 110 120 L 136 225 L 166 56 L 194 248 L 216 165 L 386 165"
                fill="none"
                stroke={mortTrigger > 0.35 ? '#E05A47' : '#7CC6B0'}
                strokeWidth="8"
                strokeLinecap="round"
                strokeLinejoin="round"
                pathLength={100}
                strokeDasharray="100"
                strokeDashoffset={100 - (25 + ecgDraw * 75) * (0.9 + rms * 0.1)}
              />

              {/* Terminal Flatline Stop Marker (✕) */}
              <g transform="translate(386 165)" opacity={interpolate(mortTrigger, [0.5, 1], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })}>
                <circle r="22" fill="#D94E4E" stroke="#FFE7A3" strokeWidth="3" />
                <line x1="-9" y1="-9" x2="9" y2="9" stroke="#FFF4E6" strokeWidth="4.5" strokeLinecap="round" />
                <line x1="9" y1="-9" x2="-9" y2="9" stroke="#FFF4E6" strokeWidth="4.5" strokeLinecap="round" />
              </g>
            </g>
          </svg>

          {/* Upper Mirage Callout Pill */}
          <div
            style={{
              position: 'absolute',
              top: 22,
              left: '50%',
              translate: '-50% 0px',
              padding: '8px 30px',
              borderRadius: 999,
              backgroundColor: 'rgba(22, 18, 15, 0.88)',
              border: '1.5px solid rgba(230, 201, 168, 0.5)',
              color: '#FFE7A3',
              fontFamily: BRAND_THEME.fonts.displayFont,
              fontSize: 27,
              fontWeight: 800,
              lineHeight: 1.5,
              opacity: 0.45 + mirageFade * 0.55,
              whiteSpace: 'nowrap',
            }}
          >
            ∞ — طُولُ الأَمَلِ الزَّائِف
          </div>

          {/* Bottom Mortality Badge */}
          <div
            style={{
              position: 'absolute',
              bottom: 18,
              left: '50%',
              translate: '-50% 0px',
              padding: '12px 36px',
              borderRadius: 999,
              backgroundColor:
                mortTrigger > 0.25
                  ? 'rgba(138, 34, 30, 0.92)'
                  : 'rgba(30, 24, 20, 0.86)',
              border: `2px solid ${mortTrigger > 0.25 ? '#FFE7A3' : 'rgba(230, 201, 168, 0.35)'}`,
              color: '#FFF6EA',
              fontFamily: BRAND_THEME.fonts.displayFont,
              fontSize: 28,
              fontWeight: 800,
              lineHeight: 1.55,
              boxShadow:
                mortTrigger > 0.25
                  ? '0 12px 36px rgba(217, 78, 78, 0.46)'
                  : '0 8px 20px rgba(0, 0, 0, 0.45)',
              whiteSpace: 'nowrap',
            }}
          >
            ⏳ لَسْتَ بِمُخَلَّدٍ فِي الدُّنْيَا
          </div>
        </div>
      </VisualStageCard>

      <BottomCaptionStage phrase={phrase} />
    </CameraRig>
  );
};
