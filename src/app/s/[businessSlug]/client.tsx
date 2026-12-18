"use client";

import { useState, useEffect, use, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";
import {
  Search,
  Clock,
  Check,
  ChevronRight,
  X,
  Tag,
  Receipt,
  AlertTriangle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { store } from "@/lib/store";
import { formatCurrency } from "@/lib/utils";
import { Offering } from "@/types/database.types";
import { resolveBusinessTheme } from "@/config/themes";

function CustomerSpotViewContent({ businessSlug }: { businessSlug: string }) {
  const searchParams = useSearchParams();
  const router = useRouter();
  const spotQuery = searchParams.get("spot") || "12";
  const themeOverride = searchParams.get("theme");

  const [business, setBusiness] = useState(() => store.getBusiness());
  const [categories, setCategories] = useState(() => store.getCategories());
  const [offerings, setOfferings] = useState(() => store.getOfferings());

  useEffect(() => {
    const syncStore = () => {
      setBusiness({ ...store.getBusiness() });
      setCategories([...store.getCategories()]);
      setOfferings([...store.getOfferings()]);
    };
    syncStore();
    window.addEventListener("storage", syncStore);
    return () => window.removeEventListener("storage", syncStore);
  }, []);

  const resolvedTheme = resolveBusinessTheme(business, themeOverride);
  const { template, fontPairing, layoutStyle, palette } = resolvedTheme;

  const spot = store.getSpotByNumber(spotQuery) || {
    id: "spot-fallback",
    spot_number: spotQuery,
    label: `Spot ${spotQuery}`,
    is_blocked: false,
  };

  const specials = store.getSpecials();
  const offers = store.getOffers();

  const visit = store.getActiveVisitBySpot(spot.id);
  const existingOrders = store.getOrdersForVisit(visit.id);

  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedOffering, setSelectedOffering] = useState<Offering | null>(null);

  const [cart, setCart] = useState<Record<string, { offering: Offering; quantity: number; notes?: string }>>({});
  const [cartSheetOpen, setCartSheetOpen] = useState(false);
  const [itemNote, setItemNote] = useState("");
  const [orderSentMessage] = useState(false);

  const filteredOfferings = offerings.filter((off) => {
    const matchesCategory = activeCategory === "all" || off.category_id === activeCategory;
    const matchesSearch =
      off.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      off.description?.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const cartCount = Object.values(cart).reduce((sum, entry) => sum + entry.quantity, 0);
  const cartSubtotal = Object.values(cart).reduce((sum, entry) => {
    const special = specials.find((s) => s.offering_id === entry.offering.id && s.is_active);
    const price = special?.special_price || entry.offering.price;
    return sum + price * entry.quantity;
  }, 0);

  const handleAddToCart = (offering: Offering, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    if (!offering.available || spot.is_blocked) return;

    if (typeof window !== "undefined" && navigator.vibrate) {
      navigator.vibrate(25);
    }

    setCart((prev) => {
      const existing = prev[offering.id];
      return {
        ...prev,
        [offering.id]: {
          offering,
          quantity: existing ? existing.quantity + 1 : 1,
        },
      };
    });
  };

  const handleUpdateQuantity = (offeringId: string, delta: number) => {
    setCart((prev) => {
      const existing = prev[offeringId];
      if (!existing) return prev;
      const nextQty = existing.quantity + delta;
      if (nextQty <= 0) {
        const copy = { ...prev };
        delete copy[offeringId];
        return copy;
      }
      return {
        ...prev,
        [offeringId]: { ...existing, quantity: nextQty },
      };
    });
  };

  const [isSubmitting, setIsSubmitting] = useState(false);

  const themeQuerySuffix = themeOverride ? `&theme=${encodeURIComponent(themeOverride)}` : "";

  const handleSendOrder = async () => {
    if (cartCount === 0 || isSubmitting) return;
    setIsSubmitting(true);

    const idempotencyKey = `idem_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`;
    const lines = Object.values(cart).map((entry) => ({
      offering_id: entry.offering.id,
      quantity: entry.quantity,
      notes: entry.notes,
    }));

    try {
      const res = await fetch("/api/orders/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          visit_id: visit.id,
          spot_id: spot.id,
          lines,
          note: itemNote || undefined,
          idempotency_key: idempotencyKey,
        }),
      });

      if (res.ok) {
        setCart({});
        setCartSheetOpen(false);
        router.push(
          `/s/${businessSlug}/order-status?token=${visit.public_token}&spot=${encodeURIComponent(
            spot.spot_number
          )}${themeQuerySuffix}`
        );
        return;
      }

      if (res.status === 404 || res.status === 405) {
        store.createOrderForVisit(visit.id, lines, itemNote);
        setCart({});
        setCartSheetOpen(false);
        router.push(
          `/s/${businessSlug}/order-status?token=${visit.public_token}&spot=${encodeURIComponent(
            spot.spot_number
          )}${themeQuerySuffix}`
        );
        return;
      }

      const data = await res.json();
      alert(data.error || "Unable to send order. Please try again.");
    } catch {
      store.createOrderForVisit(visit.id, lines, itemNote);
      setCart({});
      setCartSheetOpen(false);
      router.push(
        `/s/${businessSlug}/order-status?token=${visit.public_token}&spot=${encodeURIComponent(
          spot.spot_number
        )}${themeQuerySuffix}`
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      className="max-w-md mx-auto min-h-screen flex flex-col border-x relative transition-colors duration-150"
      style={{
        backgroundColor: palette.background,
        color: palette.foreground,
        borderColor: palette.border,
        fontFamily: fontPairing.bodyFont,
      }}
    >
      {/* Tenant Accent Top Hairline */}
      <div className="h-[3px] w-full" style={{ backgroundColor: palette.accent }} />

      {/* Spot Blocked Notice */}
      {spot.is_blocked && (
        <div className="bg-destructive text-destructive-foreground px-4 py-3 text-xs font-medium flex items-center justify-center gap-2">
          <AlertTriangle className="w-4 h-4 shrink-0" strokeWidth={1.5} />
          <span>This spot is paused. Please check with venue staff</span>
        </div>
      )}

      {/* Venue Header */}
      <header
        className="px-4 py-4 border-b space-y-3"
        style={{
          backgroundColor: palette.card,
          borderColor: palette.border,
        }}
      >
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h1
              className="text-xl tracking-[-0.02em] truncate"
              style={{
                fontFamily: fontPairing.headingFont,
                fontWeight: fontPairing.headingWeight,
              }}
            >
              {business.name}
            </h1>
            <p
              className="text-xs flex items-center gap-1.5 mt-0.5"
              style={{ color: palette.mutedForeground }}
            >
              <Clock className="w-3.5 h-3.5" strokeWidth={1.5} />
              <span>{template.categoryLabel}</span>
            </p>
          </div>

          <span
            className="px-2.5 py-1 font-mono text-xs font-medium tabular-nums shrink-0"
            style={{
              backgroundColor: palette.foreground,
              color: palette.background,
              borderRadius: template.radiusControl,
            }}
          >
            {spot.label}
          </span>
        </div>

        {existingOrders.length > 0 && (
          <div
            className="pt-2.5 border-t flex items-center justify-between text-xs"
            style={{ borderColor: palette.border }}
          >
            <Link
              href={`/s/${businessSlug}/order-status?token=${visit.public_token}&spot=${encodeURIComponent(
                spot.spot_number
              )}${themeQuerySuffix}`}
              style={{ color: palette.mutedForeground }}
              className="hover:underline underline-offset-4"
            >
              Track {existingOrders.length} active order{existingOrders.length === 1 ? "" : "s"}
            </Link>
            <Link
              href={`/s/${businessSlug}/bill/${visit.public_token}${
                themeOverride ? `?theme=${encodeURIComponent(themeOverride)}` : ""
              }`}
              className="inline-flex items-center gap-1.5 font-medium hover:underline underline-offset-4"
            >
              <Receipt className="w-3.5 h-3.5" strokeWidth={1.5} style={{ color: palette.accent }} />
              <span>View tab ({existingOrders.length})</span>
            </Link>
          </div>
        )}
      </header>

      {/* Order Dispatched Banner */}
      {orderSentMessage && (
        <div className="p-3 bg-emerald-700 text-white text-xs font-medium flex items-center justify-center gap-2">
          <Check className="w-4 h-4" strokeWidth={1.75} />
          <span>Order sent to staff</span>
        </div>
      )}

      {/* Today's Specials */}
      {specials.length > 0 && (
        <div
          className="px-4 py-3.5 border-b space-y-2.5"
          style={{
            backgroundColor: palette.card,
            borderColor: palette.border,
          }}
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium">Today&apos;s specials</span>
            <span className="font-mono text-xs tabular-nums" style={{ color: palette.mutedForeground }}>
              {specials.length} item{specials.length === 1 ? "" : "s"}
            </span>
          </div>

          <div className="flex gap-2.5 overflow-x-auto pb-1 scrollbar-none">
            {specials.map((spec) => {
              const off = offerings.find((o) => o.id === spec.offering_id);
              if (!off) return null;
              return (
                <button
                  type="button"
                  key={spec.id}
                  onClick={() => setSelectedOffering(off)}
                  className="text-left p-3 border min-w-[200px] shrink-0 transition-opacity hover:opacity-90"
                  style={{
                    backgroundColor: palette.background,
                    borderColor: palette.border,
                    borderRadius: template.radiusCard,
                  }}
                >
                  <span className="inline-block font-mono text-[11px]" style={{ color: palette.accent }}>
                    {spec.badge_text}
                  </span>
                  <p
                    className="text-sm mt-0.5 truncate"
                    style={{
                      fontFamily: fontPairing.headingFont,
                      fontWeight: fontPairing.headingWeight,
                    }}
                  >
                    {off.name}
                  </p>
                  <div className="flex items-baseline gap-2 mt-1 font-mono tabular-nums">
                    <span className="text-sm font-medium">
                      {formatCurrency(spec.special_price || off.price, business.currency)}
                    </span>
                    {spec.special_price && (
                      <span
                        className="line-through text-xs"
                        style={{ color: palette.mutedForeground }}
                      >
                        {formatCurrency(off.price, business.currency)}
                      </span>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Active Offer Notice */}
      {offers.length > 0 && (
        <div
          className="border-b px-4 py-2.5 flex items-center gap-2 text-xs"
          style={{
            backgroundColor: palette.secondary,
            borderColor: palette.border,
          }}
        >
          <Tag className="w-3.5 h-3.5 shrink-0" strokeWidth={1.5} style={{ color: palette.accent }} />
          <span className="truncate">
            {offers[0].title}: {offers[0].description}
          </span>
        </div>
      )}

      {/* Sticky Search + Category Chips */}
      <div
        className="sticky top-0 z-20 backdrop-blur border-b p-3 space-y-2.5"
        style={{
          backgroundColor: palette.card,
          borderColor: palette.border,
        }}
      >
        <div className="relative">
          <Input
            placeholder="Search menu"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="h-10 pl-9 text-sm"
            style={{
              backgroundColor: palette.secondary,
              borderColor: palette.border,
              color: palette.foreground,
              borderRadius: template.radiusControl,
            }}
          />
          <Search
            className="w-4 h-4 absolute left-3 top-3"
            strokeWidth={1.5}
            style={{ color: palette.mutedForeground }}
          />
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5 scrollbar-none">
          <button
            type="button"
            onClick={() => setActiveCategory("all")}
            className="px-3 py-1.5 text-xs font-medium whitespace-nowrap min-h-[36px] transition-colors"
            style={{
              borderRadius: template.radiusControl,
              backgroundColor: activeCategory === "all" ? palette.foreground : palette.secondary,
              color: activeCategory === "all" ? palette.background : palette.mutedForeground,
            }}
          >
            All ({offerings.length})
          </button>
          {categories.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                type="button"
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className="px-3 py-1.5 text-xs font-medium whitespace-nowrap min-h-[36px] transition-colors"
                style={{
                  borderRadius: template.radiusControl,
                  backgroundColor: isActive ? palette.foreground : palette.secondary,
                  color: isActive ? palette.background : palette.mutedForeground,
                }}
              >
                {cat.name}
              </button>
            );
          })}
        </div>
      </div>

      {/* Offerings Catalog (4 Dynamic Layout Styles) */}
      <div
        className={`p-3 flex-1 ${
          layoutStyle === "showcase"
            ? "grid grid-cols-2 gap-2.5 content-start"
            : layoutStyle === "editorial"
            ? "divide-y px-4"
            : "space-y-2.5"
        }`}
        style={layoutStyle === "editorial" ? { borderColor: palette.border } : undefined}
      >
        {filteredOfferings.length === 0 ? (
          <div
            className="py-12 text-center text-sm col-span-2"
            style={{ color: palette.mutedForeground }}
          >
            No matching offerings found
          </div>
        ) : (
          filteredOfferings.map((offering) => {
            const inCart = cart[offering.id]?.quantity || 0;
            const special = specials.find((s) => s.offering_id === offering.id && s.is_active);
            const effectivePrice = special?.special_price || offering.price;

            const renderActionControl = (compact = false) => {
              if (!offering.available) {
                return (
                  <span
                    className="px-2.5 py-1 text-xs font-medium"
                    style={{
                      backgroundColor: palette.secondary,
                      color: palette.mutedForeground,
                      borderRadius: template.radiusControl,
                    }}
                  >
                    Unavailable
                  </span>
                );
              }
              if (inCart > 0) {
                return (
                  <div
                    onClick={(e) => e.stopPropagation()}
                    className="flex items-center gap-1 p-1 border"
                    style={{
                      backgroundColor: palette.secondary,
                      borderColor: palette.border,
                      borderRadius: template.radiusControl,
                    }}
                  >
                    <button
                      type="button"
                      onClick={() => handleUpdateQuantity(offering.id, -1)}
                      className="w-7 h-7 flex items-center justify-center font-medium text-sm"
                      style={{
                        backgroundColor: palette.card,
                        color: palette.foreground,
                        borderRadius: "4px",
                      }}
                      aria-label={`Remove one ${offering.name}`}
                    >
                      -
                    </button>
                    <span className="font-mono text-xs font-medium px-1.5 tabular-nums">
                      {inCart}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleUpdateQuantity(offering.id, 1)}
                      className="w-7 h-7 flex items-center justify-center font-medium text-sm"
                      style={{
                        backgroundColor: palette.card,
                        color: palette.foreground,
                        borderRadius: "4px",
                      }}
                      aria-label={`Add one ${offering.name}`}
                    >
                      +
                    </button>
                  </div>
                );
              }
              return (
                <button
                  type="button"
                  onClick={(e) => handleAddToCart(offering, e)}
                  className={`${
                    compact ? "h-8 px-2.5" : "h-9 px-3.5"
                  } text-xs font-medium transition-opacity hover:opacity-90 active:scale-[0.98]`}
                  style={{
                    backgroundColor: palette.accent,
                    color: palette.accentForeground,
                    borderRadius: template.radiusControl,
                  }}
                >
                  {compact ? "+" : "+ Add"}
                </button>
              );
            };

            // Layout 1: Editorial (Fine Dining / Salon Hairline Course Menu)
            if (layoutStyle === "editorial") {
              return (
                <div
                  key={offering.id}
                  onClick={() => setSelectedOffering(offering)}
                  className={`py-4 flex items-start justify-between gap-4 cursor-pointer ${
                    !offering.available ? "opacity-50" : ""
                  }`}
                  style={{ borderColor: palette.border }}
                >
                  <div className="space-y-1 flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3
                        className="text-base leading-snug"
                        style={{
                          fontFamily: fontPairing.headingFont,
                          fontWeight: fontPairing.headingWeight,
                        }}
                      >
                        {offering.name}
                      </h3>
                      {special && (
                        <span className="font-mono text-[11px]" style={{ color: palette.accent }}>
                          Special
                        </span>
                      )}
                    </div>
                    <p
                      className="text-xs leading-relaxed line-clamp-2"
                      style={{ color: palette.mutedForeground }}
                    >
                      {offering.description}
                    </p>
                  </div>

                  <div className="flex flex-col items-end gap-2 shrink-0">
                    <span className="font-mono text-sm font-medium tabular-nums">
                      {formatCurrency(effectivePrice, business.currency)}
                    </span>
                    {renderActionControl(false)}
                  </div>
                </div>
              );
            }

            // Layout 2: Showcase Grid (Family Friendly 2-Col Photo Grid)
            if (layoutStyle === "showcase") {
              return (
                <div
                  key={offering.id}
                  onClick={() => setSelectedOffering(offering)}
                  className={`border overflow-hidden flex flex-col justify-between cursor-pointer active:scale-[0.99] transition-transform ${
                    !offering.available ? "opacity-55" : ""
                  }`}
                  style={{
                    backgroundColor: palette.card,
                    borderColor: palette.border,
                    borderRadius: template.radiusCard,
                  }}
                >
                  {offering.image_url && (
                    <div className="h-28 w-full overflow-hidden" style={{ backgroundColor: palette.secondary }}>
                      <img
                        src={offering.image_url}
                        alt={offering.name}
                        loading="lazy"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}
                  <div className="p-3 space-y-2 flex-1 flex flex-col justify-between">
                    <div>
                      {special && (
                        <span className="font-mono text-[10px] block" style={{ color: palette.accent }}>
                          Special
                        </span>
                      )}
                      <h3
                        className="text-sm leading-snug line-clamp-2"
                        style={{
                          fontFamily: fontPairing.headingFont,
                          fontWeight: fontPairing.headingWeight,
                        }}
                      >
                        {offering.name}
                      </h3>
                    </div>

                    <div className="flex items-center justify-between gap-2 pt-1">
                      <span className="font-mono text-xs font-medium tabular-nums">
                        {formatCurrency(effectivePrice, business.currency)}
                      </span>
                      {renderActionControl(true)}
                    </div>
                  </div>
                </div>
              );
            }

            // Layout 3: Compact (Small Restaurant / Quick Counter List)
            if (layoutStyle === "compact") {
              return (
                <div
                  key={offering.id}
                  onClick={() => setSelectedOffering(offering)}
                  className={`px-3.5 py-2.5 border flex items-center justify-between gap-3 cursor-pointer ${
                    !offering.available ? "opacity-55" : ""
                  }`}
                  style={{
                    backgroundColor: palette.card,
                    borderColor: palette.border,
                    borderRadius: template.radiusCard,
                  }}
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <h3
                        className="text-sm truncate"
                        style={{
                          fontFamily: fontPairing.headingFont,
                          fontWeight: fontPairing.headingWeight,
                        }}
                      >
                        {offering.name}
                      </h3>
                      {special && (
                        <span className="font-mono text-[10px]" style={{ color: palette.accent }}>
                          Special
                        </span>
                      )}
                    </div>
                    <p className="text-xs truncate" style={{ color: palette.mutedForeground }}>
                      {offering.description}
                    </p>
                  </div>

                  <div className="flex items-center gap-2.5 shrink-0">
                    <span className="font-mono text-xs font-medium tabular-nums">
                      {formatCurrency(effectivePrice, business.currency)}
                    </span>
                    {renderActionControl(true)}
                  </div>
                </div>
              );
            }

            // Layout 4: Balanced Cards (Default)
            return (
              <div
                key={offering.id}
                onClick={() => setSelectedOffering(offering)}
                className={`p-3.5 border flex items-center justify-between gap-3 cursor-pointer transition-transform active:scale-[0.99] ${
                  !offering.available ? "opacity-55" : ""
                }`}
                style={{
                  backgroundColor: palette.card,
                  borderColor: palette.border,
                  borderRadius: template.radiusCard,
                }}
              >
                <div className="space-y-1 flex-1 min-w-0 pr-1">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <h3
                      className="text-sm leading-snug"
                      style={{
                        fontFamily: fontPairing.headingFont,
                        fontWeight: fontPairing.headingWeight,
                      }}
                    >
                      {offering.name}
                    </h3>
                    {special && (
                      <span className="font-mono text-[11px]" style={{ color: palette.accent }}>
                        Special
                      </span>
                    )}
                  </div>

                  <p
                    className="text-xs line-clamp-2 leading-relaxed"
                    style={{ color: palette.mutedForeground }}
                  >
                    {offering.description}
                  </p>

                  <div className="flex items-baseline gap-2 pt-1 font-mono tabular-nums">
                    <span className="font-medium text-sm">
                      {formatCurrency(effectivePrice, business.currency)}
                    </span>
                    {offering.compare_at_price && offering.compare_at_price > effectivePrice && (
                      <span
                        className="text-xs line-through"
                        style={{ color: palette.mutedForeground }}
                      >
                        {formatCurrency(offering.compare_at_price, business.currency)}
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex flex-col items-end gap-2 shrink-0">
                  {offering.image_url && (
                    <div
                      className="w-20 h-20 overflow-hidden border"
                      style={{
                        borderColor: palette.border,
                        backgroundColor: palette.secondary,
                        borderRadius: template.radiusControl,
                      }}
                    >
                      <img
                        src={offering.image_url}
                        alt={offering.name}
                        loading="lazy"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}
                  {renderActionControl(false)}
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Offering Detail Sheet */}
      {selectedOffering && (
        <div
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-end justify-center"
          onClick={() => setSelectedOffering(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-t-[20px] border-t p-6 space-y-4 shadow-[0_-8px_32px_rgba(0,0,0,0.2)]"
            style={{
              backgroundColor: palette.card,
              color: palette.foreground,
              borderColor: palette.border,
            }}
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono" style={{ color: palette.mutedForeground }}>
                Offering details
              </span>
              <button
                type="button"
                onClick={() => setSelectedOffering(null)}
                className="p-2 rounded-[8px]"
                style={{ color: palette.mutedForeground }}
                aria-label="Close details"
              >
                <X className="w-4 h-4" strokeWidth={1.5} />
              </button>
            </div>

            {selectedOffering.image_url && (
              <div
                className="h-48 overflow-hidden border"
                style={{
                  borderColor: palette.border,
                  borderRadius: template.radiusCard,
                }}
              >
                <img
                  src={selectedOffering.image_url}
                  alt={selectedOffering.name}
                  className="w-full h-full object-cover"
                />
              </div>
            )}

            <div className="space-y-2">
              <div className="flex items-baseline justify-between gap-3">
                <h3
                  className="text-xl"
                  style={{
                    fontFamily: fontPairing.headingFont,
                    fontWeight: fontPairing.headingWeight,
                  }}
                >
                  {selectedOffering.name}
                </h3>
                <span className="font-mono text-lg font-medium tabular-nums shrink-0">
                  {formatCurrency(selectedOffering.price, business.currency)}
                </span>
              </div>
              <p className="text-sm leading-relaxed" style={{ color: palette.mutedForeground }}>
                {selectedOffering.description}
              </p>
            </div>

            {selectedOffering.available ? (
              <Button
                size="lg"
                onClick={() => {
                  handleAddToCart(selectedOffering);
                  setSelectedOffering(null);
                }}
                className="w-full"
                style={{
                  backgroundColor: palette.accent,
                  color: palette.accentForeground,
                  borderRadius: template.radiusControl,
                }}
              >
                Add to order ({formatCurrency(selectedOffering.price, business.currency)})
              </Button>
            ) : (
              <Button disabled size="lg" className="w-full">
                Currently unavailable
              </Button>
            )}
          </div>
        </div>
      )}

      {/* Floating Cart Bar */}
      {cartCount > 0 && (
        <div className="fixed bottom-0 left-0 right-0 z-40 p-4 flex justify-center pointer-events-none">
          <button
            type="button"
            onClick={() => setCartSheetOpen(true)}
            className="pointer-events-auto w-full max-w-md p-3.5 shadow-[0_8px_24px_rgba(0,0,0,0.25)] flex items-center justify-between active:scale-[0.99] transition-transform"
            style={{
              backgroundColor: palette.accent,
              color: palette.accentForeground,
              borderRadius: template.radiusCard,
            }}
          >
            <div className="flex items-center gap-3 text-left">
              <div className="w-9 h-9 rounded-[8px] bg-black/15 flex items-center justify-center font-mono font-medium text-sm tabular-nums">
                {cartCount}
              </div>
              <div>
                <p className="text-xs opacity-85">{spot.label}</p>
                <p className="font-mono font-medium text-base tabular-nums">
                  {formatCurrency(cartSubtotal, business.currency)}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1 font-medium text-sm">
              <span>Review order</span>
              <ChevronRight className="w-4 h-4" strokeWidth={1.75} />
            </div>
          </button>
        </div>
      )}

      {/* Cart Review Sheet */}
      {cartSheetOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-end justify-center"
          onClick={() => setCartSheetOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-t-[20px] border-t p-6 space-y-4 max-h-[85vh] flex flex-col shadow-[0_-8px_32px_rgba(0,0,0,0.2)]"
            style={{
              backgroundColor: palette.card,
              color: palette.foreground,
              borderColor: palette.border,
            }}
          >
            <div
              className="flex items-center justify-between border-b pb-3"
              style={{ borderColor: palette.border }}
            >
              <div>
                <h3
                  className="text-lg"
                  style={{
                    fontFamily: fontPairing.headingFont,
                    fontWeight: fontPairing.headingWeight,
                  }}
                >
                  Order for {spot.label}
                </h3>
                <p className="text-xs" style={{ color: palette.mutedForeground }}>
                  Dispatches live to staff
                </p>
              </div>
              <button
                type="button"
                onClick={() => setCartSheetOpen(false)}
                className="p-2 rounded-[8px]"
                style={{ color: palette.mutedForeground }}
                aria-label="Close cart"
              >
                <X className="w-4 h-4" strokeWidth={1.5} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto divide-y" style={{ borderColor: palette.border }}>
              {Object.values(cart).map(({ offering, quantity }) => (
                <div
                  key={offering.id}
                  className="py-3 flex items-center justify-between gap-3"
                  style={{ borderColor: palette.border }}
                >
                  <div className="min-w-0">
                    <p className="font-medium text-sm truncate">{offering.name}</p>
                    <p
                      className="font-mono text-xs tabular-nums"
                      style={{ color: palette.mutedForeground }}
                    >
                      {formatCurrency(offering.price)} each
                    </p>
                  </div>
                  <div
                    className="flex items-center gap-1.5 p-1 border shrink-0"
                    style={{
                      backgroundColor: palette.secondary,
                      borderColor: palette.border,
                      borderRadius: template.radiusControl,
                    }}
                  >
                    <button
                      type="button"
                      onClick={() => handleUpdateQuantity(offering.id, -1)}
                      className="w-8 h-8 rounded-[6px] flex items-center justify-center font-medium text-sm"
                      style={{ backgroundColor: palette.card, color: palette.foreground }}
                    >
                      -
                    </button>
                    <span className="font-mono text-xs font-medium px-1.5 tabular-nums">
                      {quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleUpdateQuantity(offering.id, 1)}
                      className="w-8 h-8 rounded-[6px] flex items-center justify-center font-medium text-sm"
                      style={{ backgroundColor: palette.card, color: palette.foreground }}
                    >
                      +
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="space-y-3 pt-3 border-t" style={{ borderColor: palette.border }}>
              <Input
                placeholder="Order notes"
                value={itemNote}
                onChange={(e) => setItemNote(e.target.value)}
                style={{
                  backgroundColor: palette.secondary,
                  borderColor: palette.border,
                  color: palette.foreground,
                }}
              />

              <div className="flex items-center justify-between font-medium text-base">
                <span>Subtotal</span>
                <span className="font-mono tabular-nums">
                  {formatCurrency(cartSubtotal, business.currency)}
                </span>
              </div>

              <Button
                size="lg"
                disabled={isSubmitting}
                onClick={handleSendOrder}
                className="w-full"
                style={{
                  backgroundColor: palette.accent,
                  color: palette.accentForeground,
                  borderRadius: template.radiusControl,
                }}
              >
                {isSubmitting ? "Sending order" : `Send order (${cartCount})`}
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function CustomerSpotPage({ params }: { params: Promise<{ businessSlug: string }> }) {
  const { businessSlug } = use(params);
  return (
    <Suspense fallback={<div className="p-8 text-center text-sm text-muted-foreground">Loading menu</div>}>
      <CustomerSpotViewContent businessSlug={businessSlug} />
    </Suspense>
  );
}
