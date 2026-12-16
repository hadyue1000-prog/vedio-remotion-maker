#!/usr/bin/env node
/**
 * Expressive Cinema Studio v10.2 — Channel-Aware Social Publishing Pack Generator
 *
 * Reads `remotion/studio.config.json` automatically to tailor channel name, language (AR/EN),
 * credit label, audio policy note, description footer, and hashtags!
 *
 * Creates `remotion/out/<slug>-pack/` from a finished export (`remotion/out/<slug>.mp4`):
 *   - `cover.png`  : Crisp cover frame extracted from the rendered MP4
 *   - `publish.md` : Ready-to-upload sheet with hook-title slots, structured description,
 *                    hashtags, pinned comment CTA, and ffprobe/LUFS stats
 *
 * Usage:
 *   node scripts/publish-pack.mjs <slug> [--cover-sec=2.0] [--out-dir=<path>]
 */
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync, spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { loadStudioConfig } from './studio-config-lib.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const REMOTION_ROOT = path.resolve(__dirname, '..');

const studioCfg = loadStudioConfig(REMOTION_ROOT);

const args = process.argv.slice(2);
const positional = args.filter((a) => !a.startsWith('--'));
const slug = positional[0];

if (!slug || args.includes('--help') || args.includes('-h')) {
  console.log('Usage: node scripts/publish-pack.mjs <slug> [--cover-sec=2.0] [--out-dir=<path>]');
  process.exit(slug ? 0 : 1);
}

const mp4Path = path.join(REMOTION_ROOT, 'out', `${slug}.mp4`);
if (!fs.existsSync(mp4Path)) {
  console.error(`Error: Exported video not found: ${mp4Path}`);
  process.exit(1);
}

const outArg = args.find((a) => a.startsWith('--out-dir='));
const packDir = outArg
  ? path.resolve(outArg.slice('--out-dir='.length))
  : path.join(REMOTION_ROOT, 'out', `${slug}-pack`);
fs.mkdirSync(packDir, { recursive: true });

// Probe metadata & loudness
const probe = JSON.parse(
  execFileSync(
    'ffprobe',
    [
      '-v',
      'error',
      '-show_entries',
      'stream=codec_name,width,height,pix_fmt,color_range,color_space,r_frame_rate,bit_rate,sample_rate,channels',
      '-show_entries',
      'format=duration,size',
      '-of',
      'json',
      mp4Path,
    ],
    { encoding: 'utf8' }
  )
);
const v = probe.streams.find((s) => s.width && s.height) ?? {};
const a = probe.streams.find((s) => s.sample_rate) ?? {};
const durationSec = Number(probe.format?.duration || 0);
const sizeMb = (Number(probe.format?.size || 0) / (1024 * 1024)).toFixed(2);

const loudStderr =
  spawnSync('ffmpeg', ['-hide_banner', '-nostats', '-i', mp4Path, '-af', 'ebur128=peak=true', '-f', 'null', '-'], {
    encoding: 'utf8',
  }).stderr || '';
const iMatch = loudStderr.match(/Integrated loudness:\s*\r?\n\s*I:\s*([-0-9.]+)\s*LUFS/);
const tpMatch = loudStderr.match(/True peak:\s*\r?\n\s*Peak:\s*([-0-9.]+)\s*dBFS/);
const iLufs = iMatch ? `${Number(iMatch[1]).toFixed(1)} LUFS` : 'n/a';
const tpDbfs = tpMatch ? `${Number(tpMatch[1]).toFixed(1)} dBFS` : 'n/a';

const coverArg = args.find((a) => a.startsWith('--cover-sec='));
const defaultCoverSec = Math.min(Math.max(0.5, durationSec * 0.12), Math.max(0.5, durationSec - 1.5));
const coverSec = coverArg
  ? Math.max(0, Math.min(Math.max(0, durationSec - 0.1), Number(coverArg.slice('--cover-sec='.length)) || defaultCoverSec))
  : defaultCoverSec;

const coverPng = path.join(packDir, 'cover.png');
execFileSync(
  'ffmpeg',
  ['-y', '-v', 'error', '-ss', coverSec.toFixed(3), '-i', mp4Path, '-frames:v', '1', coverPng],
  { stdio: 'inherit' }
);

const isArabic = studioCfg.channel.language === 'ar';
const sourcePath = path.join(REMOTION_ROOT, 'src', 'projects', slug, 'source.json');
let meta = {
  titleAr: slug,
  speaker: studioCfg.publishing.defaultSpeaker || (isArabic ? '— أضف اسم المتحدث —' : '— Add speaker/host —'),
  lectureTitle: '',
  sourceUrl: '',
  musicChecked: studioCfg.contentProfile.audioPolicy !== 'halal-no-music',
};
if (fs.existsSync(sourcePath)) {
  try {
    meta = { ...meta, ...JSON.parse(fs.readFileSync(sourcePath, 'utf8')) };
  } catch {
    // Ignore malformed optional metadata
  }
}

const hashtagsLine = studioCfg.publishing.hashtags.join(' ');
const creditLabel = studioCfg.publishing.creditLabel || (isArabic ? 'المتحدث' : 'Speaker');
const isHalal = studioCfg.contentProfile.audioPolicy === 'halal-no-music';
const footer = studioCfg.publishing.descriptionFooter;

const publishMd = isArabic
  ? `# حزمة النشر — ${meta.titleAr} (\`${slug}\`)

${durationSec > 60 ? `> تنبيه: مدة الفيديو \`${durationSec.toFixed(2)}s\` تتجاوز \`60s\` — مناسبة ليوتيوب شورتس (حتى 3 دقائق) وتيك توك وريلز، لكن راقب نسبة الإكمال.\n\n` : ''}## 1. الملفات الجاهزة
- **الفيديو النهائي:** \`remotion/out/${slug}.mp4\` (\`${sizeMb} MB\`)
- **صورة الغلاف (\`${v.width}×${v.height}\`):** \`cover.png\` *(مأخوذة عند \`${coverSec.toFixed(2)}s\` — غيّرها بـ \`--cover-sec=X\`)*

## 2. مواصفات البث المعتمدة
| المعيار | القيمة |
|---|---|
| القناة | \`${studioCfg.channel.name}\` (\`${studioCfg.channel.contentType}\`) |
| الدقة والإطارات | \`${v.width}×${v.height}\` · \`${v.r_frame_rate} fps\` |
| الترميز والألوان | \`${v.codec_name}\` · \`${v.pix_fmt}\` (\`${v.color_range ?? 'n/a'}/${v.color_space ?? 'n/a'}\`) |
| الصوت | \`${a.codec_name}\` \`${a.bit_rate ? Math.round(Number(a.bit_rate) / 1000) + 'k' : '?'}\` · \`${a.sample_rate} Hz\` · \`${a.channels}ch\` |
| المدة | \`${durationSec.toFixed(2)}s\` |
| علوّ الصوت | \`${iLufs}\` · True Peak: \`${tpDbfs}\` |

## 3. مقترحات العنوان / الخطّاف (اختر الأقوى ≤ 55 حرفاً)
1. **فضول/سؤال:** *(اكتب خطّافاً يثير الفضول)*
2. **صريح/مباشر:** ${meta.titleAr}
3. **قصصي/تأملي:** *(اكتب جملة قصيرة معبّرة)*

## 4. الوصف المقترح (YouTube / Reels / TikTok)
\`\`\`text
${meta.titleAr}

مقطع بصري من إنتاج قناة «${studioCfg.channel.name}»${isHalal ? ' (بدون موسيقى)' : ''}.
${creditLabel}: ${meta.speaker}${meta.lectureTitle ? `\nالعنوان الأصلي: ${meta.lectureTitle}` : ''}${meta.sourceUrl ? `\nالمصدر: ${meta.sourceUrl}` : ''}${footer ? `\n\n${footer}` : ''}

${hashtagsLine}
\`\`\`

## 5. تعليق مثبّت مقترح (\`Pinned Comment CTA\`)
> *(اكتب سؤالاً قصيراً صادقاً يحفّز التفاعل في التعليقات)*

## 6. قائمة فحص سريعة قبل الرفع
${isHalal ? `- [ ] التحقق من خلوّ الصوت من الموسيقى/الحقوق (\`musicChecked: ${meta.musicChecked}\`)\n` : ''}- [ ] تعيين \`cover.png\` كغلاف للمقطع
- [ ] مراجعة لقطات \`--safezones\` للتأكد من عدم تداخل الشعار أو العنصر البؤري مع أزرار المنصة
- [ ] التأكد من دقة بيانات النسبة والمصدر في الوصف
`
  : `# Publishing Pack — ${meta.titleAr} (\`${slug}\`)

## 1. Ready Assets
- **Master Video:** \`remotion/out/${slug}.mp4\` (\`${sizeMb} MB\`)
- **Cover Frame (\`${v.width}×${v.height}\`):** \`cover.png\` *(captured at \`${coverSec.toFixed(2)}s\` — override with \`--cover-sec=X\`)*

## 2. Broadcast Specs
| Spec | Value |
|---|---|
| Channel | \`${studioCfg.channel.nameEn}\` (\`${studioCfg.channel.contentType}\`) |
| Resolution & FPS | \`${v.width}×${v.height}\` · \`${v.r_frame_rate} fps\` |
| Video Codec & Color | \`${v.codec_name}\` · \`${v.pix_fmt}\` (\`${v.color_range ?? 'n/a'}/${v.color_space ?? 'n/a'}\`) |
| Audio | \`${a.codec_name}\` \`${a.bit_rate ? Math.round(Number(a.bit_rate) / 1000) + 'k' : '?'}\` · \`${a.sample_rate} Hz\` · \`${a.channels}ch\` |
| Duration | \`${durationSec.toFixed(2)}s\` |
| Loudness | \`${iLufs}\` · True Peak: \`${tpDbfs}\` |

## 3. Hook Title Ideas (≤ 55 chars)
1. **Curiosity Hook:** *(Write a sharp question or twist)*
2. **Direct Title:** ${meta.titleAr}
3. **Story Hook:** *(Write an evocative narrative line)*

## 4. Suggested Description
\`\`\`text
${meta.titleAr}

Produced by ${studioCfg.channel.nameEn}${isHalal ? ' (No Music / Foley Only)' : ''}.
${creditLabel}: ${meta.speaker}${meta.lectureTitle ? `\nReference: ${meta.lectureTitle}` : ''}${meta.sourceUrl ? `\nSource: ${meta.sourceUrl}` : ''}${footer ? `\n\n${footer}` : ''}

${hashtagsLine}
\`\`\`

## 5. Pre-Upload Checklist
${isHalal ? `- [ ] Confirm instrument-free audio compliance (\`musicChecked: ${meta.musicChecked}\`)\n` : ''}- [ ] Upload \`cover.png\` as custom thumbnail/cover
- [ ] Verify \`--safezones\` stills for platform UI clearance
- [ ] Verify credits and source links
`;

const mdPath = path.join(packDir, 'publish.md');
fs.writeFileSync(mdPath, publishMd, 'utf8');

console.log(`=== ${studioCfg.channel.nameEn} Studio Publishing Pack Created ===`);
console.log(`Folder : ${packDir}`);
console.log(`Cover  : ${coverPng} (@ ${coverSec.toFixed(2)}s)`);
console.log(`Sheet  : ${mdPath}`);
