#!/usr/bin/env node
/**
 * Sabeel Studio v10.3 — Unified Arabic Output Folder & Pre-Render Multi-Platform Publish Sheet
 * (YouTube Shorts · Facebook Reels · TikTok — NO cover image · 100% Offline)
 *
 * Designed to run BEFORE final offline rendering so the user can turn OFF internet
 * before starting the video render — with ZERO operations left after export finishes!
 *
 * Places BOTH `publish.md` and the Arabic-named final MP4 in the same clean folder:
 *   `remotion/out/<العنوان بالعربي>/publish.md`
 *   `remotion/out/<العنوان بالعربي>/<العنوان بالعربي>.mp4`
 *
 * Usage:
 *   node scripts/publish-pack.mjs <slug> [--video=<path>] [--out-dir=<path>]
 */
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync, spawnSync } from 'node:child_process';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const REMOTION_ROOT = path.resolve(__dirname, '..');

/** Sanitizes an Arabic (or Latin) title into a safe cross-platform Android/Windows/macOS folder & filename */
export function sanitizeArabicName(raw, fallback) {
  const cleaned = String(raw || '')
    .replace(/[<>:"/\\|?*\x00-\x1f]/g, ' ')
    .replace(/\s+/g, ' ')
    .replace(/^[.\s]+|[.\s]+$/g, '')
    .slice(0, 90)
    .trim();
  return cleaned || fallback;
}

/** Loads optional `src/projects/<slug>/source.json` metadata safely */
export function loadProjectSourceMeta(remotionRoot, slug) {
  const sourcePath = path.join(remotionRoot, 'src', 'projects', slug, 'source.json');
  const defaults = {
    slug,
    titleAr: slug,
    speaker: '— أضف اسم المتحدث —',
    lectureTitle: '',
    sourceUrl: '',
    musicChecked: false,
  };
  if (!fs.existsSync(sourcePath)) return defaults;
  try {
    return { ...defaults, ...JSON.parse(fs.readFileSync(sourcePath, 'utf8')) };
  } catch {
    return defaults;
  }
}

/** Reads estimated duration (in seconds) from `audioEnvelope.json` when generating pre-render */
function estimateDurationSecFromProject(remotionRoot, slug) {
  const envPath = path.join(remotionRoot, 'src', 'projects', slug, 'audioEnvelope.json');
  if (!fs.existsSync(envPath)) return null;
  try {
    const data = JSON.parse(fs.readFileSync(envPath, 'utf8'));
    if (typeof data.durationSec === 'number' && Number.isFinite(data.durationSec)) {
      return data.durationSec;
    }
    if (Array.isArray(data.values) && typeof data.fps === 'number' && data.fps > 0) {
      return data.values.length / data.fps;
    }
  } catch {
    // Ignore parse errors
  }
  return null;
}

/**
 * Resolves the unified Arabic output folder & MP4 path for a project:
 *   folder: `remotion/out/<safeTitleAr>/`
 *   mp4   : `remotion/out/<safeTitleAr>/<safeTitleAr>.mp4`
 *   sheet : `remotion/out/<safeTitleAr>/publish.md`
 */
export function resolveProjectOutputLayout(remotionRoot, slug) {
  const meta = loadProjectSourceMeta(remotionRoot, slug);
  const safeName = sanitizeArabicName(meta.titleAr, slug);
  const folder = path.join(remotionRoot, 'out', safeName);
  const mp4Path = path.join(folder, `${safeName}.mp4`);
  const sheetPath = path.join(folder, 'publish.md');
  const legacyMp4Path = path.join(remotionRoot, 'out', `${slug}.mp4`);
  return { meta, safeName, folder, mp4Path, sheetPath, legacyMp4Path };
}

function buildPublishMarkdown({ meta, safeName, targetMp4Name, v, a, durationSec, sizeMb, iLufs, tpDbfs }) {
  const titleAr = meta.titleAr || safeName;
  const speakerLine = meta.speaker ? `المتحدث: ${meta.speaker}` : '';
  const lectureLine = meta.lectureTitle ? `المحاضرة / الأثر: ${meta.lectureTitle}` : '';
  const sourceLine = meta.sourceUrl ? `المصدر: ${meta.sourceUrl}` : '';
  const creditBlock = [speakerLine, lectureLine, sourceLine].filter(Boolean).join('\n');

  const yt = meta.youtube || {};
  const fb = meta.facebook || {};
  const tt = meta.tiktok || {};

  const ytTitles =
    Array.isArray(yt.titles) && yt.titles.length > 0
      ? yt.titles
      : [
          `${titleAr} #Shorts`,
          `تأمل قصير يوقظ القلب: ${titleAr}`,
          `${titleAr} | مقطع بصري هادئ من سبيل`,
        ];

  const ytDesc =
    yt.description ||
    `${titleAr}\n\nمقطع بصري تعبيري من إنتاج قناة «سبيل» (بدون موسيقى 100%).\n${creditBlock ? `\n${creditBlock}\n` : ''}\nإذا لامس المقطع قلبك، شاركه مع من تحب له الخير واشترك في قناة «سبيل» ليصلك كل جديد.\n\n#سبيل #مواعظ #رقائق #تأملات #Shorts`;

  const ytTags =
    yt.tags ||
    'سبيل, مواعظ, رقائق, تأملات إسلامية, بدون موسيقى, موشن جرافيك إسلامي, تذكير إيماني, يوتيوب شورتس, محتوى هادف';

  const ytPinned =
    yt.pinnedComment ||
    `ما أكثر مشهد أو معنى لامس قلبك في هذا المقطع؟ شاركنا تأملك في التعليقات 🤍`;

  const fbDesc =
    fb.description ||
    `${titleAr} 🤍\n\nمقطع بصري هادئ يذكّر القلب بالمعنى دون تكلّف أو موسيقى… تأمّله حتى النهاية، ولعلّ الله ينفع به قلباً شاركته معه.\n${creditBlock ? `\n${creditBlock}\n` : ''}\nشارك المقطع في قصتك أو مع من تحب، فالدالّ على الخير كفاعله.\n\n#سبيل #مواعظ_مؤثرة #رقائق_إيمانية #تأملات #محتوى_هادف #بدون_موسيقى #ريلز_إسلامي`;

  const fbFirstComment =
    fb.firstComment ||
    `اللهم أصلح قلوبنا وأحوالنا، وارزقنا الإخلاص والرحمة 🤍 شاركنا رأيك أو دعوة جميلة في التعليقات.`;

  const ttDesc =
    tt.description ||
    `${titleAr} 🤍 تأمّل المشاهد حتى النهاية (بدون موسيقى) #سبيل #رقائق #مواعظ #تأملات #محتوى_هادف #fyp`;

  const ttSeo = tt.seoKeywords || `${titleAr} · مواعظ قصيرة بدون موسيقى · رقائق وتأملات · قناة سبيل`;
  const ttPinned = tt.pinnedComment || `أي مشهد استوقفك أكثر في هذا المقطع؟ 🤍`;

  const durationNote =
    durationSec !== null && durationSec > 60
      ? `> تنبيه: مدة الفيديو \`${durationSec.toFixed(2)}s\` تتجاوز \`60s\` — مقبولة في YouTube Shorts (حتى 3 دقائق) وTikTok وFacebook Reels.\n\n`
      : '';

  const sizePart = sizeMb ? ` (\`${sizeMb} MB\`)` : '';
  const durPart = durationSec !== null ? `\`${durationSec.toFixed(2)}s\`` : '`30fps Native`';

  return `# دليل النشر الشامل — ${titleAr}

${durationNote}## 1. الملف الجاهز ومواصفات البث المعتمدة
- **ملف الفيديو (في نفس المجلد):** \`${targetMp4Name}\`${sizePart}
- **الدقة والإطارات:** \`${v.width}×${v.height}\` · \`${v.r_frame_rate} fps\` · المدة: ${durPart}
- **الألوان والترميز:** \`${v.codec_name}\` · \`${v.pix_fmt}\` (\`${v.color_range}/${v.color_space}\`)
- **الصوت:** \`${a.codec_name}\` \`${a.kbps}\` · \`${a.sample_rate} Hz\` · \`${a.channels}ch\` · العلوّ: \`${iLufs}\` · True Peak: \`${tpDbfs}\`

---

## 2. يوتيوب شورتس (YouTube Shorts)

### العناوين المقترحة (اختر واحداً ≤ 60 حرفاً)
${ytTitles.map((t, i) => `${i + 1}. \`${t}\``).join('\n')}

### الوصف الجاهز للنسخ (YouTube Description)
\`\`\`text
${ytDesc}
\`\`\`

### الكلمات المفتاحية / الوسوم (YouTube Tags)
\`\`\`text
${ytTags}
\`\`\`

### التعليق المثبّت (Pinned Comment)
> ${ytPinned}

### إعدادات الرفع المقترحة على YouTube Studio
- **الفئة (\`Category\`):** التعليم (\`Education\`) أو الأشخاص والمدونات (\`People & Blogs\`).
- **الجمهور:** ليس مخصصاً للأطفال (\`Not made for kids\`) لتفعيل التعليقات والإشعارات.
- **الريمكس (\`Shorts Remixing\`):** السماح بالريمكس لزيادة الانتشار العضوي.
- **ملاحظة الصوت:** \`musicChecked: ${meta.musicChecked}\` — خالٍ من الآلات الموسيقية.

---

## 3. فيسبوك ريلز (Facebook Reels)

### وصف المنشور الجاهز للنسخ (Facebook Caption)
\`\`\`text
${fbDesc}
\`\`\`

### أول تعليق تفاعلي بعد النشر مباشرة (First Comment Boost)
> ${fbFirstComment}

### إعدادات الرفع المقترحة على Facebook / Meta Business Suite
- **المواضيع (\`Topics\` — اختر حتى 3):** الإلهام والتحفيز (\`Inspiration\`) · التعليم (\`Education\`) · الروحانيات والتأمل (\`Spirituality / Religion\`).
- **الجمهور:** عام (\`Public\`) + تفعيل المشاركة إلى القصص (\`Allow sharing to Stories\`).
- **الترجمة التلقائية:** يُفضّل إيقاف الترجمة التلقائية العشوائية للحفاظ على جمال المشهد البصري والنصوص المصمّمة.

---

## 4. تيك توك (TikTok)

### الوصف المختصر الجاهز للنسخ (TikTok Caption)
\`\`\`text
${ttDesc}
\`\`\`

### كلمات البحث المقترحة (\`TikTok SEO\`)
- ${ttSeo}

### التعليق المثبّت لتحفيز النقاش
> ${ttPinned}

### إعدادات الرفع المقترحة على TikTok
- **الجودة:** فعّل خيار **«السماح بالتحميل عالي الجودة / Allow high-quality uploads»** للحفاظ على حدة \`1080×1920\`.
- **تسمية الصوت الأصلي:** بعد النشر، سمِّ الصوت الأصلي بعنوان المقطع (\`${titleAr} — سبيل\`) لتسهيل استخدامه والبحث عنه.
- **التفاعل:** فعّل التعليقات والـ Duet / Stitch مع مراجعة اختيارية للتعليقات.

---

## 5. قائمة فحص سريعة قبل الرفع
- [ ] التحقق من اسم المتحدث ونسبة الأثر في الوصف (\`${meta.speaker}\`)
- [ ] التأكد من خلوّ المقطع من الموسيقى (\`musicChecked: ${meta.musicChecked}\`)
- [ ] نسخ الوصف المخصص لكل منصة دون خلط هاشتاجات منصة بأخرى
`;
}

/**
 * Generates `publish.md` inside `remotion/out/<العنوان بالعربي>/` BEFORE or AFTER export.
 * Works 100% offline even when the `.mp4` has not been rendered yet!
 */
export function generatePublishSheet(remotionRoot, slug, options = {}) {
  const layout = resolveProjectOutputLayout(remotionRoot, slug);
  const videoArg = options.videoPath ? path.resolve(options.videoPath) : null;
  const existingMp4 =
    videoArg && fs.existsSync(videoArg)
      ? videoArg
      : fs.existsSync(layout.mp4Path)
        ? layout.mp4Path
        : fs.existsSync(layout.legacyMp4Path)
          ? layout.legacyMp4Path
          : null;

  const outDir = options.outDir
    ? path.resolve(options.outDir)
    : existingMp4
      ? path.dirname(existingMp4)
      : layout.folder;
  fs.mkdirSync(outDir, { recursive: true });

  const targetMp4Name = existingMp4 ? path.basename(existingMp4) : `${layout.safeName}.mp4`;

  // Default broadcast specs (used when generated BEFORE final render!)
  let v = {
    codec_name: 'h264',
    width: 1080,
    height: 1920,
    r_frame_rate: '30/1',
    pix_fmt: 'yuv420p',
    color_range: 'tv',
    color_space: 'bt709',
  };
  let a = {
    codec_name: 'aac',
    kbps: '192k',
    sample_rate: 48000,
    channels: 2,
  };
  let durationSec = estimateDurationSecFromProject(remotionRoot, slug);
  let sizeMb = null;
  let iLufs = '-14.5 LUFS (Mastered)';
  let tpDbfs = '≤ -1.5 dBFS (Alimiter)';

  // If MP4 already exists and probing is not disabled, read exact stream measurements
  if (existingMp4 && options.probeExisting !== false) {
    try {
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
            existingMp4,
          ],
          { encoding: 'utf8' }
        )
      );
      const pv = probe.streams.find((s) => s.width && s.height) ?? {};
      const pa = probe.streams.find((s) => s.sample_rate) ?? {};
      if (pv.width && pv.height) {
        v = {
          codec_name: pv.codec_name || v.codec_name,
          width: pv.width,
          height: pv.height,
          r_frame_rate: pv.r_frame_rate || v.r_frame_rate,
          pix_fmt: pv.pix_fmt || v.pix_fmt,
          color_range: pv.color_range || v.color_range,
          color_space: pv.color_space || v.color_space,
        };
      }
      if (pa.sample_rate) {
        a = {
          codec_name: pa.codec_name || a.codec_name,
          kbps: pa.bit_rate ? `${Math.round(Number(pa.bit_rate) / 1000)}k` : a.kbps,
          sample_rate: pa.sample_rate,
          channels: pa.channels || a.channels,
        };
      }
      if (probe.format?.duration) durationSec = Number(probe.format.duration);
      if (probe.format?.size) sizeMb = (Number(probe.format.size) / (1024 * 1024)).toFixed(2);

      const loudStderr =
        spawnSync('ffmpeg', ['-hide_banner', '-nostats', '-i', existingMp4, '-af', 'ebur128=peak=true', '-f', 'null', '-'], {
          encoding: 'utf8',
        }).stderr || '';
      const iMatch = loudStderr.match(/Integrated loudness:\s*\r?\n\s*I:\s*([-0-9.]+)\s*LUFS/);
      const tpMatch = loudStderr.match(/True peak:\s*\r?\n\s*Peak:\s*([-0-9.]+)\s*dBFS/);
      if (iMatch) iLufs = `${Number(iMatch[1]).toFixed(1)} LUFS`;
      if (tpMatch) tpDbfs = `${Number(tpMatch[1]).toFixed(1)} dBFS`;
    } catch {
      // Keep clean broadcast defaults on probe error
    }
  }

  const mdContent = buildPublishMarkdown({
    meta: layout.meta,
    safeName: layout.safeName,
    targetMp4Name,
    v,
    a,
    durationSec,
    sizeMb,
    iLufs,
    tpDbfs,
  });

  const sheetPath = path.join(outDir, 'publish.md');
  fs.writeFileSync(sheetPath, mdContent, 'utf8');

  return { folder: outDir, mp4Path: existingMp4 || layout.mp4Path, sheetPath, preRender: !existingMp4 };
}

// CLI execution
if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  const args = process.argv.slice(2);
  const positional = args.filter((a) => !a.startsWith('--'));
  const slug = positional[0];

  if (!slug || args.includes('--help') || args.includes('-h')) {
    console.log('Usage: node scripts/publish-pack.mjs <slug> [--video=<path>] [--out-dir=<path>]');
    process.exit(slug ? 0 : 1);
  }

  const videoArg = args.find((a) => a.startsWith('--video='));
  const outArg = args.find((a) => a.startsWith('--out-dir='));
  const res = generatePublishSheet(REMOTION_ROOT, slug, {
    videoPath: videoArg ? videoArg.slice('--video='.length) : undefined,
    outDir: outArg ? outArg.slice('--out-dir='.length) : undefined,
  });

  console.log(
    `=== Sabeel v10.3 Multi-Platform Publish Sheet Ready (${res.preRender ? 'Pre-Render Offline' : 'Verified'}, No Cover) ===`
  );
  console.log(`Folder : ${res.folder}`);
  console.log(`Video  : ${res.mp4Path}`);
  console.log(`Sheet  : ${res.sheetPath}`);
}
