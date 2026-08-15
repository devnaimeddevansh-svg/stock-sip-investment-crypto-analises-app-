<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Investment Intelligence OS — Agent Notes

## Development commands

| Command | Purpose |
|---------|---------|
| `npm run dev` | Start Next.js dev server (port 3000) |
| `npm run build` | Production build |
| `npm run typecheck` | TypeScript check |
| `npm run lint` | ESLint |
| `npm run test` | Vitest unit tests |
| `npm run test:e2e` | Playwright e2e (requires `npx playwright install chromium`) |
| `npm run db:push` | Apply Prisma schema (requires `DATABASE_URL`) |

## Environment

Cloud Agent setup is defined in `.cursor/environment.json`. Secrets are injected as environment variables and written to `.env` by `scripts/setup-env.sh`.

Required for full persistence/auth:
- `DATABASE_URL` — PostgreSQL connection string (Supabase or hosted Postgres)
- `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY` — Supabase Auth

Optional:
- `FINNHUB_API_KEY` — real market data (defaults to mock provider)
- `OPENAI_API_KEY` — enhanced AI responses

Without secrets, the app runs in **demo mode** with simulated market data and dev auth bypass.

## Architecture

See `docs/ARCHITECTURE.md` and `README.md`.
