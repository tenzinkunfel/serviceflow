"use client";

import { useState } from "react";
import Link from "next/link";
import { Check, ExternalLink, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { store } from "@/lib/store";
import {
  THEME_TEMPLATES,
  FONT_PAIRINGS,
  LAYOUT_STYLES,
  CURATED_ACCENT_COLORS,
  ThemeTemplateId,
  FontPairingId,
  LayoutStyleId,
  resolveBusinessTheme,
} from "@/config/themes";

export function DesignStudio() {
  const initialBiz = store.getBusiness();

  const [themeTemplate, setThemeTemplate] = useState<ThemeTemplateId>(
    (initialBiz.theme_template as ThemeTemplateId) || "warm-bistro"
  );
  const [fontPairing, setFontPairing] = useState<FontPairingId>(
    (initialBiz.font_pairing as FontPairingId) || THEME_TEMPLATES[themeTemplate].defaultFontPairing
  );
  const [layoutStyle, setLayoutStyle] = useState<LayoutStyleId>(
    (initialBiz.layout_style as LayoutStyleId) || THEME_TEMPLATES[themeTemplate].defaultLayout
  );
  const [brandColor, setBrandColor] = useState<string>(
    initialBiz.brand_color || THEME_TEMPLATES[themeTemplate].palette.accent
  );
  const [customBg, setCustomBg] = useState<string>(initialBiz.custom_bg_color || "");
  const [customCard, setCustomCard] = useState<string>(initialBiz.custom_card_color || "");
  const [customText, setCustomText] = useState<string>(initialBiz.custom_text_color || "");
  const [savedNotice, setSavedNotice] = useState(false);

  const persistDesign = (overrides?: {
    theme_template?: ThemeTemplateId;
    font_pairing?: FontPairingId;
    layout_style?: LayoutStyleId;
    brand_color?: string;
    custom_bg_color?: string;
    custom_card_color?: string;
    custom_text_color?: string;
  }) => {
    store.updateBusiness({
      theme_template: overrides?.theme_template ?? themeTemplate,
      font_pairing: overrides?.font_pairing ?? fontPairing,
      layout_style: overrides?.layout_style ?? layoutStyle,
      brand_color: overrides?.brand_color ?? brandColor,
      custom_bg_color: overrides?.custom_bg_color !== undefined ? overrides.custom_bg_color || undefined : customBg || undefined,
      custom_card_color: overrides?.custom_card_color !== undefined ? overrides.custom_card_color || undefined : customCard || undefined,
      custom_text_color: overrides?.custom_text_color !== undefined ? overrides.custom_text_color || undefined : customText || undefined,
    });
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 1800);
  };

  const handleSelectTemplate = (id: ThemeTemplateId) => {
    const tpl = THEME_TEMPLATES[id];
    setThemeTemplate(id);
    setFontPairing(tpl.defaultFontPairing);
    setLayoutStyle(tpl.defaultLayout);
    setBrandColor(tpl.palette.accent);
    setCustomBg("");
    setCustomCard("");
    setCustomText("");
    persistDesign({
      theme_template: id,
      font_pairing: tpl.defaultFontPairing,
      layout_style: tpl.defaultLayout,
      brand_color: tpl.palette.accent,
      custom_bg_color: "",
      custom_card_color: "",
      custom_text_color: "",
    });
  };

  const resolved = resolveBusinessTheme({
    theme_template: themeTemplate,
    font_pairing: fontPairing,
    layout_style: layoutStyle,
    brand_color: brandColor,
    custom_bg_color: customBg || undefined,
    custom_card_color: customCard || undefined,
    custom_text_color: customText || undefined,
  });

  const sampleItems = [
    {
      name: "Spanish Vanilla Latte",
      desc: "Double ristretto with condensed oat milk",
      price: "₹240",
      img: "https://images.unsplash.com/photo-1541167760496-1628856ab772?w=300&h=300&fit=crop",
    },
    {
      name: "Truffle Wild Mushroom Toast",
      desc: "Artisan sourdough, poached eggs, thyme",
      price: "₹360",
      img: "https://images.unsplash.com/photo-1525351484163-7529414344d8?w=300&h=300&fit=crop",
    },
    {
      name: "Single-Origin Cold Brew",
      desc: "16-hour steeped Ethiopian Yirgacheffe",
      price: "₹210",
      img: "https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?w=300&h=300&fit=crop",
    },
  ];

  return (
    <div className="grid lg:grid-cols-12 gap-8 items-start">
      {/* Left Controls */}
      <div className="lg:col-span-7 space-y-6">
        {/* 1. Template Presets */}
        <Card>
          <CardHeader className="pb-4">
            <div className="flex items-center justify-between gap-2">
              <div>
                <CardTitle className="text-base font-medium">Venue style template</CardTitle>
                <CardDescription>
                  Switch surface mood, typography, and menu layout for your type of guest
                </CardDescription>
              </div>
              {savedNotice && (
                <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-700 dark:text-emerald-400 shrink-0">
                  <Check className="w-3.5 h-3.5" strokeWidth={1.75} /> Saved
                </span>
              )}
            </div>
          </CardHeader>
          <CardContent className="grid sm:grid-cols-2 gap-3">
            {Object.values(THEME_TEMPLATES).map((tpl) => {
              const isSelected = themeTemplate === tpl.id;
              return (
                <button
                  type="button"
                  key={tpl.id}
                  onClick={() => handleSelectTemplate(tpl.id)}
                  className={`text-left p-4 rounded-[12px] border transition-colors space-y-2.5 ${
                    isSelected
                      ? "border-foreground ring-1 ring-foreground bg-secondary/40"
                      : "border-border bg-card hover:border-foreground/30"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-medium text-sm text-foreground">{tpl.name}</span>
                    {/* Palette Swatch Strip */}
                    <div className="flex items-center gap-1 shrink-0">
                      <span
                        className="w-3.5 h-3.5 rounded-full border border-black/15"
                        style={{ backgroundColor: tpl.palette.background }}
                      />
                      <span
                        className="w-3.5 h-3.5 rounded-full border border-black/15"
                        style={{ backgroundColor: tpl.palette.foreground }}
                      />
                      <span
                        className="w-3.5 h-3.5 rounded-full border border-black/15"
                        style={{ backgroundColor: tpl.palette.accent }}
                      />
                    </div>
                  </div>
                  <p className="font-mono text-[11px] text-muted-foreground">{tpl.categoryLabel}</p>
                  <p className="text-xs text-muted-foreground leading-relaxed">{tpl.description}</p>
                </button>
              );
            })}
          </CardContent>
        </Card>

        {/* 2. Layout Style */}
        <Card>
          <CardHeader className="pb-4">
            <CardTitle className="text-base font-medium">Catalog layout</CardTitle>
            <CardDescription>Choose how offerings and prices appear on mobile</CardDescription>
          </CardHeader>
          <CardContent className="grid sm:grid-cols-2 gap-3">
            {LAYOUT_STYLES.map((layout) => {
              const active = layoutStyle === layout.id;
              return (
                <button
                  type="button"
                  key={layout.id}
                  onClick={() => {
                    setLayoutStyle(layout.id);
                    persistDesign({ layout_style: layout.id });
                  }}
                  className={`text-left p-3.5 rounded-[10px] border transition-colors space-y-1 ${
                    active
                      ? "border-foreground ring-1 ring-foreground bg-secondary/40"
                      : "border-border bg-card hover:border-foreground/30"
                  }`}
                >
                  <span className="text-sm font-medium text-foreground block">{layout.label}</span>
                  <span className="text-xs text-muted-foreground block leading-relaxed">
                    {layout.description}
                  </span>
                </button>
              );
            })}
          </CardContent>
        </Card>

        {/* 3. Font Pairing */}
        <Card>
          <CardHeader className="pb-4">
            <CardTitle className="text-base font-medium">Typography</CardTitle>
            <CardDescription>Heading and menu body font pairing</CardDescription>
          </CardHeader>
          <CardContent className="grid sm:grid-cols-2 gap-3">
            {Object.values(FONT_PAIRINGS).map((font) => {
              const active = fontPairing === font.id;
              return (
                <button
                  type="button"
                  key={font.id}
                  onClick={() => {
                    setFontPairing(font.id);
                    persistDesign({ font_pairing: font.id });
                  }}
                  className={`text-left p-3.5 rounded-[10px] border transition-colors space-y-1 ${
                    active
                      ? "border-foreground ring-1 ring-foreground bg-secondary/40"
                      : "border-border bg-card hover:border-foreground/30"
                  }`}
                >
                  <span
                    className="text-base text-foreground block"
                    style={{ fontFamily: font.headingFont, fontWeight: font.headingWeight }}
                  >
                    {font.label}
                  </span>
                  <span className="text-xs text-muted-foreground block">{font.description}</span>
                </button>
              );
            })}
          </CardContent>
        </Card>

        {/* 4. Color Customization */}
        <Card>
          <CardHeader className="pb-4">
            <div className="flex items-center justify-between gap-2">
              <div>
                <CardTitle className="text-base font-medium">Colors & surface override</CardTitle>
                <CardDescription>
                  Keep template defaults or tune accent, page, and card colors
                </CardDescription>
              </div>
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => handleSelectTemplate(themeTemplate)}
                className="gap-1.5 text-xs text-muted-foreground"
              >
                <RotateCcw className="w-3.5 h-3.5" strokeWidth={1.5} />
                Reset
              </Button>
            </div>
          </CardHeader>
          <CardContent className="space-y-5">
            <div className="space-y-2">
              <label className="text-xs font-medium text-muted-foreground block">
                Accent color (buttons & active tags)
              </label>
              <div className="flex flex-wrap items-center gap-2">
                {CURATED_ACCENT_COLORS.map((swatch) => (
                  <button
                    type="button"
                    key={swatch.hex}
                    onClick={() => {
                      setBrandColor(swatch.hex);
                      persistDesign({ brand_color: swatch.hex });
                    }}
                    title={swatch.label}
                    className={`w-8 h-8 rounded-[8px] border transition-transform ${
                      brandColor.toLowerCase() === swatch.hex.toLowerCase()
                        ? "ring-2 ring-foreground ring-offset-2 scale-105"
                        : "border-black/15"
                    }`}
                    style={{ backgroundColor: swatch.hex }}
                  />
                ))}
                <div className="flex items-center gap-2 ml-2">
                  <input
                    type="color"
                    value={brandColor}
                    onChange={(e) => {
                      setBrandColor(e.target.value);
                      persistDesign({ brand_color: e.target.value });
                    }}
                    className="w-9 h-8 rounded-[6px] border border-input bg-card cursor-pointer p-0.5"
                    aria-label="Custom accent color"
                  />
                  <span className="font-mono text-xs text-muted-foreground uppercase tabular-nums">
                    {brandColor}
                  </span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3 pt-2 border-t border-border">
              <div className="space-y-1.5">
                <label className="text-xs text-muted-foreground block">Page background</label>
                <div className="flex items-center gap-2">
                  <input
                    type="color"
                    value={customBg || resolved.palette.background}
                    onChange={(e) => {
                      setCustomBg(e.target.value);
                      persistDesign({ custom_bg_color: e.target.value });
                    }}
                    className="w-8 h-8 rounded-[6px] border border-input bg-card cursor-pointer p-0.5"
                  />
                  <span className="font-mono text-[11px] text-muted-foreground truncate">
                    {customBg || resolved.palette.background}
                  </span>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs text-muted-foreground block">Card surface</label>
                <div className="flex items-center gap-2">
                  <input
                    type="color"
                    value={customCard || resolved.palette.card}
                    onChange={(e) => {
                      setCustomCard(e.target.value);
                      persistDesign({ custom_card_color: e.target.value });
                    }}
                    className="w-8 h-8 rounded-[6px] border border-input bg-card cursor-pointer p-0.5"
                  />
                  <span className="font-mono text-[11px] text-muted-foreground truncate">
                    {customCard || resolved.palette.card}
                  </span>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs text-muted-foreground block">Primary text</label>
                <div className="flex items-center gap-2">
                  <input
                    type="color"
                    value={customText || resolved.palette.foreground}
                    onChange={(e) => {
                      setCustomText(e.target.value);
                      persistDesign({ custom_text_color: e.target.value });
                    }}
                    className="w-8 h-8 rounded-[6px] border border-input bg-card cursor-pointer p-0.5"
                  />
                  <span className="font-mono text-[11px] text-muted-foreground truncate">
                    {customText || resolved.palette.foreground}
                  </span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Right Sticky Mobile Preview */}
      <div className="lg:col-span-5 lg:sticky lg:top-8 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-foreground">Live guest preview</p>
            <p className="text-xs text-muted-foreground">
              {resolved.template.name} · {LAYOUT_STYLES.find((l) => l.id === layoutStyle)?.label}
            </p>
          </div>
          <Link
            href={`/s/${initialBiz.slug}?spot=12`}
            target="_blank"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-foreground hover:underline underline-offset-4"
          >
            Open live page <ExternalLink className="w-3.5 h-3.5" strokeWidth={1.5} />
          </Link>
        </div>

        {/* Simulated Mobile Device Frame */}
        <div className="rounded-[24px] bg-secondary p-3 border border-border max-w-[380px]">
          <div
            className="rounded-[16px] overflow-hidden border"
            style={{
              backgroundColor: resolved.palette.background,
              color: resolved.palette.foreground,
              borderColor: resolved.palette.border,
              fontFamily: resolved.fontPairing.bodyFont,
            }}
          >
            {/* Top Accent Stripe */}
            <div className="h-[3px] w-full" style={{ backgroundColor: resolved.palette.accent }} />

            {/* Preview Header */}
            <div
              className="p-4 border-b flex items-center justify-between"
              style={{
                backgroundColor: resolved.palette.card,
                borderColor: resolved.palette.border,
              }}
            >
              <div>
                <h3
                  className="text-lg leading-tight"
                  style={{
                    fontFamily: resolved.fontPairing.headingFont,
                    fontWeight: resolved.fontPairing.headingWeight,
                  }}
                >
                  {initialBiz.name}
                </h3>
                <p className="text-xs mt-0.5" style={{ color: resolved.palette.mutedForeground }}>
                  {resolved.template.categoryLabel}
                </p>
              </div>
              <span
                className="px-2.5 py-1 text-xs font-mono"
                style={{
                  backgroundColor: resolved.palette.foreground,
                  color: resolved.palette.background,
                  borderRadius: resolved.template.radiusControl,
                }}
              >
                Spot 12
              </span>
            </div>

            {/* Category Bar Preview */}
            <div
              className="px-4 py-2.5 border-b flex gap-2 overflow-hidden"
              style={{
                backgroundColor: resolved.palette.card,
                borderColor: resolved.palette.border,
              }}
            >
              <span
                className="px-3 py-1 text-xs font-medium"
                style={{
                  backgroundColor: resolved.palette.foreground,
                  color: resolved.palette.background,
                  borderRadius: resolved.template.radiusControl,
                }}
              >
                All
              </span>
              <span
                className="px-3 py-1 text-xs"
                style={{
                  backgroundColor: resolved.palette.secondary,
                  color: resolved.palette.mutedForeground,
                  borderRadius: resolved.template.radiusControl,
                }}
              >
                Signature
              </span>
              <span
                className="px-3 py-1 text-xs"
                style={{
                  backgroundColor: resolved.palette.secondary,
                  color: resolved.palette.mutedForeground,
                  borderRadius: resolved.template.radiusControl,
                }}
              >
                Specials
              </span>
            </div>

            {/* Layout-Specific Offerings Preview */}
            <div
              className={`p-3 ${
                layoutStyle === "showcase" ? "grid grid-cols-2 gap-2.5" : "space-y-2.5"
              }`}
            >
              {sampleItems.slice(0, layoutStyle === "showcase" ? 2 : 3).map((item) => {
                if (layoutStyle === "editorial") {
                  return (
                    <div
                      key={item.name}
                      className="py-3 px-2 border-b last:border-b-0 flex items-start justify-between gap-3"
                      style={{ borderColor: resolved.palette.border }}
                    >
                      <div className="space-y-1">
                        <h4
                          className="text-base leading-snug"
                          style={{
                            fontFamily: resolved.fontPairing.headingFont,
                            fontWeight: resolved.fontPairing.headingWeight,
                          }}
                        >
                          {item.name}
                        </h4>
                        <p className="text-xs" style={{ color: resolved.palette.mutedForeground }}>
                          {item.desc}
                        </p>
                      </div>
                      <div className="flex flex-col items-end gap-1.5 shrink-0">
                        <span className="font-mono text-xs tabular-nums">{item.price}</span>
                        <span
                          className="px-2.5 py-1 text-[11px] font-medium"
                          style={{
                            backgroundColor: resolved.palette.accent,
                            color: resolved.palette.accentForeground,
                            borderRadius: resolved.template.radiusControl,
                          }}
                        >
                          + Add
                        </span>
                      </div>
                    </div>
                  );
                }

                if (layoutStyle === "showcase") {
                  return (
                    <div
                      key={item.name}
                      className="border overflow-hidden flex flex-col justify-between"
                      style={{
                        backgroundColor: resolved.palette.card,
                        borderColor: resolved.palette.border,
                        borderRadius: resolved.template.radiusCard,
                      }}
                    >
                      <img src={item.img} alt={item.name} className="w-full h-24 object-cover" />
                      <div className="p-2.5 space-y-2">
                        <h4
                          className="text-xs font-medium leading-snug line-clamp-1"
                          style={{
                            fontFamily: resolved.fontPairing.headingFont,
                            fontWeight: resolved.fontPairing.headingWeight,
                          }}
                        >
                          {item.name}
                        </h4>
                        <div className="flex items-center justify-between">
                          <span className="font-mono text-xs tabular-nums">{item.price}</span>
                          <span
                            className="px-2 py-0.5 text-[11px] font-medium"
                            style={{
                              backgroundColor: resolved.palette.accent,
                              color: resolved.palette.accentForeground,
                              borderRadius: resolved.template.radiusControl,
                            }}
                          >
                            + Add
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                }

                if (layoutStyle === "compact") {
                  return (
                    <div
                      key={item.name}
                      className="px-3 py-2.5 border flex items-center justify-between gap-2"
                      style={{
                        backgroundColor: resolved.palette.card,
                        borderColor: resolved.palette.border,
                        borderRadius: resolved.template.radiusCard,
                      }}
                    >
                      <div className="min-w-0">
                        <h4
                          className="text-xs font-medium truncate"
                          style={{
                            fontFamily: resolved.fontPairing.headingFont,
                            fontWeight: resolved.fontPairing.headingWeight,
                          }}
                        >
                          {item.name}
                        </h4>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <span className="font-mono text-xs tabular-nums">{item.price}</span>
                        <span
                          className="px-2 py-1 text-[11px] font-medium"
                          style={{
                            backgroundColor: resolved.palette.accent,
                            color: resolved.palette.accentForeground,
                            borderRadius: resolved.template.radiusControl,
                          }}
                        >
                          +
                        </span>
                      </div>
                    </div>
                  );
                }

                return (
                  <div
                    key={item.name}
                    className="p-3 border flex items-center justify-between gap-3"
                    style={{
                      backgroundColor: resolved.palette.card,
                      borderColor: resolved.palette.border,
                      borderRadius: resolved.template.radiusCard,
                    }}
                  >
                    <div className="space-y-1 min-w-0">
                      <h4
                        className="text-sm leading-snug"
                        style={{
                          fontFamily: resolved.fontPairing.headingFont,
                          fontWeight: resolved.fontPairing.headingWeight,
                        }}
                      >
                        {item.name}
                      </h4>
                      <p className="text-xs line-clamp-1" style={{ color: resolved.palette.mutedForeground }}>
                        {item.desc}
                      </p>
                      <span className="font-mono text-xs tabular-nums block pt-0.5">{item.price}</span>
                    </div>
                    <div className="flex flex-col items-end gap-1.5 shrink-0">
                      <img
                        src={item.img}
                        alt={item.name}
                        className="w-14 h-14 object-cover"
                        style={{ borderRadius: resolved.template.radiusControl }}
                      />
                      <span
                        className="px-2.5 py-1 text-[11px] font-medium"
                        style={{
                          backgroundColor: resolved.palette.accent,
                          color: resolved.palette.accentForeground,
                          borderRadius: resolved.template.radiusControl,
                        }}
                      >
                        + Add
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
