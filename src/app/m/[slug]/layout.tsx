import type { Metadata, Viewport } from "next";

export const metadata: Metadata = {
  title: "Digital Menu & Ordering",
  description: "Browse menu, customize options, and order directly from your spot.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export default function CustomerLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-background font-sans pb-28">
      {children}
    </div>
  );
}
