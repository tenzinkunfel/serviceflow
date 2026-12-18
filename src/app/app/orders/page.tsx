"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  Volume2,
  VolumeX,
  Printer,
  Plus,
  Clock,
  CheckCircle2,
  ChefHat,
  Bell,
  X,
  Receipt,
  Banknote,
  TrendingUp,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { store } from "@/lib/store";
import { formatCurrency, formatDate } from "@/lib/utils";
import { playOrderAlertChime, triggerHapticVibration } from "@/lib/audio/chime";
import { confirmCashPayment } from "@/lib/payments/cash";
import { Order, OrderStatus } from "@/types/database.types";

export default function StaffLiveOrdersPage() {
  const business = store.getBusiness();
  const [orders, setOrders] = useState<Order[]>(store.getSnapshot().orders);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [lastOrderCount, setLastOrderCount] = useState(orders.length);

  // Open Tabs & Settlement State
  const [settleModalOpen, setSettleModalOpen] = useState(false);

  // Manual Order Dialog State
  const [manualOrderOpen, setManualOrderOpen] = useState(false);
  const [selectedSpotId, setSelectedSpotId] = useState(store.getSpots()[0]?.id || "");
  const [manualLines, setManualLines] = useState<{ offering_id: string; quantity: number }[]>([
    { offering_id: store.getOfferings()[0]?.id || "", quantity: 1 },
  ]);
  const [manualOrderNote, setManualOrderNote] = useState("");

  const spots = store.getSpots();
  const offerings = store.getOfferings();
  const unsettledVisits = store.getUnsettledVisits();

  useEffect(() => {
    const interval = setInterval(() => {
      const current = store.getSnapshot().orders;
      if (current.length > lastOrderCount && soundEnabled) {
        playOrderAlertChime();
        triggerHapticVibration([100, 50, 100]);
      }
      setLastOrderCount(current.length);
      setOrders([...current]);
    }, 2500);

    return () => clearInterval(interval);
  }, [lastOrderCount, soundEnabled]);

  const handleUpdateStatus = (orderId: string, nextStatus: OrderStatus) => {
    store.updateOrderStatus(orderId, nextStatus);
    setOrders([...store.getSnapshot().orders]);
  };

  const handleSettleCash = (visitId: string) => {
    const b = store.getBillForVisit(visitId) || store.generateBillForVisit(visitId);
    confirmCashPayment(b.id, "Staff Floor Coordinator");
    setOrders([...store.getSnapshot().orders]);
    if (soundEnabled) {
      triggerHapticVibration([50, 50, 50]);
    }
  };

  const handleCreateManualOrder = (e: React.FormEvent) => {
    e.preventDefault();
    const visit = store.getActiveVisitBySpot(selectedSpotId);
    store.createOrderForVisit(visit.id, manualLines, manualOrderNote || "Manual staff entry");
    setOrders([...store.getSnapshot().orders]);
    setManualOrderOpen(false);
    setManualOrderNote("");

    if (soundEnabled) {
      playOrderAlertChime();
    }
  };

  const receivedOrders = orders.filter((o) => o.status === "received" && !o.deleted_at);
  const inProgressOrders = orders.filter((o) => o.status === "in_progress" && !o.deleted_at);
  const readyOrders = orders.filter((o) => o.status === "ready" && !o.deleted_at);
  const servedOrders = orders.filter((o) => o.status === "served" && !o.deleted_at);

  return (
    <div className="max-w-[1440px] mx-auto p-6 lg:p-8 space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-border">
        <div className="space-y-1">
          <div className="flex items-center gap-2.5">
            <h1 className="text-2xl sm:text-3xl font-medium tracking-[-0.02em] text-foreground">
              Live orders
            </h1>
            {receivedOrders.length > 0 && (
              <Badge variant="brand" className="font-mono">
                {receivedOrders.length} incoming
              </Badge>
            )}
          </div>
          <p className="text-sm text-muted-foreground">
            Tap a card action to advance status or open thermal ticket view
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
          <Button
            variant={soundEnabled ? "outline" : "secondary"}
            size="sm"
            onClick={() => {
              const next = !soundEnabled;
              setSoundEnabled(next);
              if (next) playOrderAlertChime();
            }}
            className="gap-1.5"
          >
            {soundEnabled ? (
              <Volume2 className="w-4 h-4 text-emerald-700 dark:text-emerald-400" strokeWidth={1.5} />
            ) : (
              <VolumeX className="w-4 h-4 text-muted-foreground" strokeWidth={1.5} />
            )}
            <span>{soundEnabled ? "Sound on" : "Muted"}</span>
          </Button>

          <Button
            variant="outline"
            size="sm"
            onClick={() => setSettleModalOpen(true)}
            className="gap-1.5"
          >
            <Banknote className="w-4 h-4 text-muted-foreground" strokeWidth={1.5} />
            <span className="tabular-nums">Open tabs ({unsettledVisits.length})</span>
          </Button>

          <Link href="/app/reports/daily">
            <Button variant="outline" size="sm" className="gap-1.5">
              <TrendingUp className="w-4 h-4 text-muted-foreground" strokeWidth={1.5} />
              <span>Daily report</span>
            </Button>
          </Link>

          <Button size="sm" onClick={() => setManualOrderOpen(true)} className="gap-1.5">
            <Plus className="w-4 h-4" strokeWidth={1.75} />
            <span>Walk-in order</span>
          </Button>
        </div>
      </div>

      {/* 4-Column Live Kanban Board */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 items-start">
        {/* Column 1: Received */}
        <div className="space-y-3">
          <div className="flex items-center justify-between px-3 py-2 rounded-[10px] bg-secondary border border-border">
            <span className="font-medium text-xs text-foreground flex items-center gap-2">
              <Clock className="w-4 h-4 text-brand" strokeWidth={1.5} />
              Received
            </span>
            <span className="font-mono text-xs tabular-nums text-muted-foreground">
              {receivedOrders.length}
            </span>
          </div>

          <div className="space-y-3">
            {receivedOrders.map((order) => (
              <Card
                key={order.id}
                className="p-4 border-l-[3px] border-l-brand space-y-3"
              >
                <div className="flex items-center justify-between border-b border-border pb-2.5">
                  <span className="font-medium text-sm text-foreground">{order.spot_label || "Spot"}</span>
                  <span className="font-mono text-xs text-brand tabular-nums">
                    Round {order.order_number}
                  </span>
                </div>

                <div className="space-y-1.5 text-xs">
                  {order.lines?.map((line) => (
                    <div key={line.id} className="flex justify-between items-center text-foreground">
                      <span className="font-medium">
                        {line.quantity}x {line.offering_name_snapshot}
                      </span>
                      <span className="font-mono tabular-nums text-muted-foreground">
                        {formatCurrency(line.line_total)}
                      </span>
                    </div>
                  ))}
                  {order.note && (
                    <p className="text-xs text-muted-foreground pt-1 border-t border-border/50">
                      Note: {order.note}
                    </p>
                  )}
                </div>

                <div className="pt-2 border-t border-border flex items-center gap-2">
                  <Button
                    size="sm"
                    variant="brand"
                    onClick={() => handleUpdateStatus(order.id, "in_progress")}
                    className="flex-1 min-h-[44px]"
                  >
                    Start preparing
                  </Button>
                  <Link href={`/staff/print/${order.id}`} target="_blank">
                    <Button size="icon" variant="outline" className="h-11 w-11 shrink-0" aria-label="Print ticket">
                      <Printer className="w-4 h-4 text-muted-foreground" strokeWidth={1.5} />
                    </Button>
                  </Link>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Column 2: Preparing */}
        <div className="space-y-3">
          <div className="flex items-center justify-between px-3 py-2 rounded-[10px] bg-secondary border border-border">
            <span className="font-medium text-xs text-foreground flex items-center gap-2">
              <ChefHat className="w-4 h-4 text-muted-foreground" strokeWidth={1.5} />
              Preparing
            </span>
            <span className="font-mono text-xs tabular-nums text-muted-foreground">
              {inProgressOrders.length}
            </span>
          </div>

          <div className="space-y-3">
            {inProgressOrders.map((order) => (
              <Card key={order.id} className="p-4 space-y-3">
                <div className="flex items-center justify-between border-b border-border pb-2.5">
                  <span className="font-medium text-sm text-foreground">{order.spot_label || "Spot"}</span>
                  <span className="font-mono text-xs text-muted-foreground tabular-nums">
                    Round {order.order_number}
                  </span>
                </div>

                <div className="space-y-1.5 text-xs">
                  {order.lines?.map((line) => (
                    <div key={line.id} className="flex justify-between items-center text-foreground">
                      <span className="font-medium">
                        {line.quantity}x {line.offering_name_snapshot}
                      </span>
                      <span className="font-mono tabular-nums text-muted-foreground">
                        {formatCurrency(line.line_total)}
                      </span>
                    </div>
                  ))}
                  {order.note && (
                    <p className="text-xs text-muted-foreground pt-1 border-t border-border/50">
                      Note: {order.note}
                    </p>
                  )}
                </div>

                <div className="pt-2 border-t border-border flex items-center gap-2">
                  <Button
                    size="sm"
                    onClick={() => handleUpdateStatus(order.id, "ready")}
                    className="flex-1 min-h-[44px]"
                  >
                    Mark ready
                  </Button>
                  <Link href={`/staff/print/${order.id}`} target="_blank">
                    <Button size="icon" variant="outline" className="h-11 w-11 shrink-0" aria-label="Print ticket">
                      <Printer className="w-4 h-4 text-muted-foreground" strokeWidth={1.5} />
                    </Button>
                  </Link>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Column 3: Ready */}
        <div className="space-y-3">
          <div className="flex items-center justify-between px-3 py-2 rounded-[10px] bg-secondary border border-border">
            <span className="font-medium text-xs text-foreground flex items-center gap-2">
              <Bell className="w-4 h-4 text-muted-foreground" strokeWidth={1.5} />
              Ready for pickup
            </span>
            <span className="font-mono text-xs tabular-nums text-muted-foreground">
              {readyOrders.length}
            </span>
          </div>

          <div className="space-y-3">
            {readyOrders.map((order) => (
              <Card key={order.id} className="p-4 border-emerald-700/25 space-y-3">
                <div className="flex items-center justify-between border-b border-border pb-2.5">
                  <span className="font-medium text-sm text-foreground">{order.spot_label || "Spot"}</span>
                  <span className="font-mono text-xs text-emerald-700 dark:text-emerald-400 tabular-nums">
                    Round {order.order_number}
                  </span>
                </div>

                <div className="space-y-1.5 text-xs">
                  {order.lines?.map((line) => (
                    <div key={line.id} className="flex justify-between items-center text-foreground">
                      <span className="font-medium">
                        {line.quantity}x {line.offering_name_snapshot}
                      </span>
                      <span className="font-mono tabular-nums text-muted-foreground">
                        {formatCurrency(line.line_total)}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="pt-2 border-t border-border flex items-center gap-2">
                  <Button
                    size="sm"
                    onClick={() => handleUpdateStatus(order.id, "served")}
                    className="flex-1 bg-emerald-700 hover:bg-emerald-800 text-white min-h-[44px]"
                  >
                    Mark served
                  </Button>
                  <Link href={`/staff/print/${order.id}`} target="_blank">
                    <Button size="icon" variant="outline" className="h-11 w-11 shrink-0" aria-label="Print ticket">
                      <Printer className="w-4 h-4 text-muted-foreground" strokeWidth={1.5} />
                    </Button>
                  </Link>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Column 4: Served */}
        <div className="space-y-3">
          <div className="flex items-center justify-between px-3 py-2 rounded-[10px] bg-secondary border border-border">
            <span className="font-medium text-xs text-muted-foreground flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4" strokeWidth={1.5} />
              Served
            </span>
            <span className="font-mono text-xs tabular-nums text-muted-foreground">
              {servedOrders.length}
            </span>
          </div>

          <div className="space-y-3">
            {servedOrders.slice(0, 5).map((order) => (
              <Card key={order.id} className="p-4 bg-card/60 opacity-80 space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="font-medium text-sm text-foreground">{order.spot_label || "Spot"}</span>
                  <span className="font-mono text-xs text-muted-foreground tabular-nums">
                    {formatDate(order.updated_at)}
                  </span>
                </div>
                <p className="text-xs text-muted-foreground tabular-nums">
                  {order.lines?.length || 1} items served
                </p>
              </Card>
            ))}
          </div>
        </div>
      </div>

      {/* Manual Order Entry Dialog */}
      {manualOrderOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <Card className="w-full max-w-lg my-8 shadow-[0_16px_40px_rgba(28,25,23,0.16)]">
            <CardHeader className="flex flex-row items-center justify-between pb-3 border-b border-border">
              <CardTitle className="text-lg font-medium">New walk-in order</CardTitle>
              <button
                type="button"
                onClick={() => setManualOrderOpen(false)}
                className="p-2 rounded-[8px] hover:bg-secondary text-muted-foreground"
                aria-label="Close modal"
              >
                <X className="w-4 h-4" strokeWidth={1.5} />
              </button>
            </CardHeader>

            <CardContent className="pt-5">
              <form onSubmit={handleCreateManualOrder} className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Select spot</label>
                  <select
                    value={selectedSpotId}
                    onChange={(e) => setSelectedSpotId(e.target.value)}
                    className="w-full h-10 rounded-[8px] border border-input bg-card px-3 text-base"
                  >
                    {spots.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.label} ({s.zone})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Offerings</label>
                  {manualLines.map((line, idx) => (
                    <div key={idx} className="flex items-center gap-2">
                      <select
                        value={line.offering_id}
                        onChange={(e) => {
                          const copy = [...manualLines];
                          copy[idx].offering_id = e.target.value;
                          setManualLines(copy);
                        }}
                        className="flex-1 h-10 rounded-[8px] border border-input bg-card px-3 text-sm"
                      >
                        {offerings.map((o) => (
                          <option key={o.id} value={o.id}>
                            {o.name} ({formatCurrency(o.price)})
                          </option>
                        ))}
                      </select>
                      <Input
                        type="number"
                        min="1"
                        max="20"
                        value={line.quantity}
                        onChange={(e) => {
                          const copy = [...manualLines];
                          copy[idx].quantity = parseInt(e.target.value) || 1;
                          setManualLines(copy);
                        }}
                        className="w-20 text-center font-mono tabular-nums"
                      />
                    </div>
                  ))}
                  <button
                    type="button"
                    onClick={() =>
                      setManualLines([...manualLines, { offering_id: offerings[0]?.id || "", quantity: 1 }])
                    }
                    className="text-xs text-brand hover:underline font-medium"
                  >
                    + Add another offering
                  </button>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Notes</label>
                  <Input
                    value={manualOrderNote}
                    onChange={(e) => setManualOrderNote(e.target.value)}
                    placeholder="Preparation instructions"
                  />
                </div>

                <Button type="submit" size="lg" className="w-full">
                  Send order to queue
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Open Tabs & Cash Settlement Dialog */}
      {settleModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <Card className="w-full max-w-xl max-h-[85vh] flex flex-col shadow-[0_16px_40px_rgba(28,25,23,0.16)]">
            <CardHeader className="flex flex-row items-center justify-between pb-3 border-b border-border">
              <div>
                <CardTitle className="text-lg font-medium flex items-center gap-2">
                  <Banknote className="w-4 h-4 text-muted-foreground" strokeWidth={1.5} />
                  Open tabs & cash settlement
                </CardTitle>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Confirm counter cash payments or inspect active visit bills
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSettleModalOpen(false)}
                className="p-2 rounded-[8px] hover:bg-secondary text-muted-foreground"
                aria-label="Close modal"
              >
                <X className="w-4 h-4" strokeWidth={1.5} />
              </button>
            </CardHeader>

            <CardContent className="p-4 overflow-y-auto space-y-3 flex-1">
              {unsettledVisits.length === 0 ? (
                <div className="text-center py-8 text-muted-foreground space-y-1.5">
                  <CheckCircle2 className="w-6 h-6 mx-auto text-emerald-700 dark:text-emerald-400" strokeWidth={1.5} />
                  <p className="font-medium text-sm text-foreground">All visits settled</p>
                  <p className="text-xs">No open tabs waiting for payment</p>
                </div>
              ) : (
                unsettledVisits.map(({ visit, orders: vOrders, estimatedTotal }) => (
                  <div
                    key={visit.id}
                    className="p-4 rounded-[12px] border border-border bg-background flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="font-medium text-sm text-foreground">
                          {visit.spot_label_snapshot}
                        </span>
                        <Badge variant={visit.status === "billed" ? "brand" : "outline"}>
                          {visit.status === "billed" ? "Bill requested" : "Open tab"}
                        </Badge>
                      </div>
                      <p className="text-xs text-muted-foreground tabular-nums">
                        {vOrders.length} round{vOrders.length === 1 ? "" : "s"} · Est.{" "}
                        <span className="font-mono font-medium text-foreground">
                          {formatCurrency(estimatedTotal, business.currency)}
                        </span>
                      </p>
                    </div>

                    <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
                      <Link href={`/s/${business.slug}/bill/${visit.public_token}`} target="_blank">
                        <Button variant="outline" size="sm" className="gap-1.5">
                          <Receipt className="w-3.5 h-3.5 text-muted-foreground" strokeWidth={1.5} />
                          View
                        </Button>
                      </Link>

                      <Button
                        size="sm"
                        onClick={() => handleSettleCash(visit.id)}
                        className="bg-emerald-700 hover:bg-emerald-800 text-white gap-1.5"
                      >
                        <Banknote className="w-3.5 h-3.5" strokeWidth={1.5} />
                        Confirm cash
                      </Button>
                    </div>
                  </div>
                ))
              )}
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
