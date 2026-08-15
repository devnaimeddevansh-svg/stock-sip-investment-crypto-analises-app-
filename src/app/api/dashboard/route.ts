import { NextRequest } from "next/server";
import { getCurrentUser } from "@/lib/auth/session";
import { DEMO_HOLDINGS, DEMO_WATCHLISTS, DEMO_SIPS, DEMO_ALERTS } from "@/lib/demo-data";
import { getMarketDataProvider } from "@/lib/market-data";
import {
  calculatePortfolioSummary,
  calculateAllocation,
} from "@/lib/calculations/portfolio";
import { computeRiskRadar, computeMarketHealth } from "@/lib/risk/risk-radar";
import { rateLimit, apiError, apiSuccess } from "@/lib/api/utils";
import type { TimeRange } from "@/lib/market-data";

export async function GET(request: NextRequest) {
  const limited = rateLimit(request);
  if (limited) return limited;

  const user = await getCurrentUser();
  if (!user) return apiError("Unauthorized", 401);

  const { searchParams } = new URL(request.url);
  const range = (searchParams.get("range") ?? "1M") as TimeRange;

  const provider = getMarketDataProvider();
  const quotes = await provider.getQuotes(DEMO_HOLDINGS.map((h) => h.symbol));
  const quoteMap = new Map(quotes.map((q) => [q.symbol, q]));

  const holdingsWithPrices = DEMO_HOLDINGS.map((h) => ({
    ...h,
    currentPrice: quoteMap.get(h.symbol)?.price ?? h.currentPrice,
  }));

  const summary = calculatePortfolioSummary(holdingsWithPrices);
  const sectorAllocation = calculateAllocation(summary.holdings, "sector");
  const riskSignals = computeRiskRadar(summary.holdings);

  const topGainers = [...summary.holdings]
    .sort((a, b) => b.returnPercent - a.returnPercent)
    .slice(0, 3);
  const topLosers = [...summary.holdings]
    .sort((a, b) => a.returnPercent - b.returnPercent)
    .slice(0, 3);

  const watchlistSymbols = DEMO_WATCHLISTS.flatMap((w) =>
    w.items.map((i) => i.symbol)
  );
  const watchlistQuotes = await provider.getQuotes(watchlistSymbols);

  const indices = await provider.getMarketIndices("GLOBAL");
  const marketHealth = computeMarketHealth(indices);

  const primarySymbol = DEMO_HOLDINGS[0]?.symbol ?? "SPY";
  const historical = await provider.getHistoricalPrices(primarySymbol, range);
  const chartData = historical.map((p) => ({
    date: p.date.toLocaleDateString("en-US", { month: "short", day: "numeric" }),
    value: p.close,
  }));

  const todayChange = summary.holdings.reduce(
    (sum, h) => sum + h.unrealizedGainLoss * 0.01,
    0
  );

  return apiSuccess({
    summary: {
      ...summary,
      todayChange,
    },
    sectorAllocation,
    riskSignals,
    topGainers,
    topLosers,
    watchlistQuotes,
    upcomingSIPs: DEMO_SIPS,
    activeAlerts: DEMO_ALERTS,
    marketEvents: indices.slice(0, 3).map((i) => ({
      title: `${i.name} ${i.changePercent >= 0 ? "up" : "down"} ${Math.abs(i.changePercent).toFixed(2)}%`,
      region: i.region,
      asOf: i.asOf,
    })),
    marketHealth,
    chartData,
    provider: { name: provider.name, isMock: provider.isMock },
    asOf: new Date().toISOString(),
  });
}
