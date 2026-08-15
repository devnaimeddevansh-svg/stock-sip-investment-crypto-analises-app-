"use client";

import { useQuery } from "@tanstack/react-query";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ChangeIndicator } from "@/components/ui/change-indicator";
import { AllocationChart } from "@/components/charts/price-chart";
import { Button } from "@/components/ui/button";
import { formatCurrency } from "@/lib/utils";
import { Plus } from "lucide-react";

async function fetchPortfolio() {
  const res = await fetch("/api/dashboard?range=1M");
  if (!res.ok) throw new Error("Failed");
  return res.json();
}

export default function PortfolioPage() {
  const { data, isLoading } = useQuery({
    queryKey: ["portfolio"],
    queryFn: fetchPortfolio,
  });

  if (isLoading) {
    return <div className="flex h-64 items-center justify-center text-muted-foreground">Loading...</div>;
  }

  const { summary, sectorAllocation, countryAllocation } = data ?? {};

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Portfolio</h1>
          <p className="text-sm text-muted-foreground">
            Manually tracked holdings · Calculated metrics
          </p>
        </div>
        <Button className="gap-2">
          <Plus className="h-4 w-4" /> Add Holding
        </Button>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <Card className="glass-panel">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-muted-foreground">Total Value</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="stat-value text-2xl font-bold">{formatCurrency(summary?.totalValue ?? 0)}</p>
          </CardContent>
        </Card>
        <Card className="glass-panel">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-muted-foreground">Invested</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="stat-value text-2xl font-bold">{formatCurrency(summary?.totalInvested ?? 0)}</p>
          </CardContent>
        </Card>
        <Card className="glass-panel">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-muted-foreground">Unrealized P&L</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="stat-value text-2xl font-bold">{formatCurrency(summary?.totalGainLoss ?? 0)}</p>
            <ChangeIndicator value={summary?.totalReturnPercent ?? 0} />
          </CardContent>
        </Card>
      </div>

      <Card className="glass-panel overflow-hidden">
        <CardHeader>
          <CardTitle>Holdings</CardTitle>
        </CardHeader>
        <CardContent className="overflow-x-auto p-0">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border text-left text-muted-foreground">
                <th className="p-4 font-medium">Symbol</th>
                <th className="p-4 font-medium">Qty</th>
                <th className="p-4 font-medium">Avg Price</th>
                <th className="p-4 font-medium">Current</th>
                <th className="p-4 font-medium">Value</th>
                <th className="p-4 font-medium">Return</th>
                <th className="p-4 font-medium">Weight</th>
              </tr>
            </thead>
            <tbody>
              {summary?.holdings?.map((h: {
                symbol: string;
                name: string;
                quantity: number;
                averagePurchasePrice: number;
                currentPrice: number;
                currentValue: number;
                returnPercent: number;
                portfolioWeight: number;
                sector?: string;
              }) => (
                <tr key={h.symbol} className="border-b border-border/50 hover:bg-accent/30">
                  <td className="p-4">
                    <Link href={`/research/${h.symbol}`} className="font-medium text-primary hover:underline">
                      {h.symbol}
                    </Link>
                    <p className="text-xs text-muted-foreground">{h.name}</p>
                  </td>
                  <td className="p-4 stat-value">{h.quantity}</td>
                  <td className="p-4 stat-value">{formatCurrency(h.averagePurchasePrice)}</td>
                  <td className="p-4 stat-value">{formatCurrency(h.currentPrice)}</td>
                  <td className="p-4 stat-value font-medium">{formatCurrency(h.currentValue)}</td>
                  <td className="p-4"><ChangeIndicator value={h.returnPercent} /></td>
                  <td className="p-4 stat-value">{h.portfolioWeight.toFixed(1)}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="glass-panel">
          <CardHeader><CardTitle>Sector Allocation</CardTitle></CardHeader>
          <CardContent>
            <AllocationChart data={sectorAllocation ?? []} />
          </CardContent>
        </Card>
        <Card className="glass-panel">
          <CardHeader><CardTitle>Geographic Allocation</CardTitle></CardHeader>
          <CardContent>
            <AllocationChart data={countryAllocation ?? []} />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
