#!/bin/sh
# Build brand/Nostavia-Brand-Theme.pdf from the live site parts.
# 1. Start the site: npm run dev   2. Run: sh brand/make-pdf.sh [port]   (default port 5173)
set -e
PORT="${1:-5173}"
OUT="brand/Nostavia-Brand-Theme.pdf"
CHROME="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
PROFILE="$(mktemp -d)"
"$CHROME" --headless=new --no-pdf-header-footer --disable-gpu --window-size=1180,30000 \
  --virtual-time-budget=25000 --user-data-dir="$PROFILE" --print-to-pdf="$OUT" \
  "http://localhost:$PORT/brand/guide.html" 2>/dev/null
rm -rf "$PROFILE"
if python3 -c "import pypdf" 2>/dev/null; then
  python3 brand/attach-kit.py "$OUT"
else
  echo "pypdf not installed: PDF made without the kit files attached (pip install pypdf)."
fi
echo "Done: $OUT"
