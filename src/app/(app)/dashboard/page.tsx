"use client";

import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ChangeIndicator } from "@/components/ui/change-indicator";
import { Badge } from "@/components/ui/badge";
import { PriceChart, AllocationChart } from "@/components/charts/price-chart";
import { DataFreshnessIndicator } from "@/components/ui/disclaimer";
import { formatCurrency } from "@/lib/utils";
import { cn } from "@/lib/utils";
import type { TimeRange } from "@/lib/market-data";
import {
  TrendingUp,
  TrendingDown,
  AlertTriangle,
  Calendar,
  Activity,
} from "lucide-react";

const TIME_RANGES: TimeRange[] = ["1D", "1W", "1M", "6M", "1Y", "5Y", "MAX"];

async function fetchDashboard(range: TimeRange) {
  const res = await fetch(`/api/dashboard?range=${range}`);
  if (!res.ok) throw new Error("Failed to fetch dashboard");
  return res.json();
}

export default function DashboardPage() {
  const [range, setRange] = useState<TimeRange>("1M");
  const { data, isLoading, error } = useQuery({
    queryKey: ["dashboard", range],
    queryFn: () => fetchDashboard(range),
  });

  if (isLoading) {
    return (
      <div className="flex h-64 items-center justify-center text-muted-foreground">
        Loading dashboard...
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="flex h-64 items-center justify-center text-red-400">
        Failed to load dashboard data
      </div>
    );
  }

  const { summary, sectorAllocation, riskSignals, topGainers, topLosers, upcomingSIPs, activeAlerts, marketHealth, chartData, provider, asOf } = data;

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold">Dashboard</h1>
          <DataFreshnessIndicator
            asOf={asOf}
            isMock={provider?.isMock}
            source={provider?.name}
          />
        </div>
        <div className="flex gap-1 rounded-lg border border-border p-1">
          {TIME_RANGES.map((r) => (
            <button
              key={r}
              onClick={() => setRange(r)}
              className={cn(
                "rounded-md px-3 py-1.5 text-xs font-medium transition-colors",
                range === r
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              {r}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card className="glass-panel">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Total Value
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="stat-value text-2xl font-bold">
              {formatCurrency(summary.totalValue)}
            </p>
          </CardContent>
        </Card>
        <Card className="glass-panel">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Total Invested
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="stat-value text-2xl font-bold">
              {formatCurrency(summary.totalInvested)}
            </p>
          </CardContent>
        </Card>
        <Card className="glass-panel">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Gain / Loss
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="stat-value text-2xl font-bold">
              {formatCurrency(summary.totalGainLoss)}
            </p>
            <ChangeIndicator value={summary.totalReturnPercent} />
          </CardContent>
        </Card>
        <Card className="glass-panel">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Market Health
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-lg font-semibold">{marketHealth.state}</p>
            <p className="text-xs text-muted-foreground">Descriptive indicator</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="glass-panel lg:col-span-2">
          <CardHeader>
            <CardTitle>Portfolio Performance</CardTitle>
          </CardHeader>
          <CardContent>
            <PriceChart data={chartData} height={280} />
          </CardContent>
        </Card>
        <Card className="glass-panel">
          <CardHeader>
            <CardTitle>Allocation by Sector</CardTitle>
          </CardHeader>
          <CardContent>
            <AllocationChart data={sectorAllocation} height={200} />
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="glass-panel">
          <CardHeader className="flex flex-row items-center gap-2">
            <TrendingUp className="h-4 w-4 text-emerald-400" />
            <CardTitle>Top Gainers</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {topGainers.map((h: { symbol: string; name: string; returnPercent: number; currentValue: number }) => (
              <div key={h.symbol} className="flex items-center justify-between">
                <div>
                  <p className="font-medium">{h.symbol}</p>
                  <p className="text-xs text-muted-foreground">{h.name}</p>
                </div>
                <div className="text-right">
                  <p className="stat-value font-medium">{formatCurrency(h.currentValue)}</p>
                  <ChangeIndicator value={h.returnPercent} />
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
        <Card className="glass-panel">
          <CardHeader className="flex flex-row items-center gap-2">
            <TrendingDown className="h-4 w-4 text-red-400" />
            <CardTitle>Relative Performance</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {topLosers.map((h: { symbol: string; name: string; returnPercent: number; currentValue: number }) => (
              <div key={h.symbol} className="flex items-center justify-between">
                <div>
                  <p className="font-medium">{h.symbol}</p>
                  <p className="text-xs text-muted-foreground">{h.name}</p>
                </div>
                <div className="text-right">
                  <p className="stat-value font-medium">{formatCurrency(h.currentValue)}</p>
                  <ChangeIndicator value={h.returnPercent} />
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="glass-panel">
          <CardHeader className="flex flex-row items-center gap-2">
            <AlertTriangle className="h-4 w-4 text-amber-400" />
            <CardTitle>Risk Radar</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {riskSignals.slice(0, 3).map((signal: { id: string; title: string; description: string; severity: string }) => (
              <div key={signal.id} className="rounded-lg border border-border p-3">
                <div className="flex items-center gap-2">
                  <Badge variant={signal.severity === "high" ? "danger" : "warning"}>
                    {signal.severity}
                  </Badge>
                  <p className="text-sm font-medium">{signal.title}</p>
                </div>
                <p className="mt-1 text-xs text-muted-foreground">{signal.description}</p>
              </div>
            ))}
          </CardContent>
        </Card>
        <Card className="glass-panel">
          <CardHeader className="flex flex-row items-center gap-2">
            <Calendar className="h-4 w-4 text-primary" />
            <CardTitle>Upcoming SIPs</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {upcomingSIPs.map((sip: { id: string; name: string; amount: number; nextDate: string }) => (
              <div key={sip.id} className="flex items-center justify-between text-sm">
                <div>
                  <p className="font-medium">{sip.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {new Date(sip.nextDate).toLocaleDateString()}
                  </p>
                </div>
                <p className="font-medium">{formatCurrency(sip.amount)}</p>
              </div>
            ))}
          </CardContent>
        </Card>
        <Card className="glass-panel">
          <CardHeader className="flex flex-row items-center gap-2">
            <Activity className="h-4 w-4 text-primary" />
            <CardTitle>Active Alerts</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {activeAlerts.map((alert: { id: string; title: string; description: string }) => (
              <div key={alert.id} className="text-sm">
                <p className="font-medium">{alert.title}</p>
                <p className="text-xs text-muted-foreground">{alert.description}</p>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      <Card className="glass-panel">
        <CardHeader>
          <CardTitle>AI Market Summary</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">
            Market conditions appear <strong className="text-foreground">{marketHealth.state.toLowerCase()}</strong> based on tracked indices.
            {marketHealth.indicators.map((ind: { name: string; value: string; description: string }) => (
              <span key={ind.name}> {ind.name}: {ind.value}.</span>
            ))}
            {" "}This is a descriptive summary, not a prediction. Review individual holdings and recent events for context.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
