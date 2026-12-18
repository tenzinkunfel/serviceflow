"use client";

import Link from "next/link";
import { QrCode, ExternalLink, Receipt, Tag, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { store } from "@/lib/store";

export default function DashboardOverviewPage() {
  const business = store.getBusiness();
  const branch = store.getBranch();
  const spots = store.getSpots();
  const offerings = store.getOfferings();
  const liveOrders = store.getLiveOrders();
  const visits = store.getSnapshot().visits;

  const openVisits = visits.filter((v) => v.status === "open" || v.status === "billed");

  return (
    <div className="max-w-[1440px] mx-auto p-6 lg:p-8 space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-border">
        <div className="space-y-1">
          <div className="flex items-center gap-2.5">
            <h1 className="text-2xl sm:text-3xl font-medium tracking-[-0.02em] text-foreground">
              Overview
            </h1>
            <span className="font-mono text-xs text-muted-foreground px-2 py-0.5 rounded-[6px] border border-border bg-card">
              {branch.name} · {branch.code}
            </span>
          </div>
          <p className="text-sm text-muted-foreground">
            Active spot tabs, live order queue, and venue settings for {business.name}
          </p>
        </div>

        <div className="flex items-center gap-2.5 w-full sm:w-auto">
          <Link href={`/s/${business.slug}?spot=12`} target="_blank" className="flex-1 sm:flex-none">
            <Button variant="outline" size="sm" className="w-full gap-2">
              <ExternalLink className="w-3.5 h-3.5 text-muted-foreground" strokeWidth={1.5} />
              Spot 12 view
            </Button>
          </Link>
          <Link href="/app/orders" className="flex-1 sm:flex-none">
            <Button size="sm" className="w-full">
              Open live orders
            </Button>
          </Link>
        </div>
      </div>

      {/* Stat Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="p-5 space-y-2">
          <span className="text-xs text-muted-foreground block">Occupied spots</span>
          <div className="text-3xl font-medium font-mono tabular-nums text-foreground">
            {openVisits.length}
          </div>
          <p className="text-xs text-muted-foreground tabular-nums">
            {Math.max(0, spots.length - openVisits.length)} of {spots.length} available
          </p>
        </Card>

        <Card className="p-5 space-y-2">
          <span className="text-xs text-muted-foreground block">Live queue</span>
          <div className="text-3xl font-medium font-mono tabular-nums text-brand">
            {liveOrders.length}
          </div>
          <p className="text-xs text-muted-foreground">
            Sound alerts active on board
          </p>
        </Card>

        <Card className="p-5 space-y-2">
          <span className="text-xs text-muted-foreground block">Tax rule</span>
          <div className="text-3xl font-medium font-mono tabular-nums text-foreground">
            {business.tax_rate}%
          </div>
          <p className="text-xs text-muted-foreground">
            {business.tax_name} · {business.tax_is_inclusive ? "Inclusive" : "Exclusive"}
          </p>
        </Card>

        <Card className="p-5 space-y-2">
          <span className="text-xs text-muted-foreground block">Active offerings</span>
          <div className="text-3xl font-medium font-mono tabular-nums text-foreground">
            {offerings.filter((o) => o.available).length}
          </div>
          <p className="text-xs text-muted-foreground tabular-nums">
            {offerings.filter((o) => !o.available).length} unavailable out of {offerings.length}
          </p>
        </Card>
      </div>

      {/* Main Content Split */}
      <div className="grid lg:grid-cols-12 gap-6 items-start">
        {/* Open Visits */}
        <div className="lg:col-span-8 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-medium text-foreground">Open visits</h2>
            <Link href="/app/spots" className="text-xs font-medium text-muted-foreground hover:text-foreground">
              Manage spots
            </Link>
          </div>

          <Card className="divide-y divide-border overflow-hidden">
            {openVisits.length === 0 ? (
              <div className="p-8 text-center text-sm text-muted-foreground">
                No active visits open right now
              </div>
            ) : (
              openVisits.map((v) => {
                const visitOrders = store.getOrdersForVisit(v.id);
                const totalItems = visitOrders.reduce(
                  (sum, o) => sum + (o.lines?.reduce((ls, l) => ls + l.quantity, 0) || 0),
                  0
                );
                return (
                  <div
                    key={v.id}
                    className="p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2.5">
                        <span className="font-medium text-sm text-foreground">
                          {v.spot_label_snapshot}
                        </span>
                        <Badge variant={v.status === "billed" ? "brand" : "success"}>
                          {v.status === "billed" ? "Bill requested" : "Open tab"}
                        </Badge>
                      </div>
                      <p className="text-xs text-muted-foreground tabular-nums">
                        {v.customer_name || "Guest"} · {visitOrders.length} round{visitOrders.length === 1 ? "" : "s"} · {totalItems} items
                      </p>
                    </div>

                    <Link href={`/s/${business.slug}/bill/${v.public_token}`} target="_blank">
                      <Button variant="outline" size="sm" className="gap-1.5">
                        <Receipt className="w-3.5 h-3.5 text-muted-foreground" strokeWidth={1.5} />
                        View tab
                      </Button>
                    </Link>
                  </div>
                );
              })
            )}
          </Card>
        </div>

        {/* Quick Actions */}
        <div className="lg:col-span-4 space-y-4">
          <h2 className="text-base font-medium text-foreground">Quick tasks</h2>

          <div className="space-y-2.5">
            <Link href="/app/spots" className="block">
              <Card className="p-4 hover:border-foreground/20 transition-colors flex items-center gap-3">
                <div className="w-9 h-9 rounded-[8px] bg-secondary border border-border flex items-center justify-center shrink-0">
                  <QrCode className="w-4 h-4 text-muted-foreground" strokeWidth={1.5} />
                </div>
                <div>
                  <h3 className="font-medium text-sm text-foreground">Print spot QR sheets</h3>
                  <p className="text-xs text-muted-foreground">Single tents or full A4 pack</p>
                </div>
              </Card>
            </Link>

            <Link href="/app/specials" className="block">
              <Card className="p-4 hover:border-foreground/20 transition-colors flex items-center gap-3">
                <div className="w-9 h-9 rounded-[8px] bg-secondary border border-border flex items-center justify-center shrink-0">
                  <Tag className="w-4 h-4 text-muted-foreground" strokeWidth={1.5} />
                </div>
                <div>
                  <h3 className="font-medium text-sm text-foreground">Update today&apos;s specials</h3>
                  <p className="text-xs text-muted-foreground">Changes sync immediately to QR pages</p>
                </div>
              </Card>
            </Link>

            <Link href="/app/reports/daily" className="block">
              <Card className="p-4 hover:border-foreground/20 transition-colors flex items-center gap-3">
                <div className="w-9 h-9 rounded-[8px] bg-secondary border border-border flex items-center justify-center shrink-0">
                  <TrendingUp className="w-4 h-4 text-muted-foreground" strokeWidth={1.5} />
                </div>
                <div>
                  <h3 className="font-medium text-sm text-foreground">Daily closing report</h3>
                  <p className="text-xs text-muted-foreground">Cash, UPI, tax, and CSV export</p>
                </div>
              </Card>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
