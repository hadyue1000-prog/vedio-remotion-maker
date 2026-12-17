#!/usr/bin/env node
/**
 * Sabeel Studio v10.0 — Safe Heavy-Media Project Archiver
 *
 * Moves heavy binary assets (`out/<slug>.mp4`, `out/<slug>-pack/`, `public/inputs/<slug>/`)
 * out of the active workspace into `01_archive/projects/<slug>/` (or `--dest=<dir>`),
 * while keeping TypeScript source in `src/projects/<slug>/` untouched so `typecheck` never breaks!
 *
 * Usage:
 *   node scripts/archive-project.mjs <slug> [--dest=<dir>] [--dry-run]
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { resolveProjectOutputLayout } from './publish-pack.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const REMOTION_ROOT = path.resolve(__dirname, '..');
const WORKSPACE_ROOT = path.resolve(REMOTION_ROOT, '..');

const args = process.argv.slice(2);
const positional = args.filter((a) => !a.startsWith('--'));
const slug = positional[0];

if (!slug || args.includes('--help') || args.includes('-h')) {
  console.log('Usage: node scripts/archive-project.mjs <slug> [--dest=<dir>] [--dry-run]');
  process.exit(slug ? 0 : 1);
}

const destArg = args.find((a) => a.startsWith('--dest='));
const archiveBase = destArg
  ? path.resolve(destArg.slice('--dest='.length))
  : path.join(WORKSPACE_ROOT, '01_archive', 'projects', slug);
const dryRun = args.includes('--dry-run');

function dirSizeBytes(target) {
  if (!fs.existsSync(target)) return 0;
  const st = fs.statSync(target);
  if (st.isFile()) return st.size;
  let sum = 0;
  for (const e of fs.readdirSync(target, { withFileTypes: true })) {
    sum += dirSizeBytes(path.join(target, e.name));
  }
  return sum;
}

function moveSafe(src, dest) {
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  try {
    fs.renameSync(src, dest);
  } catch (err) {
    // Cross-device move fallback
    if (err && err.code === 'EXDEV') {
      fs.cpSync(src, dest, { recursive: true });
      fs.rmSync(src, { recursive: true, force: true });
    } else {
      throw err;
    }
  }
}

const layout = resolveProjectOutputLayout(REMOTION_ROOT, slug);
const items = [
  { src: layout.folder, dest: path.join(archiveBase, layout.safeName) },
  { src: path.join(REMOTION_ROOT, 'out', `${slug}.mp4`), dest: path.join(archiveBase, `${slug}.mp4`) },
  { src: path.join(REMOTION_ROOT, 'out', `${slug}-pack`), dest: path.join(archiveBase, `${slug}-pack`) },
  { src: path.join(REMOTION_ROOT, 'public', 'inputs', slug), dest: path.join(archiveBase, 'inputs') },
].filter((item) => fs.existsSync(item.src));

if (items.length === 0) {
  console.log(`Nothing heavy found to archive for "${slug}".`);
  process.exit(0);
}

let totalBytes = 0;
for (const item of items) {
  const bytes = dirSizeBytes(item.src);
  totalBytes += bytes;
  const mb = (bytes / (1024 * 1024)).toFixed(2);
  if (dryRun) {
    console.log(`[dry-run] Move (${mb} MB): ${item.src} -> ${item.dest}`);
  } else {
    moveSafe(item.src, item.dest);
    console.log(`[moved] (${mb} MB): ${path.relative(WORKSPACE_ROOT, item.src)} -> ${path.relative(WORKSPACE_ROOT, item.dest)}`);
  }
}

const totalMb = (totalBytes / (1024 * 1024)).toFixed(2);
console.log(`${dryRun ? '[dry-run] Would free' : 'Archived & freed'} ${totalMb} MB (TypeScript source kept intact in src/projects/${slug}/).`);
