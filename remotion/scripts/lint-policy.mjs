#!/usr/bin/env node
/**
 * Sabeel Studio v10.0 — Automated Constitution & Policy Linter
 *
 * Enforces `GEMINI.md` & `.agent/rules/motion.md` in CODE (not just prompt prose!):
 *  - ZERO on-screen text components (`HookTitleBanner`, `KineticKeywordOverlay`, `WatermarkTypography`,
 *    `watermarkText`, `HybridCaptionOverlay`, SVG `<text>`)
 *  - ZERO facial-feature SVG markup (`eye`, `pupil`, `eyebrow`, `mouth`, `lips`, `nostril`)
 *  - ZERO forbidden audio (`ding.wav`, `SFX.ding`)
 *  - ZERO forbidden garments (`showCloak`, `showScarf`)
 *  - ZERO static SVG `<defs>` `id="..."` collisions (requires `useId()`)
 *  - ZERO hardcoded `C:\Users\<name>` paths
 *  - Mandatory `storyboard.md` & valid `source.json` attribution metadata
 *  - Warnings for deprecated multi-mount transitions (`staggerTransition` 6x / `glitchTearTransition` 8x),
 *    bare unfaded `<Audio src={cue.src} volume={cue.volume} />`, and sci-fi HUD naming (`crosshair|reticle|radar`).
 *
 * Usage:
 *   node scripts/lint-policy.mjs <slug> [--strict] [--json]
 *   node scripts/lint-policy.mjs --all [--strict] [--json]
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const REMOTION_ROOT = path.resolve(__dirname, '..');

function walkTsFiles(dir) {
  const out = [];
  if (!fs.existsSync(dir)) return out;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walkTsFiles(full));
    else if (/\.(ts|tsx|mjs|js)$/.test(entry.name)) out.push(full);
  }
  return out;
}

/** Strip line/block comments conservatively so docblock examples don't trigger false positives */
function stripComments(src) {
  return src.replace(/\/\*[\s\S]*?\*\//g, (m) => m.replace(/[^\n]/g, ' ')).replace(/\/\/[^\n]*/g, '');
}

function lineNumberAt(src, index) {
  let line = 1;
  for (let i = 0; i < index; i++) {
    if (src.charCodeAt(i) === 10) line++;
  }
  return line;
}

export function lintProject(remotionRoot, slug) {
  const projDir = path.join(remotionRoot, 'src', 'projects', slug);
  const issues = [];
  const push = (severity, rule, file, line, message) => {
    issues.push({
      severity,
      rule,
      file: path.relative(remotionRoot, file).replace(/\\/g, '/'),
      line,
      message,
    });
  };

  if (!fs.existsSync(projDir)) {
    push('error', 'PROJECT_MISSING', projDir, 0, `Project folder does not exist: ${slug}`);
    return { slug, issues, errors: 1, warnings: 0 };
  }

  // 1. Required metadata files
  const storyboardPath = path.join(projDir, 'storyboard.md');
  if (!fs.existsSync(storyboardPath)) {
    push('error', 'REQUIRED_STORYBOARD', storyboardPath, 0, 'Missing mandatory storyboard.md.');
  }
  const sourcePath = path.join(projDir, 'source.json');
  if (!fs.existsSync(sourcePath)) {
    push('error', 'REQUIRED_SOURCE_JSON', sourcePath, 0, 'Missing source.json (speaker attribution & Content ID log).');
  } else {
    try {
      const s = JSON.parse(fs.readFileSync(sourcePath, 'utf8'));
      if (!s.speaker || typeof s.speaker !== 'string' || !s.speaker.trim()) {
        push('warning', 'SOURCE_SPEAKER_EMPTY', sourcePath, 1, 'source.json has empty `speaker` field.');
      }
      if (s.musicChecked === false) {
        push('warning', 'MUSIC_NOT_AUDITED', sourcePath, 1, 'source.json `musicChecked` is still false — verify zero instruments before publishing.');
      }
    } catch (e) {
      push('error', 'INVALID_SOURCE_JSON', sourcePath, 1, `Invalid JSON in source.json: ${e.message}`);
    }
  }

  const errorRules = [
    {
      rule: 'ZERO_TEXT_COMPONENT',
      re: /\b(HookTitleBanner|KineticKeywordOverlay|WatermarkTypography|HybridCaptionOverlay)\b/g,
      msg: (m) => `Forbidden on-screen text component "${m[1]}" violates v10.0 ZERO Text rule.`,
    },
    {
      rule: 'ZERO_TEXT_PROP',
      re: /\bwatermarkText\s*=/g,
      msg: () => 'Forbidden `watermarkText` prop violates v10.0 ZERO Text rule.',
    },
    {
      rule: 'ZERO_SVG_TEXT',
      re: /<text(?:\s|>)/g,
      msg: () => 'Forbidden SVG `<text>` element violates v10.0 ZERO Text rule.',
    },
    {
      rule: 'NO_FORBIDDEN_SFX',
      re: /(?:ding\.wav|\bSFX\.ding\b|\bstudioSfx\.ding\b)/g,
      msg: (m) => `Forbidden SFX "${m[0]}" — use silky halal \`logoSilkBloom\` instead.`,
    },
    {
      rule: 'NO_FORBIDDEN_GARMENT',
      re: /\b(showCloak|showScarf)\s*=\s*\{?\s*true/g,
      msg: (m) => `Forbidden legacy garment prop "${m[1]}" — use canonical steady Arabic Thobe.`,
    },
    {
      rule: 'NO_HARDCODED_SVG_ID',
      re: /<(?:linearGradient|radialGradient|clipPath|mask|filter|pattern)\b[^>]*\bid=["'][^"'${}]+["']/g,
      msg: () => 'Static SVG <defs> id="..." risks DOM collision — generate with React `useId()`.',
    },
    {
      rule: 'NO_HARDCODED_USER_PATH',
      re: /['"][A-Za-z]:(?:\\+|\/)Users(?:\\+|\/)[^'"\\/\n]+/g,
      msg: () => 'Hardcoded personal user path detected — use relative paths or env vars.',
    },
    {
      rule: 'NO_FACIAL_FEATURES',
      re: /<(?:circle|ellipse|path|line)\b[^>]*\b(?:id|className|data-part)=["'][^"']*(?:eyebrow|pupil|nostril|mouth|lips|\beye[sLR]?\b)[^"']*["']/gi,
      msg: () => 'Possible facial-feature SVG markup detected — characters must be 100% faceless.',
    },
  ];

  const warningRules = [
    {
      rule: 'DEPRECATED_MULTI_MOUNT_TRANSITION',
      re: /\b(staggerTransition|glitchTearTransition)\b/g,
      msg: (m) => `Deprecated "${m[1]}" mounts scene children 6–8x — prefer single-mount v10 transitions or hard cut.`,
    },
    {
      rule: 'UNFADED_SFX_AUDIO',
      re: /<Audio\b[^>]*volume=\{\s*cue\.volume\s*\}/g,
      msg: () => 'Bare `<Audio volume={cue.volume} />` can click when trimmed — prefer `<FadedSfxTrack />`.',
    },
    {
      rule: 'POSSIBLE_SCIFI_HUD',
      re: /\b(Crosshair|Reticle|RadarSweep|LockOnChevron|WireframeRoof|TranslucentRoofWireframe)\b/g,
      msg: (m) => `Sci-fi/HUD motif "${m[1]}" may clash with spiritual aesthetic — consider SacredMetaphors.`,
    },
    {
      rule: 'LEGACY_TOP_WATERMARK_OFFSET',
      re: /<TopCornerSignature\b[^>]*\btop=\{\s*(?:[0-9]{1,2}|1[0-5][0-9])\s*\}/g,
      msg: () => 'TopCornerSignature `top` < 160px can collide with Shorts/Reels/TikTok top chrome (v10 default is 188).',
    },
    {
      rule: 'RASTER_BG_IMAGE_DISCOURAGED',
      re: /\bbgImage\s*=\s*(?:\{[^}]*(?:plates\.|['"`][^'"`]+\.(?:jpg|jpeg|png|webp))|['"`][^'"`]+\.(?:jpg|jpeg|png|webp))/gi,
      msg: () => 'Official Sabeel standard uses 100% code-built True 2.5D Stage-Lock SVG backdrops (`components/SceneBackdrops.tsx`) instead of raster `bgImage` plates.',
    },
  ];

  const mainPath = path.join(projDir, 'Main.tsx');
  if (fs.existsSync(mainPath)) {
    const mainCode = stripComments(fs.readFileSync(mainPath, 'utf8'));
    if (!/\bdir\s*=\s*["']rtl["']/.test(mainCode)) {
      push('warning', 'MISSING_RTL_DIR', mainPath, 1, 'Main.tsx root wrapper should declare `dir="rtl"` for Arabic content.');
    }
    if (!/\blang\s*=\s*["']ar["']/.test(mainCode)) {
      push('warning', 'MISSING_AR_LANG', mainPath, 1, 'Main.tsx root wrapper should declare `lang="ar"` for Arabic content.');
    }
    if (/\bTransitionSeries\b/.test(mainCode) && !/\bFadedSfxTrack\b/.test(mainCode)) {
      push('warning', 'MISSING_TRANSITION_SFX_TRACK', mainPath, 1, 'Main.tsx uses `<TransitionSeries>` without `<FadedSfxTrack />` — pair scene transitions with audible click-free halal SFX (`buildTransitionSfxCues`).');
    }
  }

  for (const file of walkTsFiles(projDir)) {
    const raw = fs.readFileSync(file, 'utf8');
    const code = stripComments(raw);

    for (const r of errorRules) {
      r.re.lastIndex = 0;
      let m;
      while ((m = r.re.exec(code)) !== null) {
        push('error', r.rule, file, lineNumberAt(code, m.index), r.msg(m));
      }
    }
    for (const r of warningRules) {
      r.re.lastIndex = 0;
      let m;
      while ((m = r.re.exec(code)) !== null) {
        push('warning', r.rule, file, lineNumberAt(code, m.index), r.msg(m));
      }
    }
  }

  const errors = issues.filter((i) => i.severity === 'error').length;
  const warnings = issues.filter((i) => i.severity === 'warning').length;
  return { slug, issues, errors, warnings };
}

function runCli() {
  const args = process.argv.slice(2);
  if (args.length === 0 || args.includes('--help') || args.includes('-h')) {
    console.log('Usage: node scripts/lint-policy.mjs <slug> [--strict] [--json]');
    console.log('       node scripts/lint-policy.mjs --all [--strict] [--json]');
    process.exit(0);
  }

  const strict = args.includes('--strict');
  const asJson = args.includes('--json');
  const lintAll = args.includes('--all');
  const positional = args.filter((a) => !a.startsWith('--'));

  const projectsRoot = path.join(REMOTION_ROOT, 'src', 'projects');
  const slugs = lintAll
    ? fs
        .readdirSync(projectsRoot, { withFileTypes: true })
        .filter((d) => d.isDirectory())
        .map((d) => d.name)
        .sort()
    : positional;

  const results = slugs.map((s) => lintProject(REMOTION_ROOT, s));
  const totalErrors = results.reduce((a, r) => a + r.errors, 0);
  const totalWarnings = results.reduce((a, r) => a + r.warnings, 0);

  if (asJson) {
    console.log(JSON.stringify({ totalErrors, totalWarnings, results }, null, 2));
  } else {
    for (const r of results) {
      const badge = r.errors > 0 ? 'FAIL' : r.warnings > 0 ? 'WARN' : 'PASS';
      console.log(`[${badge}] ${r.slug} (${r.errors} errors, ${r.warnings} warnings)`);
      for (const i of r.issues) {
        const loc = i.line > 0 ? `${i.file}:${i.line}` : i.file;
        console.log(`   ${i.severity.toUpperCase().padEnd(7)} [${i.rule}] ${loc} — ${i.message}`);
      }
    }
    console.log(`\nSummary: ${results.length} project(s) scanned | ${totalErrors} error(s) | ${totalWarnings} warning(s)`);
  }

  if (totalErrors > 0 || (strict && totalWarnings > 0)) {
    process.exitCode = 1;
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  runCli();
}
