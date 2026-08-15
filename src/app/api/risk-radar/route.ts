import { NextRequest } from "next/server";
import { getCurrentUser } from "@/lib/auth/session";
import { DEMO_HOLDINGS } from "@/lib/demo-data";
import { getMarketDataProvider } from "@/lib/market-data";
import {
  calculatePortfolioSummary,
  calculateAllocation,
  calculateMaxDrawdown,
} from "@/lib/calculations/portfolio";
import { computeRiskRadar } from "@/lib/risk/risk-radar";
import { rateLimit, apiError, apiSuccess } from "@/lib/api/utils";

export async function GET(request: NextRequest) {
  const limited = rateLimit(request);
  if (limited) return limited;

  const user = await getCurrentUser();
  if (!user) return apiError("Unauthorized", 401);

  const provider = getMarketDataProvider();
  const holdings = DEMO_HOLDINGS;

  const quotes = await provider.getQuotes(holdings.map((h) => h.symbol));
  const quoteMap = new Map(quotes.map((q) => [q.symbol, q]));

  const holdingsWithPrices = holdings.map((h) => ({
    ...h,
    currentPrice: quoteMap.get(h.symbol)?.price ?? h.currentPrice,
  }));

  const summary = calculatePortfolioSummary(holdingsWithPrices);
  const sectorAllocation = calculateAllocation(summary.holdings, "sector");
  const countryAllocation = calculateAllocation(summary.holdings, "country");

  const primarySymbol = holdings[0]?.symbol ?? "SPY";
  const historical = await provider.getHistoricalPrices(primarySymbol, "1Y");
  const prices = historical.map((p) => p.close);
  const maxDrawdown = calculateMaxDrawdown(prices);

  const riskSignals = computeRiskRadar(summary.holdings, { maxDrawdown });

  return apiSuccess({
    summary,
    sectorAllocation,
    countryAllocation,
    riskSignals,
    provider: { name: provider.name, isMock: provider.isMock },
  });
}
