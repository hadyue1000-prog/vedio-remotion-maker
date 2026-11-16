import React from 'react';
import {
  Compass,
  type LucideIcon,
  Scale,
  Sparkles,
  Sun,
} from 'lucide-react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { BRAND_THEME, MaskedReveal } from '../../../shared';
import { PhraseConfig, getVoiceRmsAtTime } from '../config';

const ICON_MAP: Record<PhraseConfig['iconName'], LucideIcon> = {
  sparkles: Sparkles,
  scale: Scale,
  compass: Compass,
  sun: Sun,
};

export interface AyahStageProps {
  phrase: PhraseConfig;
  topOffset?: number;
}

export const AyahStage: React.FC<AyahStageProps> = ({ phrase, topOffset = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const globalSec = phrase.sceneStartSec + frame / fps;
  const rms = getVoiceRmsAtTime(globalSec);

  const dividerSpring = spring({
    frame: Math.max(0, frame - 6),
    fps,
    config: BRAND_THEME.physics.defaultSpring,
  });

  const stageBreath = Math.sin(frame * 0.03) * 4;
  const ayahMedallionSpring = spring({
    frame: Math.max(
      0,
      Math.round((globalSec - phrase.medallionRevealSec) * fps)
    ),
    fps,
    config: { damping: 14, stiffness: 100, mass: 0.9 },
  });

  const ChipIcon = ICON_MAP[phrase.iconName];

  return (
    <div
      dir="rtl"
      lang="ar"
      style={{
        position: 'absolute',
        left: 56,
        right: 56,
        top: 660 + topOffset,
        bottom: 230,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 24,
        translate: `0px ${stageBreath}px`,
      }}
    >
      {/* Subtle Thematic Meaning Chip with Real Vector Icon */}
      <MaskedReveal delay={4} direction="down" distance={24} paddingY={16}>
        <div
          style={{
            padding: '8px 28px',
            borderRadius: 999,
            border: `1.5px solid ${phrase.accentColor}`,
            backgroundColor: 'rgba(20, 17, 15, 0.74)',
            color: phrase.accentColor,
            fontFamily: BRAND_THEME.fonts.displayFont,
            fontSize: 25,
            fontWeight: 700,
            lineHeight: 1.65,
            boxShadow: `0 10px 28px rgba(0, 0, 0, 0.45), 0 0 22px ${phrase.glowColor}`,
            display: 'inline-flex',
            alignItems: 'center',
            gap: 12,
          }}
        >
          <ChipIcon size={22} strokeWidth={2.2} color={phrase.accentColor} />
          <span>{phrase.title}</span>
        </div>
      </MaskedReveal>

      {/* Top Ornamental Gold Rule */}
      <div
        style={{
          width: 440,
          height: 2,
          background: `linear-gradient(90deg, rgba(186,133,94,0) 0%, ${phrase.accentColor} 50%, rgba(186,133,94,0) 100%)`,
          scale: `${dividerSpring} 1`,
          opacity: 0.85,
        }}
      />

      {/* Multi-line Word-by-Word Quranic Stage with Generous Tashkeel Padding */}
      <div
        dir="rtl"
        lang="ar"
        style={{
          width: '100%',
          padding: '28px 16px',
          borderRadius: 34,
          background:
            'radial-gradient(ellipse at center, rgba(20, 17, 15, 0.72) 0%, rgba(20, 17, 15, 0.35) 75%, rgba(20, 17, 15, 0) 100%)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 18,
        }}
      >
        {phrase.lines.map((line, lineIdx) => {
          const lineSpring = spring({
            frame: Math.max(0, frame - (8 + lineIdx * 7)),
            fps,
            config: { damping: 16, stiffness: 105, mass: 0.85 },
          });
          const lineY = interpolate(lineSpring, [0, 1], [28, 0], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          });

          const wordCount = line.length;
          const fontSize = wordCount >= 5 ? 58 : wordCount === 4 ? 62 : 66;

          return (
            <div
              key={lineIdx}
              dir="rtl"
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'center',
                alignItems: 'center',
                gap: wordCount >= 5 ? '10px 18px' : '12px 24px',
                paddingTop: 14,
                paddingBottom: 14,
                opacity: lineSpring,
                translate: `0px ${lineY}px`,
              }}
            >
              {line.map((w, wordIdx) => {
                const enter = interpolate(
                  globalSec,
                  [w.startSec - 0.04, w.startSec + 0.05],
                  [0, 1],
                  { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
                );
                const exit = interpolate(
                  globalSec,
                  [w.endSec - 0.03, w.endSec + 0.06],
                  [1, 0],
                  { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
                );
                const active = Math.min(enter, exit);
                const isAlreadySpoken = globalSec >= w.endSec;

                const wordScale = interpolate(active, [0, 1], [1, 1.09 + rms * 0.03], {
                  extrapolateLeft: 'clamp',
                  extrapolateRight: 'clamp',
                });

                const wordColor =
                  active > 0.35
                    ? '#FFE7A3'
                    : isAlreadySpoken
                      ? BRAND_THEME.colors.accentGold
                      : BRAND_THEME.colors.textPrimaryDark;

                const wordOpacity =
                  active > 0.35 ? 1 : isAlreadySpoken ? 0.94 : 0.84;

                return (
                  <span
                    key={`${lineIdx}-${wordIdx}`}
                    style={{
                      display: 'inline-block',
                      position: 'relative',
                      padding: wordCount >= 5 ? '8px 7px' : '8px 10px',
                      fontFamily: BRAND_THEME.fonts.headingFont,
                      fontSize,
                      fontWeight: 700,
                      lineHeight: 1.9,
                      color: wordColor,
                      opacity: wordOpacity,
                      scale: `${wordScale}`,
                      textShadow:
                        active > 0.25
                          ? `0 0 ${22 * active}px ${phrase.glowColor}, 0 6px 24px rgba(0, 0, 0, 0.95)`
                          : '0 4px 18px rgba(0, 0, 0, 0.92)',
                    }}
                  >
                    {active > 0.04 && (
                      <span
                        style={{
                          position: 'absolute',
                          inset: '4px -6px',
                          borderRadius: 18,
                          backgroundColor: `rgba(186, 133, 94, ${0.2 * active})`,
                          border: `1px solid rgba(230, 201, 168, ${0.38 * active})`,
                          pointerEvents: 'none',
                        }}
                      />
                    )}
                    <span style={{ position: 'relative', zIndex: 1 }}>{w.word}</span>
                  </span>
                );
              })}

              {/* End-of-Ayah Ornate Medallion on the final line */}
              {lineIdx === phrase.lines.length - 1 && (
                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontFamily: BRAND_THEME.fonts.headingFont,
                    fontSize: 56,
                    fontWeight: 700,
                    color: BRAND_THEME.colors.accentGold,
                    opacity: ayahMedallionSpring,
                    scale: `${interpolate(ayahMedallionSpring, [0, 1], [0.7, 1], {
                      extrapolateLeft: 'clamp',
                      extrapolateRight: 'clamp',
                    })}`,
                    textShadow: `0 0 24px ${phrase.glowColor}, 0 4px 16px rgba(0, 0, 0, 0.95)`,
                    padding: '0 6px',
                  }}
                >
                  ۝{phrase.ayahNumber}
                </span>
              )}
            </div>
          );
        })}
      </div>

      {/* Bottom Ornamental Gold Rule */}
      <div
        style={{
          width: 340,
          height: 2,
          background: `linear-gradient(90deg, rgba(186,133,94,0) 0%, ${phrase.accentColor} 50%, rgba(186,133,94,0) 100%)`,
          scale: `${dividerSpring} 1`,
          opacity: 0.72,
        }}
      />
    </div>
  );
};
