import { describe, it, expect } from "vitest";
import { store } from "@/lib/store";
import { slugify, formatCurrency } from "@/lib/utils";
import { generateQRPNG, generateQRSVG } from "@/lib/qr/generator";

describe("Phase 1: Foundation & Store Verification", () => {
  it("should initialize default business with valid attributes", () => {
    const business = store.getBusiness();
    expect(business.name).toBe("The Artisan Bistro");
    expect(business.slug).toBe("the-artisan-bistro");
    expect(business.currency).toBe("INR");
    expect(business.brand_color).toBeDefined();
  });

  it("should format currency properly in INR", () => {
    const formatted = formatCurrency(240, "INR");
    expect(formatted).toContain("240");
  });

  it("should generate a URL-safe slug", () => {
    expect(slugify("The Artisan Cafe & Bakery!")).toBe("the-artisan-cafe-bakery");
    expect(slugify("Copper Chimney - Express 101")).toBe("copper-chimney-express-101");
  });

  it("should allow adding, updating, and 86'ing menu items", () => {
    const newItem = store.addItem({
      category_id: "cat-1",
      name: "Iced Pistachio Latte",
      price: 280,
      available: true,
      sort_order: 99,
      tags: ["Seasonal"],
    });

    expect(newItem.id).toBeDefined();
    expect(newItem.name).toBe("Iced Pistachio Latte");

    // Toggle 86'd availability
    const toggled = store.toggleItemAvailability(newItem.id);
    expect(toggled?.available).toBe(false);

    // Toggle back
    const toggledBack = store.toggleItemAvailability(newItem.id);
    expect(toggledBack?.available).toBe(true);

    // Delete item
    store.deleteItem(newItem.id);
    const itemAfterDelete = store.getItemById(newItem.id);
    expect(itemAfterDelete).toBeUndefined();
  });

  it("should allow adding new categories", () => {
    const newCat = store.addCategory("Artisan Sourdough", "Stone-baked daily");
    expect(newCat.name).toBe("Artisan Sourdough");
    const allCats = store.getCategories();
    expect(allCats.some((c) => c.name === "Artisan Sourdough")).toBe(true);
  });
});

describe("Phase 1: QR Generation Engine", () => {
  it("should generate a valid PNG Data URL", async () => {
    const dataUrl = await generateQRPNG("https://example.com/m/demo?table=5", "#2563eb", 200);
    expect(dataUrl.startsWith("data:image/png;base64,")).toBe(true);
  });

  it("should generate a valid SVG element string", async () => {
    const svgStr = await generateQRSVG("https://example.com/m/demo?table=5", "#10b981");
    expect(svgStr).toContain("<svg");
    expect(svgStr).toContain("</svg>");
  });
});
