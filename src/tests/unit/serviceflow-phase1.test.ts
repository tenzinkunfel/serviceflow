import { describe, it, expect } from "vitest";
import { store } from "@/lib/store";
import { generateQRPNG, generateQRSVG } from "@/lib/qr/generator";
import { BUSINESS_TYPE_TEMPLATES } from "@/config/business-types";

describe("ServiceFlow Phase 1: Neutral Domain Model", () => {
  it("should support diverse business types without code changes", () => {
    expect(BUSINESS_TYPE_TEMPLATES.restaurant.spotTerm).toBe("Table");
    expect(BUSINESS_TYPE_TEMPLATES.salon.spotTerm).toBe("Chair / Station");
    expect(BUSINESS_TYPE_TEMPLATES.hotel.spotTerm).toBe("Room / Suite");
    expect(BUSINESS_TYPE_TEMPLATES.clinic.spotTerm).toBe("Room / Bay");
  });

  it("should initialize default business with generic tax and branch settings", () => {
    const biz = store.getBusiness();
    const branch = store.getBranch();
    expect(biz.name).toBe("The Artisan Bistro");
    expect(biz.slug).toBe("the-artisan-bistro");
    expect(biz.tax_name).toBe("GST");
    expect(branch.code).toBe("CC-01");
  });

  it("should manage spots and support abuse-protection blocking", () => {
    const spot = store.addSpot("15", "Table 15 (Patio)", "Outdoor Terrace");
    expect(spot.spot_number).toBe("15");
    expect(spot.is_blocked).toBe(false);

    // Toggle abuse block killswitch
    const blockedSpot = store.toggleBlockSpot(spot.id);
    expect(blockedSpot?.is_blocked).toBe(true);

    // Unblock
    const unblockedSpot = store.toggleBlockSpot(spot.id);
    expect(unblockedSpot?.is_blocked).toBe(false);
  });

  it("should perform Offerings CRUD and 86'd availability toggles", () => {
    const newOff = store.addOffering({
      category_id: "cat-1",
      name: "Organic Matcha Tonic",
      price: 260,
      compare_at_price: 300,
      available: true,
      is_special: false,
      sort_order: 10,
      tags: ["Vegan"],
    });

    expect(newOff.id).toBeDefined();
    expect(newOff.name).toBe("Organic Matcha Tonic");

    // Toggle 86'd
    const toggled = store.toggleOfferingAvailability(newOff.id);
    expect(toggled?.available).toBe(false);

    // Update price
    const updated = store.updateOffering(newOff.id, { price: 270 });
    expect(updated?.price).toBe(270);
  });

  it("should configure Today's Specials with custom badges and deal prices", () => {
    const special = store.setSpecial("off-1", "Chef's Handcrafted Pick", 220);
    expect(special.badge_text).toBe("Chef's Handcrafted Pick");
    expect(special.special_price).toBe(220);
    expect(special.is_active).toBe(true);

    const allSpecials = store.getSpecials();
    expect(allSpecials.some((s) => s.offering_id === "off-1")).toBe(true);
  });
});

describe("ServiceFlow Phase 1: Spot QR Generation", () => {
  it("should generate valid high-res PNG for a spot", async () => {
    const dataUrl = await generateQRPNG("https://serviceflow.io/s/demo?spot=12", "#2563eb", 300);
    expect(dataUrl.startsWith("data:image/png;base64,")).toBe(true);
  });

  it("should generate scalable vector SVG for a spot", async () => {
    const svgStr = await generateQRSVG("https://serviceflow.io/s/demo?spot=12", "#1e293b");
    expect(svgStr).toContain("<svg");
    expect(svgStr).toContain("</svg>");
  });
});

describe("ServiceFlow Phase 1: Tax Invoicing & Sequential Numbering", () => {
  it("should compute exclusive tax and generate sequential bill number", () => {
    const visit = store.getActiveVisitBySpot("spot-1");
    const bill = store.generateBillForVisit(visit.id);

    expect(bill.bill_number).toMatch(/^SF-\d{4}-\d{5}$/);
    expect(bill.subtotal).toBeGreaterThan(0);
    expect(bill.tax_name_snapshot).toBe("GST");
    expect(bill.total).toBe(bill.subtotal + bill.tax_total);
  });
});
