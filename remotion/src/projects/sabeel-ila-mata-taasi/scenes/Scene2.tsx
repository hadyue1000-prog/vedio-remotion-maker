import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { BRAND_THEME, CameraRig } from '../../../shared';
import { BottomCaptionStage } from '../components/BottomCaptionStage';
import { ParticleField } from '../components/ParticleField';
import { VisualStageCard } from '../components/VisualStageCard';
import { PHRASES, getVoiceRmsAtTime } from '../config';

export const Scene2: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const phrase = PHRASES[2];
  const globalSec = phrase.sceneStartSec + frame / fps;
  const rms = getVoiceRmsAtTime(globalSec);

  // Transformation frame: 6.10s -> local ~150 frames
  const intentTrigger = spring({
    frame: Math.max(0, frame - Math.round((6.1 - phrase.sceneStartSec) * fps)),
    fps,
    config: { damping: 13, stiffness: 125, mass: 0.9 },
  });

  const eyeOpen = interpolate(intentTrigger, [0, 1], [0.22, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const arrowY = interpolate(intentTrigger, [0, 1], [-180, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const shieldCrack = interpolate(intentTrigger, [0.35, 1], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const aimSpin = frame * 0.9;

  return (
    <CameraRig theme="dark" zoomFrom={1.0} zoomTo={1.06} driftPhaseOffset={0.5}>
      <ParticleField color="#F08A6C" count={22} speed={1.05} seedOffset={2} />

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
              <linearGradient id="s2-crimson" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FFA888" />
                <stop offset="100%" stopColor="#D94E4E" />
              </linearGradient>
              <linearGradient id="s2-barrier" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#3B1A18" />
                <stop offset="50%" stopColor="#69231E" />
                <stop offset="100%" stopColor="#3B1A18" />
              </linearGradient>
              <radialGradient id="s2-iris" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#1B0A09" />
                <stop offset="45%" stopColor="#C93F3B" />
                <stop offset="85%" stopColor="#F08A6C" />
                <stop offset="100%" stopColor="#FFE7A3" />
              </radialGradient>
            </defs>

            {/* Giant Stylized Wide-Open Eye (480px wide) */}
            <g transform="translate(440 285)">
              {/* Outer Sclera Contour */}
              <path
                d={`M -245 0 Q 0 ${-165 * eyeOpen} 245 0 Q 0 ${165 * eyeOpen} -245 0 Z`}
                fill="rgba(255, 240, 224, 0.14)"
                stroke="url(#s2-crimson)"
                strokeWidth="6"
              />
              {/* Iris + Pupil */}
              <g transform={`scale(${0.6 + intentTrigger * 0.4 + rms * 0.06})`}>
                <circle r="88" fill="url(#s2-iris)" stroke="#FFE7A3" strokeWidth="3.5" />
                <circle r="36" fill="#0B0706" />
                <circle cx="-18" cy="-18" r="11" fill="#FFF7EA" opacity="0.88" />
              </g>
              {/* Rotating Precision Target Crosshair */}
              <g transform={`rotate(${aimSpin})`} opacity={0.35 + intentTrigger * 0.65}>
                <circle r="118" fill="none" stroke="#FFE7A3" strokeWidth="2.5" strokeDasharray="16 12" />
                <line x1="-140" y1="0" x2="-96" y2="0" stroke="#FF9A76" strokeWidth="4.5" strokeLinecap="round" />
                <line x1="96" y1="0" x2="140" y2="0" stroke="#FF9A76" strokeWidth="4.5" strokeLinecap="round" />
                <line x1="0" y1="-140" x2="0" y2="-96" stroke="#FF9A76" strokeWidth="4.5" strokeLinecap="round" />
                <line x1="0" y1="96" x2="0" y2="140" stroke="#FF9A76" strokeWidth="4.5" strokeLinecap="round" />
              </g>
            </g>

            {/* Caution Barrier Bar & Warning Shield ("الحد المحظور") */}
            <g transform="translate(440 600)">
              {/* Barrier Left Half (bends downward when pierced) */}
              <g transform={`rotate(${-shieldCrack * 8})`}>
                <rect x="-320" y="-32" width="308" height="64" rx="14" fill="url(#s2-barrier)" stroke="#F08A6C" strokeWidth="4" />
                <path d="M -290 -32 L -255 32 M -210 -32 L -175 32 M -130 -32 L -95 32" stroke="rgba(255,214,165,0.35)" strokeWidth="14" />
              </g>
              {/* Barrier Right Half */}
              <g transform={`rotate(${shieldCrack * 8})`}>
                <rect x="12" y="-32" width="308" height="64" rx="14" fill="url(#s2-barrier)" stroke="#F08A6C" strokeWidth="4" />
                <path d="M 55 -32 L 90 32 M 135 -32 L 170 32 M 215 -32 L 250 32" stroke="rgba(255,214,165,0.35)" strokeWidth="14" />
              </g>

              {/* Center Warning Triangle Shield (!) */}
              <g transform={`scale(${1 - shieldCrack * 0.1})`} opacity={1 - shieldCrack * 0.25}>
                <path
                  d="M 0 -92 L 94 74 L -94 74 Z"
                  fill="#2C1311"
                  stroke="#FFE7A3"
                  strokeWidth="6"
                  strokeLinejoin="round"
                />
                <rect x="-7" y="-34" width="14" height="54" rx="7" fill="#FFE7A3" />
                <circle cx="0" cy="44" r="9" fill="#FF8C69" />
              </g>
            </g>

            {/* Bold Arrow Piercing Straight Down from the Eye Through the Barrier */}
            <g
              transform={`translate(440 ${490 + arrowY})`}
              opacity={interpolate(intentTrigger, [0.1, 0.5], [0, 1], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
              })}
            >
              <line x1="0" y1="-155" x2="0" y2="145" stroke="#FFE7A3" strokeWidth="14" strokeLinecap="round" />
              <line x1="0" y1="-155" x2="0" y2="145" stroke="#D94E4E" strokeWidth="6" strokeLinecap="round" />
              <path d="M -34 112 L 0 176 L 34 112 Z" fill="#FFE7A3" stroke="#D94E4E" strokeWidth="4" />
              {/* Fracture Glow Ring around Pierced Zone */}
              <ellipse cx="0" cy="112" rx={92 * shieldCrack} ry={26 * shieldCrack} fill="none" stroke="#FF8C69" strokeWidth="4" opacity={shieldCrack} />
            </g>
          </svg>

          {/* Top Left Dimmed Badge: زلة عابرة (✕) */}
          <div
            style={{
              position: 'absolute',
              top: 20,
              left: 24,
              padding: '8px 22px',
              borderRadius: 999,
              backgroundColor: 'rgba(22, 18, 16, 0.72)',
              border: '1.5px solid rgba(184, 169, 154, 0.35)',
              color: '#9C8E80',
              fontFamily: BRAND_THEME.fonts.displayFont,
              fontSize: 24,
              fontWeight: 700,
              lineHeight: 1.5,
              textDecoration: 'line-through',
              opacity: 0.75,
            }}
          >
            زَلَّةٌ عَابِرَة (✕)
          </div>

          {/* Center Barrier Label */}
          <div
            style={{
              position: 'absolute',
              top: 668,
              left: '50%',
              translate: '-50% 0px',
              padding: '6px 26px',
              borderRadius: 14,
              backgroundColor: 'rgba(20, 14, 12, 0.9)',
              border: '1.5px solid rgba(240, 138, 108, 0.5)',
              color: '#F6D3B8',
              fontFamily: BRAND_THEME.fonts.displayFont,
              fontSize: 25,
              fontWeight: 800,
              lineHeight: 1.5,
              whiteSpace: 'nowrap',
            }}
          >
            الحَدُّ المَحْظُور
          </div>

          {/* Bottom Strong Action Pill: قصد وإصرار عمدا */}
          <div
            style={{
              position: 'absolute',
              bottom: 24,
              left: '50%',
              translate: '-50% 0px',
              padding: '12px 36px',
              borderRadius: 999,
              backgroundColor:
                intentTrigger > 0.25
                  ? 'rgba(148, 34, 34, 0.9)'
                  : 'rgba(34, 24, 20, 0.85)',
              border: `2px solid ${intentTrigger > 0.25 ? '#FFE7A3' : 'rgba(240, 138, 108, 0.45)'}`,
              color: '#FFF4E6',
              fontFamily: BRAND_THEME.fonts.displayFont,
              fontSize: 29,
              fontWeight: 800,
              lineHeight: 1.55,
              boxShadow:
                intentTrigger > 0.25
                  ? '0 12px 34px rgba(217, 78, 78, 0.5)'
                  : '0 8px 20px rgba(0,0,0,0.4)',
              scale: `${0.95 + intentTrigger * 0.08}`,
              whiteSpace: 'nowrap',
            }}
          >
            🎯 قَصْدٌ وَإِصْرَارٌ عَمْدًا
          </div>
        </div>
      </VisualStageCard>

      <BottomCaptionStage phrase={phrase} />
    </CameraRig>
  );
};
