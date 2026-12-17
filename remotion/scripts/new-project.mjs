#!/usr/bin/env node
/**
 * Sabeel Studio v10.0 — New Pure Visual Project Scaffolder
 *
 * Generates an isolated, `typecheck`-clean, `lint:policy`-clean v10.0 project:
 *   - `remotion/src/projects/<slug>/storyboard.md`
 *   - `remotion/src/projects/<slug>/source.json` (speaker attribution & Content ID audit log)
 *   - `remotion/src/projects/<slug>/audioEnvelope.json` (placeholder until `audio:prep` runs)
 *   - `remotion/src/projects/<slug>/config.ts` (uses shared `createRmsLookup`)
 *   - `remotion/src/projects/<slug>/components/StoryVisuals.tsx`
 *   - `remotion/src/projects/<slug>/scenes/Scene01Opening.tsx`
 *   - `remotion/src/projects/<slug>/Main.tsx` (uses `FadedSfxTrack`, `DuckedAtmosphereBed`, `luminous-float` outro)
 *   - `remotion/public/inputs/<slug>/{bg,sfx}/.gitkeep`
 *   - Registers `<Composition id="<slug>" />` in `remotion/src/Root.tsx`
 *
 * Usage:
 *   node scripts/new-project.mjs <slug> [--title="..."] [--speaker="..."] [--source-url="..."] [--mood=serenity] [--duration=30] [--dry-run] [--no-register]
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const REMOTION_ROOT = path.resolve(__dirname, '..');

const args = process.argv.slice(2);
const positional = args.filter((a) => !a.startsWith('--'));
const slug = positional[0];

if (!slug || args.includes('--help') || args.includes('-h')) {
  console.log(`
Sabeel Studio v10.0 — Project Scaffolder
Usage:
  node scripts/new-project.mjs <slug> [options]

Options:
  --title="<ar-title>"     Arabic episode working title
  --speaker="<name>"       Speaker name for source.json attribution & publish pack
  --source-url="<url>"     Original lecture / clip URL (Reused Content audit trail)
  --raw-file="<name>"      Source filename inside 00_inbox/
  --mood=<preset>          serenity | sorrow | awe | hope | comedic | neutral (default: serenity)
  --duration=<sec>         Initial placeholder duration in seconds (default: 30)
  --no-register            Do not edit src/Root.tsx
  --force                  Overwrite existing project folder
  --dry-run                Print planned actions without writing files
`);
  process.exit(slug ? 0 : 1);
}

if (!/^[a-z0-9][a-z0-9-]{2,64}$/.test(slug)) {
  console.error(`Error: Invalid slug "${slug}". Use lowercase kebab-case (e.g. sabeel-sabr-almuqmin).`);
  process.exit(1);
}

const getOpt = (prefix, fallback = '') => {
  const hit = args.find((a) => a.startsWith(prefix));
  return hit ? hit.slice(prefix.length).replace(/^["']|["']$/g, '') : fallback;
};

const titleAr = getOpt('--title=', slug);
const speaker = getOpt('--speaker=', 'غير محدد — عدّل قبل النشر');
const sourceUrl = getOpt('--source-url=', '');
const rawFile = getOpt('--raw-file=', '');
const validMoods = new Set(['serenity', 'sorrow', 'awe', 'hope', 'comedic', 'neutral']);
const moodRaw = getOpt('--mood=', 'serenity').toLowerCase();
const mood = validMoods.has(moodRaw) ? moodRaw : 'serenity';
const durationSec = Math.max(5, Math.min(180, Number(getOpt('--duration=', '30')) || 30));
const fps = 30;
const totalFrames = Math.round(durationSec * fps);
const outroFrames = 30;
const outroStartFrame = Math.max(0, totalFrames - outroFrames);
const force = args.includes('--force');
const dryRun = args.includes('--dry-run');
const noRegister = args.includes('--no-register');

const pascal = slug
  .split('-')
  .map((w) => (w ? w[0].toUpperCase() + w.slice(1) : ''))
  .join('');
const constPrefix = slug.replace(/-/g, '_').toUpperCase();
const configSymbol = `${constPrefix}_CONFIG`;
const mainSymbol = `${pascal}Main`;

const projDir = path.join(REMOTION_ROOT, 'src', 'projects', slug);
const inputDir = path.join(REMOTION_ROOT, 'public', 'inputs', slug);

if (fs.existsSync(projDir) && !force) {
  console.error(`Error: Project already exists at ${projDir}. Pass --force to overwrite.`);
  process.exit(1);
}

const todayIso = new Date().toISOString().slice(0, 10);

const files = [
  {
    path: path.join(inputDir, 'sfx', '.gitkeep'),
    content: '',
  },
  {
    path: path.join(projDir, 'source.json'),
    content: JSON.stringify(
      {
        schemaVersion: '1.0',
        slug,
        titleAr,
        createdAt: todayIso,
        studioVersion: '10.2',
        speaker,
        lectureTitle: '',
        sourceUrl,
        rawInboxFile: rawFile,
        licenseNote: 'Transformative 100% code-built procedural architectural cinema, official v10.2 faceless character emotions & halal sound design with speaker credit',
        musicChecked: false,
        contentIdNotes: 'Verify raw clip contains zero musical instruments or copyrighted nasheed before export.',
      },
      null,
      2
    ) + '\n',
  },
  {
    path: path.join(projDir, 'storyboard.md'),
    content: `# Storyboard — ${titleAr} (\`${slug}\` · Sabeel v10.2 Pure Code 2.5D Stage-Lock + Official Faceless Emotions)

- **المتحدث:** ${speaker}
- **المزاج الأساسي:** \`${mood}\`
- **الثوابت الإلزامية:** محرك \`Remotion / SVG 2.5D\` أصلي · **خلفيات معمارية مبنية بالكود 100% (\`components/SceneBackdrops.tsx\` — صفر صور خلفية)** · **ربط فيزيائي موحّد (\`True 2.5D Stage-Lock\`)** · **المشاهد التعبيرية المعتمدة للشخصيات (\`emotion\` في \`<SculptedSilhouette />\` و\`<CharacterEmotionAura />\`: غضب، غيرة إيمانية، حزن، بكاء، خشوع، دهشة، فرح، شك، صدق، توتر، سكينة)** · **\`100%\` صفر ملامح/وجوه** · **\`100%\` صفر نصوص/ترجمات** · صوتيات \`100%\` حلال مع **أصوات انتقالات مسموعة بين المشاهد (\`buildTransitionSfxCues\`)**.

## 1. الفكرة المركزية والمثل البصري (\`Core Visual Parable\`)
- *(اكتب هنا التشبيه البصري الملموس الذي يُفهم بالعين وحدها دون حرف واحد على الشاشة)*

## 2. اتجاه السرد البصري العربي (\`RTL Visual Flow\` — من اليمين إلى اليسار)
- **التقدّم والدخول الطبيعي:** من **اليمين → اليسار** (\`fromX > toX\`, \`facing = -1\`، استخدم \`STUDIO_DEFAULTS.rtlVisualFlow\`).
- **المقارنات والزمن (قبل → بعد / السبب → النتيجة):** البداية على **اليمين** والتحوّل/المآل على **اليسار** (والحق/النور في كفّة الميزان اليمنى ثقافياً «أصحاب اليمين»).
- **الأدوات العربية والانتقالات:** المصحف يقلب **يسار → يمين** (\`readingDirection="rtl"\`)، الهاتف بمحاذاة يمينية (\`dir="rtl"\`)، وللانزلاق للأمام استخدم \`rtlForwardSlideTransition()\`.
- **النطاق الآمن المزدوج المحدّث (عربي RTL + إنجليزي LTR):** أبقِ الشخصيات والأيدي داخل \`x ∈ [176, 904]\` والأقدام فوق \`y = 1580\` (\`bottomUiInset = 340\`) لأن أزرار التفاعل في يوتيوب شورتس وتيك توك بالعربية تكون **على اليسار**!

## 3. لماذا هذا الفيديو مختلف عن السابق؟
- العوالم المعمارية البرمجية / الإضاءة / توزيع الشخصيات: ...

## 4. توزيع اللقطات وأحجامها والانتقالات وأصواتها (\`Shot Grammar\` + الكتالوج الرسمي \`01–30\`)
| المشهد | الزمن | الحجم (\`SHOT_PRESETS\`) | المزاج | الانتقال الخارج (\`01–30\` أو \`Hard Cut\`) + صوت الانتقال | الخلفية البرمجية والتمثيل الصامت (\`Micro-Acting\`) |
|---|---|---|---|---|---|
| \`Scene01\` | \`0.00s – ${durationSec.toFixed(2)}s\` | \`wideEstablishing → mediumHero\` | \`${mood}\` | \`buildTransitionSfxCues\` (صوت انتقال حلال مسموع لكل انتقال) | دخول RTL يمين → يسار من Frame 0 (\`startSec < 0\`) مع خلفية \`Stage-Lock\` متفاعلة |

## 5. معمارية الخلفيات البرمجية (\`True 2.5D Stage-Lock — Zero Raster Images\`)
- **\`background\` (\`0.32×\`):** السماء البعيدة، الغيوم، الأفق، والغروب عبر فتحات أقواس/نوافذ حقيقية (\`fillRule="evenodd"\`).
- **\`midground\` (\`1.00×\`):** الجدران، الأقواس، الرفوف، الأرضيات، السجاد، الطاولات، الشخصيات والأدوات في **طبقة واحدة متفاعلة** بحيث لا تطفو أي قدم أو أداة أبداً عند التقريب أو التوسيط.
- **\`foreground\` (\`1.55×\`):** أطراف أعمدة أو أقواس أمامية ناعمة خارج \`x ∈ [176, 904]\`.

## 6. فراغ الخاتمة (\`Outro Negative Space\`)
- \`<SnappyStingOutro mode="luminous-float" anchorYPercent={34} />\` — حافظ على أعلى الكادر (\`y ≈ 24%..44%\`) هادئاً في آخر \`1.00s\`.
`,
  },
  {
    path: path.join(projDir, 'audioEnvelope.json'),
    content: JSON.stringify({
      fps,
      durationSec,
      frames: totalFrames,
      mood,
      adaptiveValleyThresh: 0.08,
      breathValleys: [],
      suggestedSceneCuts: [],
      emphasisPeaks: [],
      energyWindows: [],
      values: Array.from({ length: totalFrames }, () => 0.15),
    }),
  },
  {
    path: path.join(projDir, 'config.ts'),
    content: `import { STUDIO_DEFAULTS, createRmsLookup } from '../../shared';
import envelopeJson from './audioEnvelope.json';

/** Canonical Sabeel v10.1 steady raised Arabic Thobe + 5-layer faceless head cue */
export const V10_THOBE_STYLE = {
  garmentMode: 'thobe' as const,
  thobeHemLift: 34,
  steadyThobe: true,
  scarfWind: 0,
  headCueMode: 'sculptedCap' as const,
  showReflection: false,
  showFootContactAO: true,
} as const;

export const ${configSymbol} = {
  slug: '${slug}',
  titleAr: '${titleAr.replace(/'/g, "\\'")}',
  width: STUDIO_DEFAULTS.width,
  height: STUDIO_DEFAULTS.height,
  fps: STUDIO_DEFAULTS.fps,
  audioSrc: 'inputs/${slug}/sermon.wav',
  atmosphereBed: 'inputs/${slug}/sfx/halal-atmosphere-bed.wav',
  /** Official adopted standard: 100% code-built True 2.5D Stage-Lock SVG backdrops (zero raster plates!) */
  useProceduralBackdropsOnly: true,
  audioDurationFrames: ${totalFrames},
  starts: {
    s1: 0,
    outro: ${outroStartFrame},
  },
  scenes: {
    s1Frames: ${totalFrames},
    outroFrames: STUDIO_DEFAULTS.fastOutroFrames,
  },
  totalDurationInFrames: ${totalFrames},
} as const;

export const get${pascal}RmsAtTime = createRmsLookup(envelopeJson);
`,
  },
  {
    path: path.join(projDir, 'components', 'SceneBackdrops.tsx'),
    content: `import React, { useId } from 'react';

function uidClean(raw: string): string {
  return raw.replace(/[^a-zA-Z0-9]/g, '');
}

/**
 * 100% Procedural Code-Built True 2.5D Stage-Lock Backdrops exclusive to \`${slug}\`.
 * Rules (v10.1 Official Adopted Standard):
 *  - ZERO raster background images (\`bgImage={undefined}\`).
 *  - \`*FarSky\` renders in \`background\` (0.32x parallax) behind true \`evenodd\` arch/window cutouts.
 *  - \`*Stage\` renders in \`midground\` (1.00x hero plane) BEFORE characters/props so feet, shelves & floors NEVER drift!
 *  - Always use React \`useId()\` for every SVG \`<defs>\` id (NEVER static \`id="foo"\`).
 */
export const OpeningFarSky: React.FC = () => {
  const uid = uidClean(useId());
  return (
    <g pointerEvents="none">
      <defs>
        <linearGradient id={\`far-\${uid}\`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#140F0B" />
          <stop offset="55%" stopColor="#2C1F16" />
          <stop offset="100%" stopColor="#120D0A" />
        </linearGradient>
      </defs>
      <rect x={-220} y={-200} width={1520} height={2320} fill={\`url(#far-\${uid})\`} />
    </g>
  );
};

export const OpeningHallStage: React.FC<{ floorY?: number }> = ({ floorY = 1545 }) => {
  const uid = uidClean(useId());
  return (
    <g pointerEvents="none">
      <defs>
        <linearGradient id={\`wall-\${uid}\`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#181310" />
          <stop offset="50%" stopColor="#2B1F16" />
          <stop offset="100%" stopColor="#422E1F" />
        </linearGradient>
        <linearGradient id={\`flr-\${uid}\`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#261C15" />
          <stop offset="55%" stopColor="#16100C" />
          <stop offset="100%" stopColor="#090705" />
        </linearGradient>
      </defs>
      {/* Plaster wall with true \`evenodd\` pointed Islamic arch opening exposing 0.32x sky behind */}
      <path
        fillRule="evenodd"
        d={\`M -240 -200 H 1320 V \${floorY} H -240 Z M 290 \${floorY} L 290 660 Q 290 420 540 315 Q 790 420 790 660 L 790 \${floorY} Z\`}
        fill={\`url(#wall-\${uid})\`}
      />
      <path
        d={\`M 290 \${floorY} L 290 660 Q 290 420 540 315 Q 790 420 790 660 L 790 \${floorY}\`}
        fill="none"
        stroke="#C49A74"
        strokeWidth={3.5}
        opacity={0.52}
      />
      {/* 1.0x Honed travertine stone floor locked strictly at \`floorY\` */}
      <rect x={-240} y={floorY} width={1560} height={660} fill={\`url(#flr-\${uid})\`} />
      <line x1={-240} y1={floorY} x2={1320} y2={floorY} stroke="#C49A74" strokeWidth={2.2} opacity={0.44} />
    </g>
  );
};
`,
  },
  {
    path: path.join(projDir, 'components', 'StoryVisuals.tsx'),
    content: `import React, { useId } from 'react';

function uidClean(raw: string): string {
  return raw.replace(/[^a-zA-Z0-9]/g, '');
}

/**
 * Bespoke organic visual-parable SVG motifs exclusive to \`${slug}\`.
 * Rules (v10.1):
 *  - Always use React \`useId()\` for any SVG \`<defs>\` id (NEVER static \`id="foo"\`).
 *  - ZERO \`<text>\` elements, ZERO facial features, ZERO sci-fi HUD crosshairs/reticles.
 */
export const SubtleBottomGroundingFade: React.FC<{ floorY?: number; color?: string }> = ({
  floorY = 1555,
  color = '#090705',
}) => {
  const id = \`sbg-\${uidClean(useId())}\`;
  return (
    <g pointerEvents="none">
      <defs>
        <linearGradient id={id} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={color} stopOpacity={0} />
          <stop offset="60%" stopColor={color} stopOpacity={0.78} />
          <stop offset="100%" stopColor={color} stopOpacity={0.96} />
        </linearGradient>
      </defs>
      <rect x={-200} y={floorY - 12} width={1480} height={1920 - floorY + 240} fill={\`url(#\${id})\`} />
    </g>
  );
};
`,
  },
  {
    path: path.join(projDir, 'scenes', 'Scene01Opening.tsx'),
    content: `import React from 'react';
import {
  ArchitecturalSkylightShaft,
  CinemaCameraShell,
  STUDIO_DEFAULTS,
  SculptedSilhouette,
  V3_POSES,
  applyMicroActing,
  computeBreathSigh,
  computeWalkLocomotion,
  transitionBetweenShots,
} from '../../../shared';
import { V10_THOBE_STYLE, get${pascal}RmsAtTime } from '../config';
import { OpeningFarSky, OpeningHallStage } from '../components/SceneBackdrops';
import { SubtleBottomGroundingFade } from '../components/StoryVisuals';

/**
 * Opening Scene — 100% Pure Visual · 100% Code-Built True 2.5D Stage-Lock Architecture (ZERO Text · ZERO Faces)
 * Replace timing, poses, bespoke code backdrops & parable visuals after running \`prepare-v4-audio.mjs\`.
 */
export const Scene01Opening: React.FC = () => {
  return (
    <CinemaCameraShell
      sceneIndex={1}
      sceneStartSec={0}
      getRms={get${pascal}RmsAtTime}
      moodPreset="${mood}"
      particleCount={26}
      foregroundDustCount={8}
      filmGrainOpacity={0.052}
      showLightShafts={false}
      renderScene={({ localSec, rms }) => {
        // Reduced bottom safe inset: feet sit comfortably above y = 1580 (1920 - 340)
        const groundY = 1545;
        const heroScale = 2.05;

        const shot = transitionBetweenShots({
          localSec,
          from: 'wideEstablishing',
          to: 'mediumHero',
          startSec: 0,
          endSec: 4.5,
        });

        // Frame-0 immediate Arabic RTL forward entry (Right -> Left inside dual-UI safe band x ∈ [176, 904])
        const rtl = STUDIO_DEFAULTS.rtlVisualFlow;
        const walk = computeWalkLocomotion({
          localSec,
          startSec: -0.35,
          endSec: 2.8,
          fromX: rtl.entryX,
          toX: rtl.centerX,
          scale: heroScale,
          restPose: V3_POSES.handsBehindBackWalk,
        });

        const sigh = computeBreathSigh(localSec, 3.2, { durationSec: 1.5, strength: 0.9 });
        const heroPose = applyMicroActing(walk.pose, sigh);

        return {
          camera: shot.camera,
          vignetteBoost: shot.vignetteBoost,
          contrastBoost: shot.contrastBoost,
          background: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              {/* 0.32x Distant sky visible through the open arch cutout */}
              <OpeningFarSky />
            </svg>
          ),
          midground: (
            <svg width="1080" height="1920" viewBox="0 0 1080 1920">
              {/* 1.00x Unified Architectural Walls & Floor locked directly to character feet */}
              <OpeningHallStage floorY={groundY} />
              <ArchitecturalSkylightShaft
                x={540}
                floorY={groundY}
                topWidth={210}
                bottomWidth={520}
                rms={rms}
                timeSec={localSec}
              />
              <SculptedSilhouette
                {...V10_THOBE_STYLE}
                pose={heroPose}
                viewAngle="threeQuarter"
                facing={walk.facing}
                x={walk.x}
                y={groundY - walk.bobOffsetPx}
                groundY={groundY}
                scale={heroScale}
                thobePreset="ivory"
                moodPreset="${mood}"
                lightSide="top"
                gazeBounceColor="#FFE6AA"
                gazeBounceIntensity={0.28 + rms * 0.14}
                timeSec={localSec}
              />
              <SubtleBottomGroundingFade floorY={groundY + 12} />
            </svg>
          ),
        };
      }}
    />
  );
};
`,
  },
  {
    path: path.join(projDir, 'Main.tsx'),
    content: `import React from 'react';
import { Audio, Sequence, staticFile } from 'remotion';
import {
  BRAND_THEME,
  DuckedAtmosphereBed,
  FadedSfxTrack,
  SnappyStingOutro,
  TopCornerSignature,
  buildTransitionSfxCues,
  type StudioSfxCue,
  type TransitionSfxSpec,
} from '../../shared';
import { ${configSymbol}, get${pascal}RmsAtTime } from './config';
import { Scene01Opening } from './scenes/Scene01Opening';

const HALAL = BRAND_THEME.assets.halalFoley;

/**
 * Official Mandatory Audible Transition SFX List (100% Halal, Click-Free):
 * Add one entry per scene cut inside \`<TransitionSeries>\` (e.g. \`{ id: 't12', atFrame: starts.s2, transition: '27' }\`)
 * so every scene transition automatically gets its calibrated audible halal sound effect!
 */
const TRANSITION_SFX_SPECS: readonly TransitionSfxSpec[] = [];

/**
 * 100% Instrument-Free Halal Story Micro-Foley (click-free raised-cosine fades via <FadedSfxTrack />)
 * Strictly NO musical instruments and NO \`ding.wav\`.
 */
const STORY_SFX_CUES: readonly StudioSfxCue[] = [
  {
    id: 's1-open-breeze',
    sec: 0.05,
    src: HALAL.awakeningDawnBreeze,
    durationFrames: 68,
    volume: 0.055,
    fadeInFrames: 6,
    fadeOutFrames: 12,
    duckStrength: 0.35,
  },
];

const ALL_SFX_CUES: readonly StudioSfxCue[] = [
  ...buildTransitionSfxCues(TRANSITION_SFX_SPECS, ${configSymbol}.fps),
  ...STORY_SFX_CUES,
];

export const ${mainSymbol}: React.FC = () => {
  const {
    audioSrc,
    audioDurationFrames,
    atmosphereBed,
    starts,
    scenes,
    totalDurationInFrames,
  } = ${configSymbol};

  return (
    <div
      dir="rtl"
      lang="ar"
      style={{
        width: '100%',
        height: '100%',
        backgroundColor: BRAND_THEME.colors.backgroundDark,
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* 1. Primary Voiceover (EBU R128 mastered -14.5 LUFS — run \`node scripts/prepare-v4-audio.mjs\` to create sermon.wav) */}
      <Sequence from={0} durationInFrames={audioDurationFrames}>
        <Audio src={staticFile(audioSrc)} volume={0.96} />
      </Sequence>

      {/* 2. Voice-Ducked 100% Halal Atmospheric Bed (mono-safe sub-bass, zero phase cancellation) */}
      <DuckedAtmosphereBed
        src={atmosphereBed}
        durationInFrames={totalDurationInFrames}
        baseVolume={0.036}
        getRms={get${pascal}RmsAtTime}
        duckStrength={0.42}
      />

      {/* 3. Click-Free Beat-Synced Halal Foley + Mandatory Audible Transition SFX */}
      <FadedSfxTrack cues={ALL_SFX_CUES} getRms={get${pascal}RmsAtTime} />

      {/* 4. Scenes (prefer clean Hard Cuts + 2–5 single-mount official transitions '01'..'30' paired with TRANSITION_SFX_SPECS) */}
      <Sequence from={starts.s1} durationInFrames={scenes.s1Frames}>
        <Scene01Opening />
      </Sequence>

      {/* 5. Retention-Friendly v10 Luminous-Float Outro in Upper Negative Space */}
      <Sequence from={starts.outro} durationInFrames={scenes.outroFrames}>
        <SnappyStingOutro mode="luminous-float" anchorYPercent={34} soundVolume={0.3} />
      </Sequence>

      {/* 6. Calibrated Top-Right Channel Watermark (default top=188 clears Shorts/Reels/TikTok chrome) */}
      <TopCornerSignature outroStartFrame={starts.outro} />
    </div>
  );
};
`,
  },
];

if (dryRun) {
  console.log(`[dry-run] Would scaffold Sabeel v10.0 project "${slug}":`);
  for (const f of files) console.log(`  + ${path.relative(REMOTION_ROOT, f.path)}`);
  if (!noRegister) console.log(`  ~ Register <Composition id="${slug}" /> in src/Root.tsx`);
  process.exit(0);
}

for (const f of files) {
  fs.mkdirSync(path.dirname(f.path), { recursive: true });
  fs.writeFileSync(f.path, f.content, 'utf8');
  console.log(`  + ${path.relative(REMOTION_ROOT, f.path)}`);
}

if (!noRegister) {
  const rootPath = path.join(REMOTION_ROOT, 'src', 'Root.tsx');
  let rootSrc = fs.readFileSync(rootPath, 'utf8');
  if (!rootSrc.includes(`projects/${slug}/Main`)) {
    const importSnippet =
      `import { ${configSymbol} } from './projects/${slug}/config';\n` +
      `import { ${mainSymbol} } from './projects/${slug}/Main';\n`;
    rootSrc = rootSrc.replace(
      "export const RemotionRoot: React.FC = () => {",
      `${importSnippet}\nexport const RemotionRoot: React.FC = () => {`
    );

    const compSnippet =
      `      <Composition\n` +
      `        id={${configSymbol}.slug}\n` +
      `        component={${mainSymbol}}\n` +
      `        durationInFrames={${configSymbol}.totalDurationInFrames}\n` +
      `        fps={${configSymbol}.fps}\n` +
      `        width={${configSymbol}.width}\n` +
      `        height={${configSymbol}.height}\n` +
      `      />\n`;
    rootSrc = rootSrc.replace('    <>\n', `    <>\n${compSnippet}`);
    fs.writeFileSync(rootPath, rootSrc, 'utf8');
    console.log(`  ~ Registered <Composition id="${slug}" /> in src/Root.tsx`);
  }
}

const npmBin = process.platform === 'win32' ? 'npm.cmd' : 'npm';
const inboxSample = path.resolve(REMOTION_ROOT, '..', '00_inbox', '<file>.mp3');
console.log(`\nSabeel v10.0 project "${slug}" ready!`);
console.log(`Next steps:`);
console.log(`  1. node scripts/prepare-v4-audio.mjs "${inboxSample}" ${slug} --mood=${mood} --clean`);
console.log(`  2. Edit src/projects/${slug}/storyboard.md & source.json`);
console.log(`  3. ${npmBin} run lint:policy -- ${slug}`);
console.log(`  4. ${npmBin} run typecheck`);
