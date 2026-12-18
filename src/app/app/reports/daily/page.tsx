"use client";

import { useState } from "react";
import Link from "next/link";
import { Download, Calendar, CreditCard, Receipt, ArrowLeft, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { store } from "@/lib/store";
import { formatCurrency, formatDate } from "@/lib/utils";

export default function DailyClosingReportPage() {
  const [selectedDate, setSelectedDate] = useState<string>(
    new Date().toISOString().split("T")[0]
  );
  const [, setRefreshKey] = useState(0);

  const business = store.getBusiness();
  const branch = store.getBranch();
  const summary = store.getDailyClosingSummary(selectedDate);

  const handleExportCSV = () => {
    const headers = [
      "Bill Number",
      "Date Time",
      "Spot / Tab",
      "Payment Method",
      "Status",
      `Gross Total (${business.currency})`,
    ];

    const rows = summary.bills.map((b) => [
      `"${b.billNumber}"`,
      `"${formatDate(b.createdAt)}"`,
      `"${b.spotLabel}"`,
      `"${b.paymentMethod}"`,
      `"${b.status}"`,
      b.amount.toFixed(2),
    ]);

    const csvContent = [
      `ServiceFlow Daily Closing Report - ${business.name}`,
      `Date: ${summary.date}`,
      `Branch: ${branch.name} (${branch.code})`,
      `Total Settled Revenue: ${business.currency} ${summary.totalRevenue.toFixed(2)}`,
      `Gross Sales: ${business.currency} ${summary.grossSales.toFixed(2)}`,
      `Discounts Total: ${business.currency} ${summary.discountTotal.toFixed(2)}`,
      `Tax Collected: ${business.currency} ${summary.taxCollected.toFixed(2)}`,
      "",
      headers.join(","),
      ...rows.map((r) => r.join(",")),
    ].join("\n");

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute(
      "download",
      `Daily_Closing_${business.name.replace(/\s+/g, "_")}_${summary.date}.csv`
    );
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="max-w-[1440px] mx-auto p-6 lg:p-8 space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-border">
        <div className="flex items-center gap-3">
          <Link href="/app">
            <Button variant="ghost" size="icon" aria-label="Back to overview">
              <ArrowLeft className="w-4 h-4 text-muted-foreground" strokeWidth={1.5} />
            </Button>
          </Link>
          <div>
            <h1 className="text-2xl sm:text-3xl font-medium tracking-[-0.02em] text-foreground">
              Daily closing
            </h1>
            <p className="text-xs text-muted-foreground">
              {business.name} · {branch.name} ({branch.code})
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-2 bg-card rounded-[8px] px-3 h-9 border border-border text-xs">
            <Calendar className="w-3.5 h-3.5 text-muted-foreground" strokeWidth={1.5} />
            <input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="bg-transparent font-mono text-xs text-foreground outline-none"
            />
          </div>

          <Button onClick={() => setRefreshKey((k) => k + 1)} variant="outline" size="sm" className="gap-1.5">
            <RefreshCw className="w-3.5 h-3.5 text-muted-foreground" strokeWidth={1.5} />
            Refresh
          </Button>

          <Button onClick={handleExportCSV} size="sm" className="gap-1.5">
            <Download className="w-3.5 h-3.5" strokeWidth={1.5} />
            Export CSV
          </Button>
        </div>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="p-5 space-y-2">
          <span className="text-xs text-muted-foreground block">Settled revenue</span>
          <div className="text-2xl sm:text-3xl font-medium font-mono tabular-nums text-foreground">
            {formatCurrency(summary.totalRevenue, business.currency)}
          </div>
          <p className="text-xs text-muted-foreground tabular-nums">
            {summary.settledBillsCount} closed bill{summary.settledBillsCount === 1 ? "" : "s"}
          </p>
        </Card>

        <Card className="p-5 space-y-2">
          <span className="text-xs text-muted-foreground block">Net sales</span>
          <div className="text-2xl sm:text-3xl font-medium font-mono tabular-nums text-foreground">
            {formatCurrency(summary.netSales, business.currency)}
          </div>
          <p className="text-xs text-muted-foreground">Excluding {business.tax_name}</p>
        </Card>

        <Card className="p-5 space-y-2">
          <span className="text-xs text-muted-foreground block">
            {business.tax_name} collected ({business.tax_rate}%)
          </span>
          <div className="text-2xl sm:text-3xl font-medium font-mono tabular-nums text-foreground">
            {formatCurrency(summary.taxCollected, business.currency)}
          </div>
          <p className="text-xs text-muted-foreground">
            {business.tax_is_inclusive ? "Tax inclusive" : "Tax exclusive"}
          </p>
        </Card>

        <Card className="p-5 space-y-2">
          <span className="text-xs text-muted-foreground block">Average bill value</span>
          <div className="text-2xl sm:text-3xl font-medium font-mono tabular-nums text-brand">
            {formatCurrency(summary.averageBillValue, business.currency)}
          </div>
          <p className="text-xs text-muted-foreground">Per closed visit</p>
        </Card>
      </div>

      {/* Tender Breakdown & Audit */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="md:col-span-2">
          <CardHeader className="p-5 border-b border-border flex flex-row items-center justify-between">
            <CardTitle className="text-base font-medium flex items-center gap-2">
              <CreditCard className="w-4 h-4 text-muted-foreground" strokeWidth={1.5} />
              Payment method breakdown
            </CardTitle>
            <span className="text-xs text-muted-foreground">By tender</span>
          </CardHeader>
          <CardContent className="p-5 space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="p-4 rounded-[12px] bg-secondary/70 border border-border">
                <span className="text-xs text-muted-foreground block">Razorpay & UPI</span>
                <span className="text-xl font-medium font-mono tabular-nums text-foreground mt-1 block">
                  {formatCurrency(summary.byPaymentMethod.razorpay, business.currency)}
                </span>
              </div>

              <div className="p-4 rounded-[12px] bg-secondary/70 border border-border">
                <span className="text-xs text-muted-foreground block">Cash (staff confirmed)</span>
                <span className="text-xl font-medium font-mono tabular-nums text-foreground mt-1 block">
                  {formatCurrency(summary.byPaymentMethod.cash, business.currency)}
                </span>
              </div>

              <div className="p-4 rounded-[12px] bg-secondary/70 border border-border">
                <span className="text-xs text-muted-foreground block">Card terminal / other</span>
                <span className="text-xl font-medium font-mono tabular-nums text-foreground mt-1 block">
                  {formatCurrency(
                    summary.byPaymentMethod.card_terminal + summary.byPaymentMethod.other,
                    business.currency
                  )}
                </span>
              </div>
            </div>

            {summary.totalRevenue > 0 && (
              <div className="space-y-2">
                <div className="flex justify-between text-xs font-mono tabular-nums text-muted-foreground">
                  <span>
                    Digital {Math.round((summary.byPaymentMethod.razorpay / summary.totalRevenue) * 100)}%
                  </span>
                  <span>
                    Cash {Math.round((summary.byPaymentMethod.cash / summary.totalRevenue) * 100)}%
                  </span>
                </div>
                <div className="w-full h-2 rounded-full bg-secondary overflow-hidden flex">
                  <div
                    className="bg-foreground h-full"
                    style={{
                      width: `${(summary.byPaymentMethod.razorpay / summary.totalRevenue) * 100}%`,
                    }}
                  />
                  <div
                    className="bg-brand h-full"
                    style={{
                      width: `${(summary.byPaymentMethod.cash / summary.totalRevenue) * 100}%`,
                    }}
                  />
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="p-5 border-b border-border">
            <CardTitle className="text-base font-medium">Adjustments</CardTitle>
          </CardHeader>
          <CardContent className="p-5 space-y-3">
            <div className="flex items-center justify-between p-3.5 rounded-[10px] bg-secondary/70 border border-border">
              <div>
                <span className="text-xs font-medium text-foreground block">Discounts granted</span>
                <span className="text-xs text-muted-foreground">Offers and specials</span>
              </div>
              <span className="font-mono text-sm font-medium tabular-nums text-foreground">
                {formatCurrency(summary.discountTotal, business.currency)}
              </span>
            </div>

            <div className="flex items-center justify-between p-3.5 rounded-[10px] bg-secondary/70 border border-border">
              <div>
                <span className="text-xs font-medium text-foreground block">Cancelled orders</span>
                <span className="text-xs text-muted-foreground">Voided tickets</span>
              </div>
              <span className="font-mono text-sm font-medium tabular-nums text-destructive">
                {summary.cancelledOrdersCount}
              </span>
            </div>

            <p className="text-xs text-muted-foreground pt-2 leading-relaxed">
              {business.tax_disclaimer_note ||
                "Please confirm legal invoicing requirements with your accountant."}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Transactions Ledger */}
      <Card className="overflow-hidden">
        <CardHeader className="p-5 border-b border-border flex flex-row items-center justify-between">
          <div>
            <CardTitle className="text-base font-medium">Transactions ledger</CardTitle>
            <p className="text-xs text-muted-foreground mt-0.5 tabular-nums">
              Sequential invoices for {summary.date}
            </p>
          </div>
          <span className="font-mono text-xs text-muted-foreground tabular-nums">
            {summary.bills.length} records
          </span>
        </CardHeader>

        <CardContent className="p-0">
          {summary.bills.length === 0 ? (
            <div className="text-center py-12 px-4 space-y-2">
              <Receipt className="w-8 h-8 mx-auto text-muted-foreground/50" strokeWidth={1.5} />
              <p className="text-sm font-medium text-foreground">No transactions on this date</p>
              <p className="text-xs text-muted-foreground">
                Settled bills from online or cash payments appear here automatically
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="bg-secondary/60 border-b border-border text-muted-foreground font-medium">
                    <th className="p-3.5 pl-5">Invoice</th>
                    <th className="p-3.5">Time</th>
                    <th className="p-3.5">Spot</th>
                    <th className="p-3.5">Method</th>
                    <th className="p-3.5">Status</th>
                    <th className="p-3.5 pr-5 text-right">Amount</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {summary.bills.map((bill) => (
                    <tr key={bill.id} className="hover:bg-secondary/40 transition-colors">
                      <td className="p-3.5 pl-5 font-mono font-medium text-foreground tabular-nums">
                        {bill.billNumber}
                      </td>
                      <td className="p-3.5 text-muted-foreground tabular-nums">
                        {formatDate(bill.createdAt)}
                      </td>
                      <td className="p-3.5 text-foreground">{bill.spotLabel}</td>
                      <td className="p-3.5">
                        <Badge variant="outline" className="capitalize">
                          {bill.paymentMethod}
                        </Badge>
                      </td>
                      <td className="p-3.5">
                        <Badge variant={bill.status === "paid" ? "success" : "brand"}>
                          {bill.status}
                        </Badge>
                      </td>
                      <td className="p-3.5 pr-5 text-right font-mono font-medium tabular-nums text-foreground">
                        {formatCurrency(bill.amount, business.currency)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
