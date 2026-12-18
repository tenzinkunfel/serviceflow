"use client";

import { useState } from "react";
import { Tag, Check, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { store } from "@/lib/store";
import { formatCurrency } from "@/lib/utils";

export default function SpecialsAndOffersPage() {
  const offerings = store.getOfferings();
  const [specials, setSpecials] = useState(store.getSpecials());
  const [offers] = useState(store.getOffers());

  const [selectedOfferingId, setSelectedOfferingId] = useState(offerings[0]?.id || "");
  const [badgeText, setBadgeText] = useState("Today's pick");
  const [specialPrice, setSpecialPrice] = useState("");
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 3000);
  };

  const handleAddSpecial = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedOfferingId) return;
    store.setSpecial(selectedOfferingId, badgeText, specialPrice ? parseFloat(specialPrice) : undefined);
    setSpecials(store.getSpecials());
    showToast("Special updated on guest menus");
  };

  return (
    <div className="max-w-[1440px] mx-auto p-6 lg:p-8 space-y-6">
      {toastMsg && (
        <div className="fixed top-4 right-4 z-50 bg-foreground text-primary-foreground px-4 py-2.5 rounded-[10px] shadow-[0_8px_24px_rgba(28,25,23,0.16)] text-xs font-medium flex items-center gap-2">
          <Check className="w-4 h-4 text-emerald-400" strokeWidth={1.75} />
          <span>{toastMsg}</span>
        </div>
      )}

      <div className="pb-6 border-b border-border space-y-1">
        <h1 className="text-2xl sm:text-3xl font-medium tracking-[-0.02em] text-foreground">
          Specials & active offers
        </h1>
        <p className="text-sm text-muted-foreground">
          Highlight daily picks and scheduled promotions synced straight to customer QR pages
        </p>
      </div>

      <div className="grid lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-6 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-base font-medium">Today&apos;s specials</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <form
                onSubmit={handleAddSpecial}
                className="p-4 rounded-[12px] bg-secondary/50 border border-border space-y-3"
              >
                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-foreground">Select offering</label>
                  <select
                    value={selectedOfferingId}
                    onChange={(e) => setSelectedOfferingId(e.target.value)}
                    className="w-full h-10 rounded-[8px] border border-input bg-card px-3 text-sm text-foreground"
                  >
                    {offerings.map((o) => (
                      <option key={o.id} value={o.id}>
                        {o.name} ({formatCurrency(o.price)})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-foreground">Badge label</label>
                    <Input
                      value={badgeText}
                      onChange={(e) => setBadgeText(e.target.value)}
                      placeholder="Daily pick"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-foreground">Special price (₹)</label>
                    <Input
                      type="number"
                      value={specialPrice}
                      onChange={(e) => setSpecialPrice(e.target.value)}
                      placeholder="Optional"
                    />
                  </div>
                </div>

                <Button type="submit" size="sm" className="w-full">
                  Set as today&apos;s special
                </Button>
              </form>

              <div className="space-y-2 pt-2">
                <p className="text-xs text-muted-foreground">Active specials</p>
                {specials.map((s) => {
                  const off = offerings.find((o) => o.id === s.offering_id);
                  if (!off) return null;
                  return (
                    <div
                      key={s.id}
                      className="p-3.5 rounded-[10px] border border-border bg-card flex items-center justify-between gap-3"
                    >
                      <div className="space-y-0.5 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="font-medium text-sm text-foreground">{off.name}</span>
                          <Badge variant="brand">{s.badge_text}</Badge>
                        </div>
                        <div className="flex items-center gap-2 text-xs font-mono tabular-nums">
                          {s.special_price ? (
                            <>
                              <span className="font-medium text-brand">
                                {formatCurrency(s.special_price)}
                              </span>
                              <span className="line-through text-muted-foreground">
                                {formatCurrency(off.price)}
                              </span>
                            </>
                          ) : (
                            <span className="font-medium text-foreground">
                              {formatCurrency(off.price)}
                            </span>
                          )}
                        </div>
                      </div>

                      <Badge variant="success">Active</Badge>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-6 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-base font-medium flex items-center gap-2">
                <Tag className="w-4 h-4 text-muted-foreground" strokeWidth={1.5} />
                <span>Promotional deals & combos</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {offers.map((offer) => (
                <div
                  key={offer.id}
                  className="p-4 rounded-[10px] border border-border bg-card space-y-2"
                >
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="font-medium text-sm text-foreground">{offer.title}</h2>
                    <Badge variant="secondary" className="font-mono">
                      {offer.discount_type === "flat"
                        ? `-₹${offer.discount_value}`
                        : `-${offer.discount_value}%`}
                    </Badge>
                  </div>
                  <p className="text-xs text-muted-foreground">{offer.description}</p>
                  <div className="flex items-center gap-4 text-xs text-muted-foreground pt-2 border-t border-border font-mono tabular-nums">
                    <span>Min {formatCurrency(offer.min_order_amount)}</span>
                    {offer.schedule?.start_time && (
                      <span className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" strokeWidth={1.5} />
                        {offer.schedule.start_time}–{offer.schedule.end_time}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
