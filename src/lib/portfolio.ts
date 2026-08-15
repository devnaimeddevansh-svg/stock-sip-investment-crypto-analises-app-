export type CryptoAsset = {
  id: string;
  symbol: string;
  name: string;
  priceInr: number;
  change24h: number;
  marketCapInr: number;
};

export type PortfolioHolding = {
  symbol: string;
  name: string;
  quantity: number;
  avgBuyPrice: number;
};

export const DEFAULT_PORTFOLIO: PortfolioHolding[] = [
  { symbol: "BTC", name: "Bitcoin", quantity: 0.05, avgBuyPrice: 4200000 },
  { symbol: "ETH", name: "Ethereum", quantity: 0.8, avgBuyPrice: 220000 },
  { symbol: "SOL", name: "Solana", quantity: 12, avgBuyPrice: 9500 },
];

export function portfolioValue(
  holdings: PortfolioHolding[],
  prices: Record<string, number>,
): number {
  return holdings.reduce((total, holding) => {
    const price = prices[holding.symbol] ?? holding.avgBuyPrice;
    return total + holding.quantity * price;
  }, 0);
}

export function portfolioGain(
  holdings: PortfolioHolding[],
  prices: Record<string, number>,
): number {
  const invested = holdings.reduce(
    (total, holding) => total + holding.quantity * holding.avgBuyPrice,
    0,
  );
  return portfolioValue(holdings, prices) - invested;
}
