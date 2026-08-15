"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import * as Progress from "@radix-ui/react-progress";
import { DEMO_GOALS } from "@/lib/demo-data";
import { calculateGoalProgress } from "@/lib/calculations/portfolio";
import { formatCurrency } from "@/lib/utils";
import { Plus, Target } from "lucide-react";

export default function GoalsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Goals</h1>
          <p className="text-sm text-muted-foreground">Track progress toward financial objectives</p>
        </div>
        <Button className="gap-2"><Plus className="h-4 w-4" /> New Goal</Button>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {DEMO_GOALS.map((goal) => {
          const progress = calculateGoalProgress(goal.currentAmount, goal.targetAmount);
          return (
            <Card key={goal.id} className="glass-panel">
              <CardHeader className="flex flex-row items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                    <Target className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <CardTitle>{goal.name}</CardTitle>
                    <Badge variant="outline" className="mt-1">{goal.type.replace(/_/g, " ")}</Badge>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Progress</span>
                  <span className="font-medium">{progress.toFixed(1)}%</span>
                </div>
                <Progress.Root
                  className="relative h-2 w-full overflow-hidden rounded-full bg-secondary"
                  value={progress}
                >
                  <Progress.Indicator
                    className="h-full bg-primary transition-all"
                    style={{ width: `${progress}%` }}
                  />
                </Progress.Root>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-muted-foreground">Current</p>
                    <p className="stat-value font-semibold">{formatCurrency(goal.currentAmount)}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Target</p>
                    <p className="stat-value font-semibold">{formatCurrency(goal.targetAmount)}</p>
                  </div>
                </div>
                {goal.targetDate && (
                  <p className="text-xs text-muted-foreground">
                    Target date: {new Date(goal.targetDate).toLocaleDateString()}
                  </p>
                )}
                <p className="text-xs text-muted-foreground italic">
                  Projections are scenarios, not guaranteed outcomes.
                </p>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
