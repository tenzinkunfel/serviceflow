import { Order } from "@/types/database.types";
import { formatCurrency, formatDate } from "@/lib/utils";

export interface ThermalPrintOptions {
  order: Order;
  businessName: string;
  width?: "80mm" | "58mm";
}

export function generateThermalTicketText({
  order,
  businessName,
  width = "80mm",
}: ThermalPrintOptions): string {
  const lineLength = width === "80mm" ? 42 : 32;
  const divider = "=".repeat(lineLength);
  const thinDivider = "-".repeat(lineLength);

  const padCenter = (str: string) => {
    const space = Math.max(0, Math.floor((lineLength - str.length) / 2));
    return " ".repeat(space) + str;
  };

  const padBetween = (left: string, right: string) => {
    const space = Math.max(1, lineLength - left.length - right.length);
    return left + " ".repeat(space) + right;
  };

  const lines: string[] = [];
  lines.push(divider);
  lines.push(padCenter(businessName.toUpperCase()));
  lines.push(padCenter(`KITCHEN / SERVICE TICKET`));
  lines.push(divider);
  lines.push(padBetween(`SPOT: ${order.spot_label?.toUpperCase() || "COUNTER"}`, `ORDER #${order.order_number}`));
  lines.push(padBetween(`TIME: ${formatDate(order.created_at)}`, `STATUS: ${order.status.toUpperCase()}`));
  lines.push(thinDivider);

  for (const item of order.lines || []) {
    lines.push(padBetween(`${item.quantity}x ${item.offering_name_snapshot}`, formatCurrency(item.line_total)));
    if (item.notes) {
      lines.push(`   * NOTE: ${item.notes}`);
    }
  }

  lines.push(thinDivider);
  if (order.note) {
    lines.push(`ORDER INSTRUCTION:`);
    lines.push(`>> ${order.note}`);
    lines.push(thinDivider);
  }

  lines.push(padCenter(`[ DISPATCHED VIA SERVICEFLOW ]`));
  lines.push(divider);

  return lines.join("\n");
}
