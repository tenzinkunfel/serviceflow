export type BusinessType = 'restaurant' | 'salon' | 'hotel' | 'clinic' | 'other';

export interface BusinessTypeTemplate {
  type: BusinessType;
  label: string;
  spotTerm: string;
  spotTermPlural: string;
  offeringTerm: string;
  offeringTermPlural: string;
  specialBadgeDefault: string;
  defaultTaxName: string;
  defaultTaxRate: number;
  defaultTaxInclusive: boolean;
  sampleCategories: string[];
  sampleSpots: string[];
}

export const BUSINESS_TYPE_TEMPLATES: Record<BusinessType, BusinessTypeTemplate> = {
  restaurant: {
    type: "restaurant",
    label: "Restaurant / Cafe / Bar",
    spotTerm: "Table",
    spotTermPlural: "Tables",
    offeringTerm: "Dish / Beverage",
    offeringTermPlural: "Menu Items",
    specialBadgeDefault: "Chef's Special",
    defaultTaxName: "GST",
    defaultTaxRate: 5.0,
    defaultTaxInclusive: false,
    sampleCategories: ["Beverages", "Starters & Appetizers", "Main Course", "Desserts"],
    sampleSpots: ["Table 1", "Table 2", "Table 3", "Table 4", "Bar Counter 1", "Bar Counter 2"],
  },
  salon: {
    type: "salon",
    label: "Salon / Spa / Wellness",
    spotTerm: "Chair / Station",
    spotTermPlural: "Chairs & Stations",
    offeringTerm: "Service / Treatment",
    offeringTermPlural: "Treatments & Services",
    specialBadgeDefault: "Spa Special",
    defaultTaxName: "GST",
    defaultTaxRate: 18.0,
    defaultTaxInclusive: true, // Salons frequently show inclusive pricing
    sampleCategories: ["Hair Styling & Colour", "Deep Conditioning Spas", "Skin & Facials", "Manicure / Pedicure"],
    sampleSpots: ["Styling Chair 1", "Styling Chair 2", "Spa Suite A", "Shampoo Bay"],
  },
  hotel: {
    type: "hotel",
    label: "Hotel / Resort / Banquet",
    spotTerm: "Room / Suite",
    spotTermPlural: "Rooms & Suites",
    offeringTerm: "In-Room Amenity",
    offeringTermPlural: "Amenities & Dining",
    specialBadgeDefault: "Today's Executive Special",
    defaultTaxName: "GST",
    defaultTaxRate: 12.0,
    defaultTaxInclusive: false,
    sampleCategories: ["All-Day Room Dining", "Beverages & Mini-Bar", "Housekeeping Amenities", "Laundry Services"],
    sampleSpots: ["Room 101", "Room 102", "Room 201 (Deluxe)", "Poolside Cabana 1"],
  },
  clinic: {
    type: "clinic",
    label: "Clinic / Diagnostics / Healthcare",
    spotTerm: "Room / Bay",
    spotTermPlural: "Consultation Bays",
    offeringTerm: "Consultation / Test",
    offeringTermPlural: "Services & Tests",
    specialBadgeDefault: "Health Package",
    defaultTaxName: "Service Tax",
    defaultTaxRate: 0.0,
    defaultTaxInclusive: true,
    sampleCategories: ["General Consultation", "Diagnostic Profiles", "Therapy Sessions", "Vaccination"],
    sampleSpots: ["Bay 1", "Bay 2", "Consultation Room A", "Sampling Counter"],
  },
  other: {
    type: "other",
    label: "General Service / Repair / Bay",
    spotTerm: "Spot",
    spotTermPlural: "Spots",
    offeringTerm: "Offering",
    offeringTermPlural: "Offerings",
    specialBadgeDefault: "Special Offer",
    defaultTaxName: "Tax",
    defaultTaxRate: 5.0,
    defaultTaxInclusive: false,
    sampleCategories: ["Standard Services", "Express Packages", "Add-On Options"],
    sampleSpots: ["Spot 1", "Spot 2", "Spot 3", "Spot 4"],
  },
};
