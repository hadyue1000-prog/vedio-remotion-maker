import React, { useId } from 'react';
import { SEG, clamp } from './rig/kinematics';
import type { HeadwearStyle, Vec2 } from './rig/types';
import type { VocalMoodLighting } from './brandTheme';

/**
 * Sabeel Studio v10.2 — Official Faceless Expressive Character Emotion System
 *
 * 100% ZERO On-Screen Text · 100% ZERO Facial Features · 100% ZERO Sci-Fi HUDs!
 * Designed in Sabeel's cohesive Matte Painterly Gouache / Flat Minimal Luminous language
 * so characters communicate Anger, Indignation, Sadness, Weeping, Awe, Surprise,
 * Joy, Doubt, Earnestness, Stress, and Serenity unmistakably on mobile 9:16 screens.
 */
export type CharacterEmotionKind =
  | 'anger'
  | 'indignation'
  | 'sadness'
  | 'weeping'
  | 'awe'
  | 'surprise'
  | 'joy'
  | 'doubt'
  | 'earnest'
  | 'stress'
  | 'serenity';

export interface CharacterEmotionMeta {
  id: CharacterEmotionKind;
  nameAr: string;
  descriptionAr: string;
  defaultGazeTint: string;
  defaultGazeIntensity: number;
  suggestedTremor: number;
  recommendedMoods: readonly VocalMoodLighting[];
}

export const OFFICIAL_CHARACTER_EMOTIONS: Record<CharacterEmotionKind, CharacterEmotionMeta> = {
  anger: {
    id: 'anger',
    nameAr: 'الغضب المتفجّر',
    descriptionAr: 'بخار قرمزي متصاعد مع شرارات توتر حادة ورمز انفعال هندسي بلا ملامح.',
    defaultGazeTint: '#FF5247',
    defaultGazeIntensity: 0.48,
    suggestedTremor: 0.85,
    recommendedMoods: ['comedic', 'awe'],
  },
  indignation: {
    id: 'indignation',
    nameAr: 'الغَيرة الإيمانية والاستنكار النبيل',
    descriptionAr: 'وهج عقيق-عنبر وقور وأقواس رفض حاسمة تعبّر عن الإنكار الشريف للمعصية دون تهريج.',
    defaultGazeTint: '#F27449',
    defaultGazeIntensity: 0.42,
    suggestedTremor: 0.35,
    recommendedMoods: ['awe', 'neutral'],
  },
  sadness: {
    id: 'sadness',
    nameAr: 'الحزن والأسى والانكسار',
    descriptionAr: 'غيمة رمادية-نيلية هادئة فوق الرأس مع قطرات مطر ودموع بلورية وهالة زرقاء منخفضة.',
    defaultGazeTint: '#7CA8E4',
    defaultGazeIntensity: 0.36,
    suggestedTremor: 0.14,
    recommendedMoods: ['sorrow'],
  },
  weeping: {
    id: 'weeping',
    nameAr: 'البكاء والخشية والتأثر العميق',
    descriptionAr: 'هالة ندى فضية-زرقاء دافئة ودموع لؤلؤية متساقطة ببطء مع ارتجاف خشية وتأثر صادق.',
    defaultGazeTint: '#A6C8F4',
    defaultGazeIntensity: 0.4,
    suggestedTremor: 0.28,
    recommendedMoods: ['sorrow', 'awe', 'serenity'],
  },
  awe: {
    id: 'awe',
    nameAr: 'الخشوع والتوحيد والرهبة الإيمانية',
    descriptionAr: 'أشعة نور سماوية صاعدة وحلقات خشوع ذهبية-عاجية تليق بلحظات التوحيد والدعاء.',
    defaultGazeTint: '#FFE39D',
    defaultGazeIntensity: 0.5,
    suggestedTremor: 0.08,
    recommendedMoods: ['awe', 'hope', 'serenity'],
  },
  surprise: {
    id: 'surprise',
    nameAr: 'الدهشة والصدمة والانبهار',
    descriptionAr: 'شرارات دهشة عنبرية-عاجية وحلقة نبض متّسعة للحظات الذهول والمفاجأة.',
    defaultGazeTint: '#FFE296',
    defaultGazeIntensity: 0.44,
    suggestedTremor: 0.3,
    recommendedMoods: ['comedic', 'awe', 'hope'],
  },
  joy: {
    id: 'joy',
    nameAr: 'الفرح والمودة والانشراح',
    descriptionAr: 'قلوب وردية-ذهبية صاعدة ونجوم بريق دافئة للحظات الألفة والسرور.',
    defaultGazeTint: '#FFDFA0',
    defaultGazeIntensity: 0.42,
    suggestedTremor: 0,
    recommendedMoods: ['comedic', 'hope', 'serenity'],
  },
  doubt: {
    id: 'doubt',
    nameAr: 'الشك والتعجّب والتردّد',
    descriptionAr: 'غيمة تفكير جواش خالية من الحروف مع تموجات تساؤل عضوية صامتة.',
    defaultGazeTint: '#F2D29A',
    defaultGazeIntensity: 0.32,
    suggestedTremor: 0.05,
    recommendedMoods: ['comedic', 'neutral'],
  },
  earnest: {
    id: 'earnest',
    nameAr: 'الصدق والحماس واليقين',
    descriptionAr: 'خطوط إشراق ذهبية متماسكة وهالة صدق دافئة عند التوكيد والثبات.',
    defaultGazeTint: '#FFE6A2',
    defaultGazeIntensity: 0.44,
    suggestedTremor: 0.06,
    recommendedMoods: ['hope', 'comedic', 'serenity'],
  },
  stress: {
    id: 'stress',
    nameAr: 'التوتر والإرهاق والضغط',
    descriptionAr: 'حلقات إرهاق دائرة فوق الرأس وقطرة عرق بلورية للحظات الضيق والإنهاك.',
    defaultGazeTint: '#94B2D8',
    defaultGazeIntensity: 0.3,
    suggestedTremor: 0.32,
    recommendedMoods: ['comedic', 'sorrow'],
  },
  serenity: {
    id: 'serenity',
    nameAr: 'السكينة والطمأنينة والرضا',
    descriptionAr: 'تموّجات هلالية فيروزية-ذهبية ناعمة وبتلات ضوء هادئة للرضا وانشراح الصدر.',
    defaultGazeTint: '#D8F2E6',
    defaultGazeIntensity: 0.36,
    suggestedTremor: 0,
    recommendedMoods: ['serenity', 'hope'],
  },
};

export interface EmotionLightingBoost {
  gazeBounceColor: string;
  gazeBounceIntensity: number;
  tremorBoost: number;
}

/**
 * Computes harmonious face-plane light bounce & subtle emotional tremor from an active emotion.
 */
export function resolveEmotionLightingBoost(
  emotion: CharacterEmotionKind,
  intensity: number
): EmotionLightingBoost {
  const p = clamp(intensity, 0, 1);
  const meta = OFFICIAL_CHARACTER_EMOTIONS[emotion];
  return {
    gazeBounceColor: meta.defaultGazeTint,
    gazeBounceIntensity: Number((meta.defaultGazeIntensity * p).toFixed(3)),
    tremorBoost: Number((meta.suggestedTremor * p).toFixed(3)),
  };
}

/**
 * Computes the canonical non-overlapping anchor neatly ABOVE a character's head crown,
 * accounting for character scale and headwear height (`taqiyah` / `ghutra`).
 */
export function computeEmotionCrownAnchor(
  head: Vec2,
  scale: number,
  headwear: HeadwearStyle = 'none',
  offsetX = 0,
  offsetY = 0
): Vec2 {
  const headwearClearance = headwear === 'ghutra' ? 14 : headwear === 'taqiyah' ? 8 : 0;
  const liftLocal = SEG.headR * 1.38 + headwearClearance;
  return {
    x: head.x + offsetX,
    y: head.y - liftLocal * scale + offsetY,
  };
}

export interface CharacterEmotionAuraProps {
  /** Stage X coordinate (typically aligned above head crown via `computeEmotionCrownAnchor`) */
  x: number;
  /** Stage Y coordinate (strictly ABOVE head crown — zero face/headwear collision!) */
  y: number;
  emotion: CharacterEmotionKind;
  /** Emotional visibility & energy `0..1` */
  intensity: number;
  /** Scene-local or global seconds for smooth deterministic motion */
  timeSec: number;
  /** Uniform visual scale (`1.0` matches hero `scale ≈ 2.0`) */
  scale?: number;
  /** Optional directional lean (`1` right / `-1` left) for asymmetric steam/rays */
  facing?: 1 | -1;
}

function uidClean(raw: string): string {
  return raw.replace(/[^a-zA-Z0-9]/g, '');
}

/**
 * Official Sabeel Studio v10.2 Matte-Gouache Faceless Emotion Aura
 * Renders purely symbolic, non-verbal, culturally dignified expressive emotion cues above characters.
 */
export const CharacterEmotionAura: React.FC<CharacterEmotionAuraProps> = ({
  x,
  y,
  emotion,
  intensity,
  timeSec,
  scale = 1,
  facing = 1,
}) => {
  const uid = uidClean(useId());
  const p = clamp(intensity, 0, 1);
  if (p <= 0.02) return null;

  return (
    <g
      transform={`translate(${x.toFixed(1)}, ${y.toFixed(1)}) scale(${scale.toFixed(3)})`}
      opacity={p}
      pointerEvents="none"
    >
      {/* 1. ANGER: Billowing coral-crimson steam puffs + sharp kinetic frustration bursts + 4-corner tension mark */}
      {emotion === 'anger' && (
        <g>
          <defs>
            <radialGradient id={`em-ang-${uid}`} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FF5247" stopOpacity={0.5} />
              <stop offset="55%" stopColor="#C82824" stopOpacity={0.22} />
              <stop offset="100%" stopColor="#C82824" stopOpacity={0} />
            </radialGradient>
          </defs>
          <circle cx={0} cy={-20} r={114} fill={`url(#em-ang-${uid})`} />

          {[-1, 1].map((side) =>
            [0, 1, 2].map((idx) => {
              const life = (timeSec * 1.45 + idx * 0.33 + (side === 1 ? 0.16 : 0)) % 1;
              const px = side * (44 + life * 46) + Math.sin(timeSec * 12 + idx) * 4;
              const py = -16 - life * 90;
              const r = 10.5 + life * 15.5;
              return (
                <g key={`${side}-${idx}`} opacity={(1 - life) * 0.88}>
                  <circle cx={px} cy={py} r={r} fill="#F2E2D4" />
                  <circle cx={px + side * 6.5} cy={py - 4} r={r * 0.72} fill="#FF9E8A" opacity={0.55} />
                </g>
              );
            })
          )}

          {[-56, -24, 24, 56].map((deg, i) => {
            const rad = ((deg - 90) * Math.PI) / 180;
            const jolt = Math.sin(timeSec * 24 + i * 1.8) * 5;
            const r1 = 52 + jolt;
            const r2 = 90 + jolt;
            return (
              <line
                key={i}
                x1={Math.cos(rad) * r1}
                y1={-26 + Math.sin(rad) * r1}
                x2={Math.cos(rad) * r2}
                y2={-26 + Math.sin(rad) * r2}
                stroke={i % 2 === 0 ? '#FF5A4E' : '#FFB86B'}
                strokeWidth={5}
                strokeLinecap="round"
              />
            );
          })}

          {/* Pure geometric 4-corner tension glyph tucked neatly above temple */}
          <g
            transform={`translate(${(facing * 46).toFixed(1)}, -66) scale(${(0.92 + Math.sin(timeSec * 18) * 0.14).toFixed(3)})`}
            stroke="#FF5E52"
            strokeWidth={4.2}
            fill="none"
            strokeLinecap="round"
          >
            <path d="M -12 -4 Q -4 -4 -4 -12" />
            <path d="M 12 -4 Q 4 -4 4 -12" />
            <path d="M -12 4 Q -4 4 -4 12" />
            <path d="M 12 4 Q 4 4 4 12" />
          </g>
        </g>
      )}

      {/* 2. INDIGNATION (الغَيرة الإيمانية والاستنكار النبيل): Dignified blazing amber-crimson rejection arcs & noble heat sparks */}
      {emotion === 'indignation' && (
        <g>
          <defs>
            <radialGradient id={`em-ind-${uid}`} cx="50%" cy="55%" r="50%">
              <stop offset="0%" stopColor="#FF824A" stopOpacity={0.44} />
              <stop offset="56%" stopColor="#B83B28" stopOpacity={0.18} />
              <stop offset="100%" stopColor="#B83B28" stopOpacity={0} />
            </radialGradient>
          </defs>
          <circle cx={0} cy={-24} r={108} fill={`url(#em-ind-${uid})`} />

          {/* Three sharp calligraphic crescent-flame rejection flares rising above crown */}
          {[
            { deg: -38, len: 56, col: '#F26B43', ph: 0.0 },
            { deg: 0, len: 68, col: '#FFB463', ph: 1.1 },
            { deg: 38, len: 56, col: '#E8573B', ph: 2.2 },
          ].map((arc, i) => {
            const pulse = 0.86 + 0.18 * Math.sin(timeSec * 13 + arc.ph);
            const h = arc.len * pulse;
            return (
              <g key={i} transform={`translate(0, -34) rotate(${arc.deg})`}>
                <path
                  d={`M -6 -22 Q 0 ${(-22 - h * 0.52).toFixed(1)} 0 ${(-22 - h).toFixed(1)} Q 5 ${(-22 - h * 0.45).toFixed(1)} 6 -22 Z`}
                  fill={arc.col}
                  opacity={0.9}
                />
              </g>
            );
          })}

          {/* Crisp rising ember diamond motes (dignified intensity, zero comedy slapstick) */}
          {[
            { ox: -54, sp: 1.2, ph: 0.15, sz: 5.5 },
            { ox: 48, sp: 1.35, ph: 0.62, sz: 5 },
            { ox: -18, sp: 1.1, ph: 0.85, sz: 4.5 },
            { ox: 22, sp: 1.4, ph: 0.35, sz: 6 },
          ].map((m, i) => {
            const life = (timeSec * m.sp + m.ph) % 1;
            const mx = m.ox + Math.sin(timeSec * 6 + i * 1.7) * 5;
            const my = -24 - life * 82;
            const r = m.sz * (1 - life * 0.45);
            return (
              <path
                key={i}
                d={`M ${mx} ${my - r} L ${mx + r * 0.7} ${my} L ${mx} ${my + r} L ${mx - r * 0.7} ${my} Z`}
                fill={i % 2 === 0 ? '#FFD48C' : '#FF7652'}
                opacity={(1 - life) * 0.92}
              />
            );
          })}
        </g>
      )}

      {/* 3. SADNESS (الحزن والأسى): Matte-gouache indigo cloud hovering above crown + gentle falling rain/tear drops */}
      {emotion === 'sadness' && (
        <g>
          <defs>
            <radialGradient id={`em-sad-${uid}`} cx="50%" cy="46%" r="54%">
              <stop offset="0%" stopColor="#6D97CE" stopOpacity={0.38} />
              <stop offset="65%" stopColor="#2B456B" stopOpacity={0.14} />
              <stop offset="100%" stopColor="#1B2E4B" stopOpacity={0} />
            </radialGradient>
            <linearGradient id={`em-sad-cl-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#89A9CE" />
              <stop offset="60%" stopColor="#527097" />
              <stop offset="100%" stopColor="#354B6B" />
            </linearGradient>
          </defs>
          <circle cx={0} cy={-44} r={104} fill={`url(#em-sad-${uid})`} />

          {/* Gently drifting heavy gouache rain cloud above crown */}
          {(() => {
            const driftY = Math.sin(timeSec * 2.1) * 3.8;
            return (
              <g transform={`translate(0, ${(-68 + driftY).toFixed(1)})`}>
                <path
                  d="M -44 10 C -58 10, -62 -10, -44 -14 C -44 -32, -20 -40, -4 -28 C 12 -42, 40 -34, 38 -14 C 58 -10, 56 12, 40 12 L -44 10 Z"
                  fill={`url(#em-sad-cl-${uid})`}
                  opacity={0.93}
                />
                {/* Soft cool highlight crest */}
                <path
                  d="M -32 -14 C -24 -26, -6 -28, 2 -20 C 14 -28, 30 -24, 30 -12"
                  fill="none"
                  stroke="#C4DCF6"
                  strokeWidth={2.2}
                  strokeLinecap="round"
                  opacity={0.48}
                />
              </g>
            );
          })()}

          {/* Three staggered crystalline raindrops descending cleanly beneath the cloud */}
          {[
            { ox: -26, ph: 0.0, sp: 0.92, s: 0.9 },
            { ox: 0, ph: 0.36, sp: 1.05, s: 1.05 },
            { ox: 26, ph: 0.68, sp: 0.88, s: 0.88 },
          ].map((d, i) => {
            const u = (timeSec * d.sp + d.ph) % 1;
            const dy = -48 + u * 64;
            const alpha = u < 0.14 ? u / 0.14 : u > 0.78 ? (1 - u) / 0.22 : 1;
            return (
              <g
                key={i}
                transform={`translate(${d.ox}, ${dy.toFixed(1)}) scale(${d.s})`}
                opacity={alpha * 0.9}
              >
                <path
                  d="M 0 -10 C 3.2 -3.5, 6.5 1.2, 6.5 5.4 C 6.5 9.2, 3.6 12, 0 12 C -3.6 12, -6.5 9.2, -6.5 5.4 C -6.5 1.2, -3.2 -3.5, 0 -10 Z"
                  fill="#A8CEF6"
                  stroke="#EAF4FF"
                  strokeWidth={1.1}
                />
              </g>
            );
          })}
        </g>
      )}

      {/* 4. WEEPING (البكاء والخشية والتأثر العميق): Luminous pearl-indigo tear mist & shimmering slow tear droplets */}
      {emotion === 'weeping' && (
        <g>
          <defs>
            <radialGradient id={`em-wep-${uid}`} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#B8D8FA" stopOpacity={0.42} />
              <stop offset="58%" stopColor="#6E94C4" stopOpacity={0.16} />
              <stop offset="100%" stopColor="#3B5B85" stopOpacity={0} />
            </radialGradient>
          </defs>
          <circle cx={0} cy={-26} r={106} fill={`url(#em-wep-${uid})`} />

          {/* Soft concentric trembling awe/weeping mist arcs */}
          {[0, 1].map((idx) => {
            const phase = (timeSec * 0.75 + idx * 0.5) % 1;
            const rx = 44 + phase * 36;
            const ry = 20 + phase * 18;
            return (
              <path
                key={idx}
                d={`M ${(-rx).toFixed(1)} ${(-30).toFixed(1)} Q 0 ${(-30 - ry * 1.45).toFixed(1)} ${rx.toFixed(1)} ${(-30).toFixed(1)}`}
                fill="none"
                stroke="#D4E8FF"
                strokeWidth={2.4}
                strokeLinecap="round"
                opacity={(1 - phase) * 0.58}
              />
            );
          })}

          {/* Shimmering luminous pearl tear beads drifting softly downward beside the head */}
          {[
            { ox: facing * 34, ph: 0.0, sp: 0.78, s: 1.0 },
            { ox: facing * 48, ph: 0.45, sp: 0.68, s: 0.76 },
            { ox: -facing * 32, ph: 0.72, sp: 0.72, s: 0.84 },
          ].map((d, i) => {
            const u = (timeSec * d.sp + d.ph) % 1;
            const dy = -12 + u * 66;
            const alpha = u < 0.15 ? u / 0.15 : u > 0.75 ? (1 - u) / 0.25 : 1;
            return (
              <g
                key={i}
                transform={`translate(${d.ox.toFixed(1)}, ${dy.toFixed(1)}) scale(${d.s})`}
                opacity={alpha * 0.94}
              >
                <path
                  d="M 0 -11 C 3.5 -3.5, 7 1.5, 7 6 C 7 10, 3.9 13, 0 13 C -3.9 13, -7 10, -7 6 C -7 1.5, -3.5 -3.5, 0 -11 Z"
                  fill="#CFE6FF"
                  stroke="#FFFFFF"
                  strokeWidth={1.3}
                />
                <circle cx={-2} cy={4} r={1.8} fill="#FFFFFF" opacity={0.85} />
              </g>
            );
          })}
        </g>
      )}

      {/* 5. AWE (الخشوع والتوحيد والرهبة الإيمانية): Radiant ascending golden-ivory heavenly rays & light stars */}
      {emotion === 'awe' && (
        <g>
          <defs>
            <radialGradient id={`em-awe-${uid}`} cx="50%" cy="56%" r="54%">
              <stop offset="0%" stopColor="#FFF4D0" stopOpacity={0.54} />
              <stop offset="52%" stopColor="#F0C16B" stopOpacity={0.22} />
              <stop offset="100%" stopColor="#D99F45" stopOpacity={0} />
            </radialGradient>
          </defs>
          <circle cx={0} cy={-32} r={116} fill={`url(#em-awe-${uid})`} />

          {/* Soft golden reverent halo ring */}
          <ellipse
            cx={0}
            cy={-42}
            rx={56 + Math.sin(timeSec * 3.0) * 4}
            ry={14}
            fill="none"
            stroke="#FFE6A8"
            strokeWidth={2.4}
            opacity={0.76}
          />

          {/* Five heavenly upward-fanning golden light beams */}
          {[-46, -23, 0, 23, 46].map((deg, i) => {
            const rad = ((deg - 90) * Math.PI) / 180;
            const pulse = 0.82 + 0.18 * Math.sin(timeSec * 4.2 + i * 0.8);
            const r1 = 42;
            const r2 = (deg === 0 ? 102 : Math.abs(deg) === 23 ? 88 : 74) * pulse;
            return (
              <line
                key={i}
                x1={Math.cos(rad) * r1}
                y1={-28 + Math.sin(rad) * r1}
                x2={Math.cos(rad) * r2}
                y2={-28 + Math.sin(rad) * r2}
                stroke={i === 2 ? '#FFF7DB' : '#F6CE7B'}
                strokeWidth={i === 2 ? 4.4 : 3.2}
                strokeLinecap="round"
                opacity={0.84}
              />
            );
          })}

          {/* Ascending 4-point celestial light sparks */}
          {[
            { ox: -48, oy: -48, r: 9.5, ph: 0.2 },
            { ox: 46, oy: -56, r: 10.5, ph: 1.8 },
            { ox: 0, oy: -98, r: 11.5, ph: 3.1 },
          ].map((st, i) => {
            const life = (timeSec * 0.6 + i * 0.34) % 1;
            const sy = st.oy - life * 26;
            const tw = 0.65 + 0.35 * Math.sin(timeSec * 5.8 + st.ph);
            const r = st.r * tw;
            return (
              <path
                key={i}
                d={`M ${st.ox} ${sy - r} Q ${st.ox} ${sy} ${st.ox + r} ${sy} Q ${st.ox} ${sy} ${st.ox} ${sy + r} Q ${st.ox} ${sy} ${st.ox - r} ${sy} Q ${st.ox} ${sy} ${st.ox} ${sy - r} Z`}
                fill="#FFF8DF"
                opacity={(1 - life * 0.55) * 0.92}
              />
            );
          })}
        </g>
      )}

      {/* 6. SURPRISE / SHOCK: Crisp popping amber-ivory shock rays + pulsing arc */}
      {emotion === 'surprise' && (
        <g>
          <defs>
            <radialGradient id={`em-sur-${uid}`} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FFE6A2" stopOpacity={0.38} />
              <stop offset="100%" stopColor="#FF966E" stopOpacity={0} />
            </radialGradient>
          </defs>
          <circle cx={0} cy={-26} r={96} fill={`url(#em-sur-${uid})`} />
          {[-72, -38, 0, 38, 72].map((deg, i) => {
            const rad = ((deg - 90) * Math.PI) / 180;
            const pop = 0.78 + 0.26 * Math.sin(timeSec * 14 + i);
            const r1 = 50;
            const r2 = 50 + 38 * pop;
            return (
              <line
                key={i}
                x1={Math.cos(rad) * r1}
                y1={-28 + Math.sin(rad) * r1}
                x2={Math.cos(rad) * r2}
                y2={-28 + Math.sin(rad) * r2}
                stroke={i % 2 === 0 ? '#FFE296' : '#FF866B'}
                strokeWidth={5}
                strokeLinecap="round"
              />
            );
          })}
          {(() => {
            const ringU = (timeSec * 1.4) % 1;
            const rr = 48 + ringU * 38;
            return (
              <path
                d={`M ${(-rr * 0.82).toFixed(1)} ${(-38).toFixed(1)} Q 0 ${(-38 - rr * 0.75).toFixed(1)} ${(rr * 0.82).toFixed(1)} ${(-38).toFixed(1)}`}
                fill="none"
                stroke="#FFF0C2"
                strokeWidth={2.6}
                strokeLinecap="round"
                opacity={(1 - ringU) * 0.68}
              />
            );
          })()}
        </g>
      )}

      {/* 7. JOY / AFFECTION: Rising sculpted warm rosy-gold hearts & 4-point golden light stars */}
      {emotion === 'joy' && (
        <g>
          <defs>
            <radialGradient id={`em-joy-${uid}`} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FFDFA0" stopOpacity={0.44} />
              <stop offset="100%" stopColor="#FF96A0" stopOpacity={0} />
            </radialGradient>
          </defs>
          <circle cx={0} cy={-16} r={96} fill={`url(#em-joy-${uid})`} />
          {[
            { ox: -48, oy: -42, s: 0.9, ph: 0.2, col: '#F07882' },
            { ox: 42, oy: -58, s: 0.72, ph: 1.5, col: '#F4C674' },
            { ox: 4, oy: -82, s: 1.05, ph: 2.6, col: '#E86270' },
          ].map((h, i) => {
            const floatY = -((timeSec * 28 + i * 24) % 44);
            const bobX = Math.sin(timeSec * 3.8 + h.ph) * 7;
            const pulse = 0.92 + Math.sin(timeSec * 6.5 + h.ph) * 0.12;
            return (
              <path
                key={i}
                transform={`translate(${(h.ox + bobX).toFixed(1)}, ${(h.oy + floatY).toFixed(1)}) scale(${(h.s * pulse).toFixed(3)})`}
                d="M 0 -5 C -4 -14, -15 -14, -15 -4 C -15 4, 0 14, 0 14 C 0 14, 15 4, 15 -4 C 15 -14, 4 -14, 0 -5 Z"
                fill={h.col}
                opacity={0.92}
              />
            );
          })}
          {[
            { sx: -68, sy: -8, r: 10, ph: 0.5 },
            { sx: 66, sy: -22, r: 12, ph: 2.1 },
            { sx: -16, sy: -102, r: 9, ph: 3.4 },
          ].map((st, i) => {
            const tw = 0.65 + 0.35 * Math.sin(timeSec * 7.2 + st.ph);
            const r = st.r * tw;
            return (
              <path
                key={i}
                d={`M ${st.sx} ${st.sy - r} Q ${st.sx} ${st.sy} ${st.sx + r} ${st.sy} Q ${st.sx} ${st.sy} ${st.sx} ${st.sy + r} Q ${st.sx} ${st.sy} ${st.sx - r} ${st.sy} Q ${st.sx} ${st.sy} ${st.sx} ${st.sy - r} Z`}
                fill="#FFF1C2"
                opacity={0.9}
              />
            );
          })}
        </g>
      )}

      {/* 8. DOUBT / CURIOUS PUZZLEMENT: Pure non-verbal matte-gouache thought cloud (ZERO text/punctuation!) */}
      {emotion === 'doubt' && (
        <g>
          {(() => {
            const bobY = Math.sin(timeSec * 4.8) * 5;
            const tilt = Math.sin(timeSec * 6.5) * 12;
            return (
              <g transform={`translate(0, ${bobY.toFixed(1)})`}>
                <circle cx={-12 * facing} cy={14} r={4.5} fill="#F7EAD6" opacity={0.82} />
                <circle cx={-4 * facing} cy={0} r={7} fill="#F7EAD6" opacity={0.88} />
                <path
                  d="M -32 -16 C -46 -16, -50 -36, -34 -42 C -36 -60, -12 -68, 2 -56 C 18 -68, 42 -58, 38 -40 C 52 -34, 48 -14, 32 -14 C 26 -2, -26 -2, -32 -16 Z"
                  fill="#FBF1E1"
                  stroke="#DFB574"
                  strokeWidth={2.6}
                  opacity={0.95}
                />
                {/* Three rhythmic pulsing contemplation dots & organic curiosity waves (zero "?" character!) */}
                <g transform={`translate(0, -35) rotate(${(tilt * 0.45).toFixed(1)})`}>
                  {[-16, 0, 16].map((dx, idx) => {
                    const dy = Math.sin(timeSec * 6.4 - idx * 0.9) * 3.2;
                    return <circle key={idx} cx={dx} cy={dy} r={4.2} fill="#C98842" opacity={0.9} />;
                  })}
                </g>
              </g>
            );
          })()}
        </g>
      )}

      {/* 9. EARNEST / SINCERE RESOLVE: Warm radiating sunburst lines & sincere golden aura */}
      {emotion === 'earnest' && (
        <g>
          <defs>
            <radialGradient id={`em-ear-${uid}`} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FFE6A2" stopOpacity={0.45} />
              <stop offset="100%" stopColor="#FFE6A2" stopOpacity={0} />
            </radialGradient>
          </defs>
          <circle cx={0} cy={-26} r={104} fill={`url(#em-ear-${uid})`} />
          {[-68, -42, -16, 16, 42, 68].map((deg, i) => {
            const rad = ((deg - 90) * Math.PI) / 180;
            const pulse = 0.8 + 0.25 * Math.sin(timeSec * 9.5 + i * 0.9);
            const r1 = 54;
            const r2 = 54 + 34 * pulse;
            return (
              <line
                key={i}
                x1={Math.cos(rad) * r1}
                y1={-22 + Math.sin(rad) * r1}
                x2={Math.cos(rad) * r2}
                y2={-22 + Math.sin(rad) * r2}
                stroke="#FFE39B"
                strokeWidth={4.2}
                strokeLinecap="round"
                opacity={0.86}
              />
            );
          })}
        </g>
      )}

      {/* 10. STRESS / EXHAUSTED PRESSURE: Swirling weary loops & falling crystalline sweat bead */}
      {emotion === 'stress' && (
        <g>
          <ellipse
            cx={0}
            cy={-66}
            rx={44}
            ry={11}
            fill="none"
            stroke="#94B2D8"
            strokeWidth={3}
            strokeDasharray="18 10"
            transform={`rotate(${(Math.sin(timeSec * 3.5) * 9).toFixed(1)} 0 -66)`}
            opacity={0.78}
          />
          <ellipse
            cx={0}
            cy={-82}
            rx={30}
            ry={8}
            fill="none"
            stroke="#E8BE7D"
            strokeWidth={2.4}
            strokeDasharray="14 9"
            transform={`rotate(${(-Math.sin(timeSec * 4.2) * 10).toFixed(1)} 0 -82)`}
            opacity={0.72}
          />
          {(() => {
            const dropU = (timeSec * 1.05) % 1;
            const sy = -34 + dropU * 48;
            return (
              <path
                transform={`translate(${(facing * 46).toFixed(1)}, ${sy.toFixed(1)}) scale(${(0.85 + dropU * 0.15).toFixed(2)})`}
                d="M 0 -13 C 4 -5, 9 1, 9 7 C 9 12, 5 16, 0 16 C -5 16, -9 12, -9 7 C -9 1, -4 -5, 0 -13 Z"
                fill="#B8DEF8"
                stroke="#FFFFFF"
                strokeWidth={1.3}
                opacity={(1 - dropU * 0.85) * 0.9}
              />
            );
          })()}
        </g>
      )}

      {/* 11. SERENITY / TRANQUIL PEACE: Breathing turquoise-gold crescent ripples & gentle rising light petals */}
      {emotion === 'serenity' && (
        <g>
          <defs>
            <radialGradient id={`em-ser-${uid}`} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#CBEFDE" stopOpacity={0.38} />
              <stop offset="55%" stopColor="#EBD29B" stopOpacity={0.16} />
              <stop offset="100%" stopColor="#EBD29B" stopOpacity={0} />
            </radialGradient>
          </defs>
          <circle cx={0} cy={-30} r={104} fill={`url(#em-ser-${uid})`} />
          {[0, 1].map((idx) => {
            const phase = (timeSec * 0.55 + idx * 0.5) % 1;
            const r = 34 + phase * 42;
            return (
              <path
                key={idx}
                d={`M ${(-r).toFixed(1)} ${(-32).toFixed(1)} Q 0 ${(-32 - r * 0.72).toFixed(1)} ${r.toFixed(1)} ${(-32).toFixed(1)}`}
                fill="none"
                stroke={idx === 0 ? '#9CE2C8' : '#F4D898'}
                strokeWidth={2.4}
                strokeLinecap="round"
                opacity={(1 - phase) * 0.75}
              />
            );
          })}
          {[
            { ox: -42, ph: 0.1, col: '#A8E6CE' },
            { ox: 38, ph: 0.52, col: '#FFE8B0' },
            { ox: 0, ph: 0.82, col: '#DDF6EA' },
          ].map((pt, i) => {
            const life = (timeSec * 0.55 + pt.ph) % 1;
            const px = pt.ox + Math.sin(timeSec * 2.6 + i * 2) * 8;
            const py = -28 - life * 54;
            return (
              <ellipse
                key={i}
                cx={px}
                cy={py}
                rx={4.5}
                ry={7.5}
                transform={`rotate(${(Math.sin(timeSec * 2 + i) * 24).toFixed(1)} ${px.toFixed(1)} ${py.toFixed(1)})`}
                fill={pt.col}
                opacity={(1 - life) * 0.86}
              />
            );
          })}
        </g>
      )}
    </g>
  );
};
