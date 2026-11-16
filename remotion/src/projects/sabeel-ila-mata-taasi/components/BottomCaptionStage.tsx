import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { BRAND_THEME } from '../../../shared';
import { PhraseConfig, getVoiceRmsAtTime } from '../config';

export interface BottomCaptionStageProps {
  phrase: PhraseConfig;
}

export const BottomCaptionStage: React.FC<BottomCaptionStageProps> = ({ phrase }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const globalSec = phrase.sceneStartSec + frame / fps;
  const rms = getVoiceRmsAtTime(globalSec);

  const dockSpring = spring({
    frame: Math.max(0, frame - 2),
    fps,
    config: BRAND_THEME.physics.defaultSpring,
  });

  const dockY = interpolate(dockSpring, [0, 1], [28, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div
      dir="rtl"
      lang="ar"
      style={{
        position: 'absolute',
        top: 1232,
        bottom: 178,
        left: 48,
        right: 48,
        borderRadius: 34,
        background:
          'linear-gradient(165deg, rgba(31, 26, 22, 0.92) 0%, rgba(16, 13, 11, 0.96) 100%)',
        border: '1.5px solid rgba(230, 201, 168, 0.34)',
        boxShadow:
          '0 24px 60px rgba(0, 0, 0, 0.75), inset 0 1px 0 rgba(230, 201, 168, 0.16)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '20px 26px',
        gap: 12,
        opacity: interpolate(dockSpring, [0, 0.35, 1], [0, 0.85, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        }),
        translate: `0px ${dockY}px`,
        boxSizing: 'border-box',
      }}
    >
      {/* Subtle Top Ornamental Gold Hairline */}
      <div
        style={{
          width: 340,
          height: 2,
          borderRadius: 99,
          background: `linear-gradient(90deg, rgba(186,133,94,0) 0%, ${phrase.accentColor} 50%, rgba(186,133,94,0) 100%)`,
          opacity: 0.78,
          marginBottom: 4,
        }}
      />

      {phrase.lines.map((line, lineIdx) => {
        const lineSpring = spring({
          frame: Math.max(0, frame - (4 + lineIdx * 6)),
          fps,
          config: { damping: 16, stiffness: 110, mass: 0.85 },
        });
        const lineY = interpolate(lineSpring, [0, 1], [20, 0], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        });

        const fontSize = line.length >= 5 ? 52 : 60;

        return (
          <div
            key={lineIdx}
            dir="rtl"
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'center',
              alignItems: 'center',
              gap: line.length >= 5 ? '8px 16px' : '10px 22px',
              paddingTop: 10,
              paddingBottom: 10,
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

              const wordScale = interpolate(active, [0, 1], [1, 1.11 + rms * 0.04], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
              });

              const wordColor =
                active > 0.35
                  ? '#FFE7A3'
                  : isAlreadySpoken
                    ? BRAND_THEME.colors.accentGold
                    : BRAND_THEME.colors.textPrimaryDark;

              const wordOpacity = active > 0.35 ? 1 : isAlreadySpoken ? 0.94 : 0.82;

              return (
                <span
                  key={`${lineIdx}-${wordIdx}`}
                  style={{
                    display: 'inline-block',
                    position: 'relative',
                    padding: '4px 10px',
                    fontFamily: BRAND_THEME.fonts.headingFont,
                    fontSize,
                    fontWeight: 700,
                    lineHeight: 1.85,
                    color: wordColor,
                    opacity: wordOpacity,
                    scale: `${wordScale}`,
                    textShadow:
                      active > 0.25
                        ? `0 0 ${24 * active}px ${phrase.glowColor}, 0 6px 24px rgba(0, 0, 0, 0.96)`
                        : '0 4px 16px rgba(0, 0, 0, 0.92)',
                  }}
                >
                  {active > 0.04 && (
                    <span
                      style={{
                        position: 'absolute',
                        inset: '6px -6px',
                        borderRadius: 16,
                        backgroundColor: `rgba(186, 133, 94, ${0.24 * active})`,
                        border: `1.5px solid rgba(255, 231, 163, ${0.52 * active})`,
                        boxShadow: `0 0 20px rgba(230, 201, 168, ${0.22 * active})`,
                        pointerEvents: 'none',
                      }}
                    />
                  )}
                  <span style={{ position: 'relative', zIndex: 1 }}>{w.word}</span>
                </span>
              );
            })}
          </div>
        );
      })}
    </div>
  );
};
