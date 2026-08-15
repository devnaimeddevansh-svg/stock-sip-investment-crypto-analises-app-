"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { DEMO_SIPS } from "@/lib/demo-data";
import { calculateSIPProjection } from "@/lib/calculations/portfolio";
import { formatCurrency } from "@/lib/utils";
import { Plus, CalendarClock } from "lucide-react";

export default function SIPPage() {
  const monthlyTotal = DEMO_SIPS.reduce((sum, s) => sum + s.amount, 0);
  const annualProjection = calculateSIPProjection(monthlyTotal, 12);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">SIP & Investment Plans</h1>
          <p className="text-sm text-muted-foreground">Track recurring contributions</p>
        </div>
        <Button className="gap-2"><Plus className="h-4 w-4" /> New Plan</Button>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <Card className="glass-panel">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-muted-foreground">Monthly Total</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="stat-value text-2xl font-bold">{formatCurrency(monthlyTotal)}</p>
          </CardContent>
        </Card>
        <Card className="glass-panel">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-muted-foreground">Annual Contribution</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="stat-value text-2xl font-bold">{formatCurrency(monthlyTotal * 12)}</p>
          </CardContent>
        </Card>
        <Card className="glass-panel">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-muted-foreground">12-Month Scenario*</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="stat-value text-2xl font-bold">{formatCurrency(annualProjection.projectedValue)}</p>
            <p className="text-xs text-muted-foreground">*Assumed {(annualProjection.assumedAnnualReturn * 100).toFixed(0)}% annual return — not guaranteed</p>
          </CardContent>
        </Card>
      </div>

      <div className="space-y-4">
        {DEMO_SIPS.map((sip) => (
          <Card key={sip.id} className="glass-panel">
            <CardContent className="flex items-center justify-between p-6">
              <div className="flex items-center gap-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                  <CalendarClock className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="font-semibold">{sip.name}</p>
                  <p className="text-sm text-muted-foreground">
                    {sip.symbol} · {sip.frequency}
                  </p>
                </div>
              </div>
              <div className="text-right">
                <p className="stat-value font-bold">{formatCurrency(sip.amount)}</p>
                <p className="text-xs text-muted-foreground">
                  Next: {new Date(sip.nextDate).toLocaleDateString()}
                </p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
