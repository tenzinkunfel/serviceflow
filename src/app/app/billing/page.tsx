"use client";

import { useState } from "react";
import Link from "next/link";
import { Check, CreditCard, ArrowUpRight, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { store } from "@/lib/store";

export default function PlanAndBillingPage() {
  const business = store.getBusiness();
  const spots = store.getSpots();
  const offerings = store.getOfferings();
  const [currentPlan, setCurrentPlan] = useState<"starter" | "business" | "premium">("business");
  const [savedMsg, setSavedMsg] = useState<string | null>(null);

  const plans = [
    {
      id: "starter" as const,
      name: "Starter",
      price: "₹999 / mo",
      spotsLimit: 15,
      offeringsLimit: 50,
      summary: "Single branch, up to 15 spots and 50 offerings",
    },
    {
      id: "business" as const,
      name: "Business",
      price: "₹2,399 / mo",
      spotsLimit: 50,
      offeringsLimit: "Unlimited",
      summary: "Up to 50 spots, 5 staff roles, specials, and tax invoicing",
    },
    {
      id: "premium" as const,
      name: "Premium",
      price: "₹4,799 / mo",
      spotsLimit: "Unlimited",
      offeringsLimit: "Unlimited",
      summary: "Multi-branch consolidation, demand forecasting, and anomaly alerts",
    },
  ];

  const subscriptionInvoices = [
    { id: "SUB-2026-0041", period: "Nov 2026", plan: "Business (Yearly)", amount: "₹2,399.00", status: "Paid" },
    { id: "SUB-2026-0028", period: "Oct 2026", plan: "Business (Yearly)", amount: "₹2,399.00", status: "Paid" },
  ];

  const handleSelectPlan = (planId: "starter" | "business" | "premium") => {
    setCurrentPlan(planId);
    setSavedMsg(`Active workspace tier switched to ${planId}`);
    setTimeout(() => setSavedMsg(null), 2500);
  };

  return (
    <div className="max-w-[1440px] mx-auto p-6 lg:p-8 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-border">
        <div className="space-y-1">
          <h1 className="text-2xl sm:text-3xl font-medium tracking-[-0.02em] text-foreground">
            Plan & billing
          </h1>
          <p className="text-sm text-muted-foreground">
            Subscription limits, branch usage, and platform tax invoices for {business.name}
          </p>
        </div>

        <Link href="/pricing">
          <Button variant="outline" size="sm" className="gap-1.5">
            Compare all tiers <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.5} />
          </Button>
        </Link>
      </div>

      {savedMsg && (
        <div className="p-3 rounded-[10px] bg-secondary border border-border text-xs font-medium text-foreground flex items-center gap-2">
          <Check className="w-4 h-4 text-emerald-700" strokeWidth={1.75} />
          <span>{savedMsg}</span>
        </div>
      )}

      {/* Usage Telemetry */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card className="p-5 space-y-1.5">
          <span className="text-xs text-muted-foreground">Current plan</span>
          <div className="text-2xl font-medium capitalize text-foreground">{currentPlan}</div>
          <p className="text-xs text-muted-foreground">14-day trial active · 1 branch</p>
        </Card>

        <Card className="p-5 space-y-1.5">
          <span className="text-xs text-muted-foreground">Active spots used</span>
          <div className="text-2xl font-medium font-mono tabular-nums text-foreground">
            {spots.length} / {currentPlan === "starter" ? "15" : currentPlan === "business" ? "50" : "∞"}
          </div>
          <p className="text-xs text-muted-foreground">Tables, rooms, or service bays</p>
        </Card>

        <Card className="p-5 space-y-1.5">
          <span className="text-xs text-muted-foreground">Catalog offerings</span>
          <div className="text-2xl font-medium font-mono tabular-nums text-foreground">
            {offerings.length} / {currentPlan === "starter" ? "50" : "∞"}
          </div>
          <p className="text-xs text-muted-foreground">Unlimited guest orders included</p>
        </Card>
      </div>

      {/* Plan Switcher */}
      <div className="grid md:grid-cols-3 gap-4">
        {plans.map((p) => {
          const isCurrent = currentPlan === p.id;
          return (
            <Card
              key={p.id}
              className={`p-5 flex flex-col justify-between space-y-4 ${
                isCurrent ? "border-foreground ring-1 ring-foreground" : ""
              }`}
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <h2 className="font-medium text-base text-foreground">{p.name}</h2>
                  {isCurrent && <Badge variant="brand">Active</Badge>}
                </div>
                <p className="font-mono text-2xl font-medium tabular-nums text-foreground">{p.price}</p>
                <p className="text-xs text-muted-foreground leading-relaxed">{p.summary}</p>
              </div>

              <Button
                variant={isCurrent ? "outline" : "default"}
                size="sm"
                disabled={isCurrent}
                onClick={() => handleSelectPlan(p.id)}
              >
                {isCurrent ? "Current tier" : `Switch to ${p.name}`}
              </Button>
            </Card>
          );
        })}
      </div>

      {/* Subscription Invoices */}
      <Card className="overflow-hidden">
        <CardHeader className="p-5 border-b border-border flex flex-row items-center justify-between">
          <CardTitle className="text-base font-medium flex items-center gap-2">
            <CreditCard className="w-4 h-4 text-muted-foreground" strokeWidth={1.5} />
            Subscription invoices
          </CardTitle>
          <span className="font-mono text-xs text-muted-foreground tabular-nums">
            {subscriptionInvoices.length} invoices
          </span>
        </CardHeader>
        <CardContent className="p-0 divide-y divide-border">
          {subscriptionInvoices.map((inv) => (
            <div key={inv.id} className="p-4 px-5 flex items-center justify-between text-xs gap-4">
              <div className="flex items-center gap-3 min-w-0">
                <FileText className="w-4 h-4 text-muted-foreground shrink-0" strokeWidth={1.5} />
                <div className="min-w-0">
                  <p className="font-mono font-medium text-foreground">{inv.id}</p>
                  <p className="text-muted-foreground truncate">
                    {inv.period} · {inv.plan}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3 shrink-0">
                <span className="font-mono font-medium tabular-nums text-foreground">{inv.amount}</span>
                <Badge variant="success">{inv.status}</Badge>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
