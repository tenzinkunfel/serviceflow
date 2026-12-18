"use client";

import { useState, use, Suspense } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { CreditCard, Banknote, CheckCircle2, ArrowLeft, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { store } from "@/lib/store";
import { formatCurrency, formatDate } from "@/lib/utils";
import { resolveBusinessTheme } from "@/config/themes";

function CustomerBillContent({
  businessSlug,
  visitToken,
}: {
  businessSlug: string;
  visitToken: string;
}) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const themeOverride = searchParams.get("theme");

  const business = store.getBusiness();
  const { template, fontPairing, palette } = resolveBusinessTheme(business, themeOverride);
  const themeQuery = themeOverride ? `?theme=${encodeURIComponent(themeOverride)}` : "";

  const visit = store.getVisitByToken(visitToken) || store.getSnapshot().visits[0];
  const orders = store.getOrdersForVisit(visit.id);

  const [bill] = useState(store.generateBillForVisit(visit.id));
  const [selectedMethod, setSelectedMethod] = useState<"razorpay" | "cash">("razorpay");
  const [isProcessing, setIsProcessing] = useState(false);
  const [cashRequested, setCashRequested] = useState(false);

  const handlePayOnline = () => {
    setIsProcessing(true);
    setTimeout(() => {
      store.recordPayment(bill.id, "razorpay", `RZP_MOCK_${Date.now()}`);
      setIsProcessing(false);
      router.push(`/s/${businessSlug}/bill/${visitToken}/receipt${themeQuery}`);
    }, 900);
  };

  const handlePayCash = () => {
    setCashRequested(true);
    store.recordPayment(bill.id, "cash", "CASH_CONFIRMED_BY_Table_Service_Staff");
    setTimeout(() => {
      router.push(`/s/${businessSlug}/bill/${visitToken}/receipt${themeQuery}`);
    }, 1000);
  };

  return (
    <div
      className="max-w-md mx-auto min-h-screen border-x flex flex-col p-4 space-y-5"
      style={{
        backgroundColor: palette.background,
        color: palette.foreground,
        borderColor: palette.border,
        fontFamily: fontPairing.bodyFont,
      }}
    >
      <div className="flex items-center justify-between pb-3 border-b" style={{ borderColor: palette.border }}>
        <Link
          href={`/s/${businessSlug}?spot=${encodeURIComponent(visit.spot_label_snapshot)}${
            themeOverride ? `&theme=${encodeURIComponent(themeOverride)}` : ""
          }`}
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
          {visit.spot_label_snapshot}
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
          Visit bill
        </h1>
        <p className="text-xs font-mono tabular-nums" style={{ color: palette.mutedForeground }}>
          Invoice {bill.bill_number}
        </p>
      </div>

      <Card style={{ backgroundColor: palette.card, color: palette.foreground, borderColor: palette.border }}>
        <CardHeader className="p-5 pb-3 border-b" style={{ borderColor: palette.border }}>
          <CardTitle className="text-sm font-medium flex items-center justify-between">
            <span>Itemized rounds</span>
            <span className="font-mono text-xs tabular-nums" style={{ color: palette.mutedForeground }}>
              {orders.length} order{orders.length === 1 ? "" : "s"}
            </span>
          </CardTitle>
        </CardHeader>
        <CardContent className="p-5 pt-4 space-y-4">
          {orders.map((ord) => (
            <div
              key={ord.id}
              className="space-y-1.5 border-b pb-3 last:border-b-0 last:pb-0"
              style={{ borderColor: palette.border }}
            >
              <div className="flex items-center justify-between text-xs" style={{ color: palette.mutedForeground }}>
                <span className="font-mono">Round {ord.order_number}</span>
                <span className="font-mono tabular-nums">{formatDate(ord.created_at)}</span>
              </div>
              {ord.lines?.map((line) => (
                <div key={line.id} className="flex justify-between items-center text-xs">
                  <span>
                    {line.quantity}x {line.offering_name_snapshot}
                  </span>
                  <span className="font-mono font-medium tabular-nums">
                    {formatCurrency(line.line_total, business.currency)}
                  </span>
                </div>
              ))}
            </div>
          ))}

          <div className="pt-3 border-t space-y-2 text-xs font-mono tabular-nums" style={{ borderColor: palette.border }}>
            <div className="flex justify-between" style={{ color: palette.mutedForeground }}>
              <span>Subtotal</span>
              <span>{formatCurrency(bill.subtotal, business.currency)}</span>
            </div>

            {bill.discount_total > 0 && (
              <div className="flex justify-between text-emerald-700 dark:text-emerald-400">
                <span>Discounts</span>
                <span>-{formatCurrency(bill.discount_total, business.currency)}</span>
              </div>
            )}

            <div className="flex justify-between" style={{ color: palette.mutedForeground }}>
              <span>
                {bill.tax_name_snapshot} ({bill.tax_rate_snapshot}%{" "}
                {bill.tax_is_inclusive_snapshot ? "incl" : "excl"})
              </span>
              <span>{formatCurrency(bill.tax_total, business.currency)}</span>
            </div>

            <div
              className="flex justify-between font-sans font-medium text-base pt-2.5 border-t"
              style={{ borderColor: palette.border }}
            >
              <span>Total payable</span>
              <span className="font-mono tabular-nums">
                {formatCurrency(bill.total, business.currency)}
              </span>
            </div>
          </div>
        </CardContent>
      </Card>

      <div
        className="flex items-start gap-2.5 p-3.5 rounded-[10px] border text-xs"
        style={{
          backgroundColor: palette.secondary,
          borderColor: palette.border,
          color: palette.mutedForeground,
        }}
      >
        <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" strokeWidth={1.5} />
        <span>
          {business.tax_disclaimer_note ||
            "Please confirm legal invoicing requirements with your accountant."}
        </span>
      </div>

      <div className="space-y-3 pt-1">
        <h2 className="font-medium text-sm">Payment method</h2>

        <div className="grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => setSelectedMethod("razorpay")}
            className="text-left p-3.5 rounded-[12px] border transition-colors flex flex-col justify-between space-y-2"
            style={{
              backgroundColor: palette.card,
              borderColor: selectedMethod === "razorpay" ? palette.accent : palette.border,
            }}
          >
            <div className="flex items-center justify-between w-full">
              <CreditCard className="w-4 h-4" strokeWidth={1.5} style={{ color: palette.mutedForeground }} />
              {selectedMethod === "razorpay" && (
                <CheckCircle2 className="w-4 h-4" strokeWidth={1.75} style={{ color: palette.accent }} />
              )}
            </div>
            <div>
              <p className="font-medium text-xs">UPI / Card</p>
              <p className="text-xs" style={{ color: palette.mutedForeground }}>
                Pay online now
              </p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => setSelectedMethod("cash")}
            className="text-left p-3.5 rounded-[12px] border transition-colors flex flex-col justify-between space-y-2"
            style={{
              backgroundColor: palette.card,
              borderColor: selectedMethod === "cash" ? palette.accent : palette.border,
            }}
          >
            <div className="flex items-center justify-between w-full">
              <Banknote className="w-4 h-4" strokeWidth={1.5} style={{ color: palette.mutedForeground }} />
              {selectedMethod === "cash" && (
                <CheckCircle2 className="w-4 h-4" strokeWidth={1.75} style={{ color: palette.accent }} />
              )}
            </div>
            <div>
              <p className="font-medium text-xs">Pay at counter</p>
              <p className="text-xs" style={{ color: palette.mutedForeground }}>
                Cash confirmed by staff
              </p>
            </div>
          </button>
        </div>

        {selectedMethod === "razorpay" ? (
          <Button
            size="lg"
            onClick={handlePayOnline}
            disabled={isProcessing}
            className="w-full"
            style={{
              backgroundColor: palette.accent,
              color: palette.accentForeground,
              borderRadius: template.radiusControl,
            }}
          >
            {isProcessing
              ? "Connecting payment"
              : `Pay ${formatCurrency(bill.total, business.currency)}`}
          </Button>
        ) : (
          <Button
            size="lg"
            onClick={handlePayCash}
            disabled={cashRequested}
            className="w-full bg-emerald-700 hover:bg-emerald-800 text-white"
          >
            {cashRequested ? "Confirming with staff" : "Request cash collection"}
          </Button>
        )}
      </div>
    </div>
  );
}

export default function CustomerBillPage({
  params,
}: {
  params: Promise<{ businessSlug: string; visitToken: string }>;
}) {
  const { businessSlug, visitToken } = use(params);
  return (
    <Suspense fallback={<div className="p-8 text-center text-sm text-muted-foreground">Loading bill</div>}>
      <CustomerBillContent businessSlug={businessSlug} visitToken={visitToken} />
    </Suspense>
  );
}
