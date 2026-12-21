#!/usr/bin/env bash
# Install what the Documentary Agent needs (safe to run every time; only installs what's missing).
miss=$(python3 - <<'PY'
import importlib.util as u
print(' '.join(p for p,m in [('numpy','numpy'),('scipy','scipy'),('pillow','PIL'),('soundfile','soundfile')] if not u.find_spec(m)))
PY
)
[ -n "$miss" ] && { echo "Installing Python packages: $miss"; python3 -m pip install -q $miss || pip install -q $miss; }
command -v ffmpeg >/dev/null || echo "⚠️ ffmpeg is missing: install it (macOS: brew install ffmpeg · Ubuntu: sudo apt install ffmpeg · Windows: winget install ffmpeg)"
command -v node >/dev/null || echo "⚠️ Node.js is missing: install Node 18+ from nodejs.org"
node -e "require('playwright')" 2>/dev/null || { echo "Installing Playwright + Chromium"; npm i -g playwright >/dev/null 2>&1 && npx playwright install chromium >/dev/null 2>&1; }
python3 -c "import rembg" 2>/dev/null || echo "ℹ️ Optional: pip install 'rembg[cpu]' for photo cut-outs (styles 1 and 4)."
echo "✅ Setup check done"
