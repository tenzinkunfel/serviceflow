import QRCode from "qrcode";
import { jsPDF } from "jspdf";
import { Spot } from "@/types/database.types";

export interface SpotQROptions {
  url: string;
  color?: string;
  spotNumber: string;
  spotLabel: string;
  businessName: string;
  currency?: string;
}

export async function generateQRPNG(url: string, color: string = "#000000", size: number = 400): Promise<string> {
  return QRCode.toDataURL(url, {
    width: size,
    margin: 2,
    color: {
      dark: color,
      light: "#FFFFFF",
    },
    errorCorrectionLevel: "H",
  });
}

export async function generateQRSVG(url: string, color: string = "#000000"): Promise<string> {
  return QRCode.toString(url, {
    type: "svg",
    margin: 2,
    color: {
      dark: color,
      light: "#FFFFFF",
    },
    errorCorrectionLevel: "H",
  });
}

export async function generateSpotPDFTent({
  url,
  color = "#2563eb",
  spotNumber,
  spotLabel,
  businessName = "ServiceFlow",
}: SpotQROptions): Promise<void> {
  const qrDataUrl = await generateQRPNG(url, color, 600);

  const doc = new jsPDF({
    orientation: "portrait",
    unit: "mm",
    format: "a5",
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();

  // Top Accent Header
  doc.setFillColor(color);
  doc.rect(0, 0, pageWidth, 40, "F");

  doc.setTextColor(255, 255, 255);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(22);
  doc.text(businessName, pageWidth / 2, 20, { align: "center" });

  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  doc.text("DIGITAL MENU & CONTACTLESS SERVICE", pageWidth / 2, 30, { align: "center" });

  // Spot Badge
  doc.setFillColor(241, 245, 249);
  doc.roundedRect(pageWidth / 2 - 45, 48, 90, 16, 4, 4, "F");
  doc.setTextColor(15, 23, 42);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(15);
  doc.text(spotLabel.toUpperCase(), pageWidth / 2, 59, { align: "center" });

  // QR Image
  const qrSize = 82;
  const qrX = (pageWidth - qrSize) / 2;
  const qrY = 72;
  doc.addImage(qrDataUrl, "PNG", qrX, qrY, qrSize, qrSize);

  // Instructions
  doc.setTextColor(15, 23, 42);
  doc.setFontSize(14);
  doc.setFont("helvetica", "bold");
  doc.text("Scan with phone camera to order", pageWidth / 2, 168, { align: "center" });

  doc.setTextColor(100, 116, 139);
  doc.setFontSize(10);
  doc.setFont("helvetica", "normal");
  doc.text("No app download or login required", pageWidth / 2, 176, { align: "center" });
  doc.text("View Today's Specials · Send Orders · Request Bill", pageWidth / 2, 182, { align: "center" });

  // Footer
  doc.setFontSize(8);
  doc.setTextColor(148, 163, 184);
  doc.text(`Powered by ServiceFlow · Spot #${spotNumber}`, pageWidth / 2, pageHeight - 8, {
    align: "center",
  });

  doc.save(`${businessName.replace(/\s+/g, "_")}_Spot_${spotNumber}_QR.pdf`);
}

// Bulk Multi-Spot PDF Generation
export async function generateBulkSpotsPDFSheet({
  spots,
  baseUrl,
  businessName,
  color = "#2563eb",
}: {
  spots: Spot[];
  baseUrl: string;
  businessName: string;
  color?: string;
}): Promise<void> {
  const doc = new jsPDF({
    orientation: "portrait",
    unit: "mm",
    format: "a4",
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();

  for (let i = 0; i < spots.length; i++) {
    if (i > 0) doc.addPage();
    const spot = spots[i];
    const spotUrl = `${baseUrl}?spot=${encodeURIComponent(spot.spot_number)}`;
    const qrDataUrl = await generateQRPNG(spotUrl, color, 600);

    // Accent Header
    doc.setFillColor(color);
    doc.rect(0, 0, pageWidth, 45, "F");

    doc.setTextColor(255, 255, 255);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(26);
    doc.text(businessName, pageWidth / 2, 24, { align: "center" });

    doc.setFont("helvetica", "normal");
    doc.setFontSize(12);
    doc.text("SCAN FOR LIVE SERVICE, OFFERINGS & BILLING", pageWidth / 2, 35, { align: "center" });

    // Spot Identifier
    doc.setFillColor(241, 245, 249);
    doc.roundedRect(pageWidth / 2 - 60, 60, 120, 22, 5, 5, "F");
    doc.setTextColor(15, 23, 42);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(20);
    doc.text(spot.label.toUpperCase(), pageWidth / 2, 75, { align: "center" });

    // Large Center QR
    const qrSize = 110;
    const qrX = (pageWidth - qrSize) / 2;
    const qrY = 95;
    doc.addImage(qrDataUrl, "PNG", qrX, qrY, qrSize, qrSize);

    // Instructions
    doc.setTextColor(15, 23, 42);
    doc.setFontSize(16);
    doc.setFont("helvetica", "bold");
    doc.text("Point your camera at this QR code", pageWidth / 2, 225, { align: "center" });

    doc.setTextColor(100, 116, 139);
    doc.setFontSize(11);
    doc.setFont("helvetica", "normal");
    doc.text("Instant access to all offerings, today's deals, and bill settlement.", pageWidth / 2, 234, {
      align: "center",
    });

    // Cut line for print trimming
    doc.setDrawColor(203, 213, 225);
    doc.setLineDashPattern([2, 2], 0);
    doc.rect(10, 10, pageWidth - 20, pageHeight - 20, "S");

    // Page indicator
    doc.setFontSize(9);
    doc.setTextColor(148, 163, 184);
    doc.text(`Sheet ${i + 1} of ${spots.length} · ServiceFlow POS Print Pack`, pageWidth / 2, pageHeight - 12, {
      align: "center",
    });
  }

  doc.save(`${businessName.replace(/\s+/g, "_")}_Bulk_Spot_QR_Pack.pdf`);
}

// Backward-compatibility alias
export async function generateTableTentPDF(options: {
  url: string;
  color?: string;
  tableLabel?: string;
  businessName?: string;
}): Promise<void> {
  return generateSpotPDFTent({
    url: options.url,
    color: options.color,
    spotNumber: options.tableLabel || "1",
    spotLabel: options.tableLabel || "Spot 1",
    businessName: options.businessName || "ServiceFlow",
  });
}
