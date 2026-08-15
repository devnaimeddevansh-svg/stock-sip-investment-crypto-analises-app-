import type { HoldingInput } from "@/lib/calculations/portfolio";

export interface DemoHolding extends HoldingInput {
  id: string;
}

export interface DemoWatchlistItem {
  symbol: string;
  name: string;
}

export interface DemoWatchlist {
  id: string;
  name: string;
  items: DemoWatchlistItem[];
}

export interface DemoSIP {
  id: string;
  name: string;
  symbol: string;
  amount: number;
  frequency: string;
  nextDate: string;
}

export interface DemoGoal {
  id: string;
  name: string;
  type: string;
  targetAmount: number;
  currentAmount: number;
  targetDate?: string;
}

export interface DemoAlert {
  id: string;
  type: string;
  title: string;
  description: string;
  status: string;
}

export const DEMO_HOLDINGS: DemoHolding[] = [
  {
    id: "h1",
    symbol: "AAPL",
    name: "Apple Inc.",
    quantity: 25,
    averagePurchasePrice: 165.0,
    currentPrice: 178.5,
    sector: "Technology",
    country: "US",
    assetType: "STOCK",
  },
  {
    id: "h2",
    symbol: "MSFT",
    name: "Microsoft Corporation",
    quantity: 15,
    averagePurchasePrice: 380.0,
    currentPrice: 415.2,
    sector: "Technology",
    country: "US",
    assetType: "STOCK",
  },
  {
    id: "h3",
    symbol: "SPY",
    name: "SPDR S&P 500 ETF",
    quantity: 10,
    averagePurchasePrice: 480.0,
    currentPrice: 512.3,
    sector: "ETF",
    country: "US",
    assetType: "ETF",
  },
  {
    id: "h4",
    symbol: "NVDA",
    name: "NVIDIA Corporation",
    quantity: 8,
    averagePurchasePrice: 720.0,
    currentPrice: 875.4,
    sector: "Technology",
    country: "US",
    assetType: "STOCK",
  },
];

export const DEMO_WATCHLISTS: DemoWatchlist[] = [
  {
    id: "w1",
    name: "Long-term",
    items: [
      { symbol: "AAPL", name: "Apple Inc." },
      { symbol: "MSFT", name: "Microsoft Corporation" },
      { symbol: "GOOGL", name: "Alphabet Inc." },
    ],
  },
  {
    id: "w2",
    name: "India",
    items: [
      { symbol: "RELIANCE", name: "Reliance Industries" },
      { symbol: "TCS", name: "Tata Consultancy Services" },
    ],
  },
];

export const DEMO_SIPS: DemoSIP[] = [
  {
    id: "sip1",
    name: "Monthly Tech SIP",
    symbol: "SPY",
    amount: 500,
    frequency: "MONTHLY",
    nextDate: new Date(Date.now() + 7 * 86400000).toISOString(),
  },
  {
    id: "sip2",
    name: "India Equity SIP",
    symbol: "RELIANCE",
    amount: 300,
    frequency: "MONTHLY",
    nextDate: new Date(Date.now() + 14 * 86400000).toISOString(),
  },
];

export const DEMO_GOALS: DemoGoal[] = [
  {
    id: "g1",
    name: "Emergency Fund",
    type: "EMERGENCY_FUND",
    targetAmount: 30000,
    currentAmount: 18500,
    targetDate: new Date(Date.now() + 180 * 86400000).toISOString(),
  },
  {
    id: "g2",
    name: "Long-term Wealth",
    type: "LONG_TERM_WEALTH",
    targetAmount: 500000,
    currentAmount: 125000,
    targetDate: new Date(Date.now() + 3650 * 86400000).toISOString(),
  },
];

export const DEMO_ALERTS: DemoAlert[] = [
  {
    id: "a1",
    type: "PORTFOLIO_CONCENTRATION",
    title: "Technology sector concentration elevated",
    description:
      "Technology represents 48% of your tracked portfolio. Review sector allocation.",
    status: "ACTIVE",
  },
  {
    id: "a2",
    type: "SIP_REMINDER",
    title: "Upcoming SIP contribution",
    description: "Monthly Tech SIP of $500 due in 7 days.",
    status: "ACTIVE",
  },
];
