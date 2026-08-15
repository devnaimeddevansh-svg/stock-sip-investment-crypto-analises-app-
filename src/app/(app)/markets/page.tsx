"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ChangeIndicator } from "@/components/ui/change-indicator";
import { DataFreshnessIndicator } from "@/components/ui/disclaimer";
import { cn, formatNumber } from "@/lib/utils";
import type { MarketRegion } from "@/lib/market-data";

const REGIONS: { id: MarketRegion; label: string }[] = [
  { id: "GLOBAL", label: "Global" },
  { id: "US", label: "United States" },
  { id: "INDIA", label: "India" },
  { id: "EUROPE", label: "Europe" },
  { id: "ASIA", label: "Asia" },
  { id: "CRYPTO", label: "Crypto" },
];

async function fetchIndices(region: MarketRegion) {
  const res = await fetch(`/api/market?action=indices&region=${region}`);
  if (!res.ok) throw new Error("Failed");
  return res.json();
}

async function fetchProvider() {
  const res = await fetch("/api/market?action=provider");
  return res.json();
}

export default function MarketsPage() {
  const [region, setRegion] = useState<MarketRegion>("GLOBAL");

  const { data: indices, isLoading } = useQuery({
    queryKey: ["indices", region],
    queryFn: () => fetchIndices(region),
  });

  const { data: provider } = useQuery({
    queryKey: ["provider"],
    queryFn: fetchProvider,
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold">Markets</h1>
          <DataFreshnessIndicator isMock={provider?.isMock} source={provider?.name} />
        </div>
        <div className="flex flex-wrap gap-2">
          {REGIONS.map((r) => (
            <button
              key={r.id}
              onClick={() => setRegion(r.id)}
              className={cn(
                "rounded-lg border px-3 py-1.5 text-sm transition-colors",
                region === r.id
                  ? "border-primary bg-primary/10 text-primary"
                  : "border-border text-muted-foreground hover:text-foreground"
              )}
            >
              {r.label}
            </button>
          ))}
        </div>
      </div>

      {isLoading ? (
        <div className="flex h-48 items-center justify-center text-muted-foreground">Loading...</div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {(indices ?? []).map((index: {
            symbol: string;
            name: string;
            value: number;
            change: number;
            changePercent: number;
            asOf: string;
          }) => (
            <Card key={index.symbol} className="glass-panel">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm text-muted-foreground">{index.name}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="stat-value text-2xl font-bold">{formatNumber(index.value, 2)}</p>
                <div className="mt-1 flex items-center gap-2">
                  <ChangeIndicator value={index.changePercent} />
                  <span className="text-xs text-muted-foreground">
                    ({index.change >= 0 ? "+" : ""}{formatNumber(index.change, 2)})
                  </span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      <Card className="glass-panel">
        <CardHeader>
          <CardTitle>Market Health</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">
            Market health indicators combine measurable factors like volatility, momentum, and breadth.
            These are <strong className="text-foreground">descriptive indicators</strong>, not predictions of future market direction.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
