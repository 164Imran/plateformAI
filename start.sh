#!/usr/bin/env bash
# start.sh — Lance le back (FastAPI :8000) + front (Next.js :3000)
# Usage : ./start.sh

ROOT="$(cd "$(dirname "$0")" && pwd)"

# ── Backend ────────────────────────────────────────────────────────────────────
if lsof -ti :8000 >/dev/null 2>&1; then
  echo "✅ Backend déjà sur :8000"
else
  echo "🚀 Lancement backend…"
  source "$ROOT/venv/bin/activate"
  uvicorn backend.main:app --reload --port 8000 > /tmp/backend.log 2>&1 &
  until curl -sf http://localhost:8000/health >/dev/null; do sleep 0.5; done
  echo "✅ Backend prêt  →  http://localhost:8000"
fi

# ── Frontend ───────────────────────────────────────────────────────────────────
if lsof -ti :3000 >/dev/null 2>&1; then
  echo "✅ Frontend déjà sur :3000"
else
  echo "🚀 Lancement frontend…"
  cd "$ROOT/frontend"
  npm run dev > /tmp/nextjs.log 2>&1 &
  until grep -q "Ready\|started server" /tmp/nextjs.log 2>/dev/null; do sleep 0.5; done
  echo "✅ Frontend prêt  →  http://localhost:3000"
fi

echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "  Front   →  http://localhost:3000"
echo "  Back    →  http://localhost:8000/docs"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
