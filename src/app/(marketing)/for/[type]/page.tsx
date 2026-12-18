import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";

interface IndustryContent {
  title: string;
  tagline: string;
  heroImg: string;
  benefits: string[];
  sampleItems: { name: string; price: string; note: string }[];
}

const INDUSTRIES: Record<string, IndustryContent> = {
  restaurant: {
    title: "QR ordering for restaurants and cafes",
    tagline: "Reduce wait times at tables and print kitchen tickets automatically.",
    heroImg: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1000&auto=format&fit=crop",
    benefits: [
      "Per-table QR codes with spot numbers pre-filled",
      "Real-time kitchen dispatch and 80mm thermal tickets",
      "Consolidated visit tabs with UPI or cash settlement",
      "Daily specials and instant unavailable toggles",
    ],
    sampleItems: [
      { name: "Woodfired Truffle Margherita", price: "₹450", note: "San Marzano tomatoes, fresh mozzarella" },
      { name: "Smoked Butter Chicken Slider", price: "₹380", note: "Brioche buns, pickled shallots, mint chutney" },
    ],
  },
  cafe: {
    title: "Instant QR menus for cafes and bakeries",
    tagline: "Keep the morning counter moving with fast no-login mobile ordering.",
    heroImg: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=1000&auto=format&fit=crop",
    benefits: [
      "Modifier notes for milk, espresso shots, and sweetness",
      "Scheduled happy hour deals and flat combo offers",
      "Instant sold-out toggles when pastries run low",
      "Fast guest checkout under 150 KB JS",
    ],
    sampleItems: [
      { name: "Spanish Vanilla Latte", price: "₹240", note: "Double ristretto, condensed oat milk" },
      { name: "Almond Frangipane Croissant", price: "₹180", note: "Fresh morning batch" },
    ],
  },
  salon: {
    title: "Service catalogs for salons and spas",
    tagline: "Place QR tags at styling chairs and lounges so clients discover treatments and add-ons.",
    heroImg: "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=1000&auto=format&fit=crop",
    benefits: [
      "Transparent pricing for hair care, facials, and add-ons",
      "Clients add scalp or conditioning care right from their chair",
      "Inclusive tax pricing matched to salon billing rules",
      "Calm editorial design preset built for wellness brands",
    ],
    sampleItems: [
      { name: "Keratin Deep Infusion Hair Spa", price: "₹1,800", note: "45 min nourishing scalp treatment" },
      { name: "Botanical Brightening Facial", price: "₹2,200", note: "Antioxidant glow peel" },
    ],
  },
  hotel: {
    title: "In-room dining and concierge QRs for hotels",
    tagline: "Replace worn room binders with per-suite QR ordering and folio-ready billing.",
    heroImg: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1000&auto=format&fit=crop",
    benefits: [
      "Room-number QR codes routed straight to room service",
      "24/7 dining, minibar, and housekeeping request rounds",
      "Multi-round stay tabs with itemized GST invoices",
      "Grand Hotel dark navy and brass template included",
    ],
    sampleItems: [
      { name: "All-Day Club Sandwich", price: "₹520", note: "Toasted sourdough, fries, herb slaw" },
      { name: "Late-Night Chamomile Pot", price: "₹260", note: "Raw honey, lemon peel" },
    ],
  },
  clinic: {
    title: "Structured bay catalogs for clinics and studios",
    tagline: "Clear diagnostic packages, wellness consults, and itemized receipts per bay.",
    heroImg: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=1000&auto=format&fit=crop",
    benefits: [
      "Consultation bay and counter QR routing",
      "Configurable zero-tax or custom service tax rates",
      "Clean porcelain studio template with tabular pricing",
      "Downloadable PDF tax receipts for patients",
    ],
    sampleItems: [
      { name: "Comprehensive Wellness Panel", price: "₹1,950", note: "Digital report within 24 hours" },
      { name: "Physiotherapy Follow-Up", price: "₹900", note: "30 min guided mobility session" },
    ],
  },
  repair: {
    title: "Digital work-order QRs for repair and service bays",
    tagline: "Show transparent parts pricing and live repair progress at every bay.",
    heroImg: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=1000&auto=format&fit=crop",
    benefits: [
      "Spot-level tracking tokens for waiting guests",
      "Transparent parts and labor itemized breakdown",
      "Live status steps from received to ready for pickup",
      "Instant counter cash or UPI settlement",
    ],
    sampleItems: [
      { name: "Screen Replacement (OLED OEM)", price: "₹3,400", note: "Includes 6-month warranty" },
      { name: "Battery Replacement", price: "₹1,600", note: "Tested capacity cell" },
    ],
  },
};

export function generateStaticParams() {
  return Object.keys(INDUSTRIES).map((type) => ({ type }));
}

export default async function IndustryPage({ params }: { params: Promise<{ type: string }> }) {
  const { type } = await params;
  const data = INDUSTRIES[type];

  if (!data) {
    notFound();
  }

  return (
    <div className="py-16 md:py-24">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <p className="font-mono text-xs text-muted-foreground">Industry template · {type}</p>
            <h1 className="text-4xl sm:text-5xl font-normal tracking-[-0.03em] text-foreground leading-[1.06]">
              {data.title}
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">{data.tagline}</p>

            <div className="space-y-3 pt-2">
              {data.benefits.map((b) => (
                <div key={b} className="flex items-center gap-3 text-sm text-foreground">
                  <Check className="w-4 h-4 text-brand shrink-0" strokeWidth={1.75} />
                  <span>{b}</span>
                </div>
              ))}
            </div>

            <div className="pt-4 flex flex-wrap gap-3">
              <Link href={`/signup?type=${type}`}>
                <Button size="lg" className="gap-2">
                  Start free trial <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
                </Button>
              </Link>
              <Link href="/s/the-artisan-bistro?spot=12">
                <Button variant="outline" size="lg">
                  Open live demo
                </Button>
              </Link>
            </div>
          </div>

          <div className="rounded-2xl overflow-hidden border border-border bg-card aspect-[4/3]">
            <img src={data.heroImg} alt={data.title} className="w-full h-full object-cover" />
          </div>
        </div>
      </div>
    </div>
  );
}
