#!/usr/bin/env node
/**
 * Sabeel Studio v10.0 — Automated Social Publishing Pack Generator
 *
 * Creates `remotion/out/<slug>-pack/` from a finished export (`remotion/out/<slug>.mp4`):
 *   - `cover.png`  : Crisp text-free 1080x1920 cinema cover frame (for Reels Grid / TikTok Profile)
 *   - `publish.md` : Arabic upload sheet (3 hook-title slots, structured description with speaker credit
 *                    read from `source.json`, hashtags, pinned comment CTA, and ffprobe/LUFS stats)
 *
 * Usage:
 *   node scripts/publish-pack.mjs <slug> [--cover-sec=2.0] [--out-dir=<path>]
 */
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync, spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const REMOTION_ROOT = path.resolve(__dirname, '..');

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

// Load optional source.json attribution
const sourcePath = path.join(REMOTION_ROOT, 'src', 'projects', slug, 'source.json');
let meta = { titleAr: slug, speaker: '— أضف اسم المتحدث —', lectureTitle: '', sourceUrl: '', musicChecked: false };
if (fs.existsSync(sourcePath)) {
  try {
    meta = { ...meta, ...JSON.parse(fs.readFileSync(sourcePath, 'utf8')) };
  } catch {
    // Ignore malformed optional metadata
  }
}

const durationWarn =
  durationSec > 60
    ? `> تنبيه: مدة الفيديو \`${durationSec.toFixed(2)}s\` تتجاوز \`60s\` — مناسبة ليوتيوب شورتس (حتى 3 دقائق) وتيك توك وريلز، لكن راقب نسبة الإكمال.\n\n`
    : '';

const publishMd = `# حزمة النشر — ${meta.titleAr} (\`${slug}\`)

${durationWarn}## 1. الملفات الجاهزة
- **الفيديو النهائي:** \`remotion/out/${slug}.mp4\` (\`${sizeMb} MB\`)
- **صورة الغلاف (1080×1920 نظيفة بلا نص):** \`cover.png\` *(مأخوذة عند \`${coverSec.toFixed(2)}s\` — غيّرها بـ \`--cover-sec=X\`)*

## 2. مواصفات البث المعتمدة
| المعيار | القيمة |
|---|---|
| الدقة والإطارات | \`${v.width}×${v.height}\` · \`${v.r_frame_rate} fps\` |
| الترميز والألوان | \`${v.codec_name}\` · \`${v.pix_fmt}\` (\`${v.color_range ?? 'n/a'}/${v.color_space ?? 'n/a'}\`) |
| الصوت | \`${a.codec_name}\` \`${a.bit_rate ? Math.round(Number(a.bit_rate) / 1000) + 'k' : '?'}\` · \`${a.sample_rate} Hz\` · \`${a.channels}ch\` |
| المدة | \`${durationSec.toFixed(2)}s\` |
| علوّ الصوت | \`${iLufs}\` · True Peak: \`${tpDbfs}\` |

## 3. مقترحات العنوان / الخطّاف (اختر الأقوى ≤ 55 حرفاً)
1. **فضول/سؤال:** *(مثال: لحظة واحدة تغيّر نظرتك للخلوة...)*
2. **صريح/مباشر:** ${meta.titleAr}
3. **تأملي/قصصي:** *(مثال: مشهد صامت سيبقى في قلبك طويلاً)*

## 4. الوصف المقترح (YouTube Shorts / Reels / TikTok)
\`\`\`text
${meta.titleAr}

مقطع بصري تعبيري من إنتاج قناة «سبيل» (بدون موسيقى).
المتحدث: ${meta.speaker}${meta.lectureTitle ? `\nالمحاضرة: ${meta.lectureTitle}` : ''}${meta.sourceUrl ? `\nالمصدر: ${meta.sourceUrl}` : ''}

شارك المقطع مع من تحب له الخير، فالدالّ على الخير كفاعله.

#سبيل #مواعظ #رقائق #تأملات #محتوى_هادف #شورتس
\`\`\`

## 5. تعليق مثبّت مقترح (\`Pinned Comment CTA\`)
> *(اكتب سؤالاً قصيراً صادقاً يحفّز التأمّل والرد في التعليقات دون تكلّف)*

## 6. قائمة فحص سريعة قبل الرفع
- [ ] التحقق من خلوّ الصوت الأصلي من الموسيقى/الحقوق (\`musicChecked: ${meta.musicChecked}\`)
- [ ] تعيين \`cover.png\` كغلاف لشبكة Reels وTikTok
- [ ] مراجعة لقطات \`--safezones\` للتأكد من عدم تداخل الشعار أو العنصر البؤري مع أزرار المنصة
- [ ] ذكر اسم المتحدث في الوصف لحماية القناة وأمانة النسبة
`;

const mdPath = path.join(packDir, 'publish.md');
fs.writeFileSync(mdPath, publishMd, 'utf8');

console.log(`=== Sabeel v10.0 Publishing Pack Created ===`);
console.log(`Folder : ${packDir}`);
console.log(`Cover  : ${coverPng} (@ ${coverSec.toFixed(2)}s)`);
console.log(`Sheet  : ${mdPath}`);
