"use client";

import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { DEMO_ALERTS } from "@/lib/demo-data";
import { Plus, Bell } from "lucide-react";

async function fetchRiskSignals() {
  const res = await fetch("/api/risk-radar");
  if (!res.ok) throw new Error("Failed");
  return res.json();
}

export default function AlertsPage() {
  const { data: riskData } = useQuery({
    queryKey: ["risk-radar"],
    queryFn: fetchRiskSignals,
  });

  const riskSignals = riskData?.riskSignals ?? [];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Alerts</h1>
          <p className="text-sm text-muted-foreground">Configurable notifications and risk signals</p>
        </div>
        <Button className="gap-2"><Plus className="h-4 w-4" /> New Alert</Button>
      </div>

      <div className="space-y-4">
        <h2 className="text-lg font-semibold">Active Alerts</h2>
        {DEMO_ALERTS.map((alert) => (
          <Card key={alert.id} className="glass-panel">
            <CardContent className="flex items-start gap-4 p-6">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                <Bell className="h-5 w-5 text-primary" />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <p className="font-semibold">{alert.title}</p>
                  <Badge variant="success">{alert.status}</Badge>
                </div>
                <p className="mt-1 text-sm text-muted-foreground">{alert.description}</p>
                <Badge variant="outline" className="mt-2">{alert.type}</Badge>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="space-y-4">
        <h2 className="text-lg font-semibold">Risk Radar Signals</h2>
        {riskSignals.map((signal: { id: string; title: string; description: string; severity: string; disclaimer: string }) => (
          <Card key={signal.id} className="glass-panel border-amber-500/20">
            <CardHeader className="pb-2">
              <div className="flex items-center gap-2">
                <Badge variant={signal.severity === "high" ? "danger" : "warning"}>
                  {signal.severity}
                </Badge>
                <CardTitle className="text-base">{signal.title}</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">{signal.description}</p>
              <p className="mt-2 text-xs text-muted-foreground italic">{signal.disclaimer}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
