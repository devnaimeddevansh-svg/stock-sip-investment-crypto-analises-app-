import type {
  AssetProfile,
  AssetSearchResult,
  CorporateEvent,
  FinancialMetrics,
  MarketDataProvider,
  MarketIndex,
  MarketRegion,
  PricePoint,
  Quote,
  TimeRange,
} from "./types";

const BASE_URL = "https://finnhub.io/api/v1";

async function finnhubFetch<T>(path: string, params: Record<string, string>): Promise<T> {
  const apiKey = process.env.FINNHUB_API_KEY;
  if (!apiKey) throw new Error("FINNHUB_API_KEY not configured");

  const url = new URL(`${BASE_URL}${path}`);
  Object.entries(params).forEach(([k, v]) => url.searchParams.set(k, v));
  url.searchParams.set("token", apiKey);

  const res = await fetch(url.toString(), {
    next: { revalidate: 60 },
  });

  if (!res.ok) {
    throw new Error(`Finnhub API error: ${res.status} ${res.statusText}`);
  }

  return res.json() as Promise<T>;
}

function rangeToTimestamps(range: TimeRange): { from: number; to: number } {
  const to = Math.floor(Date.now() / 1000);
  const days: Record<TimeRange, number> = {
    "1D": 1,
    "1W": 7,
    "1M": 30,
    "6M": 180,
    "1Y": 365,
    "5Y": 1825,
    MAX: 3650,
  };
  const from = to - days[range] * 86400;
  return { from, to };
}

const REGION_INDICES: Record<MarketRegion, string[]> = {
  US: ["^GSPC", "^DJI", "^IXIC"],
  INDIA: [],
  EUROPE: [],
  ASIA: [],
  GLOBAL: ["^GSPC", "^DJI", "^IXIC"],
  CRYPTO: [],
};

export class FinnhubMarketDataProvider implements MarketDataProvider {
  readonly name = "finnhub";
  readonly isMock = false;

  async getQuote(symbol: string): Promise<Quote> {
    const data = await finnhubFetch<{
      c: number;
      d: number;
      dp: number;
      h: number;
      l: number;
      o: number;
      pc: number;
      t: number;
    }>("/quote", { symbol: symbol.toUpperCase() });

    const profile = await this.getAssetProfile(symbol).catch(() => null);

    return {
      symbol: symbol.toUpperCase(),
      name: profile?.name ?? symbol.toUpperCase(),
      price: data.c,
      change: data.d,
      changePercent: data.dp,
      currency: profile?.currency ?? "USD",
      asOf: new Date(data.t * 1000),
      source: "finnhub",
      isMock: false,
    };
  }

  async getQuotes(symbols: string[]): Promise<Quote[]> {
    return Promise.all(symbols.map((s) => this.getQuote(s)));
  }

  async getHistoricalPrices(
    symbol: string,
    range: TimeRange
  ): Promise<PricePoint[]> {
    const { from, to } = rangeToTimestamps(range);
    const data = await finnhubFetch<{
      c: number[];
      h: number[];
      l: number[];
      o: number[];
      t: number[];
      v: number[];
      s: string;
    }>("/stock/candle", {
      symbol: symbol.toUpperCase(),
      resolution: range === "1D" ? "5" : "D",
      from: from.toString(),
      to: to.toString(),
    });

    if (data.s !== "ok") return [];

    return data.t.map((t, i) => ({
      date: new Date(t * 1000),
      open: data.o[i],
      high: data.h[i],
      low: data.l[i],
      close: data.c[i],
      volume: data.v[i],
    }));
  }

  async getAssetProfile(symbol: string): Promise<AssetProfile> {
    const data = await finnhubFetch<{
      name: string;
      ticker: string;
      exchange: string;
      finnhubIndustry: string;
      country: string;
      currency: string;
      marketCapitalization: number;
      weburl: string;
      ipo: string;
    }>("/stock/profile2", { symbol: symbol.toUpperCase() });

    return {
      symbol: data.ticker ?? symbol.toUpperCase(),
      name: data.name,
      type: "STOCK",
      exchange: data.exchange,
      sector: data.finnhubIndustry,
      country: data.country,
      currency: data.currency ?? "USD",
      description: undefined,
      marketCap: data.marketCapitalization ? data.marketCapitalization * 1e6 : undefined,
      website: data.weburl,
      source: "finnhub",
      isMock: false,
    };
  }

  async getFinancialMetrics(symbol: string): Promise<FinancialMetrics> {
    const data = await finnhubFetch<{
      metric: Record<string, number>;
      metricType: string;
      series: Record<string, unknown>;
      symbol: string;
    }>("/stock/metric", { symbol: symbol.toUpperCase(), metric: "all" });

    const m = data.metric ?? {};
    return {
      symbol: symbol.toUpperCase(),
      peRatio: m.peBasicExclExtraTTM,
      eps: m.epsBasicExclExtraItemsTTM,
      revenue: m.revenuePerShareTTM,
      profitMargin: m.netProfitMarginTTM,
      debtToEquity: m["totalDebt/totalEquityAnnual"],
      dividendYield: m.dividendYieldIndicatedAnnual,
      beta: m.beta,
      source: "finnhub",
      asOf: new Date(),
      isMock: false,
    };
  }

  async getMarketIndices(region: MarketRegion): Promise<MarketIndex[]> {
    const symbols = REGION_INDICES[region];
    const quotes = await Promise.all(
      symbols.map(async (sym) => {
        try {
          const q = await this.getQuote(sym);
          return {
            symbol: q.symbol,
            name: q.name,
            value: q.price,
            change: q.change,
            changePercent: q.changePercent,
            region,
            asOf: q.asOf,
            source: "finnhub",
            isMock: false,
          } satisfies MarketIndex;
        } catch {
          return null;
        }
      })
    );
    return quotes.filter((q): q is NonNullable<typeof q> => q !== null);
  }

  async getCorporateEvents(symbol: string): Promise<CorporateEvent[]> {
    const data = await finnhubFetch<{
      earningsCalendar: Array<{
        date: string;
        epsActual: number | null;
        epsEstimate: number | null;
        hour: string;
        quarter: number;
        revenueActual: number | null;
        revenueEstimate: number | null;
        symbol: string;
        year: number;
      }>;
    }>("/calendar/earnings", {
      symbol: symbol.toUpperCase(),
      from: new Date().toISOString().split("T")[0],
      to: new Date(Date.now() + 90 * 86400000).toISOString().split("T")[0],
    });

    return (data.earningsCalendar ?? []).map((e, i) => ({
      id: `finnhub-earnings-${symbol}-${i}`,
      symbol: symbol.toUpperCase(),
      title: `Q${e.quarter} ${e.year} Earnings`,
      category: "EARNINGS",
      date: new Date(e.date),
      source: "finnhub",
    }));
  }

  async searchAssets(query: string): Promise<AssetSearchResult[]> {
    const data = await finnhubFetch<{
      count: number;
      result: Array<{
        description: string;
        displaySymbol: string;
        symbol: string;
        type: string;
      }>;
    }>("/search", { q: query });

    return (data.result ?? []).slice(0, 20).map((r) => ({
      symbol: r.symbol,
      name: r.description,
      type: r.type,
      exchange: r.displaySymbol?.split(":")[0],
      currency: "USD",
    }));
  }
}
