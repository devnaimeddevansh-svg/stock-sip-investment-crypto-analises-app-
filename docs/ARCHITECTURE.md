# Investment Intelligence OS — Architecture

## Product Principle

Financial-information and portfolio-intelligence platform. Not gambling, not crash prediction, not guaranteed advice.

## Stack

| Layer | Technology |
|-------|------------|
| Frontend | Next.js 16, React 19, TypeScript, Tailwind CSS 4 |
| UI | shadcn-style Radix components |
| Charts | Recharts |
| Backend | Next.js API routes & Server Actions |
| Database | PostgreSQL via Prisma |
| Auth | Supabase Auth (email/password, OAuth-ready) |
| Data fetching | TanStack Query + server caching |
| Validation | Zod |
| Testing | Vitest, RTL, Playwright |

## Major Routes

| Route | Purpose |
|-------|---------|
| `/` | Landing page |
| `/login`, `/signup` | Authentication |
| `/onboarding` | Multi-step onboarding |
| `/dashboard` | Portfolio overview |
| `/portfolio` | Holdings management |
| `/markets` | Global market monitor |
| `/watchlists` | Custom watchlists |
| `/research/[symbol]` | Asset research |
| `/sip` | SIP & recurring plans |
| `/alerts` | Alert engine |
| `/goals` | Investment goals |
| `/ai` | AI Insights assistant |
| `/settings` | Profile & preferences |

## API Routes

- `/api/auth/*` — session sync
- `/api/portfolio/*` — CRUD holdings
- `/api/watchlists/*` — watchlist management
- `/api/market/*` — quotes, indices (cached)
- `/api/alerts/*` — alert CRUD & events
- `/api/goals/*` — goals CRUD
- `/api/sip/*` — investment plans
- `/api/ai/*` — AI chat with tool calling
- `/api/risk-radar` — risk signal computation

## Market Data Provider Interface

```typescript
interface MarketDataProvider {
  getQuote(symbol: string): Promise<Quote>
  getHistoricalPrices(symbol: string, range: TimeRange): Promise<PricePoint[]>
  getAssetProfile(symbol: string): Promise<AssetProfile>
  getFinancialMetrics(symbol: string): Promise<FinancialMetrics>
  getMarketIndices(region: MarketRegion): Promise<MarketIndex[]>
  getCorporateEvents(symbol: string): Promise<CorporateEvent[]>
  searchAssets(query: string): Promise<AssetSearchResult[]>
}
```

Implementations:
- `MockMarketDataProvider` — development, clearly labeled
- `FinnhubMarketDataProvider` — when `FINNHUB_API_KEY` is set

## Security Boundaries

1. All user data scoped by `userId` from Supabase session
2. API routes validate session server-side
3. Prisma queries always filter by authenticated user
4. Market API keys server-only
5. Rate limiting on API routes
6. Zod validation on all inputs
7. Audit logging for sensitive mutations
8. Future regulated advice behind separate compliance module

## MVP Milestones

1. ✅ Project setup, schema, auth, design system
2. Dashboard, portfolio, watchlists
3. Market data layer, research, events
4. Risk Radar, alerts, goals, SIP
5. AI Insights with structured tools
6. Tests, security, performance
7. Landing, onboarding, production config

## Extension Points

- Broker import adapters (`BrokerIntegration` interface)
- Additional market providers
- Push notifications
- Compliance-reviewed advisory module
- Team/advisor portals
