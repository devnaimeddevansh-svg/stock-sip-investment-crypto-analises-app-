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

const MOCK_ASSETS: Record<
  string,
  { name: string; basePrice: number; sector: string; country: string; type: string }
> = {
  AAPL: {
    name: "Apple Inc.",
    basePrice: 178.5,
    sector: "Technology",
    country: "US",
    type: "STOCK",
  },
  MSFT: {
    name: "Microsoft Corporation",
    basePrice: 415.2,
    sector: "Technology",
    country: "US",
    type: "STOCK",
  },
  GOOGL: {
    name: "Alphabet Inc.",
    basePrice: 142.8,
    sector: "Technology",
    country: "US",
    type: "STOCK",
  },
  AMZN: {
    name: "Amazon.com Inc.",
    basePrice: 178.9,
    sector: "Consumer Cyclical",
    country: "US",
    type: "STOCK",
  },
  TSLA: {
    name: "Tesla Inc.",
    basePrice: 248.3,
    sector: "Consumer Cyclical",
    country: "US",
    type: "STOCK",
  },
  NVDA: {
    name: "NVIDIA Corporation",
    basePrice: 875.4,
    sector: "Technology",
    country: "US",
    type: "STOCK",
  },
  SPY: {
    name: "SPDR S&P 500 ETF",
    basePrice: 512.3,
    sector: "ETF",
    country: "US",
    type: "ETF",
  },
  QQQ: {
    name: "Invesco QQQ Trust",
    basePrice: 445.6,
    sector: "ETF",
    country: "US",
    type: "ETF",
  },
  RELIANCE: {
    name: "Reliance Industries",
    basePrice: 2850.0,
    sector: "Energy",
    country: "IN",
    type: "STOCK",
  },
  TCS: {
    name: "Tata Consultancy Services",
    basePrice: 3920.0,
    sector: "Technology",
    country: "IN",
    type: "STOCK",
  },
  INFY: {
    name: "Infosys Limited",
    basePrice: 1580.0,
    sector: "Technology",
    country: "IN",
    type: "STOCK",
  },
  BTC: {
    name: "Bitcoin",
    basePrice: 67500.0,
    sector: "Crypto",
    country: "GLOBAL",
    type: "CRYPTO",
  },
  ETH: {
    name: "Ethereum",
    basePrice: 3450.0,
    sector: "Crypto",
    country: "GLOBAL",
    type: "CRYPTO",
  },
};

function seededVariation(symbol: string, seed: number): number {
  let hash = 0;
  const str = symbol + seed.toString();
  for (let i = 0; i < str.length; i++) {
    hash = (hash << 5) - hash + str.charCodeAt(i);
    hash |= 0;
  }
  return ((hash % 200) - 100) / 10000;
}

function getMockPrice(symbol: string): number {
  const asset = MOCK_ASSETS[symbol.toUpperCase()];
  if (!asset) return 100 + Math.random() * 50;
  const daySeed = Math.floor(Date.now() / 86400000);
  const variation = seededVariation(symbol, daySeed);
  return asset.basePrice * (1 + variation);
}

function generateHistorical(
  symbol: string,
  range: TimeRange
): PricePoint[] {
  const points: PricePoint[] = [];
  const now = new Date();
  const ranges: Record<TimeRange, number> = {
    "1D": 1,
    "1W": 7,
    "1M": 30,
    "6M": 180,
    "1Y": 365,
    "5Y": 1825,
    MAX: 3650,
  };
  const days = ranges[range];
  let price = getMockPrice(symbol) * 0.9;

  for (let i = days; i >= 0; i--) {
    const date = new Date(now);
    date.setDate(date.getDate() - i);
    const change = seededVariation(symbol, i) * 2;
    price = price * (1 + change);
    const high = price * (1 + Math.abs(seededVariation(symbol, i + 1)));
    const low = price * (1 - Math.abs(seededVariation(symbol, i + 2)));
    points.push({
      date,
      open: price * 0.998,
      high,
      low,
      close: price,
      volume: Math.floor(1000000 + Math.random() * 5000000),
    });
  }
  return points;
}

const INDICES: Record<MarketRegion, MarketIndex[]> = {
  US: [
    { symbol: "^GSPC", name: "S&P 500", value: 5123.4, change: 12.3, changePercent: 0.24, region: "US", asOf: new Date(), source: "mock", isMock: true },
    { symbol: "^DJI", name: "Dow Jones", value: 39120.5, change: -45.2, changePercent: -0.12, region: "US", asOf: new Date(), source: "mock", isMock: true },
    { symbol: "^IXIC", name: "NASDAQ", value: 16234.8, change: 89.1, changePercent: 0.55, region: "US", asOf: new Date(), source: "mock", isMock: true },
  ],
  INDIA: [
    { symbol: "^NSEI", name: "NIFTY 50", value: 22450.3, change: 125.4, changePercent: 0.56, region: "INDIA", asOf: new Date(), source: "mock", isMock: true },
    { symbol: "^BSESN", name: "SENSEX", value: 73890.2, change: 412.8, changePercent: 0.56, region: "INDIA", asOf: new Date(), source: "mock", isMock: true },
  ],
  EUROPE: [
    { symbol: "^GDAXI", name: "DAX", value: 18234.5, change: -23.4, changePercent: -0.13, region: "EUROPE", asOf: new Date(), source: "mock", isMock: true },
    { symbol: "^FTSE", name: "FTSE 100", value: 8123.4, change: 15.2, changePercent: 0.19, region: "EUROPE", asOf: new Date(), source: "mock", isMock: true },
  ],
  ASIA: [
    { symbol: "^N225", name: "Nikkei 225", value: 38450.2, change: 234.5, changePercent: 0.61, region: "ASIA", asOf: new Date(), source: "mock", isMock: true },
    { symbol: "^HSI", name: "Hang Seng", value: 17234.8, change: -89.3, changePercent: -0.52, region: "ASIA", asOf: new Date(), source: "mock", isMock: true },
  ],
  GLOBAL: [
    { symbol: "^GSPC", name: "S&P 500", value: 5123.4, change: 12.3, changePercent: 0.24, region: "GLOBAL", asOf: new Date(), source: "mock", isMock: true },
    { symbol: "^NSEI", name: "NIFTY 50", value: 22450.3, change: 125.4, changePercent: 0.56, region: "GLOBAL", asOf: new Date(), source: "mock", isMock: true },
    { symbol: "^N225", name: "Nikkei 225", value: 38450.2, change: 234.5, changePercent: 0.61, region: "GLOBAL", asOf: new Date(), source: "mock", isMock: true },
  ],
  CRYPTO: [
    { symbol: "BTC", name: "Bitcoin", value: 67500, change: 1234, changePercent: 1.86, region: "CRYPTO", asOf: new Date(), source: "mock", isMock: true },
    { symbol: "ETH", name: "Ethereum", value: 3450, change: 45, changePercent: 1.32, region: "CRYPTO", asOf: new Date(), source: "mock", isMock: true },
  ],
};

export class MockMarketDataProvider implements MarketDataProvider {
  readonly name = "mock";
  readonly isMock = true;

  async getQuote(symbol: string): Promise<Quote> {
    const upper = symbol.toUpperCase();
    const asset = MOCK_ASSETS[upper];
    const price = getMockPrice(upper);
    const changePercent = seededVariation(upper, 0) * 100;
    const change = price * (changePercent / 100);

    return {
      symbol: upper,
      name: asset?.name ?? upper,
      price,
      change,
      changePercent,
      volume: Math.floor(1000000 + Math.random() * 5000000),
      currency: upper === "RELIANCE" || upper === "TCS" || upper === "INFY" ? "INR" : "USD",
      asOf: new Date(),
      source: "mock",
      isMock: true,
    };
  }

  async getQuotes(symbols: string[]): Promise<Quote[]> {
    return Promise.all(symbols.map((s) => this.getQuote(s)));
  }

  async getHistoricalPrices(
    symbol: string,
    range: TimeRange
  ): Promise<PricePoint[]> {
    return generateHistorical(symbol.toUpperCase(), range);
  }

  async getAssetProfile(symbol: string): Promise<AssetProfile> {
    const upper = symbol.toUpperCase();
    const asset = MOCK_ASSETS[upper];
    return {
      symbol: upper,
      name: asset?.name ?? upper,
      type: asset?.type ?? "STOCK",
      exchange: asset?.country === "IN" ? "NSE" : "NASDAQ",
      sector: asset?.sector,
      country: asset?.country ?? "US",
      currency:
        asset?.country === "IN"
          ? "INR"
          : asset?.type === "CRYPTO"
            ? "USD"
            : "USD",
      description: `${asset?.name ?? upper} — simulated profile data for development.`,
      marketCap: getMockPrice(upper) * 1e9,
      source: "mock",
      isMock: true,
    };
  }

  async getFinancialMetrics(symbol: string): Promise<FinancialMetrics> {
    const upper = symbol.toUpperCase();
    return {
      symbol: upper,
      peRatio: 25 + seededVariation(upper, 1) * 100,
      eps: 5 + seededVariation(upper, 2) * 10,
      revenue: 1e11,
      profitMargin: 0.22,
      debtToEquity: 0.45,
      dividendYield: 0.015,
      beta: 1.1,
      source: "mock",
      asOf: new Date(),
      isMock: true,
    };
  }

  async getMarketIndices(region: MarketRegion): Promise<MarketIndex[]> {
    return INDICES[region] ?? INDICES.GLOBAL;
  }

  async getCorporateEvents(symbol: string): Promise<CorporateEvent[]> {
    const upper = symbol.toUpperCase();
    const now = new Date();
    return [
      {
        id: `mock-event-1-${upper}`,
        symbol: upper,
        title: "Quarterly earnings report (simulated)",
        category: "EARNINGS",
        date: new Date(now.getTime() + 14 * 86400000),
        source: "mock",
      },
      {
        id: `mock-event-2-${upper}`,
        symbol: upper,
        title: "Annual shareholder meeting (simulated)",
        category: "CORPORATE",
        date: new Date(now.getTime() + 30 * 86400000),
        source: "mock",
      },
    ];
  }

  async searchAssets(query: string): Promise<AssetSearchResult[]> {
    const q = query.toLowerCase();
    return Object.entries(MOCK_ASSETS)
      .filter(
        ([sym, a]) =>
          sym.toLowerCase().includes(q) || a.name.toLowerCase().includes(q)
      )
      .map(([sym, a]) => ({
        symbol: sym,
        name: a.name,
        type: a.type,
        exchange: a.country === "IN" ? "NSE" : "NASDAQ",
        currency: a.country === "IN" ? "INR" : "USD",
      }));
  }
}
