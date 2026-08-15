# Investment Intelligence OS

A production-quality financial-information and portfolio-intelligence platform. Track investments, monitor markets, research assets, manage recurring plans, and receive evidence-based alerts.

**This is NOT investment advice.** The platform provides financial information for research purposes only.

## Features (MVP)

- **Dashboard** — Portfolio overview, allocation, risk signals, market summary
- **Portfolio** — Manual holdings with calculated metrics
- **Markets** — Regional indices and market health indicators
- **Watchlists** — Multiple custom watchlists with live quotes
- **Research** — Asset profiles, metrics, events with "Explain this"
- **Risk Radar** — Concentration, volatility, and movement indicators
- **SIP & Plans** — Recurring contribution tracking
- **Goals** — Progress tracking with scenario projections
- **Alerts** — Configurable alert engine
- **AI Insights** — Financial information assistant with tool calling
- **Landing & Onboarding** — Polished marketing and setup flow

## Tech Stack

- Next.js 16, React 19, TypeScript, Tailwind CSS 4
- PostgreSQL + Prisma
- Supabase Auth (OAuth-ready)
- TanStack Query, Zod, Recharts
- Vitest, React Testing Library, Playwright

## Quick Start

### Prerequisites

- Node.js 20+
- Docker (optional, for PostgreSQL)

### 1. Install dependencies

```bash
npm install
```

### 2. Environment setup

```bash
cp .env.example .env
```

### 3. Start PostgreSQL (optional for full persistence)

```bash
docker compose up -d
```

### 4. Run database migrations (when DATABASE_URL is set)

```bash
npm run db:push
```

### 5. Start development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Use **View demo dashboard** to explore without authentication.

## Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `DATABASE_URL` | For persistence | PostgreSQL connection string |
| `NEXT_PUBLIC_SUPABASE_URL` | For auth | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | For auth | Supabase anon key |
| `SUPABASE_SERVICE_ROLE_KEY` | Server ops | Supabase service role key |
| `FINNHUB_API_KEY` | Optional | Real market data via Finnhub |
| `MARKET_DATA_PROVIDER` | Optional | `mock` (default) or `finnhub` |
| `OPENAI_API_KEY` | Optional | Enhanced AI responses |
| `DEV_AUTH_BYPASS` | Dev only | `true` to skip auth locally |

## Market Data Provider

The app uses a `MarketDataProvider` interface with two implementations:

1. **MockMarketDataProvider** (default) — Deterministic simulated data, clearly labeled "Simulated data"
2. **FinnhubMarketDataProvider** — Real quotes when `FINNHUB_API_KEY` is set

```bash
# Use real market data
FINNHUB_API_KEY=your_key_here
MARKET_DATA_PROVIDER=finnhub
```

Get a free API key at [https://finnhub.io](https://finnhub.io).

## Testing

```bash
npm run typecheck   # TypeScript
npm run lint        # ESLint
npm run test        # Unit tests (Vitest)
npm run test:e2e    # E2E tests (Playwright)
```

## Architecture

See [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) for detailed architecture, routes, security boundaries, and extension points.

## Security Notes

- API keys are server-side only
- Rate limiting on API routes
- Row-level security via Prisma user scoping
- No brokerage password storage
- Audit logging for sensitive actions
- Compliance-safe language throughout UI

## Known Limitations (MVP)

- Demo portfolio data when database is not configured
- Manual holding entry only (no broker integration)
- Mock market data without API key
- AI uses rule-based fallback without OpenAI key
- Email/push notifications architected but not fully implemented

## License

Private — All rights reserved.
