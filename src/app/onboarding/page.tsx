"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { CheckCircle2 } from "lucide-react";

const STEPS = [
  { id: 1, title: "Account", description: "Already created" },
  { id: 2, title: "Region", description: "Choose country and currency" },
  { id: 3, title: "Interests", description: "What do you track?" },
  { id: 4, title: "Portfolio", description: "Add your first holding" },
  { id: 5, title: "Watchlist", description: "Assets to watch" },
  { id: 6, title: "Goals", description: "Set a financial goal" },
  { id: 7, title: "Alerts", description: "Enable notifications" },
];

const INTERESTS = ["Stocks", "Funds", "ETFs", "SIPs", "Crypto market information"];

export default function OnboardingPage() {
  const router = useRouter();
  const [step, setStep] = useState(2);
  const [currency, setCurrency] = useState("USD");
  const [country, setCountry] = useState("United States");
  const [selectedInterests, setSelectedInterests] = useState<string[]>([]);

  function toggleInterest(interest: string) {
    setSelectedInterests((prev) =>
      prev.includes(interest)
        ? prev.filter((i) => i !== interest)
        : [...prev, interest]
    );
  }

  function next() {
    if (step < 7) setStep(step + 1);
    else router.push("/dashboard");
  }

  function skip() {
    if (step < 7) setStep(step + 1);
    else router.push("/dashboard");
  }

  return (
    <div className="flex min-h-screen items-center justify-center px-4 py-12 hero-gradient">
      <div className="w-full max-w-lg space-y-8">
        <div className="flex justify-center gap-2">
          {STEPS.map((s) => (
            <div
              key={s.id}
              className={cn(
                "h-2 w-8 rounded-full transition-colors",
                s.id <= step ? "bg-primary" : "bg-border"
              )}
            />
          ))}
        </div>

        <Card className="glass-panel">
          <CardHeader>
            <CardTitle>{STEPS[step - 1].title}</CardTitle>
            <CardDescription>{STEPS[step - 1].description}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {step === 2 && (
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label>Country</Label>
                  <Input value={country} onChange={(e) => setCountry(e.target.value)} />
                </div>
                <div className="space-y-2">
                  <Label>Currency</Label>
                  <Input value={currency} onChange={(e) => setCurrency(e.target.value)} />
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="flex flex-wrap gap-2">
                {INTERESTS.map((interest) => (
                  <button
                    key={interest}
                    onClick={() => toggleInterest(interest)}
                    className={cn(
                      "rounded-lg border px-4 py-2 text-sm transition-colors",
                      selectedInterests.includes(interest)
                        ? "border-primary bg-primary/10 text-primary"
                        : "border-border text-muted-foreground"
                    )}
                  >
                    {interest}
                  </button>
                ))}
              </div>
            )}

            {step === 4 && (
              <div className="space-y-4 text-center">
                <p className="text-sm text-muted-foreground">
                  Add your first holding manually, or skip and do this later.
                </p>
                <div className="grid gap-3 sm:grid-cols-2">
                  <Input placeholder="Symbol (e.g., AAPL)" />
                  <Input placeholder="Quantity" type="number" />
                </div>
              </div>
            )}

            {step === 5 && (
              <div className="space-y-4 text-center">
                <p className="text-sm text-muted-foreground">
                  We&apos;ve created a default watchlist with popular assets.
                </p>
                <div className="flex flex-wrap justify-center gap-2">
                  {["AAPL", "MSFT", "GOOGL", "SPY"].map((s) => (
                    <span key={s} className="rounded-lg border border-border px-3 py-1 text-sm">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {step === 6 && (
              <div className="space-y-4">
                <Input placeholder="Goal name (e.g., Emergency Fund)" />
                <Input placeholder="Target amount" type="number" />
              </div>
            )}

            {step === 7 && (
              <div className="space-y-4 text-center">
                <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-400" />
                <p className="font-semibold">Your Investment Intelligence workspace is ready.</p>
                <p className="text-sm text-muted-foreground">
                  Enable alerts to stay informed about portfolio changes and market events.
                </p>
              </div>
            )}

            <div className="flex gap-3">
              <Button variant="ghost" onClick={skip} className="flex-1">
                {step === 7 ? "Go to dashboard" : "Skip"}
              </Button>
              <Button onClick={next} className="flex-1">
                {step === 7 ? "Finish" : "Continue"}
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
