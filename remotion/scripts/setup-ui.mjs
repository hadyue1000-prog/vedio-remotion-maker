#!/usr/bin/env node
/**
 * Universal Remotion Expressive Cinema Studio — Visual Channel Setup Studio (Zero-Dependency Local UI)
 *
 * Launch a sleek local web UI where ANY creator can:
 *   1. Drag-and-drop / upload their Channel Logo (PNG / SVG / WEBP / JPG)
 *   2. Pick their Content Niche (8 built-in presets + Custom)
 *   3. Customize language (AR/EN/...), RTL/LTR direction, aspect ratio (9:16, 16:9, 1:1, 4:5),
 *      brand palette, watermark/outro settings, text policy, character style, and audio policy
 *   4. Preview their Watermark & Outro Sting LIVE in real time
 *   5. Save straight to `remotion/studio.config.json` + `remotion/public/brand/` + `.agent/rules/channel-profile.md`
 *   6. Scaffold their first episode right from the UI!
 *
 * Usage:
 *   npm run setup:ui
 *   node scripts/setup-ui.mjs [--port=4173] [--no-open]
 */
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { execFile, execFileSync } from 'node:child_process';
import { fileURLToPath, pathToFileURL } from 'node:url';
import {
  ALLOWED_LOGO_EXTS,
  ASPECT_RATIO_PRESETS,
  CONTENT_TYPE_PRESETS,
  DEFAULT_STUDIO_CONFIG,
  MAX_LOGO_BYTES,
  loadStudioConfig,
  sanitizeSlugPrefix,
  saveStudioConfig,
  saveUploadedLogoBuffer,
  syncAgentChannelProfile,
} from './studio-config-lib.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const REMOTION_ROOT = path.resolve(__dirname, '..');
const REPO_ROOT = path.resolve(REMOTION_ROOT, '..');

const MIME_MAP = {
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
};

function readJsonBody(req, maxBytes = 15 * 1024 * 1024) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let total = 0;
    req.on('data', (chunk) => {
      total += chunk.length;
      if (total > maxBytes) {
        reject(new Error('Request payload too large.'));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => {
      try {
        const text = Buffer.concat(chunks).toString('utf8');
        resolve(text ? JSON.parse(text) : {});
      } catch (e) {
        reject(new Error(`Invalid JSON body: ${e.message}`));
      }
    });
    req.on('error', reject);
  });
}

function sendJson(res, status, data) {
  const payload = JSON.stringify(data);
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
  });
  res.end(payload);
}

function listExistingProjects(remotionRoot) {
  const dir = path.join(remotionRoot, 'src', 'projects');
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir, { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .map((d) => d.name)
    .sort();
}

function resolvePublicAssetSafe(remotionRoot, relPath) {
  const publicRoot = path.resolve(remotionRoot, 'public');
  const cleanRel = String(relPath || '')
    .replace(/^\/+/, '')
    .replace(/\\/g, '/');
  if (!cleanRel || cleanRel.includes('..')) return null;
  const target = path.resolve(publicRoot, cleanRel);
  if (!target.startsWith(publicRoot + path.sep) && target !== publicRoot) return null;
  const ext = path.extname(target).toLowerCase();
  if (!ALLOWED_LOGO_EXTS.has(ext)) return null;
  if (!fs.existsSync(target) || !fs.statSync(target).isFile()) return null;
  return { target, ext };
}

function buildHtmlPage() {
  return `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Studio Setup — إعداد هوية القناة</title>
  <style>
    :root {
      --bg: #0c0b0a;
      --panel: #161412;
      --panel-2: #1f1b18;
      --border: rgba(255, 255, 255, 0.09);
      --text: #f5f0e8;
      --muted: #a89d90;
      --accent: #ba855e;
      --accent-soft: #e6c9a8;
      --ok: #4ec99b;
      --warn: #f59e0b;
      --err: #ef4444;
      --radius: 14px;
    }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      font-family: 'Segoe UI', 'Cairo', 'Tajawal', system-ui, -apple-system, sans-serif;
      background: radial-gradient(circle at 20% 0%, #241a13 0%, var(--bg) 52%);
      color: var(--text);
      min-height: 100vh;
    }
    header {
      position: sticky;
      top: 0;
      z-index: 20;
      backdrop-filter: blur(14px);
      background: rgba(12, 11, 10, 0.84);
      border-bottom: 1px solid var(--border);
      padding: 14px 24px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 16px;
      flex-wrap: wrap;
    }
    .brand-bar { display: flex; align-items: center; gap: 12px; }
    .brand-dot {
      width: 38px; height: 38px; border-radius: 11px;
      background: linear-gradient(135deg, var(--accent), var(--accent-soft));
      display: grid; place-items: center; font-size: 19px; color: #14110f; font-weight: 800;
    }
    .brand-bar h1 { margin: 0; font-size: 1.08rem; letter-spacing: -0.01em; }
    .brand-bar p { margin: 2px 0 0; font-size: 0.82rem; color: var(--muted); }
    .header-actions { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; }
    button, .btn {
      font: inherit;
      cursor: pointer;
      border-radius: 10px;
      border: 1px solid var(--border);
      background: var(--panel-2);
      color: var(--text);
      padding: 9px 15px;
      font-size: 0.88rem;
      font-weight: 600;
      transition: transform 0.12s ease, border-color 0.15s ease, background 0.15s ease;
    }
    button:hover { border-color: rgba(255,255,255,0.22); }
    button:active { transform: scale(0.98); }
    .btn-primary {
      background: linear-gradient(135deg, var(--accent), var(--accent-soft));
      color: #14110f;
      border: none;
    }
    .btn-primary:hover { filter: brightness(1.06); }
    .btn-ghost { background: transparent; color: var(--muted); }

    main {
      max-width: 1380px;
      margin: 0 auto;
      padding: 24px;
      display: grid;
      grid-template-columns: minmax(0, 1.35fr) minmax(320px, 0.85fr);
      gap: 24px;
      align-items: start;
    }
    @media (max-width: 980px) {
      main { grid-template-columns: 1fr; }
      .preview-col { position: static !important; }
    }

    .card {
      background: var(--panel);
      border: 1px solid var(--border);
      border-radius: var(--radius);
      padding: 20px;
      margin-bottom: 18px;
    }
    .card-title {
      margin: 0 0 14px;
      font-size: 1rem;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
    }
    .card-sub { margin: -8px 0 14px; font-size: 0.82rem; color: var(--muted); }

    .grid-2 { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; }
    .grid-3 { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 12px; }
    @media (max-width: 640px) {
      .grid-2, .grid-3 { grid-template-columns: 1fr; }
    }

    label.field { display: flex; flex-direction: column; gap: 6px; font-size: 0.84rem; color: var(--muted); }
    label.field span strong { color: var(--text); font-weight: 600; }
    input[type="text"], input[type="number"], select, textarea {
      width: 100%;
      padding: 10px 12px;
      border-radius: 10px;
      border: 1px solid var(--border);
      background: var(--panel-2);
      color: var(--text);
      font: inherit;
      font-size: 0.9rem;
      outline: none;
    }
    input:focus, select:focus, textarea:focus { border-color: var(--accent); }
    textarea { min-height: 68px; resize: vertical; }

    /* Content Type Preset Cards */
    .preset-grid {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 10px;
    }
    @media (max-width: 640px) { .preset-grid { grid-template-columns: 1fr; } }
    .preset-card {
      text-align: inherit;
      padding: 13px;
      border-radius: 12px;
      border: 1px solid var(--border);
      background: var(--panel-2);
      cursor: pointer;
      display: flex;
      flex-direction: column;
      gap: 6px;
      transition: border-color 0.15s ease, transform 0.12s ease, box-shadow 0.15s ease;
    }
    .preset-card:hover { border-color: rgba(255,255,255,0.22); }
    .preset-card.active {
      border-color: var(--accent);
      box-shadow: 0 0 0 1px var(--accent) inset, 0 8px 24px rgba(0, 0, 0, 0.35);
      background: rgba(186, 133, 94, 0.09);
    }
    .preset-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
    .preset-name { font-weight: 700; font-size: 0.9rem; color: var(--text); }
    .preset-desc { font-size: 0.78rem; color: var(--muted); line-height: 1.45; }
    .swatches { display: flex; gap: 4px; }
    .swatch { width: 13px; height: 13px; border-radius: 50%; border: 1px solid rgba(255,255,255,0.25); }

    /* Logo Dropzone */
    .dropzone {
      border: 2px dashed rgba(255,255,255,0.18);
      border-radius: 14px;
      padding: 20px;
      display: flex;
      align-items: center;
      gap: 18px;
      background: rgba(255,255,255,0.02);
      cursor: pointer;
      transition: border-color 0.15s ease, background 0.15s ease;
    }
    .dropzone.dragover { border-color: var(--accent); background: rgba(186, 133, 94, 0.12); }
    .logo-thumb {
      width: 78px; height: 78px; border-radius: 12px;
      background: #0d0c0b;
      border: 1px solid var(--border);
      display: grid; place-items: center;
      overflow: hidden;
      flex-shrink: 0;
      padding: 8px;
    }
    .logo-thumb img { max-width: 100%; max-height: 100%; object-fit: contain; }
    .drop-meta h3 { margin: 0 0 4px; font-size: 0.94rem; }
    .drop-meta p { margin: 0; font-size: 0.8rem; color: var(--muted); }
    .drop-meta code { font-size: 0.76rem; color: var(--accent-soft); }

    /* Color pickers */
    .color-row {
      display: flex; align-items: center; gap: 8px;
      background: var(--panel-2); border: 1px solid var(--border);
      border-radius: 10px; padding: 6px 10px;
    }
    .color-row input[type="color"] {
      width: 30px; height: 30px; border: none; background: transparent; padding: 0; cursor: pointer;
    }
    .color-row input[type="text"] {
      border: none; background: transparent; padding: 4px; font-family: monospace; font-size: 0.84rem;
    }

    /* Toggle row */
    .toggle-box {
      display: flex; align-items: center; justify-content: space-between; gap: 12px;
      padding: 11px 13px; border-radius: 10px;
      background: var(--panel-2); border: 1px solid var(--border);
      font-size: 0.86rem;
    }
    .toggle-box input[type="checkbox"] { width: 18px; height: 18px; accent-color: var(--accent); cursor: pointer; }

    /* Preview Stage */
    .preview-col { position: sticky; top: 82px; }
    .preview-tabs { display: flex; gap: 8px; margin-bottom: 14px; }
    .preview-tabs button { flex: 1; padding: 8px 10px; font-size: 0.82rem; }
    .preview-tabs button.active { background: var(--accent); color: #14110f; border-color: transparent; }

    .stage-wrap {
      display: flex; justify-content: center; align-items: center;
      background: #080706; border-radius: 14px; border: 1px solid var(--border);
      padding: 18px; min-height: 440px;
    }
    .stage-frame {
      position: relative;
      overflow: hidden;
      border-radius: 16px;
      border: 1px solid rgba(255,255,255,0.14);
      box-shadow: 0 22px 55px rgba(0, 0, 0, 0.72);
      transition: width 0.2s ease, height 0.2s ease, background 0.2s ease;
    }
    .stage-arch {
      position: absolute; inset: 0; pointer-events: none;
    }
    .stage-watermark {
      position: absolute;
      left: 16px; right: 16px;
      display: flex; align-items: center; justify-content: space-between;
      z-index: 4;
      transition: all 0.2s ease;
    }
    .stage-watermark img { object-fit: contain; display: block; }
    .stage-progress-track {
      width: 58px; height: 3px; border-radius: 99px;
      background: rgba(255,255,255,0.24); overflow: hidden; display: flex;
    }
    .stage-progress-fill { width: 64%; height: 100%; border-radius: 99px; }

    .stage-outro {
      position: absolute; inset: 0;
      display: none; align-items: center; justify-content: center;
      z-index: 5;
    }
    .stage-outro.visible { display: flex; }
    .outro-anchor {
      position: absolute; left: 50%;
      transform: translate(-50%, -50%);
      width: 170px; height: 170px;
      display: grid; place-items: center;
    }
    .outro-ring-1, .outro-ring-2 {
      position: absolute; border-radius: 50%; pointer-events: none;
    }
    .outro-ring-1 { width: 156px; height: 156px; border: 1.5px dashed; animation: spin1 14s linear infinite; }
    .outro-ring-2 { width: 132px; height: 132px; border: 1px dashed; animation: spin2 10s linear infinite; }
    @keyframes spin1 { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
    @keyframes spin2 { from { transform: rotate(360deg); } to { transform: rotate(0deg); } }
    .outro-logo { position: relative; z-index: 2; max-width: 82px; max-height: 82px; object-fit: contain; }

    .stage-badge {
      position: absolute; bottom: 12px; left: 12px; right: 12px;
      display: flex; justify-content: space-between; align-items: center;
      font-size: 0.72rem; color: rgba(255,255,255,0.75);
      background: rgba(0,0,0,0.42); backdrop-filter: blur(6px);
      padding: 6px 10px; border-radius: 8px; z-index: 6;
    }

    .toast {
      position: fixed; bottom: 22px; left: 50%; transform: translateX(-50%) translateY(90px);
      background: #1a2420; color: #d8f8eb; border: 1px solid rgba(78, 201, 155, 0.45);
      padding: 12px 20px; border-radius: 12px; font-weight: 600; font-size: 0.88rem;
      box-shadow: 0 14px 36px rgba(0,0,0,0.6); z-index: 100;
      transition: transform 0.22s ease;
    }
    .toast.show { transform: translateX(-50%) translateY(0); }
    .toast.error { background: #2c1517; color: #ffd4d4; border-color: rgba(239,68,68,0.5); }

    .cmd-box {
      font-family: ui-monospace, SFMono-Regular, Consolas, monospace;
      font-size: 0.8rem;
      background: #0b0a09;
      border: 1px solid var(--border);
      border-radius: 10px;
      padding: 10px 12px;
      color: var(--accent-soft);
      direction: ltr;
      text-align: left;
      overflow-x: auto;
      white-space: nowrap;
    }
  </style>
</head>
<body>
  <header>
    <div class="brand-bar">
      <div class="brand-dot">✦</div>
      <div>
        <h1 data-i18n="title">استوديو إعداد القناة — Expressive Cinema Studio</h1>
        <p data-i18n="subtitle">ارفع شعار قناتك، اختر نوع محتواك، وخصّص الهوية البصرية بضغطة زر</p>
      </div>
    </div>
    <div class="header-actions">
      <button type="button" id="btnLangToggle" class="btn-ghost">English</button>
      <button type="button" id="btnReset" class="btn-ghost" data-i18n="reset">استعادة الافتراضي</button>
      <button type="button" id="btnSave" class="btn-primary" data-i18n="save">حفظ إعدادات القناة</button>
    </div>
  </header>

  <main>
    <section class="form-col">
      <!-- 1. Logo Upload -->
      <div class="card">
        <h2 class="card-title" data-i18n="secLogo">1. شعار القناة (Logo Upload)</h2>
        <p class="card-sub" data-i18n="secLogoSub">اسحب وأفلت شعارك (PNG بخلفية شفافة أو SVG مفضّل) وسيُطبّق تلقائياً على العلامة المائية والخاتمة</p>
        <div class="dropzone" id="logoDropzone">
          <div class="logo-thumb"><img id="logoThumbImg" alt="Channel Logo" /></div>
          <div class="drop-meta">
            <h3 data-i18n="dropTitle">انقر لاختيار الشعار أو اسحبه هنا</h3>
            <p data-i18n="dropHint">PNG · SVG · WEBP · JPG (الحد الأقصى 10 MB)</p>
            <p><code id="logoFileLabel">shared/sabeel-logo.png</code></p>
          </div>
          <input type="file" id="logoFileInput" accept=".png,.svg,.jpg,.jpeg,.webp,image/png,image/svg+xml,image/jpeg,image/webp" hidden />
        </div>
      </div>

      <!-- 2. Content Type Preset -->
      <div class="card">
        <h2 class="card-title" data-i18n="secType">2. نوع محتوى القناة (Content Niche)</h2>
        <p class="card-sub" data-i18n="secTypeSub">اختيار النوع يضبط تلقائياً الألوان والسياسات المقترحة والهاشتاجات (ويمكنك تعديل أي خيار لاحقاً)</p>
        <div class="preset-grid" id="presetGrid"></div>
        <div style="margin-top: 12px;">
          <label class="field">
            <span data-i18n="customTypeLabel">وصف إضافي أو نوع محتوى مخصّص (اختياري)</span>
            <input type="text" id="contentTypeCustom" placeholder="مثال: قصص الأنبياء للأطفال / مراجعات كتب / بودكاست تقني..." />
          </label>
        </div>
      </div>

      <!-- 3. Channel Identity -->
      <div class="card">
        <h2 class="card-title" data-i18n="secIdentity">3. بيانات القناة واللغة والأبعاد</h2>
        <div class="grid-2">
          <label class="field">
            <span data-i18n="chName">اسم القناة</span>
            <input type="text" id="chName" />
          </label>
          <label class="field">
            <span data-i18n="chNameEn">الاسم بالإنجليزية</span>
            <input type="text" id="chNameEn" dir="ltr" />
          </label>
          <label class="field">
            <span data-i18n="slugPrefix">بادئة المشاريع (Slug Prefix)</span>
            <input type="text" id="slugPrefix" dir="ltr" placeholder="mychannel" />
          </label>
          <label class="field">
            <span data-i18n="tagline">الشعار اللفظي / وصف القناة</span>
            <input type="text" id="tagline" />
          </label>
          <label class="field">
            <span data-i18n="lang">لغة القناة (Language)</span>
            <select id="language">
              <option value="ar">العربية (ar)</option>
              <option value="en">English (en)</option>
              <option value="fr">Français (fr)</option>
              <option value="tr">Türkçe (tr)</option>
              <option value="ur">اردو (ur)</option>
              <option value="id">Bahasa Indonesia (id)</option>
              <option value="es">Español (es)</option>
            </select>
          </label>
          <label class="field">
            <span data-i18n="dir">اتجاه السرد البصري</span>
            <select id="direction">
              <option value="rtl">RTL — من اليمين إلى اليسار (العربية/الأردية)</option>
              <option value="ltr">LTR — Left to Right (English/Global)</option>
            </select>
          </label>
          <label class="field">
            <span data-i18n="ratio">أبعاد الفيديو (Aspect Ratio)</span>
            <select id="aspectRatio"></select>
          </label>
          <label class="field">
            <span data-i18n="fps">معدل الإطارات (FPS)</span>
            <select id="fps">
              <option value="30">30 fps (القياسي — Shorts/YouTube)</option>
              <option value="60">60 fps</option>
              <option value="24">24 fps (سينمائي)</option>
            </select>
          </label>
        </div>
      </div>

      <!-- 4. Brand Colors & Watermark / Outro -->
      <div class="card">
        <h2 class="card-title" data-i18n="secBrand">4. ألوان الهوية والعلامة المائية والخاتمة</h2>
        <div class="grid-3" style="margin-bottom: 14px;">
          <label class="field">
            <span data-i18n="colPrimary">اللون الأساسي</span>
            <div class="color-row"><input type="color" id="colPrimary" /><input type="text" id="colPrimaryHex" dir="ltr" /></div>
          </label>
          <label class="field">
            <span data-i18n="colAccent">اللون الثانوي</span>
            <div class="color-row"><input type="color" id="colAccent" /><input type="text" id="colAccentHex" dir="ltr" /></div>
          </label>
          <label class="field">
            <span data-i18n="colGlow">لون التوهّج</span>
            <div class="color-row"><input type="color" id="colGlow" /><input type="text" id="colGlowHex" dir="ltr" /></div>
          </label>
          <label class="field">
            <span data-i18n="colBgDark">الخلفية الداكنة</span>
            <div class="color-row"><input type="color" id="colBgDark" /><input type="text" id="colBgDarkHex" dir="ltr" /></div>
          </label>
          <label class="field">
            <span data-i18n="colSurface">لون السطح</span>
            <div class="color-row"><input type="color" id="colSurface" /><input type="text" id="colSurfaceHex" dir="ltr" /></div>
          </label>
          <label class="field">
            <span data-i18n="colBgLight">الخلفية الفاتحة</span>
            <div class="color-row"><input type="color" id="colBgLight" /><input type="text" id="colBgLightHex" dir="ltr" /></div>
          </label>
        </div>

        <div class="grid-2">
          <div class="toggle-box">
            <span data-i18n="showWm">إظهار شعار القناة كعلامة مائية</span>
            <input type="checkbox" id="showWatermark" />
          </div>
          <div class="toggle-box">
            <span data-i18n="showBar">إظهار شريط التقدم العلوي</span>
            <input type="checkbox" id="showProgressBar" />
          </div>
          <label class="field">
            <span data-i18n="wmPos">موضع الشعار العلوي</span>
            <select id="watermarkPosition">
              <option value="top-right">أعلى اليمين (Top-Right)</option>
              <option value="top-left">أعلى اليسار (Top-Left)</option>
            </select>
          </label>
          <label class="field">
            <span data-i18n="wmHeight">حجم الشعار (px)</span>
            <input type="number" id="watermarkHeight" min="24" max="140" />
          </label>
          <div class="toggle-box">
            <span data-i18n="outroOn">تفعيل خاتمة الشعار (Outro Sting)</span>
            <input type="checkbox" id="outroEnabled" />
          </div>
          <label class="field">
            <span data-i18n="outroMode">نمط الخاتمة</span>
            <select id="outroMode">
              <option value="luminous-float">Luminous Float (عائم فوق المشهد)</option>
              <option value="overlay">Overlay (تعتيم تدريجي)</option>
              <option value="full">Full (شاشة خاتمة مستقلة)</option>
            </select>
          </label>
        </div>
      </div>

      <!-- 5. Creative & Audio Policies -->
      <div class="card">
        <h2 class="card-title" data-i18n="secPolicy">5. سياسات الإخراج والشخصيات والصوت</h2>
        <div class="grid-2">
          <label class="field">
            <span data-i18n="charMode">أسلوب الشخصيات</span>
            <select id="characterMode">
              <option value="faceless-thobe">شخصيات بلا ملامح — ثوب عربي (Faceless Thobe)</option>
              <option value="faceless-modern">شخصيات بلا ملامح — عصري (Faceless Modern)</option>
              <option value="motion-graphics-only">موشن جرافيك بدون شخصيات (Motion Graphics)</option>
            </select>
          </label>
          <label class="field">
            <span data-i18n="defaultMood">المزاج اللوني الافتراضي</span>
            <select id="defaultMood">
              <option value="serenity">Serenity — سكينة دافئة</option>
              <option value="hope">Hope — فجر وإشراق</option>
              <option value="awe">Awe — رهبة ودراما</option>
              <option value="sorrow">Sorrow — نيلي تأملي</option>
              <option value="comedic">Comedic — حيوي دافئ</option>
              <option value="neutral">Neutral — متوازن</option>
            </select>
          </label>
          <label class="field">
            <span data-i18n="audioPolicy">السياسة الصوتية</span>
            <select id="audioPolicy">
              <option value="halal-no-music">صوتيات حلال 100% بلا موسيقى (Halal Foley Only)</option>
              <option value="ambient-sfx">مؤثرات وأجواء صوتية (Ambient & SFX)</option>
              <option value="free">صوتيات مفتوحة (Free / Music Allowed)</option>
            </select>
          </label>
          <label class="field">
            <span data-i18n="outroSound">صوت الخاتمة</span>
            <select id="outroSound">
              <option value="halal:logoSilkBloom">Halal Velvet Silk Bloom (هادئ)</option>
              <option value="studio:swooshShort">Studio Short Swoosh (سريع)</option>
              <option value="none">بدون صوت (Mute)</option>
            </select>
          </label>
          <div class="toggle-box">
            <span data-i18n="allowText">السماح بالنصوص والعناوين على الشاشة</span>
            <input type="checkbox" id="allowOnScreenText" />
          </div>
          <div class="toggle-box">
            <span data-i18n="allowFaces">السماح برسم ملامح الوجوه</span>
            <input type="checkbox" id="allowFacialFeatures" />
          </div>
        </div>
      </div>

      <!-- 6. Publishing Defaults -->
      <div class="card">
        <h2 class="card-title" data-i18n="secPub">6. إعدادات النشر التلقائي (Publish Pack)</h2>
        <div class="grid-2" style="margin-bottom: 12px;">
          <label class="field">
            <span data-i18n="creditLabel">تسمية المتحدث / المقدّم</span>
            <input type="text" id="creditLabel" placeholder="المتحدث / Speaker" />
          </label>
          <label class="field">
            <span data-i18n="defaultSpeaker">اسم المتحدث الافتراضي (اختياري)</span>
            <input type="text" id="defaultSpeaker" />
          </label>
        </div>
        <label class="field" style="margin-bottom: 12px;">
          <span data-i18n="hashtags">الهاشتاجات الافتراضية (مفصولة بمسافة)</span>
          <input type="text" id="hashtags" />
        </label>
        <label class="field">
          <span data-i18n="footer">ذيل الوصف المقترح (Description Footer)</span>
          <textarea id="descriptionFooter"></textarea>
        </label>
      </div>
    </section>

    <!-- Live Preview & Quick Episode Creator -->
    <aside class="preview-col">
      <div class="card">
        <h2 class="card-title">
          <span data-i18n="livePreview">معاينة حيّة لهوية قناتك</span>
          <span id="previewDimBadge" style="font-size:0.78rem; color: var(--muted); font-family: monospace;">1080×1920</span>
        </h2>
        <div class="preview-tabs">
          <button type="button" id="tabWatermark" class="active" data-i18n="tabWm">العلامة المائية</button>
          <button type="button" id="tabOutro" data-i18n="tabOutro">خاتمة الشعار</button>
        </div>
        <div class="stage-wrap">
          <div class="stage-frame" id="stageFrame">
            <svg class="stage-arch" viewBox="0 0 100 100" preserveAspectRatio="none">
              <defs>
                <radialGradient id="pvGlow" cx="50%" cy="32%" r="60%">
                  <stop offset="0%" id="pvGlowStop1" stop-color="#FFE49C" stop-opacity="0.28" />
                  <stop offset="100%" id="pvGlowStop2" stop-color="#14110F" stop-opacity="0" />
                </radialGradient>
              </defs>
              <rect width="100" height="100" fill="url(#pvGlow)" />
              <path d="M 22 86 L 22 44 Q 22 22 50 14 Q 78 22 78 44 L 78 86" fill="none" id="pvArchStroke" stroke="#E6C9A8" stroke-opacity="0.32" stroke-width="0.6" />
              <line x1="0" y1="84" x2="100" y2="84" id="pvFloorLine" stroke="#BA855E" stroke-opacity="0.4" stroke-width="0.5" />
            </svg>

            <div class="stage-watermark" id="stageWatermark">
              <img id="pvWmLogo" alt="" />
              <div class="stage-progress-track" id="pvProgTrack">
                <div class="stage-progress-fill" id="pvProgFill"></div>
              </div>
            </div>

            <div class="stage-outro" id="stageOutro">
              <div class="outro-anchor" id="pvOutroAnchor">
                <div class="outro-ring-1" id="pvRing1"></div>
                <div class="outro-ring-2" id="pvRing2"></div>
                <img class="outro-logo" id="pvOutroLogo" alt="" />
              </div>
            </div>

            <div class="stage-badge">
              <span id="pvBadgeName">سبيل</span>
              <span id="pvBadgeType">islamic-reflections</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Quick Create Episode Card -->
      <div class="card">
        <h2 class="card-title" data-i18n="quickNew">إنشاء مشروع فيديو جديد فوراً</h2>
        <p class="card-sub" data-i18n="quickNewSub">احفظ إعدادات قناتك أولاً ثم أنشئ أول حلقة بضغطة واحدة</p>
        <div class="grid-2" style="margin-bottom: 10px;">
          <label class="field">
            <span data-i18n="epSlug">معرّف المشروع (Slug)</span>
            <input type="text" id="newEpSlug" dir="ltr" placeholder="mychannel-ep01" />
          </label>
          <label class="field">
            <span data-i18n="epTitle">عنوان الحلقة</span>
            <input type="text" id="newEpTitle" placeholder="الحلقة الأولى" />
          </label>
        </div>
        <button type="button" id="btnCreateEp" style="width: 100%; margin-bottom: 10px;" data-i18n="createEpBtn">
          + إنشاء مجلد الحلقة وتسجيلها في Studio
        </button>
        <div class="cmd-box" id="cmdPreview">npm run new -- sabeel-ep01 --title="Episode 1"</div>
      </div>
    </aside>
  </main>

  <div class="toast" id="toast"></div>

  <script>
    const I18N = {
      ar: {
        title: 'استوديو إعداد القناة — Expressive Cinema Studio',
        subtitle: 'ارفع شعار قناتك، اختر نوع محتواك، وخصّص الهوية البصرية بضغطة زر',
        reset: 'استعادة الافتراضي',
        save: 'حفظ إعدادات القناة',
        secLogo: '1. شعار القناة (Logo Upload)',
        secLogoSub: 'اسحب وأفلت شعارك (PNG بخلفية شفافة أو SVG مفضّل) وسيُطبّق تلقائياً على العلامة المائية والخاتمة',
        dropTitle: 'انقر لاختيار الشعار أو اسحبه هنا',
        dropHint: 'PNG · SVG · WEBP · JPG (الحد الأقصى 10 MB)',
        secType: '2. نوع محتوى القناة (Content Niche)',
        secTypeSub: 'اختيار النوع يضبط تلقائياً الألوان والسياسات المقترحة والهاشتاجات (ويمكنك تعديل أي خيار لاحقاً)',
        customTypeLabel: 'وصف إضافي أو نوع محتوى مخصّص (اختياري)',
        secIdentity: '3. بيانات القناة واللغة والأبعاد',
        chName: 'اسم القناة',
        chNameEn: 'الاسم بالإنجليزية',
        slugPrefix: 'بادئة المشاريع (Slug Prefix)',
        tagline: 'الشعار اللفظي / وصف القناة',
        lang: 'لغة القناة (Language)',
        dir: 'اتجاه السرد البصري',
        ratio: 'أبعاد الفيديو (Aspect Ratio)',
        fps: 'معدل الإطارات (FPS)',
        secBrand: '4. ألوان الهوية والعلامة المائية والخاتمة',
        colPrimary: 'اللون الأساسي',
        colAccent: 'اللون الثانوي',
        colGlow: 'لون التوهّج',
        colBgDark: 'الخلفية الداكنة',
        colSurface: 'لون السطح',
        colBgLight: 'الخلفية الفاتحة',
        showWm: 'إظهار شعار القناة كعلامة مائية',
        showBar: 'إظهار شريط التقدم العلوي',
        wmPos: 'موضع الشعار العلوي',
        wmHeight: 'حجم الشعار (px)',
        outroOn: 'تفعيل خاتمة الشعار (Outro Sting)',
        outroMode: 'نمط الخاتمة',
        secPolicy: '5. سياسات الإخراج والشخصيات والصوت',
        charMode: 'أسلوب الشخصيات',
        defaultMood: 'المزاج اللوني الافتراضي',
        audioPolicy: 'السياسة الصوتية',
        outroSound: 'صوت الخاتمة',
        allowText: 'السماح بالنصوص والعناوين على الشاشة',
        allowFaces: 'السماح برسم ملامح الوجوه',
        secPub: '6. إعدادات النشر التلقائي (Publish Pack)',
        creditLabel: 'تسمية المتحدث / المقدّم',
        defaultSpeaker: 'اسم المتحدث الافتراضي (اختياري)',
        hashtags: 'الهاشتاجات الافتراضية (مفصولة بمسافة)',
        footer: 'ذيل الوصف المقترح (Description Footer)',
        livePreview: 'معاينة حيّة لهوية قناتك',
        tabWm: 'العلامة المائية',
        tabOutro: 'خاتمة الشعار',
        quickNew: 'إنشاء مشروع فيديو جديد فوراً',
        quickNewSub: 'احفظ إعدادات قناتك أولاً ثم أنشئ أول حلقة بضغطة واحدة',
        epSlug: 'معرّف المشروع (Slug)',
        epTitle: 'عنوان الحلقة',
        createEpBtn: '+ إنشاء مجلد الحلقة وتسجيلها في Studio',
        savedToast: 'تم حفظ إعدادات قناتك بنجاح وتحديث ملف الـ AI Agent!',
        logoUploaded: 'تم رفع الشعار بنجاح!',
        resetToast: 'تمت استعادة الإعدادات الافتراضية.',
        epCreated: 'تم إنشاء الحلقة الجديدة بنجاح! افتح npm run dev للمعاينة.',
      },
      en: {
        title: 'Channel Setup Studio — Expressive Cinema Studio',
        subtitle: 'Upload your channel logo, choose your content niche, and customize your brand in one click',
        reset: 'Reset Defaults',
        save: 'Save Channel Profile',
        secLogo: '1. Channel Logo Upload',
        secLogoSub: 'Drag & drop your logo (transparent PNG or SVG recommended) — applied to watermark & outro automatically',
        dropTitle: 'Click to browse or drop your logo here',
        dropHint: 'PNG · SVG · WEBP · JPG (max 10 MB)',
        secType: '2. Content Niche Preset',
        secTypeSub: 'Selecting a niche smart-fills palette, policies, and hashtags (fully editable below)',
        customTypeLabel: 'Custom Niche Description or Extra Notes (optional)',
        secIdentity: '3. Channel Identity, Language & Format',
        chName: 'Channel Display Name',
        chNameEn: 'English / Latin Name',
        slugPrefix: 'Project Slug Prefix',
        tagline: 'Channel Tagline',
        lang: 'Primary Language',
        dir: 'Visual Storytelling Direction',
        ratio: 'Video Aspect Ratio',
        fps: 'Frame Rate (FPS)',
        secBrand: '4. Brand Colors, Watermark & Outro',
        colPrimary: 'Primary',
        colAccent: 'Accent',
        colGlow: 'Glow',
        colBgDark: 'Dark Background',
        colSurface: 'Surface Dark',
        colBgLight: 'Light Background',
        showWm: 'Show Channel Watermark',
        showBar: 'Show Top Progress Bar',
        wmPos: 'Watermark Corner',
        wmHeight: 'Watermark Height (px)',
        outroOn: 'Enable Outro Logo Sting',
        outroMode: 'Outro Style',
        secPolicy: '5. Creative, Character & Audio Policy',
        charMode: 'Character Mode',
        defaultMood: 'Default Mood Lighting',
        audioPolicy: 'Audio Policy',
        outroSound: 'Outro Sound',
        allowText: 'Allow On-Screen Text / Captions',
        allowFaces: 'Allow Facial Features',
        secPub: '6. Publish Pack Defaults',
        creditLabel: 'Speaker / Host Credit Label',
        defaultSpeaker: 'Default Speaker / Host (optional)',
        hashtags: 'Default Hashtags (space separated)',
        footer: 'Default Description Footer',
        livePreview: 'Live Channel Brand Preview',
        tabWm: 'Watermark',
        tabOutro: 'Outro Sting',
        quickNew: 'Quick-Create New Video Project',
        quickNewSub: 'Save your channel profile first, then scaffold an isolated episode in one click',
        epSlug: 'Project Slug',
        epTitle: 'Episode Title',
        createEpBtn: '+ Scaffold Episode & Register in Studio',
        savedToast: 'Channel profile saved & AI rules synced!',
        logoUploaded: 'Channel logo uploaded successfully!',
        resetToast: 'Default studio profile restored.',
        epCreated: 'Episode scaffolded! Run npm run dev to preview.',
      },
    };

    let uiLang = 'ar';
    let state = { config: null, presets: {}, aspectRatios: {} };
    let previewTab = 'watermark';
    let logoCacheBust = Date.now();

    const $ = (id) => document.getElementById(id);

    function showToast(msg, isError = false) {
      const el = $('toast');
      el.textContent = msg;
      el.className = 'toast show' + (isError ? ' error' : '');
      clearTimeout(el._timer);
      el._timer = setTimeout(() => el.classList.remove('show'), 3600);
    }

    function applyUiLang() {
      const dict = I18N[uiLang];
      document.documentElement.lang = uiLang;
      document.documentElement.dir = uiLang === 'ar' ? 'rtl' : 'ltr';
      $('btnLangToggle').textContent = uiLang === 'ar' ? 'English' : 'العربية';
      document.querySelectorAll('[data-i18n]').forEach((el) => {
        const key = el.getAttribute('data-i18n');
        if (dict[key]) el.textContent = dict[key];
      });
      renderPresets();
      renderAspectRatios();
    }

    function bindColorPair(colorId, hexId, onChange) {
      const c = $(colorId);
      const h = $(hexId);
      c.addEventListener('input', () => { h.value = c.value.toUpperCase(); onChange(c.value); });
      h.addEventListener('input', () => {
        if (/^#[0-9A-Fa-f]{6}$/.test(h.value.trim())) {
          c.value = h.value.trim();
          onChange(c.value);
        }
      });
    }

    function renderAspectRatios() {
      const sel = $('aspectRatio');
      const cur = state.config?.video?.aspectRatio || '9:16';
      sel.innerHTML = '';
      for (const [id, spec] of Object.entries(state.aspectRatios)) {
        const opt = document.createElement('option');
        opt.value = id;
        opt.textContent = uiLang === 'ar' ? spec.labelAr : spec.labelEn;
        if (id === cur) opt.selected = true;
        sel.appendChild(opt);
      }
    }

    function renderPresets() {
      const grid = $('presetGrid');
      const activeId = state.config?.channel?.contentType;
      grid.innerHTML = '';
      for (const [id, p] of Object.entries(state.presets)) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'preset-card' + (id === activeId ? ' active' : '');
        btn.innerHTML =
          '<div class="preset-head">' +
            '<span class="preset-name">' + p.icon + ' ' + (uiLang === 'ar' ? p.labelAr : p.labelEn) + '</span>' +
            '<span class="swatches">' +
              '<span class="swatch" style="background:' + p.colors.primary + '"></span>' +
              '<span class="swatch" style="background:' + p.colors.accent + '"></span>' +
              '<span class="swatch" style="background:' + p.colors.backgroundDark + '"></span>' +
            '</span>' +
          '</div>' +
          '<div class="preset-desc">' + (uiLang === 'ar' ? p.descriptionAr : p.descriptionEn) + '</div>';
        btn.addEventListener('click', () => applyPreset(id));
        grid.appendChild(btn);
      }
    }

    function applyPreset(id) {
      const p = state.presets[id];
      if (!p || !state.config) return;
      const cfg = state.config;
      const isRtl = cfg.channel.direction === 'rtl';
      cfg.channel.contentType = id;
      cfg.brand.colors = { ...p.colors };
      cfg.contentProfile.defaultMood = p.defaultMood;
      cfg.contentProfile.visualStyle = p.visualStyle;
      cfg.contentProfile.characterMode = p.characterMode;
      cfg.contentProfile.defaultGarment = p.defaultGarment;
      cfg.contentProfile.defaultThobePreset = p.defaultThobePreset;
      cfg.contentProfile.allowOnScreenText = p.allowOnScreenText;
      cfg.contentProfile.allowFacialFeatures = p.allowFacialFeatures;
      cfg.contentProfile.audioPolicy = p.audioPolicy;
      cfg.contentProfile.outroSound = p.outroSound;
      cfg.publishing.hashtags = isRtl ? [...p.defaultHashtagsAr] : [...p.defaultHashtagsEn];
      cfg.publishing.descriptionFooter = isRtl ? p.defaultFooterAr : p.defaultFooterEn;
      syncFormFromConfig();
      renderPresets();
      updatePreview();
    }

    function setColorInputs(colorId, hexId, val) {
      $(colorId).value = val;
      $(hexId).value = val.toUpperCase();
    }

    function syncFormFromConfig() {
      const c = state.config;
      $('chName').value = c.channel.name;
      $('chNameEn').value = c.channel.nameEn;
      $('slugPrefix').value = c.channel.slugPrefix;
      $('tagline').value = c.channel.tagline || '';
      $('language').value = c.channel.language;
      $('direction').value = c.channel.direction;
      $('contentTypeCustom').value = c.channel.contentTypeCustom || '';
      $('aspectRatio').value = c.video.aspectRatio;
      $('fps').value = String(c.video.fps);

      setColorInputs('colPrimary', 'colPrimaryHex', c.brand.colors.primary);
      setColorInputs('colAccent', 'colAccentHex', c.brand.colors.accent);
      setColorInputs('colGlow', 'colGlowHex', c.brand.colors.glow);
      setColorInputs('colBgDark', 'colBgDarkHex', c.brand.colors.backgroundDark);
      setColorInputs('colSurface', 'colSurfaceHex', c.brand.colors.surfaceDark);
      setColorInputs('colBgLight', 'colBgLightHex', c.brand.colors.backgroundLight);

      $('showWatermark').checked = !!c.brand.showWatermark;
      $('showProgressBar').checked = !!c.brand.showProgressBar;
      $('watermarkPosition').value = c.brand.watermarkPosition;
      $('watermarkHeight').value = String(c.brand.watermarkHeight);
      $('outroEnabled').checked = !!c.brand.outroEnabled;
      $('outroMode').value = c.brand.outroMode;

      $('characterMode').value = c.contentProfile.characterMode;
      $('defaultMood').value = c.contentProfile.defaultMood;
      $('audioPolicy').value = c.contentProfile.audioPolicy;
      $('outroSound').value = c.contentProfile.outroSound;
      $('allowOnScreenText').checked = !!c.contentProfile.allowOnScreenText;
      $('allowFacialFeatures').checked = !!c.contentProfile.allowFacialFeatures;

      $('creditLabel').value = c.publishing.creditLabel || '';
      $('defaultSpeaker').value = c.publishing.defaultSpeaker || '';
      $('hashtags').value = (c.publishing.hashtags || []).join(' ');
      $('descriptionFooter').value = c.publishing.descriptionFooter || '';

      $('logoFileLabel').textContent = c.brand.logoFile;
      if (!$('newEpSlug').dataset.touched) {
        $('newEpSlug').value = c.channel.slugPrefix + '-ep01';
      }
      updatePreview();
    }

    function readConfigFromForm() {
      const c = state.config;
      const ratio = $('aspectRatio').value;
      const spec = state.aspectRatios[ratio] || { width: 1080, height: 1920 };
      const charMode = $('characterMode').value;
      c.channel.name = $('chName').value.trim() || c.channel.name;
      c.channel.nameEn = $('chNameEn').value.trim() || c.channel.nameEn;
      c.channel.slugPrefix = ($('slugPrefix').value.trim() || 'studio').toLowerCase().replace(/[^a-z0-9-]+/g, '-');
      c.channel.tagline = $('tagline').value.trim();
      c.channel.language = $('language').value;
      c.channel.direction = $('direction').value;
      c.channel.contentTypeCustom = $('contentTypeCustom').value.trim();

      c.brand.showWatermark = $('showWatermark').checked;
      c.brand.showProgressBar = $('showProgressBar').checked;
      c.brand.watermarkPosition = $('watermarkPosition').value;
      c.brand.watermarkHeight = Number($('watermarkHeight').value) || 60;
      c.brand.outroEnabled = $('outroEnabled').checked;
      c.brand.outroMode = $('outroMode').value;

      c.contentProfile.characterMode = charMode;
      c.contentProfile.defaultGarment = charMode === 'faceless-thobe' ? 'thobe' : 'legacy';
      c.contentProfile.defaultMood = $('defaultMood').value;
      c.contentProfile.audioPolicy = $('audioPolicy').value;
      c.contentProfile.outroSound = $('outroSound').value;
      c.contentProfile.allowOnScreenText = $('allowOnScreenText').checked;
      c.contentProfile.allowFacialFeatures = $('allowFacialFeatures').checked;

      c.video.aspectRatio = ratio;
      c.video.width = spec.width;
      c.video.height = spec.height;
      c.video.fps = Number($('fps').value) || 30;

      c.publishing.creditLabel = $('creditLabel').value.trim();
      c.publishing.defaultSpeaker = $('defaultSpeaker').value.trim();
      c.publishing.descriptionFooter = $('descriptionFooter').value.trim();
      c.publishing.hashtags = $('hashtags').value
        .split(/[\s,]+/)
        .map((s) => s.trim())
        .filter(Boolean)
        .map((s) => (s.startsWith('#') ? s : '#' + s));

      return c;
    }

    function updatePreview() {
      const c = readConfigFromForm();
      const logoUrl = '/api/logo?file=' + encodeURIComponent(c.brand.logoFile) + '&v=' + logoCacheBust;
      $('logoThumbImg').src = logoUrl;
      $('pvWmLogo').src = logoUrl;
      $('pvOutroLogo').src = logoUrl;

      const frame = $('stageFrame');
      const ratioDims = {
        '9:16': { w: 234, h: 416 },
        '16:9': { w: 340, h: 192 },
        '1:1': { w: 290, h: 290 },
        '4:5': { w: 264, h: 330 },
      }[c.video.aspectRatio] || { w: 234, h: 416 };
      frame.style.width = ratioDims.w + 'px';
      frame.style.height = ratioDims.h + 'px';
      frame.style.background =
        'radial-gradient(ellipse at 50% 26%, ' + c.brand.colors.surfaceDark + ' 0%, ' + c.brand.colors.backgroundDark + ' 76%)';

      $('pvGlowStop1').setAttribute('stop-color', c.brand.colors.glow);
      $('pvGlowStop2').setAttribute('stop-color', c.brand.colors.backgroundDark);
      $('pvArchStroke').setAttribute('stroke', c.brand.colors.accent);
      $('pvFloorLine').setAttribute('stroke', c.brand.colors.primary);

      const wm = $('stageWatermark');
      wm.style.display = c.brand.showWatermark && previewTab === 'watermark' ? 'flex' : 'none';
      wm.style.top = c.video.aspectRatio === '9:16' ? '38px' : '16px';
      wm.style.opacity = String(c.brand.watermarkOpacity);
      wm.style.flexDirection = c.brand.watermarkPosition === 'top-left' ? 'row' : 'row-reverse';
      wm.dir = 'ltr';

      $('pvWmLogo').style.height = Math.max(16, Math.round(c.brand.watermarkHeight * 0.44)) + 'px';
      $('pvProgTrack').style.display = c.brand.showProgressBar ? 'flex' : 'none';
      $('pvProgTrack').style.justifyContent = c.channel.direction === 'rtl' ? 'flex-end' : 'flex-start';
      const gradDir = c.channel.direction === 'rtl' ? '270deg' : '90deg';
      $('pvProgFill').style.background =
        'linear-gradient(' + gradDir + ', ' + c.brand.colors.primary + ', ' + c.brand.colors.accent + ', ' + c.brand.colors.glow + ')';

      const outro = $('stageOutro');
      outro.classList.toggle('visible', previewTab === 'outro' && c.brand.outroEnabled);
      $('pvOutroAnchor').style.top = (c.brand.outroMode === 'luminous-float' ? c.brand.outroAnchorYPercent : 50) + '%';
      $('pvRing1').style.borderColor = c.brand.colors.glow + '88';
      $('pvRing2').style.borderColor = c.brand.colors.accent + '66';
      $('pvOutroLogo').style.filter = 'drop-shadow(0 0 14px ' + c.brand.colors.glow + '77)';

      $('previewDimBadge').textContent = c.video.width + '×' + c.video.height + ' @ ' + c.video.fps + 'fps';
      $('pvBadgeName').textContent = c.channel.name;
      $('pvBadgeType').textContent = c.channel.contentType;

      const epSlug = $('newEpSlug').value.trim() || (c.channel.slugPrefix + '-ep01');
      const epTitle = $('newEpTitle').value.trim() || 'Episode 1';
      $('cmdPreview').textContent = 'npm run new -- ' + epSlug + ' --title="' + epTitle + '"';
    }

    async function uploadLogoFile(file) {
      if (!file) return;
      const reader = new FileReader();
      reader.onload = async () => {
        try {
          const res = await fetch('/api/upload-logo', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              fileName: file.name,
              dataUrl: reader.result,
              slugPrefix: $('slugPrefix').value.trim() || 'channel',
            }),
          });
          const data = await res.json();
          if (!res.ok) throw new Error(data.error || 'Upload failed');
          state.config.brand.logoFile = data.logoFile;
          $('logoFileLabel').textContent = data.logoFile;
          logoCacheBust = Date.now();
          updatePreview();
          showToast(I18N[uiLang].logoUploaded);
        } catch (err) {
          showToast(err.message, true);
        }
      };
      reader.readAsDataURL(file);
    }

    async function init() {
      const res = await fetch('/api/state');
      state = await res.json();
      uiLang = state.config.channel.direction === 'rtl' ? 'ar' : 'en';
      renderAspectRatios();
      renderPresets();
      syncFormFromConfig();
      applyUiLang();

      // Wire dropzone
      const dz = $('logoDropzone');
      const fi = $('logoFileInput');
      dz.addEventListener('click', () => fi.click());
      fi.addEventListener('change', () => uploadLogoFile(fi.files[0]));
      dz.addEventListener('dragover', (e) => { e.preventDefault(); dz.classList.add('dragover'); });
      dz.addEventListener('dragleave', () => dz.classList.remove('dragover'));
      dz.addEventListener('drop', (e) => {
        e.preventDefault();
        dz.classList.remove('dragover');
        uploadLogoFile(e.dataTransfer.files[0]);
      });

      // Wire color pairs
      bindColorPair('colPrimary', 'colPrimaryHex', (v) => { state.config.brand.colors.primary = v; updatePreview(); });
      bindColorPair('colAccent', 'colAccentHex', (v) => { state.config.brand.colors.accent = v; updatePreview(); });
      bindColorPair('colGlow', 'colGlowHex', (v) => { state.config.brand.colors.glow = v; updatePreview(); });
      bindColorPair('colBgDark', 'colBgDarkHex', (v) => { state.config.brand.colors.backgroundDark = v; updatePreview(); });
      bindColorPair('colSurface', 'colSurfaceHex', (v) => { state.config.brand.colors.surfaceDark = v; updatePreview(); });
      bindColorPair('colBgLight', 'colBgLightHex', (v) => { state.config.brand.colors.backgroundLight = v; updatePreview(); });

      // Wire inputs -> live preview
      document.querySelectorAll('input, select, textarea').forEach((el) => {
        el.addEventListener('input', updatePreview);
        el.addEventListener('change', updatePreview);
      });
      $('newEpSlug').addEventListener('input', () => { $('newEpSlug').dataset.touched = '1'; });
      $('language').addEventListener('change', () => {
        const l = $('language').value;
        $('direction').value = ['ar', 'ur', 'fa', 'he'].includes(l) ? 'rtl' : 'ltr';
        $('watermarkPosition').value = $('direction').value === 'rtl' ? 'top-right' : 'top-left';
        updatePreview();
      });

      $('tabWatermark').addEventListener('click', () => {
        previewTab = 'watermark';
        $('tabWatermark').classList.add('active');
        $('tabOutro').classList.remove('active');
        updatePreview();
      });
      $('tabOutro').addEventListener('click', () => {
        previewTab = 'outro';
        $('tabOutro').classList.add('active');
        $('tabWatermark').classList.remove('active');
        updatePreview();
      });

      $('btnLangToggle').addEventListener('click', () => {
        uiLang = uiLang === 'ar' ? 'en' : 'ar';
        applyUiLang();
      });

      $('btnSave').addEventListener('click', async () => {
        try {
          const payload = readConfigFromForm();
          const r = await fetch('/api/save', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload),
          });
          const data = await r.json();
          if (!r.ok) throw new Error(data.error || 'Save failed');
          state.config = data.config;
          syncFormFromConfig();
          showToast(I18N[uiLang].savedToast);
        } catch (err) {
          showToast(err.message, true);
        }
      });

      $('btnReset').addEventListener('click', async () => {
        const r = await fetch('/api/reset', { method: 'POST' });
        const data = await r.json();
        state.config = data.config;
        logoCacheBust = Date.now();
        renderPresets();
        syncFormFromConfig();
        showToast(I18N[uiLang].resetToast);
      });

      $('btnCreateEp').addEventListener('click', async () => {
        try {
          const slug = $('newEpSlug').value.trim();
          const title = $('newEpTitle').value.trim() || slug;
          const r = await fetch('/api/create-project', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ slug, title }),
          });
          const data = await r.json();
          if (!r.ok) throw new Error(data.error || 'Failed to create project');
          showToast(I18N[uiLang].epCreated);
        } catch (err) {
          showToast(err.message, true);
        }
      });
    }

    init();
  </script>
</body>
</html>`;
}

export function createSetupServer(remotionRoot = REMOTION_ROOT, repoRoot = REPO_ROOT) {
  return http.createServer(async (req, res) => {
    try {
      const url = new URL(req.url || '/', 'http://127.0.0.1');

      if (req.method === 'GET' && url.pathname === '/') {
        res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' });
        res.end(buildHtmlPage());
        return;
      }

      if (req.method === 'GET' && url.pathname === '/api/state') {
        sendJson(res, 200, {
          config: loadStudioConfig(remotionRoot),
          presets: CONTENT_TYPE_PRESETS,
          aspectRatios: ASPECT_RATIO_PRESETS,
          existingProjects: listExistingProjects(remotionRoot),
        });
        return;
      }

      if (req.method === 'GET' && url.pathname === '/api/logo') {
        const fileParam = url.searchParams.get('file') || loadStudioConfig(remotionRoot).brand.logoFile;
        const resolved = resolvePublicAssetSafe(remotionRoot, fileParam);
        if (!resolved) {
          res.writeHead(404);
          res.end('Logo not found');
          return;
        }
        res.writeHead(200, {
          'Content-Type': MIME_MAP[resolved.ext] || 'application/octet-stream',
          'Cache-Control': 'no-store',
        });
        fs.createReadStream(resolved.target).pipe(res);
        return;
      }

      if (req.method === 'POST' && url.pathname === '/api/upload-logo') {
        const body = await readJsonBody(req, MAX_LOGO_BYTES * 2);
        const fileName = String(body.fileName || '');
        const dataUrl = String(body.dataUrl || '');
        const slugPrefix = sanitizeSlugPrefix(body.slugPrefix, 'channel');
        const match = dataUrl.match(/^data:([^;]+);base64,(.+)$/);
        if (!match) {
          sendJson(res, 400, { error: 'Invalid base64 data URL for logo upload.' });
          return;
        }
        const buf = Buffer.from(match[2], 'base64');
        const logoFile = saveUploadedLogoBuffer(remotionRoot, fileName, buf, `${slugPrefix}-logo`);
        sendJson(res, 200, { ok: true, logoFile });
        return;
      }

      if (req.method === 'POST' && url.pathname === '/api/save') {
        const body = await readJsonBody(req);
        const saved = saveStudioConfig(remotionRoot, body);
        syncAgentChannelProfile(repoRoot, saved);
        sendJson(res, 200, {
          ok: true,
          config: saved,
          nextCommand: `npm run new -- ${saved.channel.slugPrefix}-ep01 --title="Episode 1"`,
        });
        return;
      }

      if (req.method === 'POST' && url.pathname === '/api/reset') {
        const saved = saveStudioConfig(remotionRoot, DEFAULT_STUDIO_CONFIG);
        syncAgentChannelProfile(repoRoot, saved);
        sendJson(res, 200, { ok: true, config: saved });
        return;
      }

      if (req.method === 'POST' && url.pathname === '/api/create-project') {
        const body = await readJsonBody(req);
        const slug = String(body.slug || '').trim();
        const title = String(body.title || slug).trim();
        if (!/^[a-z0-9][a-z0-9-]{2,64}$/.test(slug)) {
          sendJson(res, 400, {
            error: `Invalid slug "${slug}". Use lowercase letters, numbers, and hyphens (e.g. mychannel-ep01).`,
          });
          return;
        }
        const cfg = loadStudioConfig(remotionRoot);
        const scriptPath = path.join(remotionRoot, 'scripts', 'new-project.mjs');
        const cliArgs = [
          scriptPath,
          slug,
          `--title=${title}`,
          `--mood=${cfg.contentProfile.defaultMood}`,
        ];
        if (cfg.publishing.defaultSpeaker) {
          cliArgs.push(`--speaker=${cfg.publishing.defaultSpeaker}`);
        }
        const out = execFileSync(process.execPath, cliArgs, { encoding: 'utf8' });
        sendJson(res, 200, { ok: true, slug, output: out });
        return;
      }

      res.writeHead(404);
      res.end('Not found');
    } catch (err) {
      sendJson(res, 500, { error: err instanceof Error ? err.message : String(err) });
    }
  });
}

function openBrowserUrl(url) {
  if (process.platform === 'win32') {
    execFile('cmd.exe', ['/c', 'start', '', url], () => {});
  } else if (process.platform === 'darwin') {
    execFile('open', [url], () => {});
  } else {
    execFile('xdg-open', [url], () => {});
  }
}

function runCli() {
  const args = process.argv.slice(2);
  const portArg = args.find((a) => a.startsWith('--port='));
  const port = portArg ? Number(portArg.slice('--port='.length)) || 4173 : 4173;
  const noOpen = args.includes('--no-open');

  const server = createSetupServer(REMOTION_ROOT, REPO_ROOT);
  server.listen(port, '127.0.0.1', () => {
    const addr = server.address();
    const actualPort = typeof addr === 'object' && addr ? addr.port : port;
    const url = `http://127.0.0.1:${actualPort}`;
    console.log('\n===============================================================');
    console.log('  Expressive Cinema Studio — Visual Channel Setup UI Running!');
    console.log(`  Open in browser: ${url}`);
    console.log('  Press Ctrl+C to stop when finished.');
    console.log('===============================================================\n');
    if (!noOpen) openBrowserUrl(url);
  });
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  runCli();
}
