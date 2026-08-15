import { describe, it, expect } from "vitest";
import { computeRiskRadar, computeMarketHealth } from "@/lib/risk/risk-radar";
import type { HoldingMetrics } from "@/lib/calculations/portfolio";

describe("Risk Radar", () => {
  const holdings: HoldingMetrics[] = [
    {
      symbol: "AAPL",
      name: "Apple",
      quantity: 100,
      averagePurchasePrice: 150,
      currentPrice: 180,
      investedAmount: 15000,
      currentValue: 18000,
      unrealizedGainLoss: 3000,
      returnPercent: 20,
      portfolioWeight: 50,
      sector: "Technology",
      country: "US",
    },
    {
      symbol: "MSFT",
      name: "Microsoft",
      quantity: 50,
      averagePurchasePrice: 300,
      currentPrice: 360,
      investedAmount: 15000,
      currentValue: 18000,
      unrealizedGainLoss: 3000,
      returnPercent: 20,
      portfolioWeight: 50,
      sector: "Technology",
      country: "US",
    },
  ];

  it("detects sector concentration", () => {
    const signals = computeRiskRadar(holdings);
    const sectorSignal = signals.find((s) => s.type === "SECTOR_CONCENTRATION");
    expect(sectorSignal).toBeDefined();
    expect(sectorSignal?.severity).toBe("high");
  });

  it("does not predict crashes", () => {
    const signals = computeRiskRadar(holdings);
    signals.forEach((signal) => {
      expect(signal.description.toLowerCase()).not.toContain("will crash");
      expect(signal.description.toLowerCase()).not.toContain("guaranteed");
      expect(signal.disclaimer).toBeTruthy();
    });
  });
});

describe("Market Health", () => {
  it("returns descriptive state", () => {
    const health = computeMarketHealth([
      { changePercent: 0.5 },
      { changePercent: -0.3 },
    ]);
    expect(health.state).toBeTruthy();
    expect(health.indicators.length).toBeGreaterThan(0);
  });
});
