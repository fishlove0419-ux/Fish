#!/usr/bin/env bash
# 로컬 미리보기: http://127.0.0.1:8765/index.html?w=2026-12-20
set -euo pipefail
cd "$(dirname "$0")"
PORT="${1:-8765}"
echo "로컬 미리보기: http://127.0.0.1:${PORT}/index.html?w=2026-12-20 (Ctrl+C 종료)"
python3 -m http.server "${PORT}" --bind 127.0.0.1
