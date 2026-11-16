import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { BRAND_THEME, CameraRig } from '../../../shared';
import { BottomCaptionStage } from '../components/BottomCaptionStage';
import { ParticleField } from '../components/ParticleField';
import { VisualStageCard } from '../components/VisualStageCard';
import { PHRASES, getVoiceRmsAtTime } from '../config';

export const Scene6: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const phrase = PHRASES[6];
  const globalSec = phrase.sceneStartSec + frame / fps;
  const rms = getVoiceRmsAtTime(globalSec);

  // Two awe shockwave pulses at 24.05s ("أما تخاف") and 26.15s ("وهدد")
  const p1 = spring({
    frame: Math.max(0, frame - Math.round((24.05 - phrase.sceneStartSec) * fps)),
    fps,
    config: { damping: 14, stiffness: 105, mass: 0.9 },
  });
  const p2 = spring({
    frame: Math.max(0, frame - Math.round((26.15 - phrase.sceneStartSec) * fps)),
    fps,
    config: { damping: 13, stiffness: 115, mass: 0.9 },
  });

  const beamTilt = Math.sin(frame * 0.04) * 5 + rms * 4 - p2 * 6;
  const leftPanDrop = Math.sin((beamTilt * Math.PI) / 180) * 195;
  const rightPanDrop = -leftPanDrop;

  return (
    <CameraRig theme="dark" zoomFrom={1.0} zoomTo={1.06} driftPhaseOffset={2.7}>
      <ParticleField color="#F2A679" count={24} speed={1.1} seedOffset={6} />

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
              <linearGradient id="s6-beam" x1="50%" y1="0%" x2="50%" y2="100%">
                <stop offset="0%" stopColor="#FFE7A3" stopOpacity="0.34" />
                <stop offset="65%" stopColor="#F2A679" stopOpacity="0.12" />
                <stop offset="100%" stopColor="#14110F" stopOpacity="0" />
              </linearGradient>
              <linearGradient id="s6-gold" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FFF0CF" />
                <stop offset="50%" stopColor="#F2A679" />
                <stop offset="100%" stopColor="#BA6C4A" />
              </linearGradient>
              <linearGradient id="s6-pillar" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#6D4432" />
                <stop offset="50%" stopColor="#E6C9A8" />
                <stop offset="100%" stopColor="#6D4432" />
              </linearGradient>
            </defs>

            {/* Descending Divine Light Beams beneath Ornate Arch */}
            <polygon points="360,20 520,20 740,780 140,780" fill="url(#s6-beam)" />
            <path
              d="M 440 46 C 260 120 120 250 120 440 L 120 760 M 440 46 C 620 120 760 250 760 440 L 760 760"
              fill="none"
              stroke="rgba(242, 166, 121, 0.35)"
              strokeWidth="4"
            />

            {/* Concentric Awe Shockwaves */}
            <g transform="translate(440 290)">
              <circle
                r={interpolate(p1, [0, 1], [60, 320], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })}
                fill="none"
                stroke="#FFE7A3"
                strokeWidth="4"
                opacity={interpolate(p1, [0, 0.2, 1], [0, 0.75, 0.14], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })}
              />
              <circle
                r={interpolate(p2, [0, 1], [70, 380], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })}
                fill="none"
                stroke="#E05A47"
                strokeWidth="6"
                strokeDasharray="24 14"
                opacity={interpolate(p2, [0, 0.25, 1], [0, 0.85, 0.16], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })}
              />
            </g>

            {/* MONUMENTAL SCALES OF RECKONING (780 x 680 px) */}
            <g>
              {/* Pedestal & Central Column */}
              <path d="M 275 760 L 605 760 L 570 715 L 310 715 Z" fill="url(#s6-gold)" />
              <rect x="245" y="760" width="390" height="26" rx="10" fill="#4A2D21" stroke="#F2A679" strokeWidth="3" />
              <rect x="426" y="240" width="28" height="475" rx="8" fill="url(#s6-pillar)" />
              {/* Top Crown Finial */}
              <circle cx="440" cy="212" r="28" fill="url(#s6-gold)" stroke="#FFE7A3" strokeWidth="3" />
              <polygon points="440,145 456,184 424,184" fill="#FFE7A3" />

              {/* Tilting Monumental Balance Beam */}
              <g transform={`translate(440 278) rotate(${beamTilt})`}>
                <path
                  d="M -255 0 Q 0 -32 255 0 L 245 18 Q 0 -10 -245 18 Z"
                  fill="url(#s6-gold)"
                  stroke="#FFE7A3"
                  strokeWidth="2.5"
                />
                <circle cx="-240" cy="6" r="12" fill="#FFE7A3" />
                <circle cx="240" cy="6" r="12" fill="#FFE7A3" />
              </g>

              {/* Left Scale Pan (Heavier Deeds & Scrolls) */}
              <g transform={`translate(200 ${480 - leftPanDrop})`}>
                <line x1="0" y1={-196 + leftPanDrop} x2="-92" y2="10" stroke="#E6C9A8" strokeWidth="4" />
                <line x1="0" y1={-196 + leftPanDrop} x2="92" y2="10" stroke="#E6C9A8" strokeWidth="4" />
                <line x1="0" y1={-196 + leftPanDrop} x2="0" y2="16" stroke="rgba(230,201,168,0.5)" strokeWidth="2.5" />
                {/* Dark Deeds Scrolls in Left Pan */}
                <rect x="-54" y="-36" width="108" height="44" rx="14" fill="#2B1412" stroke="#E05A47" strokeWidth="3.5" />
                <rect x="-36" y="-66" width="76" height="34" rx="12" fill="#3D1916" stroke="#F2A679" strokeWidth="3" />
                {/* Massive Bowl */}
                <path d="M -105 10 Q 0 88 105 10 Z" fill="url(#s6-gold)" stroke="#FFE7A3" strokeWidth="3.5" />
              </g>

              {/* Right Scale Pan (Weight of Warning & Reckoning) */}
              <g transform={`translate(680 ${480 - rightPanDrop})`}>
                <line x1="0" y1={-196 + rightPanDrop} x2="-92" y2="10" stroke="#E6C9A8" strokeWidth="4" />
                <line x1="0" y1={-196 + rightPanDrop} x2="92" y2="10" stroke="#E6C9A8" strokeWidth="4" />
                <line x1="0" y1={-196 + rightPanDrop} x2="0" y2="16" stroke="rgba(230,201,168,0.5)" strokeWidth="2.5" />
                {/* Golden Inscribed Scroll in Right Pan */}
                <rect x="-48" y="-38" width="96" height="46" rx="14" fill="#2E2318" stroke="#FFE7A3" strokeWidth="3.5" />
                <line x1="-26" y1="-16" x2="26" y2="-16" stroke="#FFE7A3" strokeWidth="4" strokeLinecap="round" />
                {/* Massive Bowl */}
                <path d="M -105 10 Q 0 88 105 10 Z" fill="url(#s6-gold)" stroke="#FFE7A3" strokeWidth="3.5" />
              </g>
            </g>
          </svg>

          {/* Top Warning Badge */}
          <div
            style={{
              position: 'absolute',
              top: 18,
              left: '50%',
              translate: '-50% 0px',
              padding: '10px 32px',
              borderRadius: 999,
              backgroundColor: 'rgba(136, 36, 28, 0.9)',
              border: '2px solid #FFE7A3',
              color: '#FFF4E6',
              fontFamily: BRAND_THEME.fonts.displayFont,
              fontSize: 28,
              fontWeight: 800,
              lineHeight: 1.5,
              boxShadow: '0 10px 30px rgba(224, 90, 71, 0.45)',
              scale: `${0.95 + p2 * 0.08 + rms * 0.04}`,
              whiteSpace: 'nowrap',
            }}
          >
            ⚠️ وَعِيدٌ شَدِيدٌ وَقُوَّةٌ قَاهِرَة
          </div>

          {/* Bottom Framing Callouts */}
          <div
            style={{
              position: 'absolute',
              bottom: 18,
              right: 40,
              padding: '8px 26px',
              borderRadius: 999,
              backgroundColor: 'rgba(26, 20, 16, 0.9)',
              border: '1.5px solid #E6C9A8',
              color: '#FFE7A3',
              fontFamily: BRAND_THEME.fonts.displayFont,
              fontSize: 26,
              fontWeight: 800,
            }}
          >
            ⚖️ مَقَامُ الحِسَابِ
          </div>

          <div
            style={{
              position: 'absolute',
              bottom: 18,
              left: 40,
              padding: '8px 26px',
              borderRadius: 999,
              backgroundColor: 'rgba(42, 18, 16, 0.9)',
              border: '1.5px solid #F08A6C',
              color: '#FFD4C2',
              fontFamily: BRAND_THEME.fonts.displayFont,
              fontSize: 26,
              fontWeight: 800,
            }}
          >
            📜 أَعْمَالٌ مُحْصَاةٌ
          </div>
        </div>
      </VisualStageCard>

      <BottomCaptionStage phrase={phrase} />
    </CameraRig>
  );
};
