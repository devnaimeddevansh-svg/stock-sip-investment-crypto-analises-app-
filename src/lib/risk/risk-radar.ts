import type { HoldingMetrics } from "@/lib/calculations/portfolio";

export type RiskSeverity = "low" | "moderate" | "elevated" | "high";

export interface RiskSignal {
  id: string;
  type: string;
  severity: RiskSeverity;
  title: string;
  description: string;
  metric?: string;
  currentValue?: number;
  previousValue?: number;
  affectedSymbols?: string[];
  disclaimer: string;
}

const DISCLAIMER =
  "This is an informational risk indicator based on your tracked data, not a prediction or recommendation.";

export function analyzeConcentrationRisk(
  holdings: HoldingMetrics[],
  threshold = 25
): RiskSignal[] {
  const signals: RiskSignal[] = [];
  const sectorMap = new Map<string, number>();

  for (const h of holdings) {
    const sector = h.sector ?? "Unknown";
    sectorMap.set(sector, (sectorMap.get(sector) ?? 0) + h.portfolioWeight);
  }

  for (const [sector, weight] of sectorMap) {
    if (weight > threshold) {
      signals.push({
        id: `concentration-sector-${sector}`,
        type: "SECTOR_CONCENTRATION",
        severity: weight > 40 ? "high" : weight > 30 ? "elevated" : "moderate",
        title: `Elevated ${sector} concentration`,
        description: `${sector} represents ${weight.toFixed(1)}% of your tracked portfolio. Concentrated positions may increase sensitivity to sector-specific events.`,
        metric: "sector_weight",
        currentValue: weight,
        disclaimer: DISCLAIMER,
      });
    }
  }

  const topHolding = [...holdings].sort(
    (a, b) => b.portfolioWeight - a.portfolioWeight
  )[0];
  if (topHolding && topHolding.portfolioWeight > 20) {
    signals.push({
      id: `concentration-holding-${topHolding.symbol}`,
      type: "HOLDING_CONCENTRATION",
      severity:
        topHolding.portfolioWeight > 35
          ? "high"
          : topHolding.portfolioWeight > 25
            ? "elevated"
            : "moderate",
      title: `Large position in ${topHolding.symbol}`,
      description: `${topHolding.name} (${topHolding.symbol}) represents ${topHolding.portfolioWeight.toFixed(1)}% of your portfolio value.`,
      metric: "holding_weight",
      currentValue: topHolding.portfolioWeight,
      affectedSymbols: [topHolding.symbol],
      disclaimer: DISCLAIMER,
    });
  }

  return signals;
}

export function analyzeMovementRisk(
  holdings: HoldingMetrics[],
  dailyChangeThreshold = 5
): RiskSignal[] {
  const signals: RiskSignal[] = [];

  for (const h of holdings) {
  const dayChange = h.returnPercent;
    if (Math.abs(dayChange) > dailyChangeThreshold) {
      signals.push({
        id: `movement-${h.symbol}`,
        type: "UNUSUAL_MOVEMENT",
        severity: Math.abs(dayChange) > 10 ? "elevated" : "moderate",
        title: `Unusual movement in ${h.symbol}`,
        description: `${h.name} shows a ${dayChange > 0 ? "positive" : "negative"} return of ${dayChange.toFixed(1)}% based on tracked data. This may warrant reviewing recent events.`,
        affectedSymbols: [h.symbol],
        disclaimer: DISCLAIMER,
      });
    }
  }

  return signals;
}

export function analyzeDrawdownRisk(
  maxDrawdown: number,
  threshold = 10
): RiskSignal[] {
  if (maxDrawdown < threshold) return [];

  return [
    {
      id: "drawdown-portfolio",
      type: "DRAWDOWN",
      severity: maxDrawdown > 20 ? "elevated" : "moderate",
      title: "Portfolio drawdown detected",
      description: `Historical analysis indicates a maximum drawdown of ${maxDrawdown.toFixed(1)}% in the selected period. Drawdowns are normal but worth monitoring.`,
      metric: "max_drawdown",
      currentValue: maxDrawdown,
      disclaimer: DISCLAIMER,
    },
  ];
}

export function computeRiskRadar(
  holdings: HoldingMetrics[],
  options?: { maxDrawdown?: number }
): RiskSignal[] {
  return [
    ...analyzeConcentrationRisk(holdings),
    ...analyzeMovementRisk(holdings),
    ...(options?.maxDrawdown
      ? analyzeDrawdownRisk(options.maxDrawdown)
      : []),
  ].sort((a, b) => {
    const order: Record<RiskSeverity, number> = {
      high: 0,
      elevated: 1,
      moderate: 2,
      low: 3,
    };
    return order[a.severity] - order[b.severity];
  });
}

export interface MarketHealthIndicator {
  name: string;
  value: string;
  state: "normal" | "elevated" | "unusual";
  description: string;
}

export function computeMarketHealth(
  indices: Array<{ changePercent: number }>,
  volatility?: number
): { state: string; indicators: MarketHealthIndicator[] } {
  const indicators: MarketHealthIndicator[] = [];

  const avgChange =
    indices.length > 0
      ? indices.reduce((s, i) => s + i.changePercent, 0) / indices.length
      : 0;

  indicators.push({
    name: "Market momentum",
    value: `${avgChange >= 0 ? "+" : ""}${avgChange.toFixed(2)}%`,
    state: Math.abs(avgChange) > 1.5 ? "elevated" : "normal",
    description: "Average daily change across tracked indices",
  });

  if (volatility !== undefined) {
    indicators.push({
      name: "Volatility",
      value: `${volatility.toFixed(1)}%`,
      state: volatility > 25 ? "elevated" : volatility > 15 ? "unusual" : "normal",
      description: "Annualized volatility estimate from recent price data",
    });
  }

  const elevatedCount = indicators.filter((i) => i.state !== "normal").length;
  const state =
    elevatedCount >= 2
      ? "Elevated volatility"
      : elevatedCount === 1
        ? "Mixed conditions"
        : "Relatively stable";

  return { state, indicators };
}
