import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { BRAND_THEME, CameraRig } from '../../../shared';
import { BottomCaptionStage } from '../components/BottomCaptionStage';
import { ParticleField } from '../components/ParticleField';
import { VisualStageCard } from '../components/VisualStageCard';
import { PHRASES, getVoiceRmsAtTime } from '../config';

export const Scene3: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const phrase = PHRASES[3];
  const globalSec = phrase.sceneStartSec + frame / fps;
  const rms = getVoiceRmsAtTime(globalSec);

  const breakProg = spring({
    frame: Math.max(0, frame - 18),
    fps,
    config: { damping: 14, stiffness: 95, mass: 0.9 },
  });

  // Lower Compass active phase: 11.00s -> frame ~159
  const compassTrigger = spring({
    frame: Math.max(0, frame - Math.round((11.0 - phrase.sceneStartSec) * fps)),
    fps,
    config: { damping: 11, stiffness: 110, mass: 0.9 },
  });

  const gaugeAngle = interpolate(breakProg, [0, 1], [45, -72], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const needleAngle =
    interpolate(compassTrigger, [0, 1], [0, -134], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    }) +
    Math.sin(frame * 0.25) * 4 * compassTrigger;

  const shardShift = breakProg * 28;

  return (
    <CameraRig theme="dark" zoomFrom={1.0} zoomTo={1.055} driftPhaseOffset={1.1}>
      <ParticleField color="#E6B980" count={20} speed={0.95} seedOffset={3} />

      <VisualStageCard phrase={phrase}>
        <div
          style={{
            position: 'relative',
            width: 880,
            height: 860,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '12px 12px',
            boxSizing: 'border-box',
          }}
        >
          {/* UPPER CARD: Cracked Pillar, Broken Sword & Weak Willpower Gauge */}
          <div
            style={{
              position: 'relative',
              width: '100%',
              height: 400,
              borderRadius: 28,
              background:
                'linear-gradient(155deg, rgba(44, 34, 28, 0.92) 0%, rgba(24, 18, 15, 0.95) 100%)',
              border: '1.5px solid rgba(230, 185, 128, 0.42)',
              boxShadow: '0 18px 46px rgba(0, 0, 0, 0.55)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '18px 36px',
              boxSizing: 'border-box',
              overflow: 'hidden',
            }}
          >
            {/* Left SVG: Cracked Column + Broken Sword */}
            <svg width="420" height="360" viewBox="0 0 420 360">
              <defs>
                <linearGradient id="s3-stone" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#9E8B78" />
                  <stop offset="50%" stopColor="#E6D5C1" />
                  <stop offset="100%" stopColor="#7C6957" />
                </linearGradient>
              </defs>

              {/* Pillar Base */}
              <rect x="64" y="294" width="126" height="32" rx="6" fill="url(#s3-stone)" />
              {/* Lower Pillar Shaft */}
              <path
                d="M 82 294 L 82 184 L 116 196 L 146 172 L 172 190 L 172 294 Z"
                fill="url(#s3-stone)"
                stroke="#3A2D24"
                strokeWidth="3"
              />
              {/* Upper Fracturing Pillar Top */}
              <g transform={`translate(${-shardShift * 0.45} ${-shardShift * 0.35}) rotate(${-breakProg * 9} 127 120)`}>
                <path
                  d="M 82 68 L 172 68 L 172 152 L 146 138 L 116 164 L 82 152 Z"
                  fill="url(#s3-stone)"
                  stroke="#3A2D24"
                  strokeWidth="3"
                />
                <rect x="64" y="40" width="126" height="30" rx="6" fill="url(#s3-stone)" />
              </g>

              {/* Falling Shards */}
              <polygon
                points={`${150 + shardShift},${175 + shardShift * 1.4} ${172 + shardShift},${192 + shardShift * 1.4} ${156 + shardShift},${214 + shardShift * 1.4}`}
                fill="#E6D5C1"
              />
              <polygon
                points={`${70 - shardShift * 0.6},${170 + shardShift * 1.8} ${90 - shardShift * 0.6},${182 + shardShift * 1.8} ${78 - shardShift * 0.6},${202 + shardShift * 1.8}`}
                fill="#B8A490"
              />

              {/* Broken Sword of Willpower on Right Side of Pillar */}
              <g transform="translate(295 190)">
                {/* Hilt & Lower Blade */}
                <g transform="rotate(14)">
                  <rect x="-10" y="64" width="20" height="56" rx="6" fill="#BA855E" />
                  <rect x="-36" y="54" width="72" height="14" rx="7" fill="#FFE7A3" />
                  <path d="M -14 54 L -14 -20 L 2 -4 L 14 -18 L 14 54 Z" fill="#D9CEC3" stroke="#7C6957" strokeWidth="2.5" />
                </g>
                {/* Snapped Upper Blade Falling Away */}
                <g transform={`translate(${18 + shardShift * 0.8} ${-38 - shardShift * 0.5}) rotate(${28 + breakProg * 28})`}>
                  <path d="M -14 14 L -4 -4 L 14 10 L 0 -92 L -14 14 Z" fill="#FFE7A3" stroke="#D96B52" strokeWidth="3" />
                </g>
              </g>
            </svg>

            {/* Right: Weak Willpower Arc Meter + Labels */}
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14 }}>
              <svg width="310" height="200" viewBox="0 0 310 200">
                <path
                  d="M 35 170 A 120 120 0 0 1 275 170"
                  fill="none"
                  stroke="rgba(255,255,255,0.12)"
                  strokeWidth="22"
                  strokeLinecap="round"
                />
                {/* Red Weak Zone */}
                <path
                  d="M 35 170 A 120 120 0 0 1 112 62"
                  fill="none"
                  stroke="#E05A47"
                  strokeWidth="22"
                  strokeLinecap="round"
                />
                {/* Gold High Zone (empty/dimmed) */}
                <path
                  d="M 198 62 A 120 120 0 0 1 275 170"
                  fill="none"
                  stroke="rgba(167, 227, 206, 0.25)"
                  strokeWidth="22"
                  strokeLinecap="round"
                />
                {/* Dropping Needle */}
                <g transform={`translate(155 170) rotate(${gaugeAngle})`}>
                  <polygon points="-8,0 0,-112 8,0" fill="#FFE7A3" />
                  <circle r="16" fill="#E05A47" stroke="#FFE7A3" strokeWidth="4" />
                </g>
              </svg>

              <div
                style={{
                  padding: '8px 26px',
                  borderRadius: 999,
                  backgroundColor: 'rgba(217, 107, 82, 0.24)',
                  border: '2px solid #D96B52',
                  color: '#FFF0E2',
                  fontFamily: BRAND_THEME.fonts.displayFont,
                  fontSize: 27,
                  fontWeight: 800,
                  lineHeight: 1.5,
                }}
              >
                عَزِيمَةٌ مُتَهَالِكَة
              </div>
              <div
                style={{
                  color: '#F08A6C',
                  fontFamily: BRAND_THEME.fonts.bodyFont,
                  fontSize: 22,
                  fontWeight: 700,
                }}
              >
                ضَعْفٌ شَدِيد
              </div>
            </div>
          </div>

          {/* LOWER CARD: Corrupted Brass Compass Swerving Away from True Guidance */}
          <div
            style={{
              position: 'relative',
              width: '100%',
              height: 416,
              borderRadius: 28,
              background:
                compassTrigger > 0.25
                  ? 'linear-gradient(155deg, rgba(48, 26, 22, 0.96) 0%, rgba(20, 14, 13, 0.98) 100%)'
                  : 'linear-gradient(155deg, rgba(31, 26, 22, 0.85) 0%, rgba(18, 15, 13, 0.92) 100%)',
              border: `2px solid ${compassTrigger > 0.25 ? '#E06D53' : 'rgba(186, 133, 94, 0.3)'}`,
              boxShadow:
                compassTrigger > 0.25
                  ? `0 20px 54px rgba(217, 78, 78, ${0.28 + rms * 0.14})`
                  : '0 14px 36px rgba(0, 0, 0, 0.45)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              overflow: 'hidden',
            }}
          >
            <svg width="820" height="400" viewBox="0 0 820 400">
              <defs>
                <radialGradient id="s3-compass" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#1D1614" />
                  <stop offset="82%" stopColor="#2B201B" />
                  <stop offset="100%" stopColor="#4A3428" />
                </radialGradient>
              </defs>

              {/* Top Guidance Beacon (Abandoned) */}
              <g transform="translate(410 42)" opacity={1 - compassTrigger * 0.45}>
                <circle r="20" fill="rgba(167, 227, 206, 0.2)" stroke="#A7E3CE" strokeWidth="2.5" />
                <polygon points="0,-13 4,-3 14,-3 6,3 9,13 0,7 -9,13 -6,3 -14,-3 -4,-3" fill="#A7E3CE" />
              </g>

              {/* Massive Brass & Obsidian Compass (d = 300) */}
              <g transform="translate(410 218)">
                <circle r="154" fill="url(#s3-compass)" stroke="#E6C9A8" strokeWidth="7" />
                <circle r="134" fill="none" stroke="rgba(230, 201, 168, 0.35)" strokeWidth="2" strokeDasharray="6 8" />
                <line x1="0" y1="-130" x2="0" y2="130" stroke="rgba(230, 201, 168, 0.18)" strokeWidth="2" />
                <line x1="-130" y1="0" x2="130" y2="0" stroke="rgba(230, 201, 168, 0.18)" strokeWidth="2" />

                {/* Swerving Crimson Needle */}
                <g transform={`rotate(${needleAngle})`}>
                  <polygon points="0,-118 16,0 0,16 -16,0" fill="#E05A47" stroke="#FFE7A3" strokeWidth="2" />
                  <polygon points="0,104 12,0 0,-12 -12,0" fill="#5A4B42" />
                  <circle r="16" fill="#FFE7A3" stroke="#14110F" strokeWidth="4" />
                </g>
              </g>

              {/* Lower-Left Corrupted Target Reticle */}
              <g
                transform={`translate(175 305) scale(${0.85 + compassTrigger * 0.25 + rms * 0.08})`}
                opacity={0.35 + compassTrigger * 0.65}
              >
                <circle r="48" fill="rgba(217, 78, 78, 0.26)" stroke="#FF8C69" strokeWidth="4" />
                <circle r="24" fill="none" stroke="#FFE7A3" strokeWidth="2.5" />
                <line x1="-16" y1="-16" x2="16" y2="16" stroke="#FF8C69" strokeWidth="5" strokeLinecap="round" />
                <line x1="16" y1="-16" x2="-16" y2="16" stroke="#FF8C69" strokeWidth="5" strokeLinecap="round" />
              </g>
            </svg>

            {/* Callout Badges on Compass */}
            <div
              style={{
                position: 'absolute',
                top: 18,
                right: 26,
                padding: '6px 20px',
                borderRadius: 999,
                backgroundColor: 'rgba(18, 26, 22, 0.78)',
                border: '1.5px solid rgba(167, 227, 206, 0.45)',
                color: '#A7E3CE',
                fontFamily: BRAND_THEME.fonts.displayFont,
                fontSize: 23,
                fontWeight: 700,
                opacity: 1 - compassTrigger * 0.35,
              }}
            >
              طَرِيقُ الهُدَى ★
            </div>

            <div
              style={{
                position: 'absolute',
                bottom: 20,
                left: 26,
                padding: '8px 26px',
                borderRadius: 999,
                backgroundColor: 'rgba(130, 32, 32, 0.9)',
                border: '2px solid #FF9A76',
                color: '#FFF4E6',
                fontFamily: BRAND_THEME.fonts.displayFont,
                fontSize: 26,
                fontWeight: 800,
                opacity: 0.45 + compassTrigger * 0.55,
                scale: `${0.92 + compassTrigger * 0.1}`,
              }}
            >
              مَقْصَدٌ سَيِّئ ✕
            </div>
          </div>
        </div>
      </VisualStageCard>

      <BottomCaptionStage phrase={phrase} />
    </CameraRig>
  );
};
