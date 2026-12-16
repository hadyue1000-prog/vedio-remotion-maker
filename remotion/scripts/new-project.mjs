#!/usr/bin/env node
/**
 * Expressive Cinema Studio v10.2 — Channel-Aware Project Scaffolder
 *
 * Reads `remotion/studio.config.json` automatically so every new project matches your
 * channel's language, RTL/LTR visual flow, aspect ratio, colors, logo, character mode,
 * content niche, and creative policies!
 *
 * Generates an isolated, `typecheck`-clean, `lint:policy`-clean project:
 *   - `remotion/src/projects/<slug>/storyboard.md`
 *   - `remotion/src/projects/<slug>/source.json` (attribution & audit log)
 *   - `remotion/src/projects/<slug>/audioEnvelope.json` (placeholder until `audio:prep` runs)
 *   - `remotion/src/projects/<slug>/config.ts` (uses shared `STUDIO_CONFIG` & `createRmsLookup`)
 *   - `remotion/src/projects/<slug>/components/SceneBackdrops.tsx` (100% code-built True 2.5D Stage-Lock)
 *   - `remotion/src/projects/<slug>/components/StoryVisuals.tsx`
 *   - `remotion/src/projects/<slug>/scenes/Scene01Opening.tsx`
 *   - `remotion/src/projects/<slug>/Main.tsx`
 *   - `remotion/public/inputs/<slug>/sfx/.gitkeep`
 *   - Registers `<Composition id="<slug>" />` in `remotion/src/Root.tsx`
 *
 * Usage:
 *   npm run new -- <slug> [--title="..."] [--speaker="..."] [--source-url="..."] [--mood=serenity] [--duration=30] [--dry-run] [--no-register]
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { CONTENT_TYPE_PRESETS, loadStudioConfig } from './studio-config-lib.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const REMOTION_ROOT = path.resolve(__dirname, '..');

const studioCfg = loadStudioConfig(REMOTION_ROOT);
const preset = CONTENT_TYPE_PRESETS[studioCfg.channel.contentType] ?? CONTENT_TYPE_PRESETS.custom;

const args = process.argv.slice(2);
const positional = args.filter((a) => !a.startsWith('--'));
const slug = positional[0];

if (!slug || args.includes('--help') || args.includes('-h')) {
  console.log(`
${studioCfg.channel.nameEn} Studio v10.2 — Channel-Aware Project Scaffolder
Active Channel: ${studioCfg.channel.name} (${studioCfg.channel.nameEn}) | Niche: ${studioCfg.channel.contentType} | ${studioCfg.video.aspectRatio} (${studioCfg.video.width}x${studioCfg.video.height})

Usage:
  node scripts/new-project.mjs <slug> [options]

Example:
  npm run new -- ${studioCfg.channel.slugPrefix}-ep01 --title="Episode Title"

Options:
  --title="<title>"        Episode working title
  --speaker="<name>"       Speaker / host name for source.json & publish pack
  --source-url="<url>"     Original source / reference URL
  --raw-file="<name>"      Source filename inside 00_inbox/
  --mood=<preset>          serenity | sorrow | awe | hope | comedic | neutral (default: ${studioCfg.contentProfile.defaultMood})
  --duration=<sec>         Initial placeholder duration in seconds (default: 30)
  --no-register            Do not edit src/Root.tsx
  --force                  Overwrite existing project folder
  --dry-run                Print planned actions without writing files
`);
  process.exit(slug ? 0 : 1);
}

if (!/^[a-z0-9][a-z0-9-]{2,64}$/.test(slug)) {
  console.error(
    `Error: Invalid slug "${slug}". Use lowercase kebab-case (e.g. ${studioCfg.channel.slugPrefix}-ep01).`
  );
  process.exit(1);
}

const getOpt = (prefix, fallback = '') => {
  const hit = args.find((a) => a.startsWith(prefix));
  return hit ? hit.slice(prefix.length).replace(/^["']|["']$/g, '') : fallback;
};

const isRtl = studioCfg.channel.direction === 'rtl';
const lang = studioCfg.channel.language;
const dir = studioCfg.channel.direction;
const titleAr = getOpt('--title=', slug);
const speaker = getOpt(
  '--speaker=',
  studioCfg.publishing.defaultSpeaker || (isRtl ? 'غير محدد — عدّل قبل النشر' : 'TBD — Edit before publishing')
);
const sourceUrl = getOpt('--source-url=', '');
const rawFile = getOpt('--raw-file=', '');
const validMoods = new Set(['serenity', 'sorrow', 'awe', 'hope', 'comedic', 'neutral']);
const moodRaw = getOpt('--mood=', studioCfg.contentProfile.defaultMood).toLowerCase();
const mood = validMoods.has(moodRaw) ? moodRaw : studioCfg.contentProfile.defaultMood;
const durationSec = Math.max(5, Math.min(300, Number(getOpt('--duration=', '30')) || 30));
const fps = studioCfg.video.fps || 30;
const canvasWidth = studioCfg.video.width || 1080;
const canvasHeight = studioCfg.video.height || 1920;
const totalFrames = Math.round(durationSec * fps);
const outroFrames = Math.round(fps * 1.0);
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
const groundYDefault = Math.round(canvasHeight * (canvasHeight >= 1600 ? 0.8047 : 0.84));
const heroScaleDefault = canvasHeight >= 1600 ? 2.05 : Number(((canvasHeight / 1920) * 2.15).toFixed(2));
const archLeft = Math.round(canvasWidth * 0.27);
const archRight = Math.round(canvasWidth * 0.73);
const archMid = Math.round(canvasWidth * 0.5);
const archSpringY = Math.round(canvasHeight * 0.34);
const archTipY = Math.round(canvasHeight * 0.16);
const wallDark = studioCfg.brand.colors.backgroundDark;
const wallMid = studioCfg.brand.colors.surfaceDark;
const wallAccent = studioCfg.brand.colors.primary;
const strokeAccent = studioCfg.brand.colors.accent;
const glowHex = studioCfg.brand.colors.glow;

const files = [
  {
    path: path.join(inputDir, 'sfx', '.gitkeep'),
    content: '',
  },
  {
    path: path.join(projDir, 'source.json'),
    content:
      JSON.stringify(
        {
          schemaVersion: '1.0',
          slug,
          titleAr,
          createdAt: todayIso,
          studioVersion: '10.2',
          channelName: studioCfg.channel.name,
          contentType: studioCfg.channel.contentType,
          language: lang,
          direction: dir,
          speaker,
          lectureTitle: '',
          sourceUrl,
          rawInboxFile: rawFile,
          licenseNote: `Transformative 100% code-built procedural 2.5D cinema for ${studioCfg.channel.nameEn} (${studioCfg.channel.contentType})`,
          musicChecked: studioCfg.contentProfile.audioPolicy !== 'halal-no-music',
          contentIdNotes:
            studioCfg.contentProfile.audioPolicy === 'halal-no-music'
              ? 'Verify raw clip contains zero musical instruments or copyrighted audio before export.'
              : 'Verify third-party audio clips comply with platform licensing before export.',
        },
        null,
        2
      ) + '\n',
  },
  {
    path: path.join(projDir, 'storyboard.md'),
    content: `# Storyboard — ${titleAr} (\`${slug}\` · ${studioCfg.channel.name} / ${studioCfg.channel.nameEn})

- **Channel:** ${studioCfg.channel.name} (\`${studioCfg.channel.nameEn}\`) · **Niche:** \`${studioCfg.channel.contentType}\` (${preset.labelAr} / ${preset.labelEn})${studioCfg.channel.contentTypeCustom ? ` — ${studioCfg.channel.contentTypeCustom}` : ''}
- **${studioCfg.publishing.creditLabel}:** ${speaker}
- **Format & Direction:** \`${canvasWidth}×${canvasHeight}\` (\`${studioCfg.video.aspectRatio}\`) @ \`${fps}fps\` · \`dir="${dir}" lang="${lang}"\`
- **Primary Mood:** \`${mood}\` · **Character Mode:** \`${studioCfg.contentProfile.characterMode}\`
- **Creative Policies:** On-Screen Text: \`${studioCfg.contentProfile.allowOnScreenText ? 'ALLOWED' : 'ZERO'}\` · Facial Features: \`${studioCfg.contentProfile.allowFacialFeatures ? 'ALLOWED' : '100% FACELESS'}\` · Audio: \`${studioCfg.contentProfile.audioPolicy}\`

## 1. Core Visual Parable & Concept
- *(${isRtl ? preset.storytellingGuidanceAr : preset.storytellingGuidanceEn})*
- *(Describe the concrete visual metaphor and emotional beat arc for this episode)*

## 2. Visual Storytelling Direction (\`${dir.toUpperCase()}\`)
- **Forward Progression:** ${isRtl ? 'Right → Left (`fromX > toX`, `facing = -1` via `BRAND_THEME.visualFlow`)' : 'Left → Right (`fromX < toX`, `facing = 1` via `BRAND_THEME.visualFlow`)'}.
- **Safe Zones:** Keep focal characters, hands & props inside the platform safe band and verify with \`fast-qa-stills.mjs --safezones\`.

## 3. Shot Breakdown & Official Transitions (\`01–30\` + Audible Transition SFX)
| Scene | Time | Shot Size (\`SHOT_PRESETS\`) | Mood | Outgoing Transition + SFX | Staging & Acting |
|---|---|---|---|---|---|
| \`Scene01\` | \`0.00s – ${durationSec.toFixed(2)}s\` | \`wideEstablishing → mediumHero\` | \`${mood}\` | \`buildTransitionSfxCues\` | Frame-0 immediate entry (\`startSec < 0\`) on 100% code-built True 2.5D Stage-Lock |

## 4. True 2.5D Stage-Lock Architecture (Zero Raster Images)
- **\`background\` (\`0.32×\`):** Distant sky, horizon glow, or exterior silhouettes visible through \`fillRule="evenodd"\` openings.
- **\`midground\` (\`1.00×\`):** Unified architectural walls, floors, furniture, props & characters locked on ONE plane so nothing drifts during zooms or pans.
- **\`foreground\` (\`1.55×\`):** Optional soft framing edges outside the central safe band.

## 5. Outro Negative Space
- \`<SnappyStingOutro mode="${studioCfg.brand.outroMode}" anchorYPercent={${studioCfg.brand.outroAnchorYPercent}} />\` — keep upper negative space calm in the final \`1.00s\`.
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
    content: `import { STUDIO_CONFIG, createRmsLookup } from '../../shared';
import envelopeJson from './audioEnvelope.json';

/** Channel-aware character style defaults derived from \`remotion/studio.config.json\` */
export const CHANNEL_CHARACTER_STYLE = {
  garmentMode: STUDIO_CONFIG.contentProfile.defaultGarment,
  headwear: STUDIO_CONFIG.contentProfile.defaultHeadwear,
  thobePreset: STUDIO_CONFIG.contentProfile.defaultThobePreset,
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
  width: ${canvasWidth},
  height: ${canvasHeight},
  fps: ${fps},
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
    outroFrames: ${outroFrames},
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
 * Rules:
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
          <stop offset="0%" stopColor="${wallDark}" />
          <stop offset="55%" stopColor="${wallMid}" />
          <stop offset="100%" stopColor="${wallDark}" />
        </linearGradient>
      </defs>
      <rect x={-240} y={-220} width={${canvasWidth + 480}} height={${canvasHeight + 440}} fill={\`url(#far-\${uid})\`} />
    </g>
  );
};

export const OpeningHallStage: React.FC<{ floorY?: number }> = ({ floorY = ${groundYDefault} }) => {
  const uid = uidClean(useId());
  return (
    <g pointerEvents="none">
      <defs>
        <linearGradient id={\`wall-\${uid}\`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="${wallDark}" />
          <stop offset="50%" stopColor="${wallMid}" />
          <stop offset="100%" stopColor="${wallAccent}" stopOpacity={0.36} />
        </linearGradient>
        <linearGradient id={\`flr-\${uid}\`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="${wallMid}" />
          <stop offset="55%" stopColor="${wallDark}" />
          <stop offset="100%" stopColor="#070606" />
        </linearGradient>
      </defs>
      {/* Plaster wall with true \`evenodd\` architectural opening exposing 0.32x sky behind */}
      <path
        fillRule="evenodd"
        d={\`M -240 -220 H ${canvasWidth + 240} V \${floorY} H -240 Z M ${archLeft} \${floorY} L ${archLeft} ${archSpringY} Q ${archLeft} ${Math.round((archSpringY + archTipY) / 2)} ${archMid} ${archTipY} Q ${archRight} ${Math.round((archSpringY + archTipY) / 2)} ${archRight} ${archSpringY} L ${archRight} \${floorY} Z\`}
        fill={\`url(#wall-\${uid})\`}
      />
      <path
        d={\`M ${archLeft} \${floorY} L ${archLeft} ${archSpringY} Q ${archLeft} ${Math.round((archSpringY + archTipY) / 2)} ${archMid} ${archTipY} Q ${archRight} ${Math.round((archSpringY + archTipY) / 2)} ${archRight} ${archSpringY} L ${archRight} \${floorY}\`}
        fill="none"
        stroke="${strokeAccent}"
        strokeWidth={3.2}
        opacity={0.48}
      />
      {/* 1.0x Stage floor locked strictly at \`floorY\` */}
      <rect x={-240} y={floorY} width={${canvasWidth + 480}} height={${Math.max(480, canvasHeight - groundYDefault + 320)}} fill={\`url(#flr-\${uid})\`} />
      <line x1={-240} y1={floorY} x2={${canvasWidth + 240}} y2={floorY} stroke="${strokeAccent}" strokeWidth={2.2} opacity={0.44} />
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
 * Always use React \`useId()\` for any SVG \`<defs>\` id (NEVER static \`id="foo"\`).
 */
export const SubtleBottomGroundingFade: React.FC<{ floorY?: number; color?: string }> = ({
  floorY = ${groundYDefault + 10},
  color = '${wallDark}',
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
      <rect x={-200} y={floorY - 12} width={${canvasWidth + 400}} height={${canvasHeight} - floorY + 240} fill={\`url(#\${id})\`} />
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
  BRAND_THEME,
  CinemaCameraShell,
  SculptedSilhouette,
  V3_POSES,
  applyMicroActing,
  computeBreathSigh,
  computeWalkLocomotion,
  transitionBetweenShots,
} from '../../../shared';
import { CHANNEL_CHARACTER_STYLE, ${configSymbol}, get${pascal}RmsAtTime } from '../config';
import { OpeningFarSky, OpeningHallStage } from '../components/SceneBackdrops';
import { SubtleBottomGroundingFade } from '../components/StoryVisuals';

/**
 * Opening Scene — 100% Code-Built True 2.5D Stage-Lock Architecture
 * Customize timing, poses, bespoke code backdrops & parable visuals after running \`prepare-v4-audio.mjs\`.
 */
export const Scene01Opening: React.FC = () => {
  const { width, height } = ${configSymbol};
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
        const groundY = ${groundYDefault};
        const heroScale = ${heroScaleDefault};

        const shot = transitionBetweenShots({
          localSec,
          from: 'wideEstablishing',
          to: 'mediumHero',
          startSec: 0,
          endSec: 4.5,
        });

        // Frame-0 immediate forward entry adapted to channel RTL / LTR direction
        const flow = BRAND_THEME.visualFlow;
        const walk = computeWalkLocomotion({
          localSec,
          startSec: -0.35,
          endSec: 2.8,
          fromX: flow.entryX,
          toX: flow.centerX,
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
            <svg width={width} height={height} viewBox={\`0 0 \${width} \${height}\`}>
              <OpeningFarSky />
            </svg>
          ),
          midground: (
            <svg width={width} height={height} viewBox={\`0 0 \${width} \${height}\`}>
              <OpeningHallStage floorY={groundY} />
              <ArchitecturalSkylightShaft
                x={Math.round(width / 2)}
                floorY={groundY}
                topWidth={Math.round(width * 0.2)}
                bottomWidth={Math.round(width * 0.48)}
                rms={rms}
                timeSec={localSec}
              />
              <SculptedSilhouette
                {...CHANNEL_CHARACTER_STYLE}
                pose={heroPose}
                viewAngle="threeQuarter"
                facing={walk.facing}
                x={walk.x}
                y={groundY - walk.bobOffsetPx}
                groundY={groundY}
                scale={heroScale}
                moodPreset="${mood}"
                lightSide="top"
                gazeBounceColor="${glowHex}"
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
  STUDIO_CONFIG,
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
 * Audible Click-Free Transition SFX List:
 * Add one entry per scene cut inside \`<TransitionSeries>\` (e.g. \`{ id: 't12', atFrame: starts.s2, transition: '27' }\`).
 */
const TRANSITION_SFX_SPECS: readonly TransitionSfxSpec[] = [];

/**
 * Organic Story Micro-Foley (click-free raised-cosine fades via <FadedSfxTrack />)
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
      dir="${dir}"
      lang="${lang}"
      style={{
        width: '100%',
        height: '100%',
        backgroundColor: BRAND_THEME.colors.backgroundDark,
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* 1. Primary Voiceover (run \`node scripts/prepare-v4-audio.mjs\` to generate sermon.wav) */}
      <Sequence from={0} durationInFrames={audioDurationFrames}>
        <Audio src={staticFile(audioSrc)} volume={0.96} />
      </Sequence>

      {/* 2. Voice-Ducked Atmospheric Room Bed */}
      <DuckedAtmosphereBed
        src={atmosphereBed}
        durationInFrames={totalDurationInFrames}
        baseVolume={0.036}
        getRms={get${pascal}RmsAtTime}
        duckStrength={0.42}
      />

      {/* 3. Click-Free Story Foley + Audible Transition SFX */}
      <FadedSfxTrack cues={ALL_SFX_CUES} getRms={get${pascal}RmsAtTime} />

      {/* 4. Scenes */}
      <Sequence from={starts.s1} durationInFrames={scenes.s1Frames}>
        <Scene01Opening />
      </Sequence>

      {/* 5. Channel-Aware Outro Sting (reads logo, colors & mode from studio.config.json) */}
      <Sequence from={starts.outro} durationInFrames={scenes.outroFrames}>
        <SnappyStingOutro
          mode={STUDIO_CONFIG.brand.outroMode}
          anchorYPercent={STUDIO_CONFIG.brand.outroAnchorYPercent}
          soundVolume={0.3}
        />
      </Sequence>

      {/* 6. Channel-Aware Top-Corner Watermark (reads logo, corner & opacity from studio.config.json) */}
      <TopCornerSignature outroStartFrame={starts.outro} />
    </div>
  );
};
`,
  },
];

if (dryRun) {
  console.log(`[dry-run] Would scaffold "${slug}" for channel "${studioCfg.channel.nameEn}":`);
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
      'export const RemotionRoot: React.FC = () => {',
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

console.log(`\nProject "${slug}" ready for channel "${studioCfg.channel.name}" (${studioCfg.channel.nameEn})!`);
console.log(`Next steps:`);
console.log(`  1. node scripts/prepare-v4-audio.mjs "../00_inbox/<file>.mp3" ${slug} --mood=${mood} --clean`);
console.log(`  2. Edit src/projects/${slug}/storyboard.md & source.json`);
console.log(`  3. npm run lint:policy -- ${slug}`);
console.log(`  4. npm run typecheck`);
