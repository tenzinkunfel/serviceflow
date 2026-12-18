import { BusinessType } from "@/config/business-types";

export type StaffRole = "owner" | "manager" | "staff" | "kitchen";

export type VisitStatus = "open" | "billed" | "closed" | "cancelled";

export type OrderStatus = "received" | "in_progress" | "ready" | "served" | "cancelled";

export type BillStatus = "unpaid" | "paid" | "partially_refunded" | "voided";

export interface Business {
  id: string;
  name: string;
  slug: string;
  type: BusinessType;
  brand_color: string;
  theme_template?: string;
  font_pairing?: string;
  layout_style?: string;
  custom_bg_color?: string;
  custom_card_color?: string;
  custom_text_color?: string;
  logo_url?: string;
  currency: string;
  tax_name: string;
  tax_rate: number;
  tax_is_inclusive: boolean;
  tax_disclaimer_note?: string;
  created_at: string;
  updated_at: string;
  deleted_at?: string | null;
}

export interface Branch {
  id: string;
  business_id: string;
  name: string;
  code: string;
  address?: string;
  phone?: string;
  is_main: boolean;
  created_at: string;
  updated_at: string;
  deleted_at?: string | null;
}

export interface BusinessMember {
  id: string;
  business_id: string;
  branch_id?: string;
  user_id: string;
  email: string;
  name: string;
  role: StaffRole;
  created_at: string;
  updated_at: string;
}

export interface Spot {
  id: string;
  business_id: string;
  branch_id?: string;
  spot_number: string; // e.g. "12", "Room 304", "Chair 2"
  label: string;
  zone?: string; // "Indoor", "Terrace", "VIP"
  is_active: boolean;
  is_blocked: boolean; // Abuse protection killswitch
  created_at: string;
  updated_at: string;
  deleted_at?: string | null;
}

export interface Category {
  id: string;
  business_id: string;
  name: string;
  description?: string;
  sort_order: number;
  is_active: boolean;
  created_at: string;
  updated_at: string;
  deleted_at?: string | null;
}

export interface OfferingOption {
  name: string;
  type: "single" | "multiple";
  required: boolean;
  choices: { name: string; price_delta: number }[];
}

export interface Offering {
  id: string;
  business_id: string;
  category_id: string;
  name: string;
  description?: string;
  price: number;
  compare_at_price?: number | null;
  image_url?: string;
  available: boolean;
  is_special: boolean;
  sort_order: number;
  tags: string[];
  options_schema?: OfferingOption[];
  created_at: string;
  updated_at: string;
  deleted_at?: string | null;
}

// Neutral Backward-Compatibility Alias
export type Item = Offering;

export interface Special {
  id: string;
  business_id: string;
  offering_id: string;
  badge_text: string; // "Chef's Special", "Spa Deal of the Day"
  special_price?: number;
  active_date: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface Offer {
  id: string;
  business_id: string;
  title: string;
  description?: string;
  discount_type: "percentage" | "flat";
  discount_value: number;
  min_order_amount: number;
  schedule?: {
    days?: number[];
    start_time?: string;
    end_time?: string;
  };
  start_date?: string;
  end_date?: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
  deleted_at?: string | null;
}

export interface Visit {
  id: string;
  business_id: string;
  branch_id?: string;
  spot_id: string;
  spot_label_snapshot: string;
  status: VisitStatus;
  customer_name?: string;
  customer_phone?: string;
  public_token: string;
  opened_at: string;
  closed_at?: string;
  created_at: string;
  updated_at: string;
  deleted_at?: string | null;
}

export interface OrderLine {
  id: string;
  order_id: string;
  business_id: string;
  offering_id?: string;
  offering_name_snapshot: string;
  unit_price_snapshot: number;
  discount_snapshot: number;
  tax_snapshot: number;
  quantity: number;
  line_total: number;
  selected_options?: { name: string; choice: string; price_delta: number }[];
  notes?: string;
  created_at: string;
}

export interface Order {
  id: string;
  business_id: string;
  visit_id: string;
  order_number: number;
  status: OrderStatus;
  note?: string;
  idempotency_key: string;
  created_at: string;
  updated_at: string;
  deleted_at?: string | null;
  lines?: OrderLine[];
  spot_label?: string; // Joined helper
}

export interface Bill {
  id: string;
  business_id: string;
  branch_id?: string;
  visit_id: string;
  bill_number: string; // SF-2026-0001
  subtotal: number;
  discount_total: number;
  tax_name_snapshot: string;
  tax_rate_snapshot: number;
  tax_is_inclusive_snapshot: boolean;
  tax_total: number;
  total: number;
  status: BillStatus;
  created_at: string;
  updated_at: string;
  deleted_at?: string | null;
  payments?: Payment[];
}

export interface Payment {
  id: string;
  business_id: string;
  bill_id: string;
  method: "razorpay" | "cash" | "card_terminal" | "pay_later";
  amount: number;
  status: string;
  provider_ref?: string;
  confirmed_by_staff_id?: string;
  created_at: string;
}

export interface Plan {
  id: string;
  name: string;
  slug: "starter" | "business" | "premium";
  max_spots: number;
  max_offerings: number;
  max_branches: number;
  max_staff: number;
  price_monthly: number;
  price_yearly: number;
  features: string[];
}
