#!/usr/bin/env bash
set -euo pipefail

cd "$(dirname "$0")/.."

bash scripts/setup-env.sh .env

if [ -n "${DATABASE_URL:-}" ]; then
  npx prisma db push --skip-generate 2>/dev/null || true
fi

echo "Environment ready"
