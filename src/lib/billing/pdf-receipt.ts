import { jsPDF } from "jspdf";
import { Bill, Visit, Order, Business, Branch } from "@/types/database.types";
import { formatCurrency, formatDate } from "@/lib/utils";

export interface GenerateInvoicePDFOptions {
  bill: Bill;
  visit: Visit;
  orders: Order[];
  business: Business;
  branch: Branch;
}

export function generateInvoicePDF({
  bill,
  visit,
  orders,
  business,
  branch,
}: GenerateInvoicePDFOptions): void {
  const doc = new jsPDF({
    orientation: "portrait",
    unit: "mm",
    format: "a4",
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 16;
  let y = 20;

  // Header band
  doc.setFillColor(37, 99, 235); // Blue-600
  doc.rect(0, 0, pageWidth, 28, "F");

  doc.setTextColor(255, 255, 255);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(20);
  doc.text(business.name.toUpperCase(), margin, 14);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  doc.text(`${branch.name} (${branch.code}) · ${branch.address || "Main Venue"}`, margin, 21);

  doc.setFont("helvetica", "bold");
  doc.setFontSize(14);
  doc.text("TAX INVOICE", pageWidth - margin, 18, { align: "right" });

  y = 40;

  // Invoice & Visit Details
  doc.setTextColor(30, 41, 59);
  doc.setFontSize(10);
  doc.setFont("helvetica", "bold");
  doc.text(`INVOICE NO: ${bill.bill_number}`, margin, y);
  doc.text(`DATE: ${formatDate(bill.created_at)}`, pageWidth - margin, y, { align: "right" });

  y += 6;
  doc.setFont("helvetica", "normal");
  doc.text(`SPOT: ${visit.spot_label_snapshot.toUpperCase()}`, margin, y);
  doc.text(`CUSTOMER: ${visit.customer_name || "Guest"}`, pageWidth - margin, y, { align: "right" });

  y += 6;
  doc.text(`SESSION TOKEN: ${visit.public_token.substring(0, 16)}...`, margin, y);
  doc.text(`STATUS: ${bill.status.toUpperCase()}`, pageWidth - margin, y, { align: "right" });

  y += 10;
  // Table Divider Line
  doc.setDrawColor(203, 213, 225);
  doc.line(margin, y, pageWidth - margin, y);

  y += 6;
  // Table Header
  doc.setFont("helvetica", "bold");
  doc.setFontSize(9);
  doc.setTextColor(100, 116, 139);
  doc.text("ITEM / SERVICE OFFERING", margin, y);
  doc.text("QTY", 120, y, { align: "center" });
  doc.text("UNIT PRICE", 150, y, { align: "right" });
  doc.text("AMOUNT", pageWidth - margin, y, { align: "right" });

  y += 3;
  doc.line(margin, y, pageWidth - margin, y);
  y += 6;

  // Order Lines
  doc.setTextColor(15, 23, 42);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);

  for (const ord of orders) {
    if (ord.status === "cancelled") continue;
    for (const line of ord.lines || []) {
      doc.text(line.offering_name_snapshot, margin, y);
      doc.text(line.quantity.toString(), 120, y, { align: "center" });
      doc.text(formatCurrency(line.unit_price_snapshot, business.currency), 150, y, { align: "right" });
      doc.text(formatCurrency(line.line_total, business.currency), pageWidth - margin, y, { align: "right" });
      y += 6;

      if (y > pageHeight - 50) {
        doc.addPage();
        y = 20;
      }
    }
  }

  y += 4;
  doc.line(margin, y, pageWidth - margin, y);
  y += 8;

  // Totals Area
  const totalsX = 140;
  doc.setFont("helvetica", "normal");
  doc.text("SUBTOTAL:", totalsX, y);
  doc.text(formatCurrency(bill.subtotal, business.currency), pageWidth - margin, y, { align: "right" });

  if (bill.discount_total > 0) {
    y += 6;
    doc.setTextColor(16, 185, 129); // Green
    doc.text("DISCOUNTS APPLIED:", totalsX, y);
    doc.text(`-${formatCurrency(bill.discount_total, business.currency)}`, pageWidth - margin, y, { align: "right" });
    doc.setTextColor(15, 23, 42);
  }

  y += 6;
  doc.text(`${bill.tax_name_snapshot} (${bill.tax_rate_snapshot}% ${bill.tax_is_inclusive_snapshot ? "incl" : ""}):`, totalsX, y);
  doc.text(formatCurrency(bill.tax_total, business.currency), pageWidth - margin, y, { align: "right" });

  y += 8;
  doc.setFont("helvetica", "bold");
  doc.setFontSize(13);
  doc.text("TOTAL AMOUNT:", totalsX, y);
  doc.text(formatCurrency(bill.total, business.currency), pageWidth - margin, y, { align: "right" });

  // Paid Stamp / Box
  if (bill.status === "paid") {
    doc.setFillColor(236, 253, 245);
    doc.setDrawColor(16, 185, 129);
    doc.roundedRect(margin, y - 18, 70, 24, 3, 3, "FD");
    doc.setTextColor(5, 150, 105);
    doc.setFontSize(12);
    doc.text("PAID & SETTLED", margin + 35, y - 8, { align: "center" });
    doc.setFontSize(8);
    doc.text("Thank you for your visit!", margin + 35, y - 2, { align: "center" });
  }

  // Legal Accountant Disclaimer Footer
  y = pageHeight - 16;
  doc.setFont("helvetica", "italic");
  doc.setFontSize(8);
  doc.setTextColor(148, 163, 184);
  doc.text(
    business.tax_disclaimer_note || "Please confirm legal invoicing requirements with your accountant.",
    pageWidth / 2,
    y,
    { align: "center" }
  );

  doc.save(`${business.name.replace(/\s+/g, "_")}_Invoice_${bill.bill_number}.pdf`);
}
