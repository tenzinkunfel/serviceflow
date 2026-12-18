import { siteConfig } from "@/config/site";

export default function TermsPage() {
  return (
    <div className="py-16 md:py-24">
      <div className="container mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-6">
        <h1 className="text-3xl sm:text-4xl font-extrabold">Terms of Service</h1>
        <p className="text-xs text-muted-foreground">Effective Date: November 2026</p>

        <div className="prose dark:prose-invert max-w-none space-y-6 text-sm text-foreground/80 leading-relaxed">
          <section className="space-y-2">
            <h2 className="text-xl font-bold text-foreground">1. Service Description</h2>
            <p>
              {siteConfig.name} provides a cloud-hosted software-as-a-service application enabling businesses to generate digital menus, display QR codes, receive live order notifications, and view aggregated performance analytics.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-xl font-bold text-foreground">2. Merchant Responsibilities</h2>
            <p>
              Venues are solely responsible for ensuring the accuracy of food allergen information, liquor licensing compliance, price transparency, and adherence to local weights and measurements regulations.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-xl font-bold text-foreground">3. System Uptime & SLA</h2>
            <p>
              We strive to deliver 99.9% application uptime. Critical security patches and scheduled database maintenance are communicated in advance via the merchant dashboard.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
