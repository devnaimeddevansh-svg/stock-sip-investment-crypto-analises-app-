"use client";

import { use } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ChangeIndicator } from "@/components/ui/change-indicator";
import { Badge } from "@/components/ui/badge";
import { PriceChart } from "@/components/charts/price-chart";
import { DataFreshnessIndicator } from "@/components/ui/disclaimer";
import { Button } from "@/components/ui/button";
import { formatCurrency, formatNumber } from "@/lib/utils";
import { HelpCircle } from "lucide-react";
import { useState } from "react";

async function fetchResearch(symbol: string) {
  const [profile, quote, metrics, events, historical] = await Promise.all([
    fetch(`/api/market?action=profile&symbol=${symbol}`).then((r) => r.json()),
    fetch(`/api/market?action=quote&symbol=${symbol}`).then((r) => r.json()),
    fetch(`/api/market?action=metrics&symbol=${symbol}`).then((r) => r.json()),
    fetch(`/api/market?action=events&symbol=${symbol}`).then((r) => r.json()),
    fetch(`/api/market?action=historical&symbol=${symbol}&range=1Y`).then((r) => r.json()),
  ]);
  return { profile, quote, metrics, events, historical };
}

function MetricExplainer({ label, value, explanation }: { label: string; value: string; explanation: string }) {
  const [show, setShow] = useState(false);
  return (
    <div className="rounded-lg border border-border p-4">
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">{label}</p>
        <button onClick={() => setShow(!show)} className="text-muted-foreground hover:text-foreground" aria-label={`Explain ${label}`}>
          <HelpCircle className="h-4 w-4" />
        </button>
      </div>
      <p className="stat-value mt-1 text-lg font-semibold">{value}</p>
      {show && <p className="mt-2 text-xs text-muted-foreground">{explanation}</p>}
    </div>
  );
}

export default function ResearchPage({
  params,
}: {
  params: Promise<{ symbol: string }>;
}) {
  const { symbol } = use(params);
  const upperSymbol = symbol.toUpperCase();

  const { data, isLoading } = useQuery({
    queryKey: ["research", upperSymbol],
    queryFn: () => fetchResearch(upperSymbol),
  });

  if (isLoading) {
    return <div className="flex h-64 items-center justify-center text-muted-foreground">Loading research...</div>;
  }

  const { profile, quote, metrics, events, historical } = data ?? {};
  const chartData = (historical ?? []).map((p: { date: string; close: number }) => ({
    date: new Date(p.date).toLocaleDateString("en-US", { month: "short", day: "numeric" }),
    value: p.close,
  }));

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-bold">{upperSymbol}</h1>
            <Badge variant="secondary">{profile?.type ?? "STOCK"}</Badge>
            {profile?.isMock && <Badge variant="warning">Simulated</Badge>}
          </div>
          <p className="text-muted-foreground">{profile?.name}</p>
          <DataFreshnessIndicator asOf={quote?.asOf} isMock={quote?.isMock} source={quote?.source} />
        </div>
        <div className="text-right">
          <p className="stat-value text-3xl font-bold">{formatCurrency(quote?.price ?? 0)}</p>
          <ChangeIndicator value={quote?.changePercent ?? 0} className="justify-end" />
        </div>
      </div>

      <Card className="glass-panel">
        <CardHeader><CardTitle>Price Performance (1Y)</CardTitle></CardHeader>
        <CardContent>
          <PriceChart data={chartData} currency={profile?.currency} />
        </CardContent>
      </Card>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="glass-panel">
          <CardHeader><CardTitle>Overview</CardTitle></CardHeader>
          <CardContent className="space-y-3 text-sm">
            <div className="grid grid-cols-2 gap-4">
              <div><p className="text-muted-foreground">Exchange</p><p>{profile?.exchange ?? "—"}</p></div>
              <div><p className="text-muted-foreground">Sector</p><p>{profile?.sector ?? "—"}</p></div>
              <div><p className="text-muted-foreground">Country</p><p>{profile?.country ?? "—"}</p></div>
              <div><p className="text-muted-foreground">Currency</p><p>{profile?.currency ?? "—"}</p></div>
            </div>
            {profile?.description && (
              <p className="text-muted-foreground">{profile.description}</p>
            )}
          </CardContent>
        </Card>

        <Card className="glass-panel">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Financial Metrics</CardTitle>
            <Button variant="ghost" size="sm" className="gap-1 text-xs">
              <HelpCircle className="h-3 w-3" /> Explain metrics
            </Button>
          </CardHeader>
          <CardContent className="grid gap-3 sm:grid-cols-2">
            <MetricExplainer label="P/E Ratio" value={metrics?.peRatio ? formatNumber(metrics.peRatio, 1) : "—"} explanation="Price-to-earnings ratio. Compare within sector context; not inherently good or bad." />
            <MetricExplainer label="EPS" value={metrics?.eps ? formatNumber(metrics.eps, 2) : "—"} explanation="Earnings per share from reported financials." />
            <MetricExplainer label="Beta" value={metrics?.beta ? formatNumber(metrics.beta, 2) : "—"} explanation="Historical volatility relative to market. Higher beta = historically more volatile." />
            <MetricExplainer label="Dividend Yield" value={metrics?.dividendYield ? `${(metrics.dividendYield * 100).toFixed(2)}%` : "—"} explanation="Annual dividend as percentage of price." />
          </CardContent>
        </Card>
      </div>

      <Card className="glass-panel">
        <CardHeader><CardTitle>Events & Calendar</CardTitle></CardHeader>
        <CardContent className="space-y-3">
          {(events ?? []).map((event: { id: string; title: string; category: string; date: string }) => (
            <div key={event.id} className="flex items-center justify-between rounded-lg border border-border p-3 text-sm">
              <div>
                <p className="font-medium">{event.title}</p>
                <Badge variant="outline" className="mt-1">{event.category}</Badge>
              </div>
              <p className="text-muted-foreground">{new Date(event.date).toLocaleDateString()}</p>
            </div>
          ))}
        </CardContent>
      </Card>

      <Card className="glass-panel border-amber-500/20">
        <CardContent className="pt-6">
          <p className="text-sm text-muted-foreground">
            <strong className="text-foreground">Disclaimer:</strong> Research data is for informational purposes.
            Metrics are from {metrics?.isMock ? "simulated development data" : "market data providers"}.
            Not investment advice.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
