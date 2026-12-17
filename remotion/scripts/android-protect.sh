#!/usr/bin/env bash
# Sabeel Studio v10.4 — Optional Shizuku (rish) Android Protection Script
# Run this once whenever Shizuku service is active to exempt Antigravity (com.agy)
# from Doze battery throttling and Android's Phantom Process Killer.
set -euo pipefail
export PATH="/data/user/0/com.agy/files/usr/bin:/data/user/0/com.agy/files/runtime/bin:$PATH"

echo "[1/3] Adding com.agy to Android Doze / battery whitelist..."
rish -c "dumpsys deviceidle whitelist +com.agy"

echo "[2/3] Allowing persistent background execution & WakeLock for com.agy..."
rish -c "cmd appops set com.agy RUN_ANY_IN_BACKGROUND allow && cmd appops set com.agy RUN_IN_BACKGROUND allow && cmd appops set com.agy WAKE_LOCK allow"

echo "[3/3] Disabling Phantom Process Killer (protects Chromium + Node render workers)..."
rish -c "settings put global settings_enable_monitor_phantom_procs false"
rish -c "device_config set_sync_disabled_for_tests persistent || true"
rish -c "device_config put activity_manager max_phantom_processes 2147483647 || true"

echo "[DONE] Android background & child-process protections applied for com.agy!"
