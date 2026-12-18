import {
  Business,
  Branch,
  BusinessMember,
  Spot,
  Category,
  Offering,
  Special,
  Offer,
  Visit,
  Order,
  OrderLine,
  Bill,
  Payment,
} from "@/types/database.types";
import { generateToken } from "@/lib/utils";

export interface StoreState {
  currentBusiness: Business;
  currentBranch: Branch;
  currentUser: { id: string; email: string; name: string } | null;
  members: BusinessMember[];
  spots: Spot[];
  categories: Category[];
  offerings: Offering[];
  specials: Special[];
  offers: Offer[];
  visits: Visit[];
  orders: Order[];
  bills: Bill[];
  payments: Payment[];
}

const INITIAL_BUSINESS: Business = {
  id: "biz-serviceflow-1",
  name: "The Artisan Bistro",
  slug: "the-artisan-bistro",
  type: "restaurant",
  brand_color: "#B04520",
  theme_template: "warm-bistro",
  font_pairing: "editorial-serif",
  layout_style: "cards",
  logo_url: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=200&h=200&fit=crop",
  currency: "INR",
  tax_name: "GST",
  tax_rate: 5.0,
  tax_is_inclusive: false,
  tax_disclaimer_note: "Please confirm legal invoicing requirements with your accountant.",
  created_at: new Date(Date.now() - 30 * 86400000).toISOString(),
  updated_at: new Date().toISOString(),
};

const INITIAL_BRANCH: Branch = {
  id: "branch-1",
  business_id: "biz-serviceflow-1",
  name: "Flagship City Center",
  code: "CC-01",
  address: "100 MG Road, Central District",
  phone: "+91 98765 43210",
  is_main: true,
  created_at: new Date().toISOString(),
  updated_at: new Date().toISOString(),
};

const INITIAL_SPOTS: Spot[] = [
  {
    id: "spot-1",
    business_id: "biz-serviceflow-1",
    branch_id: "branch-1",
    spot_number: "12",
    label: "Table 12 (Window Patio)",
    zone: "Terrace Garden",
    is_active: true,
    is_blocked: false,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: "spot-2",
    business_id: "biz-serviceflow-1",
    branch_id: "branch-1",
    spot_number: "1",
    label: "Table 1",
    zone: "Main Dining Hall",
    is_active: true,
    is_blocked: false,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: "spot-3",
    business_id: "biz-serviceflow-1",
    branch_id: "branch-1",
    spot_number: "2",
    label: "Table 2",
    zone: "Main Dining Hall",
    is_active: true,
    is_blocked: false,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: "spot-4",
    business_id: "biz-serviceflow-1",
    branch_id: "branch-1",
    spot_number: "Bar 1",
    label: "Bar Counter High-Chair 1",
    zone: "Lounge Bar",
    is_active: true,
    is_blocked: false,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
];

const INITIAL_CATEGORIES: Category[] = [
  {
    id: "cat-1",
    business_id: "biz-serviceflow-1",
    name: "Specialty Beverages",
    description: "Craft espresso brews, cold refreshers, and signature infusions",
    sort_order: 1,
    is_active: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: "cat-2",
    business_id: "biz-serviceflow-1",
    name: "Small Plates & Starters",
    description: "Artisan sourdough bites, bruschettas, and savoury starters",
    sort_order: 2,
    is_active: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: "cat-3",
    business_id: "biz-serviceflow-1",
    name: "Main Offerings",
    description: "Woodfired sourdough pizzas, bowls, and chef entrees",
    sort_order: 3,
    is_active: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: "cat-4",
    business_id: "biz-serviceflow-1",
    name: "Sweet Finishes",
    description: "Freshly baked pastries and plated desserts",
    sort_order: 4,
    is_active: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
];

const INITIAL_OFFERINGS: Offering[] = [
  {
    id: "off-1",
    business_id: "biz-serviceflow-1",
    category_id: "cat-1",
    name: "Spanish Vanilla Ristretto Latte",
    description: "Double ristretto shot infused with condensed milk and steamed oat milk.",
    price: 240,
    compare_at_price: 280,
    image_url: "https://images.unsplash.com/photo-1541167760496-1628856ab772?w=500&h=500&fit=crop",
    available: true,
    is_special: true,
    sort_order: 1,
    tags: ["Bestseller", "Signature"],
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: "off-2",
    business_id: "biz-serviceflow-1",
    category_id: "cat-1",
    name: "Single-Origin Nitro Cold Brew",
    description: "16-hour steeped Ethiopian Yirgacheffe on micro-foam tap.",
    price: 210,
    compare_at_price: null,
    image_url: "https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?w=500&h=500&fit=crop",
    available: true,
    is_special: false,
    sort_order: 2,
    tags: ["Single Origin"],
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: "off-3",
    business_id: "biz-serviceflow-1",
    category_id: "cat-2",
    name: "Truffle Wild Mushroom Sourdough",
    description: "Sauteed button and shimeji mushrooms on fermented sourdough with herb aioli.",
    price: 340,
    compare_at_price: 390,
    image_url: "https://images.unsplash.com/photo-1525351484163-7529414344d8?w=500&h=500&fit=crop",
    available: true,
    is_special: true,
    sort_order: 1,
    tags: ["Chef Special"],
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: "off-4",
    business_id: "biz-serviceflow-1",
    category_id: "cat-3",
    name: "Woodfired Burrata Margherita",
    description: "48-hour fermented crust with San Marzano tomatoes, torn burrata, and basil oil.",
    price: 480,
    compare_at_price: 540,
    image_url: "https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?w=500&h=500&fit=crop",
    available: true,
    is_special: false,
    sort_order: 1,
    tags: ["Signature"],
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: "off-5",
    business_id: "biz-serviceflow-1",
    category_id: "cat-4",
    name: "Almond Frangipane Croissant",
    description: "Flaky all-butter laminated French pastry baked with sweet almond paste.",
    price: 180,
    compare_at_price: null,
    image_url: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=500&h=500&fit=crop",
    available: false, // demonstrates 86'd state
    is_special: false,
    sort_order: 1,
    tags: ["Fresh Batch"],
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
];

const INITIAL_SPECIALS: Special[] = [
  {
    id: "spec-1",
    business_id: "biz-serviceflow-1",
    offering_id: "off-3",
    badge_text: "Chef's Special of the Day",
    special_price: 310,
    active_date: new Date().toISOString().split("T")[0],
    is_active: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: "spec-2",
    business_id: "biz-serviceflow-1",
    offering_id: "off-1",
    badge_text: "Executive Coffee Deal",
    special_price: 220,
    active_date: new Date().toISOString().split("T")[0],
    is_active: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
];

const INITIAL_OFFERS: Offer[] = [
  {
    id: "offer-1",
    business_id: "biz-serviceflow-1",
    title: "Afternoon Coffee & Pastry Combo",
    description: "Flat ₹50 OFF when you order any beverage with a bakery item.",
    discount_type: "flat",
    discount_value: 50,
    min_order_amount: 350,
    schedule: { start_time: "15:00", end_time: "18:00" },
    is_active: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: "offer-2",
    business_id: "biz-serviceflow-1",
    title: "10% Welcome Discount",
    description: "Instant 10% discount on entire bill for dine-in orders above ₹500.",
    discount_type: "percentage",
    discount_value: 10,
    min_order_amount: 500,
    is_active: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
];

// Pre-seeded Active Visit for Spot 12 with orders
const INITIAL_VISIT: Visit = {
  id: "vis-101",
  business_id: "biz-serviceflow-1",
  branch_id: "branch-1",
  spot_id: "spot-1", // Spot 12
  spot_label_snapshot: "Table 12 (Window Patio)",
  status: "open",
  customer_name: "Rohan Deshmukh",
  customer_phone: "+91 98765 00012",
  public_token: "tok_vis_sf101293847",
  opened_at: new Date(Date.now() - 45 * 60000).toISOString(),
  created_at: new Date(Date.now() - 45 * 60000).toISOString(),
  updated_at: new Date().toISOString(),
};

const INITIAL_ORDERS: Order[] = [
  {
    id: "ord-1",
    business_id: "biz-serviceflow-1",
    visit_id: "vis-101",
    order_number: 1,
    status: "served",
    note: "Extra hot Spanish Latte please",
    idempotency_key: "idem_sf_1",
    created_at: new Date(Date.now() - 40 * 60000).toISOString(),
    updated_at: new Date(Date.now() - 25 * 60000).toISOString(),
    spot_label: "Table 12 (Window Patio)",
    lines: [
      {
        id: "ol-1",
        order_id: "ord-1",
        business_id: "biz-serviceflow-1",
        offering_id: "off-1",
        offering_name_snapshot: "Spanish Vanilla Ristretto Latte",
        unit_price_snapshot: 240,
        discount_snapshot: 0,
        tax_snapshot: 12,
        quantity: 1,
        line_total: 240,
        notes: "Oat milk preferred",
        created_at: new Date().toISOString(),
      },
    ],
  },
  {
    id: "ord-2",
    business_id: "biz-serviceflow-1",
    visit_id: "vis-101",
    order_number: 2,
    status: "in_progress",
    note: "Crispy crust on the pizza",
    idempotency_key: "idem_sf_2",
    created_at: new Date(Date.now() - 10 * 60000).toISOString(),
    updated_at: new Date().toISOString(),
    spot_label: "Table 12 (Window Patio)",
    lines: [
      {
        id: "ol-2",
        order_id: "ord-2",
        business_id: "biz-serviceflow-1",
        offering_id: "off-4",
        offering_name_snapshot: "Woodfired Burrata Margherita",
        unit_price_snapshot: 480,
        discount_snapshot: 0,
        tax_snapshot: 24,
        quantity: 1,
        line_total: 480,
        created_at: new Date().toISOString(),
      },
      {
        id: "ol-3",
        order_id: "ord-2",
        business_id: "biz-serviceflow-1",
        offering_id: "off-3",
        offering_name_snapshot: "Truffle Wild Mushroom Sourdough",
        unit_price_snapshot: 340,
        discount_snapshot: 30, // Special price discount
        tax_snapshot: 15.5,
        quantity: 1,
        line_total: 310,
        created_at: new Date().toISOString(),
      },
    ],
  },
];

let globalStore: StoreState = {
  currentBusiness: INITIAL_BUSINESS,
  currentBranch: INITIAL_BRANCH,
  currentUser: {
    id: "usr-owner-1",
    email: "owner@artisanbistro.com",
    name: "Vikram Singhania (Owner)",
  },
  members: [
    {
      id: "mem-1",
      business_id: "biz-serviceflow-1",
      user_id: "usr-owner-1",
      email: "owner@artisanbistro.com",
      name: "Vikram Singhania",
      role: "owner",
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    },
    {
      id: "mem-2",
      business_id: "biz-serviceflow-1",
      user_id: "usr-staff-1",
      email: "service@artisanbistro.com",
      name: "Karan Staff",
      role: "staff",
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    },
  ],
  spots: INITIAL_SPOTS,
  categories: INITIAL_CATEGORIES,
  offerings: INITIAL_OFFERINGS,
  specials: INITIAL_SPECIALS,
  offers: INITIAL_OFFERS,
  visits: [INITIAL_VISIT],
  orders: INITIAL_ORDERS,
  bills: [],
  payments: [],
};

// Sequential invoice counter
let invoiceCounter = 100;
let entitySequence = 0;

function nextEntityId(prefix: string): string {
  entitySequence += 1;
  return `${prefix}-${Date.now()}-${entitySequence}`;
}

const BUSINESS_STORAGE_KEY = "sf_business_profile_v1";
const OFFERINGS_STORAGE_KEY = "sf_offerings_catalog_v1";
const CATEGORIES_STORAGE_KEY = "sf_categories_catalog_v1";

function readStoredJson<T>(key: string): T | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : null;
  } catch {
    return null;
  }
}

function writeStoredJson<T>(key: string, value: T) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors
  }
}

function hydrateCatalogFromStorage() {
  const storedCats = readStoredJson<Category[]>(CATEGORIES_STORAGE_KEY);
  if (storedCats && Array.isArray(storedCats)) {
    globalStore.categories = storedCats;
  }
  const storedOffs = readStoredJson<Offering[]>(OFFERINGS_STORAGE_KEY);
  if (storedOffs && Array.isArray(storedOffs)) {
    globalStore.offerings = storedOffs;
  }
}

export const store = {
  getSnapshot: (): StoreState => globalStore,

  getBusiness: (): Business => {
    const persisted = readStoredJson<Partial<Business>>(BUSINESS_STORAGE_KEY);
    if (persisted) {
      globalStore.currentBusiness = {
        ...globalStore.currentBusiness,
        ...persisted,
      };
    }
    return globalStore.currentBusiness;
  },
  updateBusiness: (updates: Partial<Business>) => {
    globalStore.currentBusiness = {
      ...globalStore.currentBusiness,
      ...updates,
      updated_at: new Date().toISOString(),
    };
    writeStoredJson(BUSINESS_STORAGE_KEY, globalStore.currentBusiness);
    return globalStore.currentBusiness;
  },

  getBranch: () => globalStore.currentBranch,

  // SPOTS MANAGEMENT
  getSpots: () =>
    globalStore.spots
      .filter((s) => !s.deleted_at)
      .sort((a, b) => a.spot_number.localeCompare(b.spot_number, undefined, { numeric: true })),

  getSpotByNumber: (spotNumber: string) =>
    globalStore.spots.find((s) => s.spot_number.toLowerCase() === spotNumber.toLowerCase() && !s.deleted_at),

  getSpotById: (id: string) => globalStore.spots.find((s) => s.id === id && !s.deleted_at),

  addSpot: (spotNumber: string, label?: string, zone?: string) => {
    const newSpot: Spot = {
      id: nextEntityId("spot"),
      business_id: globalStore.currentBusiness.id,
      branch_id: globalStore.currentBranch.id,
      spot_number: spotNumber,
      label: label || `Spot ${spotNumber}`,
      zone: zone || "General",
      is_active: true,
      is_blocked: false,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };
    globalStore.spots.push(newSpot);
    return newSpot;
  },

  updateSpot: (id: string, updates: Partial<Spot>) => {
    const spot = globalStore.spots.find((s) => s.id === id);
    if (spot) {
      Object.assign(spot, updates, { updated_at: new Date().toISOString() });
    }
    return spot;
  },

  toggleBlockSpot: (id: string) => {
    const spot = globalStore.spots.find((s) => s.id === id);
    if (spot) {
      spot.is_blocked = !spot.is_blocked;
      spot.updated_at = new Date().toISOString();
    }
    return spot;
  },

  deleteSpot: (id: string) => {
    const spot = globalStore.spots.find((s) => s.id === id);
    if (spot) {
      spot.deleted_at = new Date().toISOString();
    }
  },

  // CATEGORIES
  getCategories: () => {
    hydrateCatalogFromStorage();
    return globalStore.categories.filter((c) => !c.deleted_at).sort((a, b) => a.sort_order - b.sort_order);
  },

  addCategory: (name: string, description?: string) => {
    hydrateCatalogFromStorage();
    const newCat: Category = {
      id: nextEntityId("cat"),
      business_id: globalStore.currentBusiness.id,
      name,
      description,
      sort_order: globalStore.categories.length + 1,
      is_active: true,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };
    globalStore.categories.push(newCat);
    writeStoredJson(CATEGORIES_STORAGE_KEY, globalStore.categories);
    return newCat;
  },

  updateCategory: (id: string, updates: Partial<Category>) => {
    hydrateCatalogFromStorage();
    const cat = globalStore.categories.find((c) => c.id === id);
    if (cat) {
      Object.assign(cat, updates, { updated_at: new Date().toISOString() });
      writeStoredJson(CATEGORIES_STORAGE_KEY, globalStore.categories);
    }
    return cat;
  },

  deleteCategory: (id: string) => {
    hydrateCatalogFromStorage();
    const cat = globalStore.categories.find((c) => c.id === id);
    if (cat) {
      cat.deleted_at = new Date().toISOString();
      writeStoredJson(CATEGORIES_STORAGE_KEY, globalStore.categories);
    }
  },

  // OFFERINGS
  getOfferings: (categoryId?: string) => {
    hydrateCatalogFromStorage();
    let list = globalStore.offerings.filter((o) => !o.deleted_at);
    if (categoryId) {
      list = list.filter((o) => o.category_id === categoryId);
    }
    return list.sort((a, b) => a.sort_order - b.sort_order);
  },

  getOfferingById: (id: string) => {
    hydrateCatalogFromStorage();
    return globalStore.offerings.find((o) => o.id === id && !o.deleted_at);
  },

  addOffering: (data: Omit<Offering, "id" | "business_id" | "created_at" | "updated_at">) => {
    hydrateCatalogFromStorage();
    const newOff: Offering = {
      ...data,
      id: nextEntityId("off"),
      business_id: globalStore.currentBusiness.id,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };
    globalStore.offerings.push(newOff);
    writeStoredJson(OFFERINGS_STORAGE_KEY, globalStore.offerings);
    return newOff;
  },

  updateOffering: (id: string, updates: Partial<Offering>) => {
    hydrateCatalogFromStorage();
    const off = globalStore.offerings.find((o) => o.id === id);
    if (off) {
      Object.assign(off, updates, { updated_at: new Date().toISOString() });
      writeStoredJson(OFFERINGS_STORAGE_KEY, globalStore.offerings);
    }
    return off;
  },

  toggleOfferingAvailability: (id: string) => {
    hydrateCatalogFromStorage();
    const off = globalStore.offerings.find((o) => o.id === id);
    if (off) {
      off.available = !off.available;
      off.updated_at = new Date().toISOString();
      writeStoredJson(OFFERINGS_STORAGE_KEY, globalStore.offerings);
    }
    return off;
  },

  deleteOffering: (id: string) => {
    hydrateCatalogFromStorage();
    const off = globalStore.offerings.find((o) => o.id === id);
    if (off) {
      off.deleted_at = new Date().toISOString();
      writeStoredJson(OFFERINGS_STORAGE_KEY, globalStore.offerings);
    }
  },

  // SPECIALS & OFFERS
  getSpecials: () => {
    const today = new Date().toISOString().split("T")[0];
    return globalStore.specials.filter((s) => s.is_active);
  },

  setSpecial: (offeringId: string, badgeText: string, specialPrice?: number) => {
    const existing = globalStore.specials.find((s) => s.offering_id === offeringId);
    if (existing) {
      existing.badge_text = badgeText;
      existing.special_price = specialPrice;
      existing.is_active = true;
      existing.updated_at = new Date().toISOString();
      return existing;
    }
    const newSpecial: Special = {
      id: nextEntityId("spec"),
      business_id: globalStore.currentBusiness.id,
      offering_id: offeringId,
      badge_text: badgeText,
      special_price: specialPrice,
      active_date: new Date().toISOString().split("T")[0],
      is_active: true,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };
    globalStore.specials.push(newSpecial);
    return newSpecial;
  },

  getOffers: () => globalStore.offers.filter((o) => !o.deleted_at && o.is_active),

  // VISITS & SESSIONS
  getActiveVisitBySpot: (spotId: string): Visit => {
    let visit = globalStore.visits.find((v) => v.spot_id === spotId && v.status === "open" && !v.deleted_at);
    if (!visit) {
      const spot = globalStore.spots.find((s) => s.id === spotId);
      visit = {
        id: nextEntityId("vis"),
        business_id: globalStore.currentBusiness.id,
        branch_id: globalStore.currentBranch.id,
        spot_id: spotId,
        spot_label_snapshot: spot?.label || `Spot ${spot?.spot_number}`,
        status: "open",
        public_token: `tok_vis_${generateToken(24)}`,
        opened_at: new Date().toISOString(),
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      };
      globalStore.visits.push(visit);
    }
    return visit;
  },

  getVisitByToken: (token: string) => globalStore.visits.find((v) => v.public_token === token && !v.deleted_at),

  getOrdersForVisit: (visitId: string) =>
    globalStore.orders
      .filter((o) => o.visit_id === visitId && !o.deleted_at)
      .sort((a, b) => a.order_number - b.order_number),

  // ORDERS DISPATCH
  getLiveOrders: () =>
    globalStore.orders
      .filter((o) => !o.deleted_at && (o.status === "received" || o.status === "in_progress" || o.status === "ready"))
      .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()),

  createOrderForVisit: (
    visitId: string,
    lines: { offering_id: string; quantity: number; notes?: string }[],
    note?: string
  ): Order => {
    const visit = globalStore.visits.find((v) => v.id === visitId);
    const orderId = nextEntityId("ord");
    const existingOrders = globalStore.orders.filter((o) => o.visit_id === visitId);
    const orderNumber = existingOrders.length + 1;

    const orderLines: OrderLine[] = [];
    const taxRate = globalStore.currentBusiness.tax_rate;

    for (const l of lines) {
      const off = globalStore.offerings.find((o) => o.id === l.offering_id);
      if (off) {
        const special = globalStore.specials.find((s) => s.offering_id === off.id && s.is_active);
        const effectivePrice = special?.special_price || off.price;
        const line_total = effectivePrice * l.quantity;
        const tax_snapshot = (line_total * taxRate) / 100;

        orderLines.push({
          id: `ol-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
          order_id: orderId,
          business_id: globalStore.currentBusiness.id,
          offering_id: off.id,
          offering_name_snapshot: off.name,
          unit_price_snapshot: off.price,
          discount_snapshot: (off.price - effectivePrice) * l.quantity,
          tax_snapshot,
          quantity: l.quantity,
          line_total,
          notes: l.notes,
          created_at: new Date().toISOString(),
        });
      }
    }

    const newOrder: Order = {
      id: orderId,
      business_id: globalStore.currentBusiness.id,
      visit_id: visitId,
      order_number: orderNumber,
      status: "received",
      note,
      idempotency_key: `idem_${Date.now()}_${Math.random()}`,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
      lines: orderLines,
      spot_label: visit?.spot_label_snapshot,
    };

    globalStore.orders.unshift(newOrder);
    return newOrder;
  },

  updateOrderStatus: (orderId: string, status: Order["status"]) => {
    const order = globalStore.orders.find((o) => o.id === orderId);
    if (order) {
      order.status = status;
      order.updated_at = new Date().toISOString();
    }
    return order;
  },

  // BILLING & INVOICING
  getBillForVisit: (visitId: string) => globalStore.bills.find((b) => b.visit_id === visitId && !b.deleted_at),

  generateBillForVisit: (visitId: string): Bill => {
    const existing = globalStore.bills.find((b) => b.visit_id === visitId && !b.deleted_at);
    if (existing) return existing;

    const visit = globalStore.visits.find((v) => v.id === visitId);
    const orders = globalStore.orders.filter((o) => o.visit_id === visitId && o.status !== "cancelled");

    let subtotal = 0;
    let discount_total = 0;

    for (const ord of orders) {
      for (const line of ord.lines || []) {
        subtotal += line.line_total;
        discount_total += line.discount_snapshot;
      }
    }

    const biz = globalStore.currentBusiness;
    let tax_total = 0;
    let total = 0;

    if (biz.tax_is_inclusive) {
      total = subtotal;
      tax_total = (subtotal * biz.tax_rate) / (100 + biz.tax_rate);
    } else {
      tax_total = (subtotal * biz.tax_rate) / 100;
      total = subtotal + tax_total;
    }

    invoiceCounter += 1;
    const year = new Date().getFullYear();
    const billNumber = `SF-${year}-${invoiceCounter.toString().padStart(5, "0")}`;

    const newBill: Bill = {
      id: nextEntityId("bill"),
      business_id: biz.id,
      branch_id: globalStore.currentBranch.id,
      visit_id: visitId,
      bill_number: billNumber,
      subtotal,
      discount_total,
      tax_name_snapshot: biz.tax_name,
      tax_rate_snapshot: biz.tax_rate,
      tax_is_inclusive_snapshot: biz.tax_is_inclusive,
      tax_total: Math.round(tax_total * 100) / 100,
      total: Math.round(total * 100) / 100,
      status: "unpaid",
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
      payments: [],
    };

    globalStore.bills.push(newBill);
    if (visit) {
      visit.status = "billed";
    }

    return newBill;
  },

  recordPayment: (billId: string, method: Payment["method"], providerRef?: string): Payment => {
    const bill = globalStore.bills.find((b) => b.id === billId);
    if (!bill) throw new Error("Bill not found");

    const payment: Payment = {
      id: nextEntityId("pay"),
      business_id: globalStore.currentBusiness.id,
      bill_id: billId,
      method,
      amount: bill.total,
      status: "completed",
      provider_ref: providerRef || `REF_${Date.now()}`,
      created_at: new Date().toISOString(),
    };

    globalStore.payments.push(payment);
    bill.status = "paid";

    const visit = globalStore.visits.find((v) => v.id === bill.visit_id);
    if (visit) {
      visit.status = "closed";
      visit.closed_at = new Date().toISOString();
    }

    return payment;
  },

  getBills: () => globalStore.bills.filter((b) => !b.deleted_at),

  getPayments: () => globalStore.payments,

  getUnsettledVisits: () => {
    return globalStore.visits
      .filter((v) => !v.deleted_at && (v.status === "open" || v.status === "billed"))
      .map((v) => {
        const orders = globalStore.orders.filter((o) => o.visit_id === v.id && o.status !== "cancelled");
        const bill = globalStore.bills.find((b) => b.visit_id === v.id && !b.deleted_at);
        const total = bill ? bill.total : orders.reduce((sum, ord) => sum + (ord.lines?.reduce((ls, l) => ls + l.line_total, 0) || 0), 0);
        return {
          visit: v,
          orders,
          bill,
          estimatedTotal: total,
        };
      });
  },

  getDailyClosingSummary: (dateStr?: string) => {
    const targetDate = dateStr || new Date().toISOString().split("T")[0];
    const targetBills = globalStore.bills.filter(
      (b) => !b.deleted_at && b.created_at.startsWith(targetDate)
    );
    const targetPayments = globalStore.payments.filter((p) =>
      p.created_at.startsWith(targetDate)
    );
    const targetOrders = globalStore.orders.filter((o) =>
      o.created_at.startsWith(targetDate)
    );

    const paidBills = targetBills.filter((b) => b.status === "paid");
    const grossSales = targetBills.reduce((acc, b) => acc + b.subtotal, 0);
    const discountTotal = targetBills.reduce((acc, b) => acc + b.discount_total, 0);
    const taxCollected = paidBills.reduce((acc, b) => acc + b.tax_total, 0);
    const totalRevenue = paidBills.reduce((acc, b) => acc + b.total, 0);
    const netSales = Math.max(0, totalRevenue - taxCollected);
    const cancelledOrdersCount = targetOrders.filter((o) => o.status === "cancelled").length;

    const byPaymentMethod = {
      razorpay: 0,
      cash: 0,
      card_terminal: 0,
      other: 0,
    };

    for (const p of targetPayments) {
      if (p.method === "razorpay") byPaymentMethod.razorpay += p.amount;
      else if (p.method === "cash") byPaymentMethod.cash += p.amount;
      else if (p.method === "card_terminal") byPaymentMethod.card_terminal += p.amount;
      else byPaymentMethod.other += p.amount;
    }

    const billsList = targetBills.map((b) => {
      const visit = globalStore.visits.find((v) => v.id === b.visit_id);
      const payment = targetPayments.find((p) => p.bill_id === b.id);
      return {
        id: b.id,
        billNumber: b.bill_number,
        spotLabel: visit?.spot_label_snapshot || "Spot",
        amount: b.total,
        paymentMethod: payment?.method || (b.status === "paid" ? "cash" : "unpaid"),
        status: b.status,
        createdAt: b.created_at,
      };
    });

    return {
      date: targetDate,
      settledBillsCount: paidBills.length,
      grossSales: Math.round(grossSales * 100) / 100,
      netSales: Math.round(netSales * 100) / 100,
      taxCollected: Math.round(taxCollected * 100) / 100,
      discountTotal: Math.round(discountTotal * 100) / 100,
      totalRevenue: Math.round(totalRevenue * 100) / 100,
      averageBillValue: paidBills.length > 0 ? Math.round((totalRevenue / paidBills.length) * 100) / 100 : 0,
      cancelledOrdersCount,
      byPaymentMethod: {
        razorpay: Math.round(byPaymentMethod.razorpay * 100) / 100,
        cash: Math.round(byPaymentMethod.cash * 100) / 100,
        card_terminal: Math.round(byPaymentMethod.card_terminal * 100) / 100,
        other: Math.round(byPaymentMethod.other * 100) / 100,
      },
      bills: billsList,
    };
  },

  // Backward-compatibility aliases for legacy test / menu references
  getItems: (catId?: string) => store.getOfferings(catId),
  getItemById: (id: string) => store.getOfferingById(id),
  addItem: (data: any) => store.addOffering(data),
  updateItem: (id: string, updates: any) => store.updateOffering(id, updates),
  toggleItemAvailability: (id: string) => store.toggleOfferingAvailability(id),
  deleteItem: (id: string) => store.deleteOffering(id),
};
