import Link from "next/link";
import { Utensils, QrCode, Flame, BarChart3, Users, Zap, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function FeaturesPage() {
  const features = [
    {
      icon: QrCode,
      title: "Custom spot QR studio",
      description:
        "Generate printable A5 table tents and bulk A4 QR sheets for tables, rooms, chairs, or clinic bays.",
    },
    {
      icon: Utensils,
      title: "Real-time catalog & specials",
      description:
        "Upload or snap dish photos, update prices, feature daily specials, and toggle availability in one tap.",
    },
    {
      icon: Flame,
      title: "Live staff Kanban & audio chimes",
      description:
        "Receive guest rounds live with sound alerts and print 80mm or 58mm thermal kitchen tickets.",
    },
    {
      icon: BarChart3,
      title: "Daily closing & tax invoicing",
      description:
        "Reconcile cash vs UPI/card totals, apply configurable inclusive/exclusive tax rules, and export CSVs.",
    },
    {
      icon: Zap,
      title: "No-login guest ordering",
      description:
        "Guests scan once to view offerings under 150 KB JS, track order status, and settle their tab.",
    },
    {
      icon: Users,
      title: "Custom themes per venue type",
      description:
        "Switch between Luxury & Fine Dining, Family Friendly, Warm Bistro, Salon, Hotel, or Express layouts.",
    },
  ];

  return (
    <div className="py-16 md:py-24">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-14">
        <div className="max-w-2xl space-y-3">
          <p className="font-mono text-xs text-muted-foreground">01 · Platform</p>
          <h1 className="text-4xl sm:text-5xl font-normal tracking-[-0.03em] text-foreground">
            Everything built for fast venue turnover
          </h1>
          <p className="text-muted-foreground text-lg">
            One workflow connecting physical spot QRs, live staff dispatch, and daily closing reconciliation
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {features.map((feat) => {
            const Icon = feat.icon;
            return (
              <div
                key={feat.title}
                className="p-6 rounded-2xl border border-border bg-card space-y-3"
              >
                <div className="w-9 h-9 rounded-[8px] bg-secondary border border-border flex items-center justify-center">
                  <Icon className="w-4 h-4 text-muted-foreground" strokeWidth={1.5} />
                </div>
                <h2 className="font-medium text-base text-foreground">{feat.title}</h2>
                <p className="text-sm text-muted-foreground leading-relaxed">{feat.description}</p>
              </div>
            );
          })}
        </div>

        <div className="p-8 sm:p-12 rounded-[20px] bg-foreground text-primary-foreground flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <h2 className="text-2xl font-medium tracking-[-0.02em]">
              Have a printed menu ready?
            </h2>
            <p className="text-primary-foreground/75 text-sm">
              Upload photos of your printed catalog through Setup Service and get structured offerings ready to launch
            </p>
          </div>
          <Link href="/setup-service">
            <Button className="bg-card text-foreground hover:bg-card/90 shrink-0 gap-2">
              Request setup <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
