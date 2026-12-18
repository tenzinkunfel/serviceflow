import { siteConfig } from "@/config/site";

export default function RefundPage() {
  return (
    <div className="py-16 md:py-24">
      <div className="container mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-6">
        <h1 className="text-3xl sm:text-4xl font-extrabold">Refund & Cancellation Policy</h1>
        <p className="text-xs text-muted-foreground">Effective Date: November 2026</p>

        <div className="prose dark:prose-invert max-w-none space-y-6 text-sm text-foreground/80 leading-relaxed">
          <section className="space-y-2">
            <h2 className="text-xl font-bold text-foreground">1. 14-Day Money Back Guarantee</h2>
            <p>
              We provide a full 14-day refund on any new Pro or Premium subscription if you are not completely satisfied with our digital menu and live ordering tools. Simply email {siteConfig.contactEmail}.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-xl font-bold text-foreground">2. Subscription Cancellation</h2>
            <p>
              You can cancel your recurring monthly or annual plan at any time through the Billing section. Your access remains active until the end of your prepaid billing period.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-xl font-bold text-foreground">3. Customer Food & Service Disputes</h2>
            <p>
              Refunds for individual meals or services placed through customer QR menus are adjudicated directly between the patron and the merchant. {siteConfig.name} facilitates transactional processing and receipt generation.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
