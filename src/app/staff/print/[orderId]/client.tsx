"use client";

import { useState, use } from "react";
import Link from "next/link";
import { Printer, ArrowLeft, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { store } from "@/lib/store";
import { generateThermalTicketText } from "@/lib/printing/thermal";

export default function ThermalTicketPrintPage({ params }: { params: Promise<{ orderId: string }> }) {
  const { orderId } = use(params);
  const business = store.getBusiness();
  const order = store.getSnapshot().orders.find((o) => o.id === orderId);

  const [width, setWidth] = useState<"80mm" | "58mm">("80mm");

  if (!order) {
    return (
      <div className="p-8 text-center space-y-4">
        <p className="text-muted-foreground">Order ticket not found.</p>
        <Link href="/app/orders">
          <Button variant="outline">Back to Live Board</Button>
        </Link>
      </div>
    );
  }

  const rawText = generateThermalTicketText({
    order,
    businessName: business.name,
    width,
  });

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-slate-100 dark:bg-slate-950 p-4 sm:p-8 flex flex-col items-center">
      {/* Controls Bar (Hidden during print) */}
      <div className="w-full max-w-md flex items-center justify-between mb-6 print:hidden">
        <Link
          href="/app/orders"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="w-4 h-4" /> Live Board
        </Link>

        <div className="flex items-center gap-2">
          <div className="flex bg-slate-200 dark:bg-slate-800 rounded-lg p-0.5 text-xs font-bold">
            <button
              onClick={() => setWidth("80mm")}
              className={`px-2.5 py-1 rounded-md transition-colors ${
                width === "80mm" ? "bg-white text-foreground shadow-xs" : "text-muted-foreground"
              }`}
            >
              80mm (Standard)
            </button>
            <button
              onClick={() => setWidth("58mm")}
              className={`px-2.5 py-1 rounded-md transition-colors ${
                width === "58mm" ? "bg-white text-foreground shadow-xs" : "text-muted-foreground"
              }`}
            >
              58mm (Compact)
            </button>
          </div>

          <Button onClick={handlePrint} size="sm" className="bg-blue-600 hover:bg-blue-700 text-white gap-1.5 font-bold">
            <Printer className="w-4 h-4" /> Print Ticket
          </Button>
        </div>
      </div>

      {/* POS Thermal Ticket Card Container */}
      <div
        className={`bg-white text-black p-6 rounded-xl shadow-2xl border border-slate-300 font-mono text-xs whitespace-pre leading-relaxed select-all ${
          width === "80mm" ? "w-[340px]" : "w-[260px]"
        }`}
        style={{
          fontFamily: "'Courier New', Courier, monospace",
        }}
      >
        {rawText}
      </div>

      {/* CSS Print Styles */}
      <style jsx global>{`
        @media print {
          body {
            background: white !important;
            color: black !important;
            margin: 0 !important;
            padding: 0 !important;
          }
          .print\\:hidden {
            display: none !important;
          }
        }
      `}</style>
    </div>
  );
}
