export interface SiteConfig {
  name: string;
  tagline: string;
  description: string;
  url: string;
  contactEmail: string;
  supportPhone: string;
  currencyDefault: string;
  links: {
    terms: string;
    privacy: string;
    refund: string;
    bookDemo: string;
  };
}

export const siteConfig: SiteConfig = {
  name: "ServiceFlow",
  tagline: "Spot-Based Live Ordering, Billing & Operations for Service Businesses",
  description:
    "The all-in-one B2B SaaS platform for restaurants, hotels, salons, clinics, and service venues. Contactless QR menus, kitchen/staff live boards, visit tab billing, and demand forecasting.",
  url: process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000",
  contactEmail: "sales@serviceflow.io",
  supportPhone: "+91 98765 43210",
  currencyDefault: "INR",
  links: {
    terms: "/terms",
    privacy: "/privacy",
    refund: "/refund",
    bookDemo: "/book-demo",
  },
};
