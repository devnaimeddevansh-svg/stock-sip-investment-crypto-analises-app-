"use client";

import { useQuery } from "@tanstack/react-query";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ChangeIndicator } from "@/components/ui/change-indicator";
import { Button } from "@/components/ui/button";
import { DEMO_WATCHLISTS } from "@/lib/demo-data";
import { formatCurrency } from "@/lib/utils";
import { Plus, Star } from "lucide-react";
import { useState } from "react";

async function fetchQuotes(symbols: string[]) {
  const res = await fetch(`/api/market?action=quotes&symbols=${symbols.join(",")}`);
  if (!res.ok) throw new Error("Failed");
  return res.json();
}

export default function WatchlistsPage() {
  const [selectedList, setSelectedList] = useState(DEMO_WATCHLISTS[0].id);
  const watchlist = DEMO_WATCHLISTS.find((w) => w.id === selectedList) ?? DEMO_WATCHLISTS[0];
  const symbols = watchlist.items.map((i) => i.symbol);

  const { data: quotes, isLoading } = useQuery({
    queryKey: ["watchlist-quotes", symbols],
    queryFn: () => fetchQuotes(symbols),
  });

  const quoteMap = new Map<string, {
    symbol: string;
    price: number;
    changePercent: number;
    volume?: number;
    asOf: string;
  }>(
    (quotes ?? []).map((q: { symbol: string; price: number; changePercent: number; volume?: number; asOf: string }) => [q.symbol, q])
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Watchlists</h1>
          <p className="text-sm text-muted-foreground">Track assets you&apos;re researching</p>
        </div>
        <Button className="gap-2"><Plus className="h-4 w-4" /> New List</Button>
      </div>

      <div className="flex gap-2 overflow-x-auto">
        {DEMO_WATCHLISTS.map((list) => (
          <button
            key={list.id}
            onClick={() => setSelectedList(list.id)}
            className={`flex items-center gap-2 whitespace-nowrap rounded-lg border px-4 py-2 text-sm ${
              selectedList === list.id
                ? "border-primary bg-primary/10 text-primary"
                : "border-border text-muted-foreground"
            }`}
          >
            <Star className="h-4 w-4" />
            {list.name}
          </button>
        ))}
      </div>

      <Card className="glass-panel overflow-hidden">
        <CardHeader>
          <CardTitle>{watchlist.name}</CardTitle>
        </CardHeader>
        <CardContent className="overflow-x-auto p-0">
          {isLoading ? (
            <div className="p-8 text-center text-muted-foreground">Loading quotes...</div>
          ) : (
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border text-left text-muted-foreground">
                  <th className="p-4">Symbol</th>
                  <th className="p-4">Price</th>
                  <th className="p-4">Change</th>
                  <th className="p-4">Volume</th>
                  <th className="p-4">Updated</th>
                </tr>
              </thead>
              <tbody>
                {watchlist.items.map((item) => {
                  const quote = quoteMap.get(item.symbol);
                  return (
                    <tr key={item.symbol} className="border-b border-border/50 hover:bg-accent/30">
                      <td className="p-4">
                        <Link href={`/research/${item.symbol}`} className="font-medium text-primary hover:underline">
                          {item.symbol}
                        </Link>
                        <p className="text-xs text-muted-foreground">{item.name}</p>
                      </td>
                      <td className="p-4 stat-value font-medium">
                        {quote ? formatCurrency(quote.price) : "—"}
                      </td>
                      <td className="p-4">
                        {quote ? <ChangeIndicator value={quote.changePercent} /> : "—"}
                      </td>
                      <td className="p-4 stat-value text-muted-foreground">
                        {quote?.volume?.toLocaleString() ?? "—"}
                      </td>
                      <td className="p-4 text-xs text-muted-foreground">
                        {quote ? new Date(quote.asOf).toLocaleTimeString() : "—"}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
