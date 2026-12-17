#!/usr/bin/env node
/**
 * Universal Remotion Expressive Cinema Studio — Channel Setup CLI Wizard
 *
 * Configure your own channel logo, name, content niche, language/RTL-LTR, colors,
 * aspect ratio, character style, text policy, and audio policy in seconds!
 *
 * Interactive mode:
 *   npm run setup
 *
 * Non-interactive one-liner mode:
 *   npm run setup -- \
 *     --name="آفاق" --name-en="Afaq" --slug-prefix="afaq" \
 *     --logo="../my-logo.png" --type=tech-science \
 *     --lang=ar --dir=rtl --ratio=9:16 \
 *     --primary="#38BDF8" --text=allow --audio=free
 *
 * Other commands:
 *   npm run setup -- --show          # Print active channel configuration
 *   npm run setup -- --list-types    # List all built-in content type presets
 *   npm run setup -- --reset         # Restore default Sabeel profile
 */
import path from 'node:path';
import readline from 'node:readline/promises';
import { stdin as input, stdout as output } from 'node:process';
import { fileURLToPath } from 'node:url';
import {
  ASPECT_RATIO_PRESETS,
  CONTENT_TYPE_PRESETS,
  DEFAULT_STUDIO_CONFIG,
  installLogoFile,
  loadStudioConfig,
  resolveStudioConfig,
  sanitizeSlugPrefix,
  saveStudioConfig,
  syncAgentChannelProfile,
} from './studio-config-lib.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const REMOTION_ROOT = path.resolve(__dirname, '..');
const REPO_ROOT = path.resolve(REMOTION_ROOT, '..');

const args = process.argv.slice(2);

if (args.includes('--help') || args.includes('-h')) {
  console.log(`
Expressive Cinema Studio — Channel Setup CLI
=============================================
Interactive wizard:
  npm run setup

Visual browser setup (drag-and-drop logo + live preview):
  npm run setup:ui

Non-interactive flags:
  --name="<channel name>"       Primary channel name (e.g. "آفاق" or "Nova Studio")
  --name-en="<english name>"    Latin/English name
  --slug-prefix="<prefix>"      Default slug prefix for new projects (e.g. "afaq")
  --tagline="<tagline>"         Short channel tagline
  --logo="<path/to/logo.png>"   Upload/copy local logo (png/svg/webp/jpg) into public/brand/
  --type=<preset>               ${Object.keys(CONTENT_TYPE_PRESETS).join(' | ')}
  --custom-type="<desc>"        Custom niche description (used when --type=custom or extra notes)
  --lang=<code>                 Language code (ar, en, fr, tr, ur, id, ...)
  --dir=rtl|ltr                 Visual flow & UI direction
  --ratio=9:16|16:9|1:1|4:5     Video aspect ratio preset
  --fps=24|25|30|60             Frame rate (default: 30)
  --primary="#RRGGBB"           Primary brand color
  --accent="#RRGGBB"            Secondary accent color
  --glow="#RRGGBB"              Glow / highlight color
  --bg="#RRGGBB"                Dark background color
  --garment=thobe|legacy        Default character garment
  --character=faceless-thobe|faceless-modern|motion-graphics-only
  --text=allow|zero             Allow on-screen text/captions or enforce pure visual zero-text
  --faces=allow|zero            Faceless policy (default: zero)
  --audio=halal-no-music|ambient-sfx|free
  --watermark=top-right|top-left|off
  --outro=luminous-float|overlay|full|off
  --hashtags="#tag1,#tag2"      Comma-separated default hashtags
  --footer="<text>"             Default video description footer
  --speaker="<name>"            Default speaker / host credit

Inspection & utilities:
  --show                        Show current studio.config.json summary
  --list-types                  List all available content type presets
  --reset                       Reset studio.config.json to default profile
`);
  process.exit(0);
}

if (args.includes('--list-types')) {
  console.log('\nAvailable Content Type Presets:\n');
  for (const [id, p] of Object.entries(CONTENT_TYPE_PRESETS)) {
    console.log(`  ${p.icon}  ${id.padEnd(22)} ${p.labelEn} | ${p.labelAr}`);
    console.log(`      ${p.descriptionEn}`);
    console.log(
      `      Defaults: mood=${p.defaultMood}, text=${p.allowOnScreenText ? 'allow' : 'zero'}, audio=${p.audioPolicy}, primary=${p.colors.primary}\n`
    );
  }
  process.exit(0);
}

if (args.includes('--show')) {
  const cfg = loadStudioConfig(REMOTION_ROOT);
  const preset = CONTENT_TYPE_PRESETS[cfg.channel.contentType];
  console.log('\n=== Active Studio Channel Profile ===');
  console.log(`Channel       : ${cfg.channel.name} (${cfg.channel.nameEn}) [prefix: ${cfg.channel.slugPrefix}]`);
  console.log(`Content Type  : ${cfg.channel.contentType} — ${preset?.labelEn ?? 'Custom'} / ${preset?.labelAr ?? ''}`);
  if (cfg.channel.contentTypeCustom) {
    console.log(`Custom Niche  : ${cfg.channel.contentTypeCustom}`);
  }
  console.log(`Language/Dir  : ${cfg.channel.language} (${cfg.channel.direction.toUpperCase()})`);
  console.log(`Logo Asset    : remotion/public/${cfg.brand.logoFile}`);
  console.log(`Watermark     : ${cfg.brand.showWatermark ? `${cfg.brand.watermarkPosition} (${cfg.brand.watermarkHeight}px)` : 'OFF'}`);
  console.log(`Outro         : ${cfg.brand.outroEnabled ? `${cfg.brand.outroMode} @ ${cfg.brand.outroAnchorYPercent}%` : 'OFF'}`);
  console.log(`Colors        : primary=${cfg.brand.colors.primary} accent=${cfg.brand.colors.accent} glow=${cfg.brand.colors.glow} bg=${cfg.brand.colors.backgroundDark}`);
  console.log(`Video Format  : ${cfg.video.aspectRatio} (${cfg.video.width}x${cfg.video.height} @ ${cfg.video.fps}fps)`);
  console.log(`Policies      : text=${cfg.contentProfile.allowOnScreenText ? 'allowed' : 'ZERO'} | faces=${cfg.contentProfile.allowFacialFeatures ? 'allowed' : 'ZERO'} | audio=${cfg.contentProfile.audioPolicy} | character=${cfg.contentProfile.characterMode}`);
  console.log(`Hashtags      : ${cfg.publishing.hashtags.join(' ')}\n`);
  process.exit(0);
}

if (args.includes('--reset')) {
  const saved = saveStudioConfig(REMOTION_ROOT, DEFAULT_STUDIO_CONFIG);
  const profilePath = syncAgentChannelProfile(REPO_ROOT, saved);
  console.log('Restored default studio.config.json & synced', path.relative(REPO_ROOT, profilePath));
  process.exit(0);
}

const getOpt = (prefix) => {
  const hit = args.find((a) => a.startsWith(prefix));
  return hit ? hit.slice(prefix.length).replace(/^["']|["']$/g, '') : undefined;
};

const hasDirectFlags = args.some((a) => a.startsWith('--'));

if (hasDirectFlags) {
  const current = loadStudioConfig(REMOTION_ROOT);
  const next = structuredClone(current);

  const typeFlag = getOpt('--type=');
  if (typeFlag) {
    if (!(typeFlag in CONTENT_TYPE_PRESETS)) {
      console.error(`Error: Unknown --type="${typeFlag}". Run --list-types to see valid values.`);
      process.exit(1);
    }
    const preset = CONTENT_TYPE_PRESETS[typeFlag];
    next.channel.contentType = typeFlag;
    next.brand.colors = { ...preset.colors };
    next.contentProfile.defaultMood = preset.defaultMood;
    next.contentProfile.visualStyle = preset.visualStyle;
    next.contentProfile.characterMode = preset.characterMode;
    next.contentProfile.defaultGarment = preset.defaultGarment;
    next.contentProfile.defaultHeadwear = preset.defaultHeadwear;
    next.contentProfile.defaultThobePreset = preset.defaultThobePreset;
    next.contentProfile.allowOnScreenText = preset.allowOnScreenText;
    next.contentProfile.allowFacialFeatures = preset.allowFacialFeatures;
    next.contentProfile.audioPolicy = preset.audioPolicy;
    next.contentProfile.outroSound = preset.outroSound;
    next.publishing.hashtags =
      next.channel.direction === 'rtl' ? [...preset.defaultHashtagsAr] : [...preset.defaultHashtagsEn];
    next.publishing.descriptionFooter =
      next.channel.direction === 'rtl' ? preset.defaultFooterAr : preset.defaultFooterEn;
  }

  const nameFlag = getOpt('--name=');
  const nameEnFlag = getOpt('--name-en=');
  const slugPrefixFlag = getOpt('--slug-prefix=');
  const taglineFlag = getOpt('--tagline=');
  const customTypeFlag = getOpt('--custom-type=');
  const langFlag = getOpt('--lang=');
  const dirFlag = getOpt('--dir=');

  if (nameFlag !== undefined) next.channel.name = nameFlag;
  if (nameEnFlag !== undefined) next.channel.nameEn = nameEnFlag;
  if (slugPrefixFlag !== undefined) next.channel.slugPrefix = sanitizeSlugPrefix(slugPrefixFlag, next.channel.slugPrefix);
  else if (nameEnFlag) next.channel.slugPrefix = sanitizeSlugPrefix(nameEnFlag, next.channel.slugPrefix);
  if (taglineFlag !== undefined) next.channel.tagline = taglineFlag;
  if (customTypeFlag !== undefined) next.channel.contentTypeCustom = customTypeFlag;
  if (langFlag !== undefined) next.channel.language = langFlag.toLowerCase();
  if (dirFlag === 'rtl' || dirFlag === 'ltr') {
    next.channel.direction = dirFlag;
    next.brand.watermarkPosition = dirFlag === 'rtl' ? 'top-right' : 'top-left';
    next.publishing.creditLabel = dirFlag === 'rtl' ? 'المتحدث' : 'Speaker';
    if (typeFlag && CONTENT_TYPE_PRESETS[typeFlag]) {
      const p = CONTENT_TYPE_PRESETS[typeFlag];
      next.publishing.hashtags = dirFlag === 'rtl' ? [...p.defaultHashtagsAr] : [...p.defaultHashtagsEn];
      next.publishing.descriptionFooter = dirFlag === 'rtl' ? p.defaultFooterAr : p.defaultFooterEn;
    }
  }

  const logoFlag = getOpt('--logo=');
  if (logoFlag) {
    next.brand.logoFile = installLogoFile(REMOTION_ROOT, logoFlag, `${next.channel.slugPrefix}-logo`);
    console.log(`  + Installed logo -> remotion/public/${next.brand.logoFile}`);
  }

  const ratioFlag = getOpt('--ratio=');
  if (ratioFlag) {
    if (!(ratioFlag in ASPECT_RATIO_PRESETS)) {
      console.error(`Error: Unknown --ratio="${ratioFlag}". Allowed: ${Object.keys(ASPECT_RATIO_PRESETS).join(', ')}`);
      process.exit(1);
    }
    const spec = ASPECT_RATIO_PRESETS[ratioFlag];
    next.video.aspectRatio = ratioFlag;
    next.video.width = spec.width;
    next.video.height = spec.height;
  }
  const fpsFlag = getOpt('--fps=');
  if (fpsFlag) next.video.fps = Number(fpsFlag);

  const primaryFlag = getOpt('--primary=');
  const accentFlag = getOpt('--accent=');
  const glowFlag = getOpt('--glow=');
  const bgFlag = getOpt('--bg=');
  if (primaryFlag) next.brand.colors.primary = primaryFlag;
  if (accentFlag) next.brand.colors.accent = accentFlag;
  if (glowFlag) next.brand.colors.glow = glowFlag;
  if (bgFlag) next.brand.colors.backgroundDark = bgFlag;

  const garmentFlag = getOpt('--garment=');
  if (garmentFlag === 'thobe' || garmentFlag === 'legacy') next.contentProfile.defaultGarment = garmentFlag;
  const charFlag = getOpt('--character=');
  if (charFlag) next.contentProfile.characterMode = charFlag;
  const textFlag = getOpt('--text=');
  if (textFlag === 'allow' || textFlag === 'true') next.contentProfile.allowOnScreenText = true;
  if (textFlag === 'zero' || textFlag === 'false') next.contentProfile.allowOnScreenText = false;
  const facesFlag = getOpt('--faces=');
  if (facesFlag === 'allow' || facesFlag === 'true') next.contentProfile.allowFacialFeatures = true;
  if (facesFlag === 'zero' || facesFlag === 'false') next.contentProfile.allowFacialFeatures = false;
  const audioFlag = getOpt('--audio=');
  if (audioFlag) next.contentProfile.audioPolicy = audioFlag;

  const wmFlag = getOpt('--watermark=');
  if (wmFlag === 'off' || wmFlag === 'none') next.brand.showWatermark = false;
  else if (wmFlag === 'top-right' || wmFlag === 'top-left') {
    next.brand.showWatermark = true;
    next.brand.watermarkPosition = wmFlag;
  }

  const outroFlag = getOpt('--outro=');
  if (outroFlag === 'off' || outroFlag === 'none') next.brand.outroEnabled = false;
  else if (outroFlag === 'luminous-float' || outroFlag === 'overlay' || outroFlag === 'full') {
    next.brand.outroEnabled = true;
    next.brand.outroMode = outroFlag;
  }

  const hashtagsFlag = getOpt('--hashtags=');
  if (hashtagsFlag !== undefined) {
    next.publishing.hashtags = hashtagsFlag
      .split(/[,\s]+/)
      .map((s) => s.trim())
      .filter(Boolean)
      .map((s) => (s.startsWith('#') ? s : `#${s}`));
  }
  const footerFlag = getOpt('--footer=');
  if (footerFlag !== undefined) next.publishing.descriptionFooter = footerFlag;
  const speakerFlag = getOpt('--speaker=');
  if (speakerFlag !== undefined) next.publishing.defaultSpeaker = speakerFlag;

  const saved = saveStudioConfig(REMOTION_ROOT, next);
  const profilePath = syncAgentChannelProfile(REPO_ROOT, saved);
  console.log(`\nChannel profile saved to remotion/studio.config.json!`);
  console.log(`AI agent profile synced -> ${path.relative(REPO_ROOT, profilePath)}`);
  console.log(`Create your first episode:`);
  console.log(`  npm run new -- ${saved.channel.slugPrefix}-ep01 --title="First Episode"\n`);
  process.exit(0);
}

// --- Interactive CLI Wizard ---
async function runInteractive() {
  const rl = readline.createInterface({ input, output });
  try {
    const cur = loadStudioConfig(REMOTION_ROOT);
    const ask = async (label, defVal = '') => {
      const suffix = defVal ? ` [${defVal}]` : '';
      const ans = (await rl.question(`${label}${suffix}: `)).trim();
      return ans || defVal;
    };

    console.log('\n=============================================================');
    console.log('  Expressive Cinema Studio — Interactive Channel Setup Wizard');
    console.log('  (Tip: Run `npm run setup:ui` for drag-and-drop visual UI!)');
    console.log('=============================================================\n');

    const name = await ask('1) Channel Name (اسم القناة)', cur.channel.name);
    const nameEn = await ask('2) Channel Name in English', cur.channel.nameEn);
    const slugPrefix = sanitizeSlugPrefix(
      await ask('3) Project Slug Prefix (بادئة المشاريع)', sanitizeSlugPrefix(nameEn, cur.channel.slugPrefix)),
      cur.channel.slugPrefix
    );
    const tagline = await ask('4) Short Tagline (وصف قصير للقناة)', cur.channel.tagline);

    const language = (await ask('5) Primary Language (ar / en / fr / tr / ur / id)', cur.channel.language)).toLowerCase();
    const defaultDir = ['ar', 'ur', 'fa', 'he'].includes(language) ? 'rtl' : 'ltr';
    const dirAns = (await ask('6) Visual Direction (rtl / ltr)', defaultDir)).toLowerCase();
    const direction = dirAns === 'ltr' ? 'ltr' : 'rtl';

    console.log('\n7) Choose Content Type Preset (نوع المحتوى):');
    const typeIds = Object.keys(CONTENT_TYPE_PRESETS);
    typeIds.forEach((id, i) => {
      const p = CONTENT_TYPE_PRESETS[id];
      const mark = id === cur.channel.contentType ? ' *' : '';
      console.log(`   [${i + 1}] ${id.padEnd(21)} — ${p.labelEn} (${p.labelAr})${mark}`);
    });
    const curTypeIdx = Math.max(1, typeIds.indexOf(cur.channel.contentType) + 1);
    const typeChoice = await ask('   Select number or preset ID', String(curTypeIdx));
    let contentType = cur.channel.contentType;
    if (/^\d+$/.test(typeChoice)) {
      const idx = Number(typeChoice) - 1;
      if (idx >= 0 && idx < typeIds.length) contentType = typeIds[idx];
    } else if (typeChoice in CONTENT_TYPE_PRESETS) {
      contentType = typeChoice;
    }
    const preset = CONTENT_TYPE_PRESETS[contentType];
    const contentTypeCustom =
      contentType === 'custom'
        ? await ask('   Describe your custom content niche', cur.channel.contentTypeCustom)
        : await ask('   Optional extra niche notes (leave blank to skip)', cur.channel.contentTypeCustom);

    const logoInput = await ask(
      `8) Path to your Channel Logo file (PNG/SVG/WEBP/JPG) or press Enter to keep "${cur.brand.logoFile}"`,
      ''
    );
    let logoFile = cur.brand.logoFile;
    if (logoInput) {
      const cleanPath = logoInput.replace(/^["']|["']$/g, '');
      logoFile = installLogoFile(REMOTION_ROOT, cleanPath, `${slugPrefix}-logo`);
      console.log(`   + Copied logo into remotion/public/${logoFile}`);
    }

    console.log('\n9) Video Aspect Ratio (أبعاد الفيديو):');
    const ratioIds = Object.keys(ASPECT_RATIO_PRESETS);
    ratioIds.forEach((id, i) => {
      const r = ASPECT_RATIO_PRESETS[id];
      console.log(`   [${i + 1}] ${id.padEnd(5)} (${r.width}x${r.height}) — ${r.platforms}`);
    });
    const curRatioIdx = Math.max(1, ratioIds.indexOf(cur.video.aspectRatio) + 1);
    const ratioAns = await ask('   Select number or ratio', String(curRatioIdx));
    let aspectRatio = cur.video.aspectRatio;
    if (/^\d+$/.test(ratioAns)) {
      const idx = Number(ratioAns) - 1;
      if (idx >= 0 && idx < ratioIds.length) aspectRatio = ratioIds[idx];
    } else if (ratioAns in ASPECT_RATIO_PRESETS) {
      aspectRatio = ratioAns;
    }
    const ratioSpec = ASPECT_RATIO_PRESETS[aspectRatio];

    const primary = await ask('10) Primary Brand Color (#RRGGBB)', preset.colors.primary);
    const accent = await ask('11) Accent Color (#RRGGBB)', preset.colors.accent);
    const allowTextAns = await ask(
      '12) Allow On-Screen Text/Captions? (yes / no — "no" = 100% Pure Visual)',
      preset.allowOnScreenText ? 'yes' : 'no'
    );
    const allowOnScreenText = /^y(es)?$/i.test(allowTextAns);

    const audioPolicyAns = await ask(
      '13) Audio Policy (halal-no-music / ambient-sfx / free)',
      preset.audioPolicy
    );
    const audioPolicy = ['halal-no-music', 'ambient-sfx', 'free'].includes(audioPolicyAns)
      ? audioPolicyAns
      : preset.audioPolicy;

    const defaultSpeaker = await ask('14) Default Speaker / Host Name (optional)', cur.publishing.defaultSpeaker);
    const defaultTags = (direction === 'rtl' ? preset.defaultHashtagsAr : preset.defaultHashtagsEn).join(' ');
    const tagsAns = await ask('15) Default Hashtags (space separated)', defaultTags);
    const hashtags = tagsAns
      .split(/[,\s]+/)
      .map((s) => s.trim())
      .filter(Boolean)
      .map((s) => (s.startsWith('#') ? s : `#${s}`));

    const nextConfig = resolveStudioConfig({
      channel: {
        name,
        nameEn,
        slugPrefix,
        tagline,
        language,
        direction,
        contentType,
        contentTypeCustom,
      },
      brand: {
        logoFile,
        showWatermark: true,
        watermarkPosition: direction === 'rtl' ? 'top-right' : 'top-left',
        watermarkHeight: cur.brand.watermarkHeight,
        watermarkOpacity: cur.brand.watermarkOpacity,
        showProgressBar: true,
        outroEnabled: true,
        outroMode: cur.brand.outroMode,
        outroAnchorYPercent: cur.brand.outroAnchorYPercent,
        colors: {
          ...preset.colors,
          primary,
          accent,
        },
      },
      contentProfile: {
        defaultMood: preset.defaultMood,
        visualStyle: preset.visualStyle,
        characterMode: preset.characterMode,
        defaultGarment: preset.defaultGarment,
        defaultHeadwear: preset.defaultHeadwear,
        defaultThobePreset: preset.defaultThobePreset,
        allowOnScreenText,
        allowFacialFeatures: preset.allowFacialFeatures,
        audioPolicy,
        outroSound: preset.outroSound,
      },
      video: {
        aspectRatio,
        width: ratioSpec.width,
        height: ratioSpec.height,
        fps: 30,
      },
      publishing: {
        defaultSpeaker,
        creditLabel: direction === 'rtl' ? 'المتحدث' : 'Speaker',
        descriptionFooter: direction === 'rtl' ? preset.defaultFooterAr : preset.defaultFooterEn,
        hashtags,
      },
    });

    const saved = saveStudioConfig(REMOTION_ROOT, nextConfig);
    const profilePath = syncAgentChannelProfile(REPO_ROOT, saved);

    console.log('\n✅ Channel Studio configured successfully!');
    console.log(`   Config : remotion/studio.config.json`);
    console.log(`   Logo   : remotion/public/${saved.brand.logoFile}`);
    console.log(`   AI Rule: ${path.relative(REPO_ROOT, profilePath)}`);
    console.log(`\nNext steps:`);
    console.log(`   1. Create an episode : npm run new -- ${saved.channel.slugPrefix}-ep01 --title="Episode 1"`);
    console.log(`   2. Open Studio UI    : npm run dev\n`);
  } finally {
    rl.close();
  }
}

runInteractive().catch((err) => {
  console.error('Setup failed:', err.message);
  process.exit(1);
});
