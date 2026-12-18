import { siteConfig } from "@/config/site";

export default function PrivacyPage() {
  return (
    <div className="py-16 md:py-24">
      <div className="container mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-6">
        <h1 className="text-3xl sm:text-4xl font-extrabold">Privacy Policy</h1>
        <p className="text-xs text-muted-foreground">Last updated: November 2026 · Compliant with India DPDP Act 2023 & GDPR</p>

        <div className="prose dark:prose-invert max-w-none space-y-6 text-sm text-foreground/80 leading-relaxed">
          <section className="space-y-2">
            <h2 className="text-xl font-bold text-foreground">1. Data Minimization by Design</h2>
            <p>
              {siteConfig.name} operates under a strict principle of data minimization. When customers scan QR codes to view menus or place orders, we do not require account creation, passwords, or mandatory phone numbers. Customer names and phone numbers are collected solely when optionally provided by the guest to receive status alerts for their order.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-xl font-bold text-foreground">2. Information Collected from Business Tenants</h2>
            <p>
              When a venue owner or staff member creates an account, we collect basic business identifiers including business name, email address, logo graphics, and catalog pricing.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-xl font-bold text-foreground">3. Payment Information Security</h2>
            <p>
              All online digital payments are processed through PCI-DSS Level 1 certified payment gateways (Razorpay, Stripe). We never store debit/credit card numbers or CVVs on our servers.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-xl font-bold text-foreground">4. Right to Data Erasure & Portability</h2>
            <p>
              In full accordance with the Digital Personal Data Protection (DPDP) Act, businesses may export their entire catalog and order records or request complete deletion of their account at any time via the Settings panel.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
