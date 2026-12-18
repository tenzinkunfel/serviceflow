import Link from "next/link";
import { QrCode, Smartphone, Flame, Receipt, BarChart3, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function HowItWorksPage() {
  const steps = [
    {
      num: "01",
      icon: QrCode,
      title: "Place printed QR codes at every spot",
      desc: "Download A5 table tents or bulk A4 sticker sheets with each table, room, or chair number encoded",
    },
    {
      num: "02",
      icon: Smartphone,
      title: "Guests browse specials and order without logging in",
      desc: "A fast mobile page loads under 150 KB with today's specials, discounts, notes, and visit tab rounds",
    },
    {
      num: "03",
      icon: Flame,
      title: "Staff receive live orders with audio alerts",
      desc: "Orders arrive on the staff Kanban board with chime and vibration alerts plus 80mm thermal ticket printing",
    },
    {
      num: "04",
      icon: Receipt,
      title: "Consolidate rounds into one visit bill",
      desc: "Guests tap Get bill when ready and settle via UPI, card, or staff-confirmed cash with a PDF receipt",
    },
    {
      num: "05",
      icon: BarChart3,
      title: "Close the day and forecast next month",
      desc: "Review tender reconciliation, discount audits, busiest hours, and next-month offering demand",
    },
  ];

  return (
    <div className="py-16 md:py-24">
      <div className="container mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="max-w-2xl space-y-3">
          <p className="font-mono text-xs text-muted-foreground">01 · Workflow</p>
          <h1 className="text-4xl sm:text-5xl font-normal tracking-[-0.03em] text-foreground">
            From QR scan to daily close
          </h1>
          <p className="text-muted-foreground text-lg">
            Five connected steps that replace paper tickets, login friction, and end-of-day spreadsheet reconciliation
          </p>
        </div>

        <div className="divide-y divide-border rounded-2xl border border-border bg-card">
          {steps.map((s) => {
            const Icon = s.icon;
            return (
              <div
                key={s.num}
                className="p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center gap-6"
              >
                <div className="flex items-center gap-4 shrink-0">
                  <span className="font-mono text-sm text-muted-foreground tabular-nums">{s.num}</span>
                  <div className="w-10 h-10 rounded-[10px] bg-secondary border border-border flex items-center justify-center">
                    <Icon className="w-4 h-4 text-muted-foreground" strokeWidth={1.5} />
                  </div>
                </div>
                <div className="space-y-1 flex-1">
                  <h2 className="font-medium text-lg text-foreground">{s.title}</h2>
                  <p className="text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <Link href="/book-demo">
            <Button size="lg" className="gap-2">
              Book a 15-minute demo <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
            </Button>
          </Link>
          <Link href="/s/the-artisan-bistro?spot=12" target="_blank">
            <Button size="lg" variant="outline">
              Try live Spot 12
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
