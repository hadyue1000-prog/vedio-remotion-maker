import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { BRAND_THEME, CameraRig } from '../../../shared';
import { BottomCaptionStage } from '../components/BottomCaptionStage';
import { ParticleField } from '../components/ParticleField';
import { VisualStageCard } from '../components/VisualStageCard';
import { PHRASES, getVoiceRmsAtTime } from '../config';

export const Scene4: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const phrase = PHRASES[4];
  const globalSec = phrase.sceneStartSec + frame / fps;
  const rms = getVoiceRmsAtTime(globalSec);

  // X-ray Black Heart reveal triggers at 16.05s ("والقلب أسود!")
  const xraySpring = spring({
    frame: Math.max(0, frame - Math.round((16.05 - phrase.sceneStartSec) * fps)),
    fps,
    config: { damping: 12, stiffness: 120, mass: 0.9 },
  });

  const lensRadius = interpolate(xraySpring, [0, 1], [0, 195], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const heartBeat = 1 + 0.065 * Math.sin(frame * 0.24) + rms * 0.06;
  const ringSpin = frame * 0.7;

  return (
    <CameraRig theme="dark" zoomFrom={1.0} zoomTo={1.06} driftPhaseOffset={1.6}>
      <ParticleField
        color={xraySpring > 0.3 ? '#E05A47' : '#F6F1EA'}
        count={22}
        speed={1.0}
        seedOffset={4}
      />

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
              <linearGradient id="s4-robe-white" x1="20%" y1="0%" x2="80%" y2="100%">
                <stop offset="0%" stopColor="#FFFFFF" />
                <stop offset="55%" stopColor="#F6F1EA" />
                <stop offset="100%" stopColor="#DFD4C6" />
              </linearGradient>
              <radialGradient id="s4-xray-dark" cx="50%" cy="50%" r="55%">
                <stop offset="0%" stopColor="#1B0A08" />
                <stop offset="72%" stopColor="#0D0807" />
                <stop offset="100%" stopColor="#26110E" />
              </radialGradient>
              <radialGradient id="s4-black-heart" cx="42%" cy="36%" r="60%">
                <stop offset="0%" stopColor="#2B1F1D" />
                <stop offset="45%" stopColor="#120C0B" />
                <stop offset="100%" stopColor="#050404" />
              </radialGradient>
              <clipPath id="s4-xray-clip">
                <circle cx="440" cy="400" r={Math.max(1, lensRadius)} />
              </clipPath>
            </defs>

            {/* Soft Radiant Halo Behind Pure White Robe */}
            <ellipse
              cx="440"
              cy="430"
              rx="320"
              ry="370"
              fill="rgba(246, 241, 234, 0.08)"
              stroke="rgba(246, 241, 234, 0.16)"
              strokeWidth="2"
              strokeDasharray="10 10"
            />

            {/* Towering Pure-White Islamic Garment / Cloak (680px tall) */}
            <g>
              {/* Main White Thobe & Draped Shoulders Silhouette */}
              <path
                d="M 358 104 L 402 104 Q 440 136 478 104 L 522 104 C 605 112 695 162 732 252 L 774 446 L 680 472 L 642 308 L 664 776 Q 440 806 216 776 L 238 308 L 200 472 L 106 446 L 148 252 C 185 162 275 112 358 104 Z"
                fill="url(#s4-robe-white)"
                stroke="#E6C9A8"
                strokeWidth="4"
                strokeLinejoin="round"
              />
              {/* Upright Mandarin Collar & Embroidered Gold Placket */}
              <path
                d="M 392 104 Q 440 144 488 104 L 488 86 Q 440 116 392 86 Z"
                fill="#FFFDF9"
                stroke="#BA855E"
                strokeWidth="3.5"
              />
              <rect x="430" y="132" width="20" height="175" rx="8" fill="#EFE4D6" stroke="#BA855E" strokeWidth="2.5" />
              {/* Gold Sleeve Cuffs & Draped Fabric Folds */}
              <path d="M 106 446 L 200 472" stroke="#BA855E" strokeWidth="7" strokeLinecap="round" />
              <path d="M 680 472 L 774 446" stroke="#BA855E" strokeWidth="7" strokeLinecap="round" />
              <path d="M 326 420 Q 312 600 294 765" fill="none" stroke="rgba(186,133,94,0.28)" strokeWidth="4" strokeLinecap="round" />
              <path d="M 554 420 Q 568 600 586 765" fill="none" stroke="rgba(186,133,94,0.28)" strokeWidth="4" strokeLinecap="round" />

              {/* Gleaming White Purity Sparkles around Garment */}
              {[
                [215, 170],
                [665, 175],
                [150, 325],
                [735, 325],
              ].map(([sx, sy], idx) => {
                const twinkle = 0.65 + 0.35 * Math.sin(frame * 0.14 + idx * 1.4);
                return (
                  <g key={idx} transform={`translate(${sx} ${sy}) scale(${twinkle})`} opacity={0.85}>
                    <path d="M 0 -20 L 5 -5 L 20 0 L 5 5 L 0 20 L -5 5 L -20 0 L -5 -5 Z" fill="#FFFFFF" />
                  </g>
                );
              })}
            </g>

            {/* X-RAY CHEST PORTAL: Reveals Pitch-Black Cracked Heart Inside White Garment */}
            {lensRadius > 2 && (
              <g>
                <g clipPath="url(#s4-xray-clip)">
                  {/* Dark Chamber Backdrop */}
                  <circle cx="440" cy="400" r="205" fill="url(#s4-xray-dark)" />
                  {/* Dark Wispy Smoke Rings */}
                  <circle
                    cx="440"
                    cy="400"
                    r="156"
                    fill="none"
                    stroke="rgba(224, 90, 71, 0.28)"
                    strokeWidth="12"
                    strokeDasharray="34 22"
                    strokeDashoffset={frame * 1.4}
                  />

                  {/* Colossal Pitch-Black Beating Heart with Crimson-Ember Fissures */}
                  <g transform={`translate(440 408) scale(${heartBeat})`}>
                    <path
                      d="M 0 -46 C -42 -118 -148 -102 -148 -16 C -148 56 -64 110 0 156 C 64 110 148 56 148 -16 C 148 -102 42 -118 0 -46 Z"
                      fill="url(#s4-black-heart)"
                      stroke="#E05A47"
                      strokeWidth="5"
                      strokeLinejoin="round"
                    />
                    {/* Glowing Jagged Fissures inside Black Heart */}
                    <path
                      d="M -26 -24 L -6 14 L -32 48 L 6 88"
                      fill="none"
                      stroke="#FF7058"
                      strokeWidth="4.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M 48 -42 L 24 0 L 56 32 L 18 70"
                      fill="none"
                      stroke="#E05A47"
                      strokeWidth="3.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </g>
                </g>

                {/* X-Ray Lens Bezel & Rotating Scanner Arc */}
                <circle
                  cx="440"
                  cy="400"
                  r={lensRadius}
                  fill="none"
                  stroke="#E05A47"
                  strokeWidth="8"
                />
                <circle
                  cx="440"
                  cy="400"
                  r={lensRadius + 14}
                  fill="none"
                  stroke="#FFE7A3"
                  strokeWidth="2.5"
                  strokeDasharray="18 14"
                  transform={`rotate(${ringSpin} 440 400)`}
                />
              </g>
            )}
          </svg>

          {/* Top Outer Badge */}
          <div
            style={{
              position: 'absolute',
              top: 16,
              left: '50%',
              translate: '-50% 0px',
              padding: '10px 32px',
              borderRadius: 999,
              backgroundColor: 'rgba(246, 241, 234, 0.94)',
              border: '2px solid #BA855E',
              color: '#14110F',
              fontFamily: BRAND_THEME.fonts.displayFont,
              fontSize: 27,
              fontWeight: 800,
              lineHeight: 1.5,
              boxShadow: '0 10px 30px rgba(0, 0, 0, 0.5)',
              whiteSpace: 'nowrap',
            }}
          >
            ✨ الظَّاهِرُ: ثَوْبٌ أَبْيَضُ نَقِيّ
          </div>

          {/* Bottom High-Contrast Alert Badge for Black Heart */}
          <div
            style={{
              position: 'absolute',
              bottom: 22,
              left: '50%',
              translate: '-50% 0px',
              padding: '12px 36px',
              borderRadius: 999,
              backgroundColor: 'rgba(138, 28, 24, 0.94)',
              border: '2px solid #FF8C75',
              color: '#FFF6ED',
              fontFamily: BRAND_THEME.fonts.displayFont,
              fontSize: 29,
              fontWeight: 800,
              lineHeight: 1.55,
              boxShadow: '0 14px 40px rgba(224, 90, 71, 0.55)',
              opacity: xraySpring,
              scale: `${0.85 + xraySpring * 0.15}`,
              whiteSpace: 'nowrap',
            }}
          >
            🖤 البَاطِنُ: قَلْبٌ أَسْوَدُ مُظْلِم
          </div>
        </div>
      </VisualStageCard>

      <BottomCaptionStage phrase={phrase} />
    </CameraRig>
  );
};
