"use client";

import { useState, useEffect, use, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import {
  CheckCircle2,
  Clock,
  ChefHat,
  Receipt,
  ArrowLeft,
  Plus,
  Bell,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { store } from "@/lib/store";
import { formatCurrency, formatDate } from "@/lib/utils";
import { Order, OrderStatus } from "@/types/database.types";
import { resolveBusinessTheme } from "@/config/themes";

function OrderStatusContent({ businessSlug }: { businessSlug: string }) {
  const searchParams = useSearchParams();
  const token = searchParams.get("token") || "";
  const spotParam = searchParams.get("spot") || "12";
  const themeOverride = searchParams.get("theme");

  const business = store.getBusiness();
  const { template, fontPairing, palette } = resolveBusinessTheme(business, themeOverride);
  const themeSuffix = themeOverride ? `&theme=${encodeURIComponent(themeOverride)}` : "";
  const [visit] = useState(
    token ? store.getVisitByToken(token) : store.getSnapshot().visits[0]
  );

  const [orders, setOrders] = useState<Order[]>(
    visit ? store.getOrdersForVisit(visit.id) : []
  );

  useEffect(() => {
    const timer = setInterval(() => {
      if (visit) {
        const updated = store.getOrdersForVisit(visit.id);
        setOrders([...updated]);
      }
    }, 3000);
    return () => clearInterval(timer);
  }, [visit]);

  const steps: { key: OrderStatus; label: string; icon: typeof Clock }[] = [
    { key: "received", label: "Received", icon: Clock },
    { key: "in_progress", label: "Preparing", icon: ChefHat },
    { key: "ready", label: "Ready", icon: Bell },
    { key: "served", label: "Served", icon: CheckCircle2 },
  ];

  const getStepIndex = (status: OrderStatus) => {
    switch (status) {
      case "received":
        return 0;
      case "in_progress":
        return 1;
      case "ready":
        return 2;
      case "served":
        return 3;
      default:
        return 0;
    }
  };

  return (
    <div
      className="max-w-md mx-auto min-h-screen border-x flex flex-col p-4 space-y-6"
      style={{
        backgroundColor: palette.background,
        color: palette.foreground,
        borderColor: palette.border,
        fontFamily: fontPairing.bodyFont,
      }}
    >
      <div
        className="flex items-center justify-between pb-3 border-b"
        style={{ borderColor: palette.border }}
      >
        <Link
          href={`/s/${businessSlug}?spot=${encodeURIComponent(spotParam)}${themeSuffix}`}
          className="inline-flex items-center gap-1.5 text-xs font-medium hover:underline underline-offset-4"
          style={{ color: palette.mutedForeground }}
        >
          <ArrowLeft className="w-4 h-4" strokeWidth={1.5} /> Back to menu
        </Link>
        <span
          className="px-2.5 py-1 font-mono text-xs font-medium tabular-nums"
          style={{
            backgroundColor: palette.foreground,
            color: palette.background,
            borderRadius: template.radiusControl,
          }}
        >
          Spot {spotParam}
        </span>
      </div>

      <div className="space-y-1">
        <h1
          className="text-2xl tracking-[-0.02em]"
          style={{
            fontFamily: fontPairing.headingFont,
            fontWeight: fontPairing.headingWeight,
          }}
        >
          Order status
        </h1>
        <p className="text-xs" style={{ color: palette.mutedForeground }}>
          Live updates for your visit tab at {business.name}
        </p>
      </div>

      {orders.length === 0 ? (
        <Card className="p-8 text-center space-y-4">
          <p className="text-sm text-muted-foreground">No orders placed in this visit yet</p>
          <Link href={`/s/${businessSlug}?spot=${encodeURIComponent(spotParam)}`}>
            <Button size="sm">Browse menu</Button>
          </Link>
        </Card>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => {
            const currentIdx = getStepIndex(order.status);
            return (
              <Card key={order.id} className="p-5 space-y-4">
                <div className="flex items-center justify-between border-b border-border pb-3">
                  <div>
                    <h2 className="font-medium text-sm text-foreground font-mono tabular-nums">
                      Round {order.order_number}
                    </h2>
                    <p className="text-xs text-muted-foreground tabular-nums">
                      {formatDate(order.created_at)}
                    </p>
                  </div>
                  <Badge variant={order.status === "served" ? "success" : "brand"} className="capitalize">
                    {order.status.replace("_", " ")}
                  </Badge>
                </div>

                  <div className="grid grid-cols-4 gap-1 py-1 text-center">
                    {steps.map((st, i) => {
                      const isDone = i <= currentIdx;
                      const isCurrent = i === currentIdx;
                      const Icon = st.icon;
                      return (
                        <div key={st.key} className="flex flex-col items-center space-y-1.5">
                          <div
                            className="w-9 h-9 rounded-[10px] flex items-center justify-center transition-colors"
                            style={{
                              backgroundColor: isCurrent
                                ? palette.accent
                                : isDone
                                ? palette.foreground
                                : palette.secondary,
                              color: isCurrent
                                ? palette.accentForeground
                                : isDone
                                ? palette.background
                                : palette.mutedForeground,
                            }}
                          >
                            <Icon className="w-4 h-4" strokeWidth={1.5} />
                          </div>
                          <span
                            className="text-xs"
                            style={{
                              color: isDone ? palette.foreground : palette.mutedForeground,
                              fontWeight: isDone ? "500" : "400",
                            }}
                          >
                            {st.label}
                          </span>
                        </div>
                      );
                    })}
                  </div>

                <div className="space-y-1.5 pt-3 border-t border-border text-xs">
                  {order.lines?.map((line) => (
                    <div key={line.id} className="flex justify-between items-center text-foreground">
                      <span>
                        {line.quantity}x {line.offering_name_snapshot}
                      </span>
                      <span className="font-mono font-medium tabular-nums">
                        {formatCurrency(line.line_total, business.currency)}
                      </span>
                    </div>
                  ))}
                  {order.note && (
                    <p className="text-xs text-muted-foreground pt-1">Note: {order.note}</p>
                  )}
                </div>
              </Card>
            );
          })}
        </div>
      )}

      <div className="pt-2 space-y-2.5">
        <Link href={`/s/${businessSlug}?spot=${encodeURIComponent(spotParam)}`} className="block">
          <Button variant="outline" size="lg" className="w-full gap-2">
            <Plus className="w-4 h-4" strokeWidth={1.5} />
            Add more items
          </Button>
        </Link>

        {visit && (
          <Link
            href={`/s/${businessSlug}/bill/${visit.public_token}${
              themeOverride ? `?theme=${encodeURIComponent(themeOverride)}` : ""
            }`}
            className="block"
          >
            <Button
              size="lg"
              className="w-full gap-2"
              style={{
                backgroundColor: palette.accent,
                color: palette.accentForeground,
                borderRadius: template.radiusControl,
              }}
            >
              <Receipt className="w-4 h-4" strokeWidth={1.5} />
              Get bill & pay
            </Button>
          </Link>
        )}
      </div>
    </div>
  );
}

export default function OrderStatusPage({ params }: { params: Promise<{ businessSlug: string }> }) {
  const { businessSlug } = use(params);
  return (
    <Suspense fallback={<div className="p-8 text-center text-sm text-muted-foreground">Loading order status</div>}>
      <OrderStatusContent businessSlug={businessSlug} />
    </Suspense>
  );
}
