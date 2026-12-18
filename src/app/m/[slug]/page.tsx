"use client";

import { useState, use, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import {
  Search,
  Sparkles,
  ShoppingBag,
  Info,
  Clock,
  MapPin,
  Check,
  ChevronRight,
  Plus,
  Minus,
  X,
  Share2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { store } from "@/lib/store";
import { formatCurrency } from "@/lib/utils";
import { Item, Category } from "@/types/database.types";

function CustomerMenuContent({ slug }: { slug: string }) {
  const searchParams = useSearchParams();
  const tableParam = searchParams.get("table") || "Table 1";

  const business = store.getBusiness();
  const categories = store.getCategories();
  const items = store.getItems();
  const offers = store.getOffers();

  const [activeCategory, setActiveCategory] = useState<string>(categories[0]?.id || "all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedItem, setSelectedItem] = useState<Item | null>(null);

  // Cart state
  const [cart, setCart] = useState<Record<string, { item: Item; quantity: number }>>({});

  // Filter items
  const filteredItems = items.filter((item: Item) => {
    const matchesCategory = activeCategory === "all" || item.category_id === activeCategory;
    const matchesSearch =
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description?.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const cartItemCount = Object.values(cart).reduce((sum, entry) => sum + entry.quantity, 0);
  const cartSubtotal = Object.values(cart).reduce(
    (sum, entry) => sum + entry.item.price * entry.quantity,
    0
  );

  const handleAddToCart = (item: Item, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    if (!item.available) return;

    if (typeof window !== "undefined" && navigator.vibrate) {
      navigator.vibrate(30);
    }

    setCart((prev) => {
      const existing = prev[item.id];
      return {
        ...prev,
        [item.id]: {
          item,
          quantity: existing ? existing.quantity + 1 : 1,
        },
      };
    });
  };

  const handleUpdateQuantity = (itemId: string, delta: number) => {
    setCart((prev) => {
      const existing = prev[itemId];
      if (!existing) return prev;
      const nextQty = existing.quantity + delta;
      if (nextQty <= 0) {
        const copy = { ...prev };
        delete copy[itemId];
        return copy;
      }
      return {
        ...prev,
        [itemId]: { ...existing, quantity: nextQty },
      };
    });
  };

  return (
    <div className="max-w-md mx-auto min-h-screen bg-slate-50 dark:bg-slate-950 flex flex-col shadow-xl">
      {/* Brand Header */}
      <header
        className="p-5 text-white sticky top-0 z-30 shadow-md"
        style={{ backgroundColor: business.brand_color || "#2563eb" }}
      >
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2.5">
            {business.logo_url && (
              <img
                src={business.logo_url}
                alt={business.name}
                className="w-8 h-8 rounded-full border border-white/40 object-cover"
              />
            )}
            <h1 className="font-extrabold text-lg tracking-tight leading-tight">{business.name}</h1>
          </div>

          <span className="px-3 py-1 rounded-full bg-white/20 text-white font-bold text-xs tracking-wider uppercase backdrop-blur-xs">
            {tableParam}
          </span>
        </div>

        <div className="flex items-center justify-between text-[11px] text-white/90">
          <span className="flex items-center gap-1">
            <Clock className="w-3 h-3" /> Kitchen Open
          </span>
          <span className="flex items-center gap-1">
            <MapPin className="w-3 h-3" /> Contactless Dine-In
          </span>
        </div>
      </header>

      {/* Offers Banner (if any) */}
      {offers.length > 0 && (
        <div className="bg-amber-500/10 border-b border-amber-500/20 p-2.5 px-4 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 overflow-hidden">
            <Sparkles className="w-4 h-4 text-amber-600 shrink-0" />
            <p className="text-xs font-semibold text-amber-800 dark:text-amber-300 truncate">
              {offers[0].title}: {offers[0].description}
            </p>
          </div>
          <span className="text-[10px] font-bold uppercase bg-amber-500 text-white px-1.5 py-0.5 rounded shrink-0">
            DEAL
          </span>
        </div>
      )}

      {/* Sticky Categories Bar + Search */}
      <div className="sticky top-[88px] z-20 bg-white/95 dark:bg-slate-900/95 backdrop-blur border-b border-border p-3 space-y-2.5">
        <div className="relative">
          <Input
            placeholder="Search our menu..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="h-10 pl-9 text-sm rounded-xl bg-slate-100 dark:bg-slate-800 border-none"
          />
          <Search className="w-4 h-4 text-muted-foreground absolute left-3 top-3" />
        </div>

        {/* Categories Bar */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
          <button
            onClick={() => setActiveCategory("all")}
            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-colors min-h-[36px] ${
              activeCategory === "all"
                ? "bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900 shadow-xs"
                : "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300"
            }`}
          >
            All Items
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-colors min-h-[36px] ${
                activeCategory === cat.id
                  ? "bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900 shadow-xs"
                  : "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300"
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </div>

      {/* Items List */}
      <div className="p-3 space-y-3 flex-1">
        {filteredItems.length === 0 ? (
          <div className="text-center py-12 space-y-2">
            <p className="text-sm text-muted-foreground">No menu items found in this section.</p>
          </div>
        ) : (
          filteredItems.map((item: Item) => {
            const inCartQty = cart[item.id]?.quantity || 0;
            return (
              <div
                key={item.id}
                onClick={() => setSelectedItem(item)}
                className={`p-3.5 rounded-2xl bg-white dark:bg-slate-900 border border-border shadow-xs flex items-center justify-between gap-3 cursor-pointer transition-transform active:scale-[0.99] ${
                  !item.available ? "opacity-60" : ""
                }`}
              >
                {/* Text Content */}
                <div className="space-y-1 flex-1 pr-1">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <h3 className="font-bold text-sm text-foreground leading-snug">{item.name}</h3>
                    {item.tags.slice(0, 1).map((tag: string, i: number) => (
                      <span
                        key={i}
                        className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-blue-50 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed">
                    {item.description}
                  </p>

                  <div className="flex items-baseline gap-2 pt-1">
                    <span className="font-extrabold text-sm text-foreground">
                      {formatCurrency(item.price, business.currency)}
                    </span>
                    {item.compare_at_price && item.compare_at_price > item.price && (
                      <span className="text-xs text-muted-foreground line-through">
                        {formatCurrency(item.compare_at_price, business.currency)}
                      </span>
                    )}
                  </div>
                </div>

                {/* Right: Thumbnail + Add to Cart Button */}
                <div className="flex flex-col items-end gap-2 shrink-0">
                  {item.image_url && (
                    <div className="w-20 h-20 rounded-xl overflow-hidden border border-border/60 shadow-inner">
                      <img src={item.image_url} alt={item.name} className="w-full h-full object-cover" />
                    </div>
                  )}

                  {!item.available ? (
                    <span className="px-3 py-1 rounded-lg bg-slate-200 dark:bg-slate-800 text-[10px] font-bold text-slate-500">
                      SOLD OUT
                    </span>
                  ) : inCartQty > 0 ? (
                    <div
                      onClick={(e) => e.stopPropagation()}
                      className="flex items-center gap-2 bg-slate-100 dark:bg-slate-800 rounded-lg p-1"
                    >
                      <button
                        onClick={() => handleUpdateQuantity(item.id, -1)}
                        className="w-7 h-7 rounded bg-white dark:bg-slate-700 flex items-center justify-center font-bold text-sm shadow-xs"
                      >
                        -
                      </button>
                      <span className="text-xs font-bold px-1">{inCartQty}</span>
                      <button
                        onClick={() => handleUpdateQuantity(item.id, 1)}
                        className="w-7 h-7 rounded bg-white dark:bg-slate-700 flex items-center justify-center font-bold text-sm shadow-xs"
                      >
                        +
                      </button>
                    </div>
                  ) : (
                    <Button
                      size="sm"
                      onClick={(e) => handleAddToCart(item, e)}
                      className="h-8 px-3 text-xs font-bold rounded-lg text-white shadow-xs"
                      style={{ backgroundColor: business.brand_color || "#2563eb" }}
                    >
                      + ADD
                    </Button>
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Item Details Bottom Sheet */}
      {selectedItem && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-end justify-center">
          <div className="bg-white dark:bg-slate-900 w-full max-w-md rounded-t-3xl overflow-hidden shadow-2xl p-6 space-y-4 animate-in slide-in-from-bottom duration-200">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Item Details</span>
              <button onClick={() => setSelectedItem(null)} className="p-1 rounded-full hover:bg-muted">
                <X className="w-5 h-5 text-muted-foreground" />
              </button>
            </div>

            {selectedItem.image_url && (
              <div className="h-48 rounded-2xl overflow-hidden border border-border">
                <img src={selectedItem.image_url} alt={selectedItem.name} className="w-full h-full object-cover" />
              </div>
            )}

            <div>
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-bold text-foreground">{selectedItem.name}</h3>
                <span className="text-xl font-black text-foreground">
                  {formatCurrency(selectedItem.price, business.currency)}
                </span>
              </div>
              <p className="text-sm text-muted-foreground mt-2 leading-relaxed">{selectedItem.description}</p>
            </div>

            {selectedItem.available ? (
              <Button
                size="lg"
                onClick={() => {
                  handleAddToCart(selectedItem);
                  setSelectedItem(null);
                }}
                className="w-full text-white font-bold text-base h-12 rounded-xl"
                style={{ backgroundColor: business.brand_color || "#2563eb" }}
              >
                Add to Cart ({formatCurrency(selectedItem.price, business.currency)})
              </Button>
            ) : (
              <Button disabled size="lg" className="w-full h-12 rounded-xl">
                Currently Out of Stock
              </Button>
            )}
          </div>
        </div>
      )}

      {/* Sticky Bottom Cart Bar */}
      {cartItemCount > 0 && (
        <div className="fixed bottom-0 left-0 right-0 z-40 p-4 bg-gradient-to-t from-background via-background to-transparent flex justify-center">
          <Link
            href={`/m/${slug}/checkout?table=${encodeURIComponent(tableParam)}`}
            className="w-full max-w-md"
          >
            <div
              className="p-4 rounded-2xl text-white shadow-2xl flex items-center justify-between cursor-pointer active:scale-[0.99] transition-transform"
              style={{ backgroundColor: business.brand_color || "#2563eb" }}
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-white/20 flex items-center justify-center font-bold text-sm">
                  {cartItemCount}
                </div>
                <div>
                  <p className="text-xs text-white/90">View Order Details</p>
                  <p className="font-extrabold text-base">{formatCurrency(cartSubtotal, business.currency)}</p>
                </div>
              </div>

              <div className="flex items-center gap-1 font-bold text-sm">
                <span>Checkout</span>
                <ChevronRight className="w-4 h-4" />
              </div>
            </div>
          </Link>
        </div>
      )}
    </div>
  );
}

export default function CustomerMenuPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  return (
    <Suspense fallback={<div className="p-8 text-center text-sm text-muted-foreground">Loading menu...</div>}>
      <CustomerMenuContent slug={slug} />
    </Suspense>
  );
}
