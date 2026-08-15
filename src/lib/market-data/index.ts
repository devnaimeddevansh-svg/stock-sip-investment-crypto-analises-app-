import { MockMarketDataProvider } from "./mock-provider";
import { FinnhubMarketDataProvider } from "./finnhub-provider";
import type { MarketDataProvider } from "./types";

let providerInstance: MarketDataProvider | null = null;

export function getMarketDataProvider(): MarketDataProvider {
  if (providerInstance) return providerInstance;

  const configured = process.env.MARKET_DATA_PROVIDER ?? "mock";
  const hasFinnhubKey = Boolean(process.env.FINNHUB_API_KEY);

  if (configured === "finnhub" && hasFinnhubKey) {
    providerInstance = new FinnhubMarketDataProvider();
  } else if (hasFinnhubKey && configured !== "mock") {
    providerInstance = new FinnhubMarketDataProvider();
  } else {
    providerInstance = new MockMarketDataProvider();
  }

  return providerInstance;
}

export function resetMarketDataProvider(): void {
  providerInstance = null;
}

export * from "./types";
