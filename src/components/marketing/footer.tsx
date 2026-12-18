import Link from "next/link";
import { siteConfig } from "@/config/site";
import { MessageSquare } from "lucide-react";
import { LogoMark } from "@/components/brand/logo-mark";

export function Footer() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="container mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
          <div className="col-span-2 space-y-4">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-[8px] border border-border bg-background">
                <LogoMark className="h-4 w-4 text-foreground" />
              </div>
              <span className="font-medium text-[17px] tracking-[-0.02em] text-foreground">
                {siteConfig.name}
              </span>
            </Link>
            <p className="text-sm text-muted-foreground max-w-xs leading-relaxed">
              Spot-based ordering, live staff dispatch, visit billing, and daily closing reports for modern service venues.
            </p>
            <a
              href="https://wa.me/919876543210"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-xs font-medium text-foreground hover:text-brand transition-colors"
            >
              <MessageSquare className="w-4 h-4 text-muted-foreground" strokeWidth={1.5} />
              <span className="tabular-nums">WhatsApp support: +91 98765 43210</span>
            </a>
          </div>

          <div>
            <h4 className="text-xs font-medium text-muted-foreground mb-3">Industries</h4>
            <ul className="space-y-2.5 text-sm text-foreground/80">
              <li><Link href="/for/restaurant" className="hover:text-foreground transition-colors">Restaurants & cafes</Link></li>
              <li><Link href="/for/salon" className="hover:text-foreground transition-colors">Salons & spas</Link></li>
              <li><Link href="/for/hotel" className="hover:text-foreground transition-colors">Hotels & banquets</Link></li>
              <li><Link href="/for/clinic" className="hover:text-foreground transition-colors">Clinics & bays</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-medium text-muted-foreground mb-3">Product</h4>
            <ul className="space-y-2.5 text-sm text-foreground/80">
              <li><Link href="/how-it-works" className="hover:text-foreground transition-colors">How it works</Link></li>
              <li><Link href="/pricing" className="hover:text-foreground transition-colors">Pricing</Link></li>
              <li><Link href="/book-demo" className="hover:text-foreground transition-colors">Book a demo</Link></li>
              <li><Link href="/s/the-artisan-bistro?spot=12" className="hover:text-foreground transition-colors">Customer demo</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-medium text-muted-foreground mb-3">Legal</h4>
            <ul className="space-y-2.5 text-sm text-foreground/80">
              <li><Link href="/privacy" className="hover:text-foreground transition-colors">Privacy policy</Link></li>
              <li><Link href="/terms" className="hover:text-foreground transition-colors">Terms of service</Link></li>
              <li><Link href="/refund" className="hover:text-foreground transition-colors">Refund policy</Link></li>
              <li><Link href="/contact" className="hover:text-foreground transition-colors">Contact sales</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
          <p className="tabular-nums">© {new Date().getFullYear()} {siteConfig.name}</p>
          <div className="flex flex-wrap gap-6">
            <span>DPDP Act compliant</span>
            <span>GDPR ready</span>
            <span>Configurable tax rules</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
