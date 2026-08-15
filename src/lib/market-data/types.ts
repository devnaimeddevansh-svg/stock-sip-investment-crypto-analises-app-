export type TimeRange = "1D" | "1W" | "1M" | "6M" | "1Y" | "5Y" | "MAX";

export type MarketRegion =
  | "INDIA"
  | "US"
  | "EUROPE"
  | "ASIA"
  | "GLOBAL"
  | "CRYPTO";

export interface Quote {
  symbol: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
  volume?: number;
  currency: string;
  asOf: Date;
  source: string;
  isMock: boolean;
}

export interface PricePoint {
  date: Date;
  open: number;
  high: number;
  low: number;
  close: number;
  volume?: number;
}

export interface AssetProfile {
  symbol: string;
  name: string;
  type: string;
  exchange?: string;
  sector?: string;
  country?: string;
  currency: string;
  description?: string;
  marketCap?: number;
  employees?: number;
  website?: string;
  source: string;
  isMock: boolean;
}

export interface FinancialMetrics {
  symbol: string;
  peRatio?: number;
  eps?: number;
  revenue?: number;
  profitMargin?: number;
  debtToEquity?: number;
  dividendYield?: number;
  beta?: number;
  source: string;
  asOf: Date;
  isMock: boolean;
}

export interface MarketIndex {
  symbol: string;
  name: string;
  value: number;
  change: number;
  changePercent: number;
  region: MarketRegion;
  asOf: Date;
  source: string;
  isMock: boolean;
}

export interface CorporateEvent {
  id: string;
  symbol: string;
  title: string;
  category: string;
  date: Date;
  source?: string;
  sourceUrl?: string;
}

export interface AssetSearchResult {
  symbol: string;
  name: string;
  type: string;
  exchange?: string;
  currency: string;
}

export interface MarketBreadth {
  advancing: number;
  declining: number;
  unchanged: number;
  asOf: Date;
  source: string;
  isMock: boolean;
}

export interface MarketDataProvider {
  readonly name: string;
  readonly isMock: boolean;
  getQuote(symbol: string): Promise<Quote>;
  getQuotes(symbols: string[]): Promise<Quote[]>;
  getHistoricalPrices(
    symbol: string,
    range: TimeRange
  ): Promise<PricePoint[]>;
  getAssetProfile(symbol: string): Promise<AssetProfile>;
  getFinancialMetrics(symbol: string): Promise<FinancialMetrics>;
  getMarketIndices(region: MarketRegion): Promise<MarketIndex[]>;
  getCorporateEvents(symbol: string): Promise<CorporateEvent[]>;
  searchAssets(query: string): Promise<AssetSearchResult[]>;
  getMarketBreadth?(region: MarketRegion): Promise<MarketBreadth>;
}
