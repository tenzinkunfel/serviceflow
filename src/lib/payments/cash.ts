import { store } from "@/lib/store";
import { Payment } from "@/types/database.types";

export function confirmCashPayment(
  billId: string,
  staffMemberName: string = "Service Staff"
): Payment {
  const payment = store.recordPayment(billId, "cash", `CASH_CONFIRMED_BY_${staffMemberName.replace(/\s+/g, "_")}`);
  return payment;
}
