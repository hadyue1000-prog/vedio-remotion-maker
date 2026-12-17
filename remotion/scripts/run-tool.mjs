#!/usr/bin/env node
/**
 * Sabeel Studio — Cross-Platform Tool Runner (Windows Laptop + Android ARM64 Phone)
 *
 * Executes `tsc` or `remotion` CLI using `process.execPath` so `npm run typecheck`,
 * `npm run dev`, `npm run build`, and `npm run render` work seamlessly on:
 *  - Windows / macOS / Desktop Linux (local `remotion/node_modules`)
 *  - Android ARM64 (`/storage/emulated/0` `noexec` safe via `$PREFIX/opt/remotion-engine`)
 *
 * Usage:
 *   node scripts/run-tool.mjs tsc --noEmit
 *   node scripts/run-tool.mjs remotion studio src/index.ts
 */
import path from 'node:path';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import {
  bootstrapAndroidRuntime,
  isAndroidRuntime,
  resolveStudioToolScript,
} from './android-runtime.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const REMOTION_ROOT = path.resolve(__dirname, '..');

const isAndroid = bootstrapAndroidRuntime();

const [toolName, ...toolArgs] = process.argv.slice(2);
if (!toolName) {
  console.error('Usage: node scripts/run-tool.mjs <tsc|remotion> [args...]');
  process.exit(1);
}

const scriptPath = resolveStudioToolScript(toolName, REMOTION_ROOT);
const finalArgs = [...toolArgs];

// On Android, bind Remotion Studio cleanly to 127.0.0.1:3100 unless overridden
if (isAndroid && toolName === 'remotion' && finalArgs[0] === 'studio') {
  const hasPort = finalArgs.some((a) => a === '--port' || a.startsWith('--port='));
  if (!hasPort) {
    finalArgs.push('--port', '3100');
  }
  const hasOpenFlag = finalArgs.includes('--no-open');
  if (!hasOpenFlag) {
    // Keep studio non-blocking in shell; user can open http://127.0.0.1:3100 or pass `xdg-open`
    finalArgs.push('--no-open');
  }
  console.log('[Sabeel Android] Starting Remotion Studio -> http://127.0.0.1:3100');
}

const child = spawn(process.execPath, [scriptPath, ...finalArgs], {
  cwd: REMOTION_ROOT,
  env: process.env,
  stdio: 'inherit',
});

child.on('exit', (code, signal) => {
  if (signal) {
    process.kill(process.pid, signal);
    return;
  }
  process.exit(code ?? 0);
});

child.on('error', (err) => {
  console.error(`[run-tool] Failed to start ${toolName}:`, err);
  process.exit(1);
});
