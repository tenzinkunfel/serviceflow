import type { Metadata, Viewport } from "next";

export const metadata: Metadata = {
  title: "ServiceFlow Customer Order & Bill",
  description: "Browse offerings, today's specials, place live orders, and settle visit bill.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export default function CustomerSpotLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-background font-sans pb-28">
      {children}
    </div>
  );
}
