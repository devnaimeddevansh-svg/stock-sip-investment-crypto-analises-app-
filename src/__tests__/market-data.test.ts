import { describe, it, expect } from "vitest";
import { MockMarketDataProvider } from "@/lib/market-data/mock-provider";

describe("MockMarketDataProvider", () => {
  const provider = new MockMarketDataProvider();

  it("is marked as mock", () => {
    expect(provider.isMock).toBe(true);
    expect(provider.name).toBe("mock");
  });

  it("returns quotes with isMock flag", async () => {
    const quote = await provider.getQuote("AAPL");
    expect(quote.isMock).toBe(true);
    expect(quote.symbol).toBe("AAPL");
    expect(quote.price).toBeGreaterThan(0);
  });

  it("returns historical prices", async () => {
    const prices = await provider.getHistoricalPrices("AAPL", "1M");
    expect(prices.length).toBeGreaterThan(0);
    expect(prices[0].close).toBeGreaterThan(0);
  });

  it("searches assets", async () => {
    const results = await provider.searchAssets("apple");
    expect(results.length).toBeGreaterThan(0);
    expect(results[0].symbol).toBe("AAPL");
  });

  it("returns market indices", async () => {
    const indices = await provider.getMarketIndices("US");
    expect(indices.length).toBeGreaterThan(0);
    expect(indices[0].isMock).toBe(true);
  });
});
