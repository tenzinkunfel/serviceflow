import { Business, Order, OrderLine, Bill } from "@/types/database.types";

export interface TaxCalculationResult {
  subtotal: number;
  discountTotal: number;
  taxTotal: number;
  total: number;
  taxName: string;
  taxRate: number;
  isInclusive: boolean;
}

export function calculateBillTaxesAndTotals(
  orders: Order[],
  business: Business
): TaxCalculationResult {
  let subtotal = 0;
  let discountTotal = 0;

  for (const ord of orders) {
    if (ord.status === "cancelled") continue;
    for (const line of ord.lines || []) {
      subtotal += line.line_total;
      discountTotal += line.discount_snapshot || 0;
    }
  }

  const taxRate = business.tax_rate || 0;
  const isInclusive = business.tax_is_inclusive ?? false;
  let taxTotal = 0;
  let total = 0;

  if (isInclusive) {
    // If inclusive: Subtotal is the gross total; tax is extracted backwards
    total = subtotal;
    taxTotal = taxRate > 0 ? (subtotal * taxRate) / (100 + taxRate) : 0;
  } else {
    // If exclusive: Tax is appended on top of subtotal
    taxTotal = (subtotal * taxRate) / 100;
    total = subtotal + taxTotal;
  }

  return {
    subtotal: Math.round(subtotal * 100) / 100,
    discountTotal: Math.round(discountTotal * 100) / 100,
    taxTotal: Math.round(taxTotal * 100) / 100,
    total: Math.round(total * 100) / 100,
    taxName: business.tax_name || "GST",
    taxRate,
    isInclusive,
  };
}
