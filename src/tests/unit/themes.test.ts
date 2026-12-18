import { describe, it, expect } from "vitest";
import {
  THEME_TEMPLATES,
  FONT_PAIRINGS,
  resolveBusinessTheme,
} from "@/config/themes";
import { store } from "@/lib/store";

describe("Venue Design Templates & Theme Resolution", () => {
  it("provides distinct templates for luxury, family, small spot, salon, hotel, and clinic", () => {
    expect(THEME_TEMPLATES["luxury-fine-dining"].isDark).toBe(true);
    expect(THEME_TEMPLATES["luxury-fine-dining"].defaultLayout).toBe("editorial");
    expect(THEME_TEMPLATES["luxury-fine-dining"].defaultFontPairing).toBe("luxury-display");

    expect(THEME_TEMPLATES["family-friendly"].isDark).toBe(false);
    expect(THEME_TEMPLATES["family-friendly"].defaultLayout).toBe("showcase");
    expect(THEME_TEMPLATES["family-friendly"].defaultFontPairing).toBe("friendly-rounded");

    expect(THEME_TEMPLATES["small-shop-express"].defaultLayout).toBe("compact");
    expect(THEME_TEMPLATES["small-shop-express"].defaultFontPairing).toBe("mono-counter");

    expect(THEME_TEMPLATES["salon-wellness"].palette.accent).toBe("#3B624E");
    expect(THEME_TEMPLATES["hotel-concierge"].isDark).toBe(true);
    expect(THEME_TEMPLATES["clinic-studio"].defaultLayout).toBe("compact");
  });

  it("resolves theme overrides cleanly from query param or business customization", () => {
    const luxury = resolveBusinessTheme({ brand_color: "#000000" }, "luxury-fine-dining");
    expect(luxury.template.id).toBe("luxury-fine-dining");
    expect(luxury.palette.accent).toBe("#C5A059");
    expect(luxury.fontPairing.id).toBe("luxury-display");
    expect(luxury.layoutStyle).toBe("editorial");

    const custom = resolveBusinessTheme({
      theme_template: "family-friendly",
      font_pairing: "editorial-serif",
      layout_style: "compact",
      brand_color: "#285E46",
      custom_bg_color: "#F0F7F4",
    });
    expect(custom.template.id).toBe("family-friendly");
    expect(custom.fontPairing).toEqual(FONT_PAIRINGS["editorial-serif"]);
    expect(custom.layoutStyle).toBe("compact");
    expect(custom.palette.accent).toBe("#285E46");
    expect(custom.palette.background).toBe("#F0F7F4");
  });

  it("computes high-contrast foreground text automatically for bright vs dark accent colors", () => {
    const brightAccent = resolveBusinessTheme({ brand_color: "#FACC15" });
    expect(brightAccent.palette.accentForeground).toBe("#141311");

    const darkAccent = resolveBusinessTheme({ brand_color: "#1F1B16" });
    expect(darkAccent.palette.accentForeground).toBe("#FFFFFF");
  });

  it("persists updated design template, font pairing, layout, and colors on the store business", () => {
    const original = { ...store.getBusiness() };

    const updated = store.updateBusiness({
      theme_template: "luxury-fine-dining",
      font_pairing: "luxury-display",
      layout_style: "editorial",
      brand_color: "#C5A059",
    });

    expect(updated.theme_template).toBe("luxury-fine-dining");
    expect(updated.font_pairing).toBe("luxury-display");
    expect(updated.layout_style).toBe("editorial");
    expect(updated.brand_color).toBe("#C5A059");

    // Restore baseline for other tests
    store.updateBusiness(original);
  });
});
