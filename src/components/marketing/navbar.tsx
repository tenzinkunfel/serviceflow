"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { siteConfig } from "@/config/site";
import { Button } from "@/components/ui/button";
import { LogoMark } from "@/components/brand/logo-mark";

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/90 backdrop-blur-md">
      <div className="container mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-[8px] border border-border bg-card">
            <LogoMark className="h-4 w-4 text-foreground" />
          </div>
          <span className="font-medium text-[17px] tracking-[-0.02em] text-foreground">
            {siteConfig.name}
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8 text-sm">
          <Link
            href="/how-it-works"
            className="text-muted-foreground hover:text-foreground transition-colors"
          >
            How it works
          </Link>
          <Link
            href="/pricing"
            className="text-muted-foreground hover:text-foreground transition-colors"
          >
            Pricing
          </Link>
          <Link
            href="/book-demo"
            className="text-muted-foreground hover:text-foreground transition-colors"
          >
            Book demo
          </Link>
          <Link
            href="/s/the-artisan-bistro?spot=12"
            target="_blank"
            className="text-muted-foreground hover:text-foreground transition-colors"
          >
            Customer demo
          </Link>
        </nav>

        <div className="hidden md:flex items-center gap-4">
          <Link
            href="/login"
            className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors px-2 py-1"
          >
            Log in
          </Link>
          <Link href="/signup">
            <Button size="sm">Start free trial</Button>
          </Link>
        </div>

        {/* Mobile menu toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 rounded-[8px] text-muted-foreground hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring min-h-[44px] min-w-[44px] flex items-center justify-center"
          aria-label="Toggle Menu"
        >
          {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b border-border bg-card px-4 pt-3 pb-6 space-y-1">
          <Link
            href="/how-it-works"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2.5 rounded-[8px] text-sm font-medium text-foreground hover:bg-secondary"
          >
            How it works
          </Link>
          <Link
            href="/pricing"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2.5 rounded-[8px] text-sm font-medium text-foreground hover:bg-secondary"
          >
            Pricing
          </Link>
          <Link
            href="/book-demo"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2.5 rounded-[8px] text-sm font-medium text-foreground hover:bg-secondary"
          >
            Book demo
          </Link>
          <Link
            href="/s/the-artisan-bistro?spot=12"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2.5 rounded-[8px] text-sm font-medium text-foreground hover:bg-secondary"
          >
            Customer demo
          </Link>
          <div className="pt-3 mt-3 border-t border-border flex flex-col gap-2">
            <Link href="/login" onClick={() => setMobileMenuOpen(false)}>
              <Button variant="outline" className="w-full">
                Log in
              </Button>
            </Link>
            <Link href="/signup" onClick={() => setMobileMenuOpen(false)}>
              <Button className="w-full">Start free trial</Button>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
