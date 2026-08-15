"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import * as Switch from "@radix-ui/react-switch";

export default function SettingsPage() {
  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Settings</h1>
        <p className="text-sm text-muted-foreground">Manage your profile and preferences</p>
      </div>

      <Card className="glass-panel">
        <CardHeader><CardTitle>Profile</CardTitle></CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="displayName">Display Name</Label>
            <Input id="displayName" placeholder="Your name" defaultValue="Demo User" />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="currency">Preferred Currency</Label>
              <Input id="currency" defaultValue="USD" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="country">Country / Region</Label>
              <Input id="country" defaultValue="United States" />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="horizon">Investment Horizon</Label>
            <Input id="horizon" placeholder="e.g., 10+ years" />
          </div>
          <Button>Save Profile</Button>
        </CardContent>
      </Card>

      <Card className="glass-panel">
        <CardHeader><CardTitle>Notifications</CardTitle></CardHeader>
        <CardContent className="space-y-4">
          {[
            { id: "email", label: "Email alerts", default: true },
            { id: "inapp", label: "In-app alerts", default: true },
          ].map((item) => (
            <div key={item.id} className="flex items-center justify-between">
              <Label htmlFor={item.id}>{item.label}</Label>
              <Switch.Root
                id={item.id}
                defaultChecked={item.default}
                className="relative h-6 w-11 rounded-full bg-secondary data-[state=checked]:bg-primary"
              >
                <Switch.Thumb className="block h-5 w-5 translate-x-0.5 rounded-full bg-white transition-transform data-[state=checked]:translate-x-[22px]" />
              </Switch.Root>
            </div>
          ))}
        </CardContent>
      </Card>

      <Card className="glass-panel">
        <CardHeader><CardTitle>Market Preferences</CardTitle></CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="region">Default Market Region</Label>
            <Input id="region" defaultValue="GLOBAL" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="timeRange">Dashboard Time Range</Label>
            <Input id="timeRange" defaultValue="1M" />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
