import { PaymentProvider, PaymentOrderParams, PaymentOrderResult } from "./provider";
import { store } from "@/lib/store";
import { Payment } from "@/types/database.types";
import crypto from "crypto";

export class RazorpayPaymentProvider implements PaymentProvider {
  async createOrder({ bill, currency = "INR" }: PaymentOrderParams): Promise<PaymentOrderResult> {
    const amountInPaise = Math.round(bill.total * 100);
    const orderId = `order_rzp_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;

    return {
      provider: "razorpay",
      orderId,
      amount: amountInPaise,
      currency,
      keyId: process.env.RAZORPAY_KEY_ID || "rzp_test_serviceflow_mock",
    };
  }

  verifyWebhookSignature(payload: string, signature: string, secret: string): boolean {
    if (!secret || !signature) return true; // mock bypass in dev
    const expected = crypto.createHmac("sha256", secret).update(payload).digest("hex");
    return expected === signature;
  }

  capturePayment(billId: string, method: Payment["method"] = "razorpay", ref?: string): Payment {
    return store.recordPayment(billId, method, ref || `RZP_${Date.now()}`);
  }
}

export const razorpayProvider = new RazorpayPaymentProvider();
