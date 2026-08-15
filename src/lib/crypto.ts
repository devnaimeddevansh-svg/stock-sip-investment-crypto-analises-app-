import type { CryptoAsset } from "@/lib/portfolio";

const COINGECKO_IDS = ["bitcoin", "ethereum", "solana", "cardano", "ripple"];

export async function fetchCryptoPrices(): Promise<CryptoAsset[]> {
  const params = new URLSearchParams({
    ids: COINGECKO_IDS.join(","),
    vs_currencies: "inr",
    include_24hr_change: "true",
    include_market_cap: "true",
  });

  const response = await fetch(
    `https://api.coingecko.com/api/v3/simple/price?${params.toString()}`,
    { next: { revalidate: 60 } },
  );

  if (!response.ok) {
    throw new Error(`CoinGecko request failed with status ${response.status}`);
  }

  const data = (await response.json()) as Record<
    string,
    {
      inr: number;
      inr_24h_change?: number;
      inr_market_cap?: number;
    }
  >;

  const metadata: Record<string, { symbol: string; name: string }> = {
    bitcoin: { symbol: "BTC", name: "Bitcoin" },
    ethereum: { symbol: "ETH", name: "Ethereum" },
    solana: { symbol: "SOL", name: "Solana" },
    cardano: { symbol: "ADA", name: "Cardano" },
    ripple: { symbol: "XRP", name: "XRP" },
  };

  return COINGECKO_IDS.map((id) => {
    const entry = data[id];
    const meta = metadata[id];
    return {
      id,
      symbol: meta.symbol,
      name: meta.name,
      priceInr: entry?.inr ?? 0,
      change24h: entry?.inr_24h_change ?? 0,
      marketCapInr: entry?.inr_market_cap ?? 0,
    };
  });
}
