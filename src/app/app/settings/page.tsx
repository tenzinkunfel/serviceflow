"use client";

import { useState } from "react";
import Link from "next/link";
import { Save, Check, Percent, AlertCircle, Palette, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { store } from "@/lib/store";
import { BusinessType } from "@/config/business-types";
import { THEME_TEMPLATES, ThemeTemplateId } from "@/config/themes";

export default function SettingsPage() {
  const business = store.getBusiness();

  const [name, setName] = useState(business.name);
  const [type, setType] = useState<BusinessType>(business.type);
  const [themeTemplate, setThemeTemplate] = useState<ThemeTemplateId>(
    (business.theme_template as ThemeTemplateId) || "warm-bistro"
  );
  const [brandColor, setBrandColor] = useState(business.brand_color || "#B04520");
  const [currency, setCurrency] = useState(business.currency);

  const [taxName, setTaxName] = useState(business.tax_name || "GST");
  const [taxRate, setTaxRate] = useState(business.tax_rate.toString());
  const [taxInclusive, setTaxInclusive] = useState(business.tax_is_inclusive);
  const [taxNote, setTaxNote] = useState(
    business.tax_disclaimer_note || "Please confirm legal invoicing requirements with your accountant."
  );

  const [saved, setSaved] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const tpl = THEME_TEMPLATES[themeTemplate];
    store.updateBusiness({
      name,
      type,
      theme_template: themeTemplate,
      font_pairing: tpl.defaultFontPairing,
      layout_style: tpl.defaultLayout,
      brand_color: brandColor,
      currency,
      tax_name: taxName,
      tax_rate: parseFloat(taxRate) || 0,
      tax_is_inclusive: taxInclusive,
      tax_disclaimer_note: taxNote,
    });
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div className="max-w-4xl mx-auto p-6 lg:p-8 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-border">
        <div className="space-y-1">
          <h1 className="text-2xl sm:text-3xl font-medium tracking-[-0.02em] text-foreground">
            Settings & tax
          </h1>
          <p className="text-sm text-muted-foreground">
            Configure venue profile, active design template, and tax rules
          </p>
        </div>

        <Link href="/app/design">
          <Button variant="outline" size="sm" className="gap-2">
            <Palette className="w-4 h-4 text-muted-foreground" strokeWidth={1.5} />
            Open full design studio
            <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} />
          </Button>
        </Link>
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-base font-medium">Business identity & theme</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">Business name</label>
                <Input required value={name} onChange={(e) => setName(e.target.value)} />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">Industry type</label>
                <select
                  value={type}
                  onChange={(e) => setType(e.target.value as BusinessType)}
                  className="w-full h-10 rounded-[8px] border border-input bg-card px-3 text-base"
                >
                  <option value="restaurant">Restaurant / Cafe / Bar</option>
                  <option value="salon">Salon / Spa / Grooming</option>
                  <option value="hotel">Hotel / Resort / Banquet</option>
                  <option value="clinic">Clinic / Diagnostics / Healthcare</option>
                  <option value="other">General Service / Repair Bay</option>
                </select>
              </div>
            </div>

            <div className="grid sm:grid-cols-3 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">Guest page template</label>
                <select
                  value={themeTemplate}
                  onChange={(e) => {
                    const nextId = e.target.value as ThemeTemplateId;
                    setThemeTemplate(nextId);
                    setBrandColor(THEME_TEMPLATES[nextId].palette.accent);
                  }}
                  className="w-full h-10 rounded-[8px] border border-input bg-card px-3 text-base"
                >
                  {Object.values(THEME_TEMPLATES).map((tpl) => (
                    <option key={tpl.id} value={tpl.id}>
                      {tpl.name} ({tpl.categoryLabel})
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">Accent color</label>
                <div className="flex items-center gap-3">
                  <input
                    type="color"
                    value={brandColor}
                    onChange={(e) => setBrandColor(e.target.value)}
                    className="w-11 h-10 rounded-[8px] cursor-pointer border border-input bg-card p-1"
                  />
                  <span className="text-xs font-mono uppercase text-muted-foreground tabular-nums">
                    {brandColor}
                  </span>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">Currency</label>
                <select
                  value={currency}
                  onChange={(e) => setCurrency(e.target.value)}
                  className="w-full h-10 rounded-[8px] border border-input bg-card px-3 text-base"
                >
                  <option value="INR">INR (₹)</option>
                  <option value="USD">USD ($)</option>
                  <option value="EUR">EUR (€)</option>
                  <option value="GBP">GBP (£)</option>
                  <option value="AED">AED (د.إ)</option>
                </select>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base font-medium flex items-center gap-2">
              <Percent className="w-4 h-4 text-muted-foreground" strokeWidth={1.5} />
              <span>Tax & invoicing rules</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">Tax label</label>
                <Input
                  required
                  value={taxName}
                  onChange={(e) => setTaxName(e.target.value)}
                  placeholder="GST, VAT, Sales Tax"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">Tax rate (%)</label>
                <Input
                  type="number"
                  step="0.1"
                  required
                  value={taxRate}
                  onChange={(e) => setTaxRate(e.target.value)}
                />
              </div>
            </div>

            <label className="p-3.5 rounded-[10px] border border-border bg-secondary/50 flex items-center justify-between cursor-pointer">
              <div>
                <span className="text-sm font-medium text-foreground block">
                  Inclusive catalog pricing
                </span>
                <span className="text-xs text-muted-foreground">
                  If checked, displayed offering prices already include {taxName}
                </span>
              </div>
              <input
                type="checkbox"
                checked={taxInclusive}
                onChange={(e) => setTaxInclusive(e.target.checked)}
                className="w-5 h-5 accent-brand rounded cursor-pointer"
              />
            </label>

            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">Receipt disclaimer note</label>
              <Input
                value={taxNote}
                onChange={(e) => setTaxNote(e.target.value)}
                placeholder="Printed at the bottom of bills"
              />
              <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                <AlertCircle className="w-3.5 h-3.5 shrink-0" strokeWidth={1.5} />
                <span>Tax rules differ by jurisdiction. Please confirm legal invoicing requirements with your accountant</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="flex justify-end">
          <Button type="submit" size="lg" className="gap-2">
            {saved ? (
              <>
                <Check className="w-4 h-4" strokeWidth={1.75} /> Settings saved
              </>
            ) : (
              <>
                <Save className="w-4 h-4" strokeWidth={1.5} /> Save configuration
              </>
            )}
          </Button>
        </div>
      </form>
    </div>
  );
}
