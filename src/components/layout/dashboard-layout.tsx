"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Layers,
  QrCode,
  Tag,
  Settings,
  CreditCard,
  LogOut,
  ExternalLink,
  Flame,
  FileSpreadsheet,
  Palette,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { store } from "@/lib/store";

export function DashboardNav({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const business = store.getBusiness();
  const liveCount = store.getLiveOrders().length;

  const links = [
    { href: "/app", label: "Overview", icon: LayoutDashboard },
    { href: "/app/orders", label: "Live orders", icon: Flame, count: liveCount },
    { href: "/app/offerings", label: "Offerings", icon: Layers },
    { href: "/app/specials", label: "Specials & offers", icon: Tag },
    { href: "/app/spots", label: "Spots & QR", icon: QrCode },
    { href: "/app/design", label: "Guest design", icon: Palette },
    { href: "/app/reports/daily", label: "Daily closing", icon: FileSpreadsheet },
    { href: "/app/settings", label: "Settings & tax", icon: Settings },
    { href: "/app/billing", label: "Plan & billing", icon: CreditCard },
  ];

  return (
    <div className="min-h-screen bg-background flex flex-col md:flex-row pb-16 md:pb-0">
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex w-64 flex-col border-r border-border bg-card shrink-0">
        {/* Brand Header */}
        <div className="p-4 border-b border-border flex items-center gap-3">
          <div className="w-8 h-8 rounded-[8px] bg-foreground text-primary-foreground flex items-center justify-center font-medium text-sm shrink-0">
            {business.name.charAt(0)}
          </div>
          <div className="min-w-0">
            <h2 className="font-medium text-sm truncate text-foreground">{business.name}</h2>
            <p className="text-xs text-muted-foreground capitalize">{business.type} workspace</p>
          </div>
        </div>

        {/* Live Customer Preview Link */}
        <div className="px-3 pt-3 pb-1">
          <Link
            href={`/s/${business.slug}?spot=12`}
            target="_blank"
            className="flex items-center justify-between px-3 h-9 text-xs font-medium text-foreground bg-secondary hover:bg-secondary/80 rounded-[8px] border border-border transition-colors"
          >
            <span>Open Spot 12 preview</span>
            <ExternalLink className="w-3.5 h-3.5 text-muted-foreground" strokeWidth={1.5} />
          </Link>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-3 py-3 space-y-1 overflow-y-auto">
          <p className="px-3 pb-1 text-xs text-muted-foreground">Workspace</p>
          {links.map((link) => {
            const Icon = link.icon;
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "flex items-center justify-between px-3 h-9 rounded-[8px] text-sm transition-colors",
                  isActive
                    ? "bg-secondary text-foreground font-medium"
                    : "text-muted-foreground hover:bg-secondary/60 hover:text-foreground"
                )}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <Icon
                    className={cn(
                      "w-4 h-4 shrink-0",
                      isActive ? "text-foreground" : "text-muted-foreground"
                    )}
                    strokeWidth={1.5}
                  />
                  <span className="truncate">{link.label}</span>
                </div>
                {typeof link.count === "number" && link.count > 0 && (
                  <span className="font-mono text-xs tabular-nums text-brand">
                    {link.count}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>

        {/* Bottom Sign Out */}
        <div className="p-3 border-t border-border">
          <Link
            href="/login"
            className="flex items-center gap-2.5 px-3 h-9 text-xs font-medium text-muted-foreground hover:text-foreground rounded-[8px] hover:bg-secondary transition-colors"
          >
            <LogOut className="w-4 h-4" strokeWidth={1.5} />
            <span>Sign out</span>
          </Link>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto min-h-screen">{children}</main>

      {/* Mobile Bottom Navigation Bar (44px+ touch targets) */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 h-16 bg-card border-t border-border flex items-center justify-around px-2">
        <Link
          href="/app/orders"
          className={cn(
            "flex flex-col items-center justify-center min-w-[56px] min-h-[44px] text-xs font-medium",
            pathname === "/app/orders" ? "text-foreground" : "text-muted-foreground"
          )}
        >
          <Flame className="w-4 h-4 mb-1" strokeWidth={1.5} />
          <span>Orders</span>
        </Link>
        <Link
          href="/app/offerings"
          className={cn(
            "flex flex-col items-center justify-center min-w-[56px] min-h-[44px] text-xs font-medium",
            pathname === "/app/offerings" ? "text-foreground" : "text-muted-foreground"
          )}
        >
          <Layers className="w-4 h-4 mb-1" strokeWidth={1.5} />
          <span>Catalog</span>
        </Link>
        <Link
          href="/app/spots"
          className={cn(
            "flex flex-col items-center justify-center min-w-[56px] min-h-[44px] text-xs font-medium",
            pathname === "/app/spots" ? "text-foreground" : "text-muted-foreground"
          )}
        >
          <QrCode className="w-4 h-4 mb-1" strokeWidth={1.5} />
          <span>Spots</span>
        </Link>
        <Link
          href="/app/reports/daily"
          className={cn(
            "flex flex-col items-center justify-center min-w-[56px] min-h-[44px] text-xs font-medium",
            pathname === "/app/reports/daily" ? "text-foreground" : "text-muted-foreground"
          )}
        >
          <FileSpreadsheet className="w-4 h-4 mb-1" strokeWidth={1.5} />
          <span>Closing</span>
        </Link>
        <Link
          href="/app/settings"
          className={cn(
            "flex flex-col items-center justify-center min-w-[56px] min-h-[44px] text-xs font-medium",
            pathname === "/app/settings" ? "text-foreground" : "text-muted-foreground"
          )}
        >
          <Settings className="w-4 h-4 mb-1" strokeWidth={1.5} />
          <span>Settings</span>
        </Link>
      </nav>
    </div>
  );
}
