import { describe, it, expect } from "vitest";
import { store } from "@/lib/store";
import { checkRateLimit } from "@/lib/security/rate-limit";
import { sanitizeText } from "@/lib/security/sanitize";
import { generateThermalTicketText } from "@/lib/printing/thermal";

describe("ServiceFlow Phase 2: Security & Protection", () => {
  it("should enforce rate limiting on order creation bursts", () => {
    const ip = "192.168.1.100";
    // 3 allowed tokens
    const r1 = checkRateLimit(ip, 3, 0.1);
    const r2 = checkRateLimit(ip, 3, 0.1);
    const r3 = checkRateLimit(ip, 3, 0.1);
    const r4 = checkRateLimit(ip, 3, 0.1);

    expect(r1.allowed).toBe(true);
    expect(r2.allowed).toBe(true);
    expect(r3.allowed).toBe(true);
    expect(r4.allowed).toBe(false); // Exceeded capacity
  });

  it("should sanitize malicious script tags in notes", () => {
    const dirty = '<script>alert("hack")</script>Extra hot & spicy';
    const clean = sanitizeText(dirty);
    expect(clean).not.toContain("<script>");
    expect(clean).toContain("&lt;script&gt;");
  });
});

describe("ServiceFlow Phase 2: Visit (Tab) Model & Multi-Order Grouping", () => {
  it("should group multiple orders from the same spot under one open visit tab", () => {
    const spot = store.getSpots()[0];
    const visit = store.getActiveVisitBySpot(spot.id);

    expect(visit.status).toBe("open");
    expect(visit.public_token).toBeDefined();

    // First order round
    const order1 = store.createOrderForVisit(
      visit.id,
      [{ offering_id: "off-1", quantity: 2, notes: "No sugar" }],
      "Round 1 beverage"
    );

    // Second order round from same visit
    const order2 = store.createOrderForVisit(
      visit.id,
      [{ offering_id: "off-3", quantity: 1 }],
      "Round 2 food"
    );

    expect(order1.visit_id).toBe(visit.id);
    expect(order2.visit_id).toBe(visit.id);
    expect(order2.order_number).toBeGreaterThan(order1.order_number);

    const visitOrders = store.getOrdersForVisit(visit.id);
    expect(visitOrders.some((o) => o.id === order1.id)).toBe(true);
    expect(visitOrders.some((o) => o.id === order2.id)).toBe(true);
  });

  it("should advance order statuses across kitchen lifecycle", () => {
    const orders = store.getSnapshot().orders;
    const testOrder = orders[0];

    // Status shifts
    store.updateOrderStatus(testOrder.id, "in_progress");
    expect(store.getSnapshot().orders.find((o) => o.id === testOrder.id)?.status).toBe("in_progress");

    store.updateOrderStatus(testOrder.id, "ready");
    expect(store.getSnapshot().orders.find((o) => o.id === testOrder.id)?.status).toBe("ready");

    store.updateOrderStatus(testOrder.id, "served");
    expect(store.getSnapshot().orders.find((o) => o.id === testOrder.id)?.status).toBe("served");
  });
});

describe("ServiceFlow Phase 2: Thermal Printer Format", () => {
  it("should generate standard 80mm kitchen receipt format", () => {
    const order = store.getSnapshot().orders[0];
    const receiptText = generateThermalTicketText({
      order,
      businessName: "The Artisan Bistro",
      width: "80mm",
    });

    expect(receiptText).toContain("THE ARTISAN BISTRO");
    expect(receiptText).toContain("KITCHEN / SERVICE TICKET");
    expect(receiptText).toContain(`ORDER #${order.order_number}`);
    expect(receiptText).toContain("SERVICEFLOW");
  });

  it("should generate compact 58mm kitchen receipt format", () => {
    const order = store.getSnapshot().orders[0];
    const receiptText58 = generateThermalTicketText({
      order,
      businessName: "The Artisan Bistro",
      width: "58mm",
    });

    expect(receiptText58).toContain("THE ARTISAN BISTRO");
    expect(receiptText58).toContain("ORDER #");
  });
});
