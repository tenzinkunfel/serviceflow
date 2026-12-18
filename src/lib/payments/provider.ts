import { Bill, Payment } from "@/types/database.types";

export interface PaymentOrderParams {
  bill: Bill;
  currency?: string;
  receiptId?: string;
}

export interface PaymentOrderResult {
  provider: "razorpay" | "cash" | "stripe";
  orderId: string;
  amount: number;
  currency: string;
  keyId?: string;
}

export interface PaymentProvider {
  createOrder(params: PaymentOrderParams): Promise<PaymentOrderResult>;
  verifyWebhookSignature(payload: string, signature: string, secret: string): boolean;
  capturePayment(billId: string, method: Payment["method"], ref?: string): Payment;
}
