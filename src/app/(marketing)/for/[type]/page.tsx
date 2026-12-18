import { notFound } from "next/navigation";
import Link from "next/link";
import { Utensils, Coffee, Scissors, Wrench, ArrowRight, CheckCircle2 } from "lucide-react";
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
    title: "QR Ordering for Restaurants & Dine-Ins",
    tagline: "Cut table turn times by 20 minutes and increase check sizes with vibrant food photos.",
    heroImg: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1000&auto=format&fit=crop",
    benefits: [
      "Per-table QR codes with automatically attached table numbers",
      "Real-time kitchen order ticket dispatch and status updates",
      "Customer split billing or counter settlement options",
      "Highlight chef specials, dietary badges, and wine pairings",
    ],
    sampleItems: [
      { name: "Woodfired Truffle Margherita", price: "₹450", note: "San Marzano tomatoes, fresh buffalo mozzarella" },
      { name: "Smoked Butter Chicken Slider", price: "₹380", note: "Brioche buns, pickled shallots, mint chutney" },
    ],
  },
  cafe: {
    title: "Instant QR Menus for Cafes & Bakeries",
    tagline: "Speed up the morning rush. Let guests scan at the table or order takeaway right at the counter.",
    heroImg: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=1000&auto=format&fit=crop",
    benefits: [
      "Item modifier customization (oat milk, extra shot, syrup flavours)",
      "Happy Hour combos (flat discounts or percentage bundles)",
      "Live 86'd item availability toggle prevents customer disappointment",
      "Fast checkout with no login barrier",
    ],
    sampleItems: [
      { name: "Spanish Vanilla Latte", price: "₹240", note: "Double ristretto, condensed milk, oat milk" },
      { name: "Almond Frangipane Croissant", price: "₹180", note: "Freshly baked morning batch" },
    ],
  },
  salon: {
    title: "Service Catalogs for Salons, Spas & Grooming",
    tagline: "Place QR codes on mirrors and waiting lounge tables. Let clients discover treatments and book add-ons.",
    heroImg: "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=1000&auto=format&fit=crop",
    benefits: [
      "Clear transparent pricing for haircuts, spa therapies, and colouring",
      "Add-on discovery: clients order a hair spa treatment while seated",
      "Staff commission attribution with staff member tags",
      "No paper price booklets that get stained and torn",
    ],
    sampleItems: [
      { name: "Keratin Deep Infusion Hair Spa", price: "₹1,800", note: "45 mins nourishing scalp treatment" },
      { name: "Botanical Brightening Facial", price: "₹2,200", note: "Organic antioxidant glow peel" },
    ],
  },
  repair: {
    title: "Digital Work-Order QR for Repair & Service Centers",
    tagline: "Let customers scan check-in tokens, inspect parts pricing, and approve job estimates transparently.",
    heroImg: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=1000&auto=format&fit=crop",
    benefits: [
      "Job ticket tracking via unguessable public order tokens",
      "Transparent parts and labour fee breakdown",
      "Customer status tracker: Inspection -> Repairing -> Ready for Pickup",
      "Instant SMS/WhatsApp notification readiness",
    ],
    sampleItems: [
      { name: "Screen Replacement (OLED OEM)", price: "₹3,400", note: "Includes 6 months warranty" },
      { name: "Battery Health Restoration", price: "₹1,600", note: "Original high-capacity cell" },
    ],
  },
};

export default async function IndustryPage({ params }: { params: Promise<{ type: string }> }) {
  const { type } = await params;
  const data = INDUSTRIES[type];

  if (!data) {
    notFound();
  }

  return (
    <div className="py-16 md:py-24">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          <div className="space-y-6">
            <span className="text-xs font-bold uppercase tracking-wider text-blue-600">Tailored Solutions</span>
            <h1 className="text-4xl sm:text-5xl font-black tracking-tight text-foreground">{data.title}</h1>
            <p className="text-lg text-muted-foreground">{data.tagline}</p>
            <div className="space-y-3 pt-2">
              {data.benefits.map((b, i) => (
                <div key={i} className="flex items-center gap-3 text-sm text-foreground">
                  <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
                  <span>{b}</span>
                </div>
              ))}
            </div>
            <div className="pt-4 flex gap-4">
              <Link href="/signup">
                <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white gap-2">
                  Get Started Free <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
              <Link href="/m/demo">
                <Button variant="outline" size="lg">
                  View Demo
                </Button>
              </Link>
            </div>
          </div>

          <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-border aspect-[4/3]">
            <img src={data.heroImg} alt={data.title} className="w-full h-full object-cover" />
          </div>
        </div>
      </div>
    </div>
  );
}
