#!/usr/bin/env bash
set -euo pipefail

cd "$(dirname "$0")/.."

echo "==> Installing Node dependencies"
npm ci

echo "==> Generating Prisma client"
npx prisma generate

echo "==> Writing environment file from secrets"
bash scripts/setup-env.sh .env

if [ -n "${DATABASE_URL:-}" ]; then
  echo "==> Applying database schema"
  npx prisma db push --skip-generate || echo "Database push skipped (database may be unreachable during install)"
else
  echo "==> DATABASE_URL not set — skipping db push (demo mode)"
fi

echo "==> Install complete"
