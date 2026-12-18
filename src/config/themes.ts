import type { Business } from "@/types/database.types";

export type ThemeTemplateId =
  | "warm-bistro"
  | "luxury-fine-dining"
  | "family-friendly"
  | "small-shop-express"
  | "salon-wellness"
  | "hotel-concierge"
  | "clinic-studio";

export type FontPairingId =
  | "editorial-serif"
  | "clean-sans"
  | "friendly-rounded"
  | "luxury-display"
  | "mono-counter";

export type LayoutStyleId = "cards" | "editorial" | "showcase" | "compact";

export interface ThemePalette {
  background: string;
  card: string;
  secondary: string;
  foreground: string;
  mutedForeground: string;
  border: string;
  accent: string;
  accentForeground: string;
}

export interface ThemeTemplate {
  id: ThemeTemplateId;
  name: string;
  categoryLabel: string;
  description: string;
  isDark: boolean;
  defaultFontPairing: FontPairingId;
  defaultLayout: LayoutStyleId;
  palette: ThemePalette;
  radiusCard: string;
  radiusControl: string;
}

export const FONT_PAIRINGS: Record<
  FontPairingId,
  {
    id: FontPairingId;
    label: string;
    description: string;
    headingFont: string;
    bodyFont: string;
    headingWeight: string;
    headingItalic?: boolean;
  }
> = {
  "editorial-serif": {
    id: "editorial-serif",
    label: "Instrument Serif + Sans",
    description: "Editorial serif headings paired with clean sans body",
    headingFont: "var(--font-serif), Georgia, serif",
    bodyFont: "var(--font-sans), system-ui, sans-serif",
    headingWeight: "400",
  },
  "luxury-display": {
    id: "luxury-display",
    label: "Cormorant Garamond + Sans",
    description: "High-contrast fine dining display typography",
    headingFont: "var(--font-luxury), Georgia, serif",
    bodyFont: "var(--font-sans), system-ui, sans-serif",
    headingWeight: "500",
  },
  "friendly-rounded": {
    id: "friendly-rounded",
    label: "Plus Jakarta Sans",
    description: "Warm, approachable rounded letterforms for families",
    headingFont: "var(--font-friendly), system-ui, sans-serif",
    bodyFont: "var(--font-friendly), system-ui, sans-serif",
    headingWeight: "600",
  },
  "clean-sans": {
    id: "clean-sans",
    label: "Instrument Sans + Mono",
    description: "Crisp neutral interface type with tabular mono prices",
    headingFont: "var(--font-sans), system-ui, sans-serif",
    bodyFont: "var(--font-sans), system-ui, sans-serif",
    headingWeight: "500",
  },
  "mono-counter": {
    id: "mono-counter",
    label: "JetBrains Mono + Sans",
    description: "Receipt-inspired monospace titles for brisk counter venues",
    headingFont: "var(--font-mono), ui-monospace, monospace",
    bodyFont: "var(--font-sans), system-ui, sans-serif",
    headingWeight: "500",
  },
};

export const LAYOUT_STYLES: {
  id: LayoutStyleId;
  label: string;
  description: string;
}[] = [
  {
    id: "cards",
    label: "Balanced Cards",
    description: "Clean rows with thumbnail on the right and quick + Add",
  },
  {
    id: "editorial",
    label: "Fine Course List",
    description: "Generous hairline dividers and serif titles without clutter",
  },
  {
    id: "showcase",
    label: "Photo Grid",
    description: "2-column visual cards suited for family dining and cafes",
  },
  {
    id: "compact",
    label: "Express Counter",
    description: "Dense single-glance menu lines for small shops and takeaway",
  },
];

export const CURATED_ACCENT_COLORS = [
  { label: "Terracotta", hex: "#B04520" },
  { label: "Champagne Gold", hex: "#B8934A" },
  { label: "Coral Warmth", hex: "#D45238" },
  { label: "Forest Sage", hex: "#285E46" },
  { label: "Deep Cobalt", hex: "#1D4ED8" },
  { label: "Plum Wine", hex: "#6D2849" },
  { label: "Espresso Ink", hex: "#1F1B16" },
];

export const THEME_TEMPLATES: Record<ThemeTemplateId, ThemeTemplate> = {
  "warm-bistro": {
    id: "warm-bistro",
    name: "Warm Bistro",
    categoryLabel: "Cafes & Neighborhood Dining",
    description: "Warm stone paper, espresso ink, and tactile terracotta accents",
    isDark: false,
    defaultFontPairing: "editorial-serif",
    defaultLayout: "cards",
    radiusCard: "14px",
    radiusControl: "8px",
    palette: {
      background: "#F7F4EE",
      card: "#FDFBF7",
      secondary: "#EFE9DF",
      foreground: "#1F1B16",
      mutedForeground: "#6D655B",
      border: "rgba(31, 27, 22, 0.10)",
      accent: "#B04520",
      accentForeground: "#FDFBF7",
    },
  },
  "luxury-fine-dining": {
    id: "luxury-fine-dining",
    name: "Luxury & Fine Dining",
    categoryLabel: "Fine Dining & Tasting Rooms",
    description: "Candlelit obsidian canvas, champagne gold, and Cormorant display type",
    isDark: true,
    defaultFontPairing: "luxury-display",
    defaultLayout: "editorial",
    radiusCard: "8px",
    radiusControl: "6px",
    palette: {
      background: "#0E0D0B",
      card: "#161411",
      secondary: "#221F1A",
      foreground: "#F3EDE2",
      mutedForeground: "#A39B8F",
      border: "rgba(243, 237, 226, 0.11)",
      accent: "#C5A059",
      accentForeground: "#0E0D0B",
    },
  },
  "family-friendly": {
    id: "family-friendly",
    name: "Family Friendly",
    categoryLabel: "Casual Dining & Family Spots",
    description: "Bright warm cream, photo-forward showcase grid, and welcoming rounded type",
    isDark: false,
    defaultFontPairing: "friendly-rounded",
    defaultLayout: "showcase",
    radiusCard: "16px",
    radiusControl: "10px",
    palette: {
      background: "#FFFDF9",
      card: "#FFFFFF",
      secondary: "#F5EFE6",
      foreground: "#231F1B",
      mutedForeground: "#686058",
      border: "rgba(35, 31, 27, 0.09)",
      accent: "#D45238",
      accentForeground: "#FFFFFF",
    },
  },
  "small-shop-express": {
    id: "small-shop-express",
    name: "Small Shop & Express",
    categoryLabel: "Quick Counters, Bakeries & Takeaways",
    description: "Brisk high-contrast list built for fast ordering and counter pickup",
    isDark: false,
    defaultFontPairing: "mono-counter",
    defaultLayout: "compact",
    radiusCard: "10px",
    radiusControl: "6px",
    palette: {
      background: "#FAFAFA",
      card: "#FFFFFF",
      secondary: "#F1F1EF",
      foreground: "#171717",
      mutedForeground: "#666666",
      border: "rgba(23, 23, 23, 0.10)",
      accent: "#1F6F54",
      accentForeground: "#FFFFFF",
    },
  },
  "salon-wellness": {
    id: "salon-wellness",
    name: "Serene Salon & Spa",
    categoryLabel: "Salons, Spas & Wellness",
    description: "Soft mineral alabaster, sage moss ink, and calm treatment presentation",
    isDark: false,
    defaultFontPairing: "editorial-serif",
    defaultLayout: "editorial",
    radiusCard: "14px",
    radiusControl: "8px",
    palette: {
      background: "#F4F5F0",
      card: "#FCFCF9",
      secondary: "#E9ECE3",
      foreground: "#1D241F",
      mutedForeground: "#5E6961",
      border: "rgba(29, 36, 31, 0.09)",
      accent: "#3B624E",
      accentForeground: "#FCFCF9",
    },
  },
  "hotel-concierge": {
    id: "hotel-concierge",
    name: "Grand Hotel & Suites",
    categoryLabel: "Hotels, Resorts & Banquets",
    description: "Midnight navy suite directory with warm brass details and serif headers",
    isDark: true,
    defaultFontPairing: "luxury-display",
    defaultLayout: "cards",
    radiusCard: "10px",
    radiusControl: "6px",
    palette: {
      background: "#0B111C",
      card: "#121A28",
      secondary: "#1B2538",
      foreground: "#F4F2EC",
      mutedForeground: "#9CA7B8",
      border: "rgba(244, 242, 236, 0.11)",
      accent: "#C9A461",
      accentForeground: "#0B111C",
    },
  },
  "clinic-studio": {
    id: "clinic-studio",
    name: "Crisp Clinic & Studio",
    categoryLabel: "Clinics, Diagnostics & Service Bays",
    description: "Clear clinical porcelain, crisp cobalt accent, and structured tabular rows",
    isDark: false,
    defaultFontPairing: "clean-sans",
    defaultLayout: "compact",
    radiusCard: "10px",
    radiusControl: "8px",
    palette: {
      background: "#F6F8FA",
      card: "#FFFFFF",
      secondary: "#EAEFF5",
      foreground: "#0F172A",
      mutedForeground: "#526075",
      border: "rgba(15, 23, 42, 0.09)",
      accent: "#1D4ED8",
      accentForeground: "#FFFFFF",
    },
  },
};

export interface ResolvedBusinessTheme {
  template: ThemeTemplate;
  fontPairing: (typeof FONT_PAIRINGS)[FontPairingId];
  layoutStyle: LayoutStyleId;
  palette: ThemePalette;
}

function getContrastText(hexColor: string): string {
  const clean = hexColor.replace("#", "");
  if (clean.length !== 6) return "#FFFFFF";
  const r = parseInt(clean.substring(0, 2), 16);
  const g = parseInt(clean.substring(2, 4), 16);
  const b = parseInt(clean.substring(4, 6), 16);
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance > 0.62 ? "#141311" : "#FFFFFF";
}

export function resolveBusinessTheme(
  business: Partial<Business>,
  overrideTemplateId?: string | null
): ResolvedBusinessTheme {
  const candidateId = (overrideTemplateId || business.theme_template || "warm-bistro") as ThemeTemplateId;
  const template = THEME_TEMPLATES[candidateId] || THEME_TEMPLATES["warm-bistro"];

  const fontId = (
    overrideTemplateId ? template.defaultFontPairing : business.font_pairing || template.defaultFontPairing
  ) as FontPairingId;
  const fontPairing = FONT_PAIRINGS[fontId] || FONT_PAIRINGS[template.defaultFontPairing];

  const layoutStyle = (
    overrideTemplateId ? template.defaultLayout : business.layout_style || template.defaultLayout
  ) as LayoutStyleId;

  const accent =
    overrideTemplateId
      ? template.palette.accent
      : business.brand_color || template.palette.accent;

  const palette: ThemePalette = {
    ...template.palette,
    accent,
    accentForeground: getContrastText(accent),
    ...(business.custom_bg_color && !overrideTemplateId ? { background: business.custom_bg_color } : {}),
    ...(business.custom_card_color && !overrideTemplateId ? { card: business.custom_card_color } : {}),
    ...(business.custom_text_color && !overrideTemplateId ? { foreground: business.custom_text_color } : {}),
  };

  return {
    template,
    fontPairing,
    layoutStyle,
    palette,
  };
}
