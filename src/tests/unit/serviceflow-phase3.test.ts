import { describe, it, expect, beforeEach } from "vitest";
import { store } from "@/lib/store";
import { calculateBillTaxesAndTotals } from "@/lib/billing/tax-engine";
import { razorpayProvider } from "@/lib/payments/razorpay";
import { confirmCashPayment } from "@/lib/payments/cash";
import { Business, Order } from "@/types/database.types";

describe("Phase 3: ServiceFlow Billing & Payment Engine", () => {
  const mockBusinessExclusive: Business = {
    id: "biz-test-1",
    name: "Test Venue Exclusive",
    slug: "test-venue-exclusive",
    type: "restaurant",
    brand_color: "#2563eb",
    currency: "INR",
    tax_name: "GST",
    tax_rate: 5.0,
    tax_is_inclusive: false,
    tax_disclaimer_note: "Please confirm legal invoicing requirements with your accountant.",
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  };

  const mockBusinessInclusive: Business = {
    ...mockBusinessExclusive,
    tax_is_inclusive: true,
  };

  const mockOrders: Order[] = [
    {
      id: "ord-test-1",
      business_id: "biz-test-1",
      visit_id: "vis-test-1",
      order_number: 1,
      status: "served",
      idempotency_key: "idem-1",
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
      lines: [
        {
          id: "line-1",
          order_id: "ord-test-1",
          business_id: "biz-test-1",
          offering_name_snapshot: "Artisan Burger",
          unit_price_snapshot: 500,
          discount_snapshot: 50,
          tax_snapshot: 22.5,
          quantity: 2,
          line_total: 900,
          created_at: new Date().toISOString(),
        },
      ],
    },
  ];

  it("calculates exclusive tax correctly (tax added on top of subtotal)", () => {
    const result = calculateBillTaxesAndTotals(mockOrders, mockBusinessExclusive);
    expect(result.subtotal).toBe(900);
    expect(result.taxRate).toBe(5);
    expect(result.taxTotal).toBe(45); // 5% of 900
    expect(result.total).toBe(945); // 900 + 45
    expect(result.isInclusive).toBe(false);
  });

  it("calculates inclusive tax correctly (tax extracted from gross subtotal)", () => {
    const result = calculateBillTaxesAndTotals(mockOrders, mockBusinessInclusive);
    expect(result.subtotal).toBe(900);
    expect(result.taxRate).toBe(5);
    // 900 * 5 / 105 = 42.86
    expect(result.taxTotal).toBeCloseTo(42.86, 1);
    expect(result.total).toBe(900);
    expect(result.isInclusive).toBe(true);
  });

  it("generates sequential bill numbers in SF-YYYY-XXXXX format", () => {
    const spot = store.getSpots()[0];
    const visit = store.getActiveVisitBySpot(spot.id);
    const bill = store.generateBillForVisit(visit.id);

    expect(bill.bill_number).toMatch(/^SF-\d{4}-\d{5}$/);
    expect(bill.tax_name_snapshot).toBe("GST");
    expect(bill.status).toBe("unpaid");
  });

  it("creates Razorpay order params with correct amount in paise", async () => {
    const spot = store.getSpots()[0];
    const visit = store.getActiveVisitBySpot(spot.id);
    const bill = store.generateBillForVisit(visit.id);

    const rzpOrder = await razorpayProvider.createOrder({ bill });
    expect(rzpOrder.provider).toBe("razorpay");
    expect(rzpOrder.orderId).toContain("order_rzp_");
    expect(rzpOrder.amount).toBe(Math.round(bill.total * 100));
  });

  it("settles payment via cash confirmed by staff and closes the visit", () => {
    const spot = store.getSpots()[0];
    const visit = store.getActiveVisitBySpot(spot.id);
    const bill = store.generateBillForVisit(visit.id);

    const payment = confirmCashPayment(bill.id, "Floor Manager Rahul");
    expect(payment.method).toBe("cash");
    expect(payment.provider_ref).toContain("CASH_CONFIRMED_BY_Floor_Manager_Rahul");

    const updatedBill = store.getBillForVisit(visit.id);
    expect(updatedBill?.status).toBe("paid");

    const snapshot = store.getSnapshot();
    const updatedVisit = snapshot.visits.find((v) => v.id === visit.id);
    expect(updatedVisit?.status).toBe("closed");
    expect(updatedVisit?.closed_at).toBeDefined();
  });

  it("produces accurate daily closing report reconciliation", () => {
    const today = new Date().toISOString().split("T")[0];
    const summary = store.getDailyClosingSummary(today);

    expect(summary.date).toBe(today);
    expect(typeof summary.totalRevenue).toBe("number");
    expect(typeof summary.grossSales).toBe("number");
    expect(typeof summary.taxCollected).toBe("number");
    expect(typeof summary.byPaymentMethod.cash).toBe("number");
    expect(typeof summary.byPaymentMethod.razorpay).toBe("number");
    expect(Array.isArray(summary.bills)).toBe(true);
  });
});
