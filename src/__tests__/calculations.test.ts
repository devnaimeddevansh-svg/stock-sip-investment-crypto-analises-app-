import { describe, it, expect } from "vitest";
import {
  calculatePortfolioSummary,
  calculateAllocation,
  calculateConcentration,
  calculateMaxDrawdown,
  calculateSIPProjection,
  calculateGoalProgress,
} from "@/lib/calculations/portfolio";

describe("Portfolio calculations", () => {
  const holdings = [
    {
      symbol: "AAPL",
      name: "Apple",
      quantity: 10,
      averagePurchasePrice: 150,
      currentPrice: 180,
      sector: "Technology",
      country: "US",
    },
    {
      symbol: "MSFT",
      name: "Microsoft",
      quantity: 5,
      averagePurchasePrice: 300,
      currentPrice: 400,
      sector: "Technology",
      country: "US",
    },
  ];

  it("calculates portfolio summary correctly", () => {
    const summary = calculatePortfolioSummary(holdings);
    expect(summary.totalInvested).toBe(3000);
    expect(summary.totalValue).toBe(3800);
    expect(summary.totalGainLoss).toBe(800);
    expect(summary.holdings).toHaveLength(2);
  });

  it("calculates sector allocation", () => {
    const summary = calculatePortfolioSummary(holdings);
    const allocation = calculateAllocation(summary.holdings, "sector");
    expect(allocation[0].label).toBe("Technology");
    expect(allocation[0].percent).toBe(100);
  });

  it("calculates concentration", () => {
    const summary = calculatePortfolioSummary(holdings);
    const concentration = calculateConcentration(summary.holdings);
    expect(concentration).toBeGreaterThan(0);
    expect(concentration).toBeLessThanOrEqual(1);
  });

  it("calculates max drawdown", () => {
    const drawdown = calculateMaxDrawdown([100, 120, 90, 110, 80]);
    expect(drawdown).toBeCloseTo(33.33, 0);
  });
});

describe("SIP calculations", () => {
  it("projects SIP value", () => {
    const projection = calculateSIPProjection(1000, 12, 0.08);
    expect(projection.totalContributed).toBe(12000);
    expect(projection.projectedValue).toBeGreaterThan(12000);
  });
});

describe("Goal calculations", () => {
  it("calculates goal progress", () => {
    expect(calculateGoalProgress(5000, 10000)).toBe(50);
    expect(calculateGoalProgress(15000, 10000)).toBe(100);
  });
});
