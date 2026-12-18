"use client";

import { DesignStudio } from "@/components/settings/design-studio";

export default function GuestDesignPage() {
  return (
    <div className="max-w-[1440px] mx-auto p-6 lg:p-8 space-y-6">
      <div className="pb-6 border-b border-border space-y-1">
        <h1 className="text-2xl sm:text-3xl font-medium tracking-[-0.02em] text-foreground">
          Guest design & themes
        </h1>
        <p className="text-sm text-muted-foreground">
          Pick a venue template, font pairing, layout, and colors for your customer QR menu and bill pages
        </p>
      </div>

      <DesignStudio />
    </div>
  );
}
