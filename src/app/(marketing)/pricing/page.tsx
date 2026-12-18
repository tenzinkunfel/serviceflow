"use client";

import { useState } from "react";
import Link from "next/link";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function PricingPage() {
  const [isYearly, setIsYearly] = useState(true);

  const plans = [
    {
      name: "Starter",
      slug: "starter",
      description: "Single-outlet cafes, boutique studios, and small venues",
      priceMonthly: 1299,
      priceYearly: 999,
      features: [
        "Up to 15 spots (tables, chairs, or bays)",
        "Up to 50 active offerings",
        "1 branch location",
        "Visit tab & live customer order tracker",
        "Staff Kanban board with sound alert",
        "Razorpay UPI & card settlement",
        "Thermal 80mm ticket print view",
        "Daily closing report",
      ],
      cta: "Start 14-day trial",
      popular: false,
    },
    {
      name: "Business",
      slug: "business",
      description: "Busy restaurants, multi-chair salons, and active venues",
      priceMonthly: 2999,
      priceYearly: 2399,
      features: [
        "Up to 50 spots per branch",
        "Unlimited offerings & categories",
        "Up to 5 staff roles (Manager, Staff, Kitchen)",
        "Today's specials & scheduled offer rules",
        "Configurable inclusive or exclusive tax",
        "Sequential tax invoicing & PDF receipts",
        "Monthly performance CSV exports",
        "Spot abuse lock & QR pause",
      ],
      cta: "Start Business trial",
      popular: true,
    },
    {
      name: "Premium",
      slug: "premium",
      description: "Multi-branch chains, hotel groups, and clinics",
      priceMonthly: 5999,
      priceYearly: 4799,
      features: [
        "Multiple branch locations",
        "Unlimited spots & staff accounts",
        "Next-month quantity demand forecasting",
        "Unusual void & sales-drop alerts",
        "Audit logs across price & bill changes",
        "Dedicated onboarding support",
      ],
      cta: "Contact sales",
      popular: false,
    },
  ];

  return (
    <div className="py-16 md:py-24">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="max-w-2xl space-y-3">
          <p className="font-mono text-xs text-muted-foreground">01 · Branch pricing</p>
          <h1 className="text-4xl sm:text-5xl font-normal tracking-[-0.03em] text-foreground">
            Clear pricing per branch
          </h1>
          <p className="text-muted-foreground text-lg">
            Zero per-order commissions. Unlimited guest orders and visit tabs on every plan
          </p>

          {/* Monthly / Yearly Toggle */}
          <div className="pt-4 flex items-center gap-3">
            <button
              type="button"
              onClick={() => setIsYearly(false)}
              className={`px-3.5 py-2 rounded-[8px] text-sm font-medium transition-colors ${
                !isYearly
                  ? "bg-foreground text-primary-foreground"
                  : "bg-secondary text-muted-foreground hover:text-foreground"
              }`}
            >
              Monthly
            </button>
            <button
              type="button"
              onClick={() => setIsYearly(true)}
              className={`px-3.5 py-2 rounded-[8px] text-sm font-medium transition-colors inline-flex items-center gap-2 ${
                isYearly
                  ? "bg-foreground text-primary-foreground"
                  : "bg-secondary text-muted-foreground hover:text-foreground"
              }`}
            >
              <span>Yearly</span>
              <span className="font-mono text-xs text-brand bg-card px-1.5 py-0.5 rounded-[4px]">
                -20%
              </span>
            </button>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-6 items-stretch">
          {plans.map((plan) => {
            const price = isYearly ? plan.priceYearly : plan.priceMonthly;
            return (
              <div
                key={plan.slug}
                className={`flex flex-col p-6 sm:p-8 rounded-2xl bg-card border ${
                  plan.popular ? "border-brand" : "border-border"
                }`}
              >
                <div className="space-y-2 pb-6 border-b border-border">
                  <div className="flex items-center justify-between">
                    <h2 className="text-lg font-medium text-foreground">{plan.name}</h2>
                    {plan.popular && (
                      <span className="font-mono text-xs text-brand">Recommended</span>
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground">{plan.description}</p>
                  <div className="pt-4 flex items-baseline gap-1.5">
                    <span className="text-3xl font-medium font-mono tabular-nums text-foreground">
                      ₹{price.toLocaleString("en-IN")}
                    </span>
                    <span className="text-xs text-muted-foreground">/ branch / month</span>
                  </div>
                </div>

                <ul className="py-6 space-y-3 flex-1">
                  {plan.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5 text-sm text-foreground/85">
                      <Check className="w-4 h-4 text-muted-foreground shrink-0 mt-0.5" strokeWidth={1.5} />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                <Link href={plan.slug === "premium" ? "/book-demo" : `/signup?plan=${plan.slug}`}>
                  <Button
                    variant={plan.popular ? "brand" : "outline"}
                    className="w-full"
                  >
                    {plan.cta}
                  </Button>
                </Link>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
