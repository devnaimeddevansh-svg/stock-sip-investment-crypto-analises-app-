import Decimal from "decimal.js";

export interface HoldingInput {
  quantity: number;
  averagePurchasePrice: number;
  currentPrice: number;
  sector?: string;
  country?: string;
  assetType?: string;
  symbol: string;
  name: string;
}

export interface HoldingMetrics {
  symbol: string;
  name: string;
  quantity: number;
  averagePurchasePrice: number;
  currentPrice: number;
  investedAmount: number;
  currentValue: number;
  unrealizedGainLoss: number;
  returnPercent: number;
  portfolioWeight: number;
  sector?: string;
  country?: string;
}

export interface PortfolioSummary {
  totalInvested: number;
  totalValue: number;
  totalGainLoss: number;
  totalReturnPercent: number;
  holdings: HoldingMetrics[];
}

export interface AllocationSlice {
  label: string;
  value: number;
  percent: number;
}

export function calculateHoldingMetrics(
  holding: HoldingInput
): Omit<HoldingMetrics, "portfolioWeight"> & { currentValue: number } {
  const qty = new Decimal(holding.quantity);
  const avgPrice = new Decimal(holding.averagePurchasePrice);
  const currentPrice = new Decimal(holding.currentPrice);

  const investedAmount = qty.times(avgPrice).toNumber();
  const currentValue = qty.times(currentPrice).toNumber();
  const unrealizedGainLoss = new Decimal(currentValue).minus(investedAmount).toNumber();
  const returnPercent = investedAmount > 0
    ? new Decimal(unrealizedGainLoss).div(investedAmount).times(100).toNumber()
    : 0;

  return {
    symbol: holding.symbol,
    name: holding.name,
    quantity: holding.quantity,
    averagePurchasePrice: holding.averagePurchasePrice,
    currentPrice: holding.currentPrice,
    investedAmount,
    currentValue,
    unrealizedGainLoss,
    returnPercent,
    sector: holding.sector,
    country: holding.country,
  };
}

export function calculatePortfolioSummary(
  holdings: HoldingInput[]
): PortfolioSummary {
  const metrics = holdings.map((h) => {
    const m = calculateHoldingMetrics(h, 0);
    return m;
  });

  const totalValue = metrics.reduce((sum, m) => sum + m.currentValue, 0);
  const totalInvested = metrics.reduce((sum, m) => sum + m.investedAmount, 0);
  const totalGainLoss = new Decimal(totalValue).minus(totalInvested).toNumber();
  const totalReturnPercent =
    totalInvested > 0
      ? new Decimal(totalGainLoss).div(totalInvested).times(100).toNumber()
      : 0;

  const holdingsWithWeight: HoldingMetrics[] = metrics.map((m) => ({
    ...m,
    portfolioWeight: totalValue > 0 ? (m.currentValue / totalValue) * 100 : 0,
  }));

  return {
    totalInvested,
    totalValue,
    totalGainLoss,
    totalReturnPercent,
    holdings: holdingsWithWeight,
  };
}

export function calculateAllocation(
  holdings: HoldingMetrics[],
  groupBy: "sector" | "country" | "assetType" | "symbol"
): AllocationSlice[] {
  const total = holdings.reduce((sum, h) => sum + h.currentValue, 0);
  const groups = new Map<string, number>();

  for (const h of holdings) {
    let key: string;
    switch (groupBy) {
      case "sector":
        key = h.sector ?? "Unknown";
        break;
      case "country":
        key = h.country ?? "Unknown";
        break;
      case "assetType":
        key = (h as HoldingMetrics & { assetType?: string }).assetType ?? "Other";
        break;
      default:
        key = h.symbol;
    }
    groups.set(key, (groups.get(key) ?? 0) + h.currentValue);
  }

  return Array.from(groups.entries())
    .map(([label, value]) => ({
      label,
      value,
      percent: total > 0 ? (value / total) * 100 : 0,
    }))
    .sort((a, b) => b.value - a.value);
}

export function calculateConcentration(holdings: HoldingMetrics[]): number {
  if (holdings.length === 0) return 0;
  const weights = holdings.map((h) => h.portfolioWeight / 100);
  return weights.reduce((sum, w) => sum + w * w, 0);
}

export function calculateVolatility(prices: number[]): number {
  if (prices.length < 2) return 0;
  const returns: number[] = [];
  for (let i = 1; i < prices.length; i++) {
    returns.push((prices[i] - prices[i - 1]) / prices[i - 1]);
  }
  const mean = returns.reduce((a, b) => a + b, 0) / returns.length;
  const variance =
    returns.reduce((sum, r) => sum + Math.pow(r - mean, 2), 0) / returns.length;
  return Math.sqrt(variance) * Math.sqrt(252) * 100;
}

export function calculateMaxDrawdown(prices: number[]): number {
  if (prices.length < 2) return 0;
  let peak = prices[0];
  let maxDrawdown = 0;
  for (const price of prices) {
    if (price > peak) peak = price;
    const drawdown = ((peak - price) / peak) * 100;
    if (drawdown > maxDrawdown) maxDrawdown = drawdown;
  }
  return maxDrawdown;
}

export interface SIPProjection {
  monthlyContribution: number;
  months: number;
  projectedValue: number;
  totalContributed: number;
  assumedAnnualReturn: number;
}

export function calculateSIPProjection(
  monthlyAmount: number,
  months: number,
  assumedAnnualReturn = 0.08
): SIPProjection {
  const monthlyRate = assumedAnnualReturn / 12;
  let projectedValue = 0;
  for (let i = 0; i < months; i++) {
    projectedValue = (projectedValue + monthlyAmount) * (1 + monthlyRate);
  }
  return {
    monthlyContribution: monthlyAmount,
    months,
    projectedValue,
    totalContributed: monthlyAmount * months,
    assumedAnnualReturn,
  };
}

export function calculateGoalProgress(
  currentAmount: number,
  targetAmount: number
): number {
  if (targetAmount <= 0) return 0;
  return Math.min(100, (currentAmount / targetAmount) * 100);
}
