import { NextRequest } from "next/server";
import { getMarketDataProvider } from "@/lib/market-data";
import type { MarketRegion, TimeRange } from "@/lib/market-data";
import { rateLimit, apiError, apiSuccess } from "@/lib/api/utils";

export async function GET(request: NextRequest) {
  const limited = rateLimit(request);
  if (limited) return limited;

  const { searchParams } = new URL(request.url);
  const action = searchParams.get("action");

  const provider = getMarketDataProvider();

  try {
    switch (action) {
      case "quote": {
        const symbol = searchParams.get("symbol");
        if (!symbol) return apiError("symbol is required");
        const quote = await provider.getQuote(symbol);
        return apiSuccess(quote);
      }
      case "quotes": {
        const symbols = searchParams.get("symbols")?.split(",") ?? [];
        if (symbols.length === 0) return apiError("symbols is required");
        const quotes = await provider.getQuotes(symbols);
        return apiSuccess(quotes);
      }
      case "historical": {
        const symbol = searchParams.get("symbol");
        const range = (searchParams.get("range") ?? "1M") as TimeRange;
        if (!symbol) return apiError("symbol is required");
        const prices = await provider.getHistoricalPrices(symbol, range);
        return apiSuccess(prices);
      }
      case "indices": {
        const region = (searchParams.get("region") ?? "GLOBAL") as MarketRegion;
        const indices = await provider.getMarketIndices(region);
        return apiSuccess(indices);
      }
      case "search": {
        const q = searchParams.get("q");
        if (!q) return apiError("q is required");
        const results = await provider.searchAssets(q);
        return apiSuccess(results);
      }
      case "profile": {
        const symbol = searchParams.get("symbol");
        if (!symbol) return apiError("symbol is required");
        const profile = await provider.getAssetProfile(symbol);
        return apiSuccess(profile);
      }
      case "metrics": {
        const symbol = searchParams.get("symbol");
        if (!symbol) return apiError("symbol is required");
        const metrics = await provider.getFinancialMetrics(symbol);
        return apiSuccess(metrics);
      }
      case "events": {
        const symbol = searchParams.get("symbol");
        if (!symbol) return apiError("symbol is required");
        const events = await provider.getCorporateEvents(symbol);
        return apiSuccess(events);
      }
      case "provider": {
        return apiSuccess({
          name: provider.name,
          isMock: provider.isMock,
        });
      }
      default:
        return apiError("Invalid action");
    }
  } catch (error) {
    const message = error instanceof Error ? error.message : "Market data error";
    return apiError(message, 500);
  }
}
