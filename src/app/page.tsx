import Link from "next/link";
import {
  LineChart,
  Shield,
  Brain,
  Target,
  BarChart3,
  Bell,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DisclaimerBanner } from "@/components/ui/disclaimer";

const features = [
  {
    icon: BarChart3,
    title: "Portfolio Intelligence",
    description:
      "Track holdings, calculate returns, and understand allocation across sectors and regions.",
  },
  {
    icon: LineChart,
    title: "Market Monitoring",
    description:
      "Follow global indices, sectors, and assets with configurable regional views.",
  },
  {
    icon: Shield,
    title: "Risk Radar",
    description:
      "Informational risk indicators for concentration, volatility, and unusual movements.",
  },
  {
    icon: Brain,
    title: "AI Insights",
    description:
      "Research assistant that explains metrics and summarizes events — not advice.",
  },
  {
    icon: Target,
    title: "SIP & Goals",
    description:
      "Plan recurring contributions and track progress toward financial goals.",
  },
  {
    icon: Bell,
    title: "Smart Alerts",
    description:
      "Configurable alerts for price moves, concentration, and upcoming events.",
  },
];

const faqs = [
  {
    q: "Is this investment advice?",
    a: "No. Investment Intelligence OS provides financial information and tools for research. It does not provide personalized investment advice.",
  },
  {
    q: "Can it predict market crashes?",
    a: "No. We provide risk indicators and historical context, not predictions. Market conditions are described, not forecast with certainty.",
  },
  {
    q: "Do you connect to my broker?",
    a: "Not in the MVP. You enter holdings manually. Broker integrations are planned for the future without storing brokerage passwords.",
  },
  {
    q: "Is my data secure?",
    a: "Yes. We use industry-standard authentication, encryption, and row-level security. Financial data is treated as sensitive.",
  },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-50 border-b border-border/50 bg-background/80 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/20">
              <LineChart className="h-4 w-4 text-primary" />
            </div>
            <span className="font-semibold">Investment Intelligence OS</span>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/login">
              <Button variant="ghost" size="sm">
                Sign in
              </Button>
            </Link>
            <Link href="/signup">
              <Button size="sm">Get started</Button>
            </Link>
          </div>
        </div>
      </header>

      <section className="hero-gradient px-4 pb-20 pt-24">
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="gradient-text text-4xl font-bold tracking-tight sm:text-6xl">
            Understand Your Investments.
            <br />
            See What Changed.
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
            Track your portfolio, monitor markets, research assets, manage
            recurring plans, and turn financial information into clear insights.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link href="/signup">
              <Button size="lg" className="gap-2">
                Start free <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Link href="/dashboard">
              <Button variant="outline" size="lg">
                View demo dashboard
              </Button>
            </Link>
          </div>
          <p className="mt-6 text-xs text-muted-foreground">
            Financial information platform · Not investment advice
          </p>
        </div>
      </section>

      <section className="border-t border-border px-4 py-20">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-center text-3xl font-bold">
            Everything you need to understand your money
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-center text-muted-foreground">
            A premium financial workspace designed for clarity, not complexity.
          </p>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <Card key={feature.title} className="glass-panel border-border/50">
                  <CardHeader>
                    <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                      <Icon className="h-5 w-5 text-primary" />
                    </div>
                    <CardTitle className="text-lg">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">
                      {feature.description}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      <section className="border-t border-border bg-card/30 px-4 py-20">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-12 lg:grid-cols-2">
            <div>
              <h2 className="text-3xl font-bold">Privacy & Security</h2>
              <ul className="mt-6 space-y-4">
                {[
                  "Supabase authentication with secure sessions",
                  "Row-level security for all user data",
                  "No brokerage password storage",
                  "API keys kept server-side only",
                  "Audit logging for sensitive actions",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="text-3xl font-bold">Pricing</h2>
              <Card className="mt-6">
                <CardHeader>
                  <CardTitle>Free during early access</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    Full access to portfolio tracking, market monitoring, Risk
                    Radar, and AI Insights during the MVP period. Premium tiers
                    planned for advanced features.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-border px-4 py-20">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-center text-3xl font-bold">FAQ</h2>
          <div className="mt-10 space-y-6">
            {faqs.map((faq) => (
              <div key={faq.q} className="rounded-lg border border-border p-6">
                <h3 className="font-semibold">{faq.q}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-border px-4 py-12">
        <div className="mx-auto max-w-4xl">
          <DisclaimerBanner />
        </div>
      </section>

      <footer className="border-t border-border px-4 py-8">
        <div className="mx-auto max-w-6xl text-center text-sm text-muted-foreground">
          <p>© {new Date().getFullYear()} Investment Intelligence OS</p>
          <p className="mt-1">
            Financial information only. Not investment advice. Past performance
            does not guarantee future results.
          </p>
        </div>
      </footer>
    </div>
  );
}
