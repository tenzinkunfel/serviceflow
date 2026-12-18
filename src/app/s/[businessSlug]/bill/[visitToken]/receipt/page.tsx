"use client";

import { useState, use, Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  CheckCircle2,
  Download,
  Share2,
  Copy,
  Check,
  ArrowLeft,
  Building2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { store } from "@/lib/store";
import { formatCurrency, formatDate } from "@/lib/utils";
import { generateInvoicePDF } from "@/lib/billing/pdf-receipt";
import { resolveBusinessTheme } from "@/config/themes";

function CustomerReceiptContent({
  businessSlug,
  visitToken,
}: {
  businessSlug: string;
  visitToken: string;
}) {
  const [copied, setCopied] = useState(false);
  const searchParams = useSearchParams();
  const themeOverride = searchParams.get("theme");

  const business = store.getBusiness();
  const { template, fontPairing, palette } = resolveBusinessTheme(business, themeOverride);
  const branch = store.getBranch();
  const visit = store.getVisitByToken(visitToken) || store.getSnapshot().visits[0];
  const orders = store.getOrdersForVisit(visit.id);
  const bill = store.getBillForVisit(visit.id) || store.generateBillForVisit(visit.id);
  const payments = store.getPayments().filter((p) => p.bill_id === bill.id);
  const latestPayment = payments[payments.length - 1];

  const handleDownloadPDF = () => {
    generateInvoicePDF({
      bill,
      visit,
      orders,
      business,
      branch,
    });
  };

  const handleCopyLink = () => {
    if (typeof window !== "undefined") {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const shareText = encodeURIComponent(
    `Receipt from ${business.name} (${visit.spot_label_snapshot})\nInvoice: ${bill.bill_number}\nTotal: ${formatCurrency(bill.total, business.currency)}\nLink: `
  );

  return (
    <div
      className="max-w-md mx-auto min-h-screen border-x pb-16"
      style={{
        backgroundColor: palette.background,
        color: palette.foreground,
        borderColor: palette.border,
        fontFamily: fontPairing.bodyFont,
      }}
    >
      <header
        className="sticky top-0 z-30 backdrop-blur border-b px-4 py-3 flex items-center justify-between"
        style={{ backgroundColor: palette.card, borderColor: palette.border }}
      >
        <Link
          href={`/s/${businessSlug}${themeOverride ? `?theme=${encodeURIComponent(themeOverride)}` : ""}`}
          className="inline-flex items-center gap-1.5 text-xs font-medium hover:underline underline-offset-4"
          style={{ color: palette.mutedForeground }}
        >
          <ArrowLeft className="w-4 h-4" strokeWidth={1.5} />
          Back to menu
        </Link>
        <Badge variant="success">Paid</Badge>
      </header>

      <div className="p-4 space-y-5">
        <div
          className="py-5 px-4 rounded-2xl border text-center space-y-2"
          style={{ backgroundColor: palette.card, borderColor: palette.border }}
        >
          <CheckCircle2 className="w-8 h-8 mx-auto text-emerald-600" strokeWidth={1.5} />
          <h1
            className="text-xl tracking-[-0.02em]"
            style={{
              fontFamily: fontPairing.headingFont,
              fontWeight: fontPairing.headingWeight,
            }}
          >
            Payment settled
          </h1>
          <p className="text-xs" style={{ color: palette.mutedForeground }}>
            {business.name} · {visit.spot_label_snapshot}
            {latestPayment?.method ? ` · ${latestPayment.method}` : ""}
          </p>
        </div>

        <Card
          className="overflow-hidden"
          style={{ backgroundColor: palette.card, color: palette.foreground, borderColor: palette.border }}
        >
          <CardHeader
            className="p-5"
            style={{ backgroundColor: palette.accent, color: palette.accentForeground }}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="text-xs opacity-80">Tax invoice</span>
                <CardTitle
                  className="text-lg mt-0.5"
                  style={{
                    fontFamily: fontPairing.headingFont,
                    fontWeight: fontPairing.headingWeight,
                  }}
                >
                  {business.name}
                </CardTitle>
                <p className="text-xs opacity-85 mt-1 flex items-center gap-1">
                  <Building2 className="w-3.5 h-3.5" strokeWidth={1.5} />
                  {branch.name} · {branch.address || "Main venue"}
                </p>
              </div>
              <div className="text-right font-mono tabular-nums">
                <span className="text-xs opacity-80 block">Invoice</span>
                <span className="text-xs font-medium">{bill.bill_number}</span>
              </div>
            </div>
          </CardHeader>

          <CardContent className="p-5 space-y-4 text-sm">
            <div
              className="grid grid-cols-2 gap-2 text-xs py-2 border-b"
              style={{ borderColor: palette.border, color: palette.mutedForeground }}
            >
              <div>
                <span className="block">Date</span>
                <span className="font-mono font-medium tabular-nums" style={{ color: palette.foreground }}>
                  {formatDate(bill.created_at)}
                </span>
              </div>
              <div className="text-right">
                <span className="block">Spot</span>
                <span className="font-medium" style={{ color: palette.foreground }}>
                  {visit.spot_label_snapshot}
                </span>
              </div>
            </div>

            <div className="space-y-2">
              <span className="text-xs font-medium" style={{ color: palette.mutedForeground }}>
                Offerings
              </span>
              <div className="divide-y" style={{ borderColor: palette.border }}>
                {orders.flatMap((o) => o.lines || []).map((line, idx) => (
                  <div
                    key={line.id || idx}
                    className="py-2 flex items-center justify-between text-xs"
                    style={{ borderColor: palette.border }}
                  >
                    <div className="pr-2">
                      <span className="font-medium">{line.offering_name_snapshot}</span>
                      <span className="ml-1.5 font-mono tabular-nums" style={{ color: palette.mutedForeground }}>
                        x{line.quantity}
                      </span>
                    </div>
                    <span className="font-mono font-medium tabular-nums">
                      {formatCurrency(line.line_total, business.currency)}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div
              className="border-t pt-3 space-y-1.5 text-xs font-mono tabular-nums"
              style={{ borderColor: palette.border }}
            >
              <div className="flex justify-between" style={{ color: palette.mutedForeground }}>
                <span>Subtotal</span>
                <span>{formatCurrency(bill.subtotal, business.currency)}</span>
              </div>

              {bill.discount_total > 0 && (
                <div className="flex justify-between text-emerald-600">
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
                className="border-t pt-2.5 flex justify-between items-center font-sans text-base font-medium"
                style={{ borderColor: palette.border }}
              >
                <span>Total paid</span>
                <span className="font-mono tabular-nums">
                  {formatCurrency(bill.total, business.currency)}
                </span>
              </div>
            </div>

            <p className="text-xs font-mono text-center pt-1 tabular-nums" style={{ color: palette.mutedForeground }}>
              Ref {latestPayment?.provider_ref || `SETTLED_${bill.id}`}
            </p>

            <p className="text-xs text-center" style={{ color: palette.mutedForeground }}>
              {business.tax_disclaimer_note ||
                "Please confirm legal invoicing requirements with your accountant."}
            </p>
          </CardContent>
        </Card>

        <div className="space-y-2.5">
          <Button
            onClick={handleDownloadPDF}
            size="lg"
            className="w-full gap-2"
            style={{
              backgroundColor: palette.accent,
              color: palette.accentForeground,
              borderRadius: template.radiusControl,
            }}
          >
            <Download className="w-4 h-4" strokeWidth={1.5} />
            Download PDF invoice
          </Button>

          <div className="grid grid-cols-2 gap-2">
            <a
              href={`https://wa.me/?text=${shareText}${typeof window !== "undefined" ? encodeURIComponent(window.location.href) : ""}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex"
            >
              <Button variant="outline" className="w-full gap-1.5 text-xs">
                <Share2 className="w-3.5 h-3.5" strokeWidth={1.5} />
                WhatsApp
              </Button>
            </a>

            <Button variant="outline" onClick={handleCopyLink} className="gap-1.5 text-xs">
              {copied ? (
                <Check className="w-3.5 h-3.5 text-emerald-600" strokeWidth={1.75} />
              ) : (
                <Copy className="w-3.5 h-3.5" strokeWidth={1.5} />
              )}
              {copied ? "Copied" : "Copy link"}
            </Button>
          </div>

          <Link
            href={`/s/${businessSlug}?spot=${visit.spot_label_snapshot.replace(/\D/g, "") || "1"}${
              themeOverride ? `&theme=${encodeURIComponent(themeOverride)}` : ""
            }`}
            className="block"
          >
            <Button variant="ghost" className="w-full text-xs">
              Return to menu
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function CustomerReceiptPage({
  params,
}: {
  params: Promise<{ businessSlug: string; visitToken: string }>;
}) {
  const { businessSlug, visitToken } = use(params);
  return (
    <Suspense fallback={<div className="p-8 text-center text-sm text-muted-foreground">Loading receipt</div>}>
      <CustomerReceiptContent businessSlug={businessSlug} visitToken={visitToken} />
    </Suspense>
  );
}
