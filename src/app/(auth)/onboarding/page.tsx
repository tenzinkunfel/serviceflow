"use client";

import { useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowRight, Download, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { OfferingImagePicker } from "@/components/offerings/offering-image-picker";
import { store } from "@/lib/store";
import { slugify } from "@/lib/utils";
import { generateQRPNG, generateBulkSpotsPDFSheet } from "@/lib/qr/generator";
import { BUSINESS_TYPE_TEMPLATES, BusinessType } from "@/config/business-types";
import { THEME_TEMPLATES, ThemeTemplateId } from "@/config/themes";

function OnboardingWizardContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);

  // Step 1: Business Identity, Template & Type
  const [businessName, setBusinessName] = useState(searchParams.get("name") || "The Artisan Bistro");
  const [businessType, setBusinessType] = useState<BusinessType>(
    (searchParams.get("type") as BusinessType) || "restaurant"
  );
  const [themeTemplate, setThemeTemplate] = useState<ThemeTemplateId>("warm-bistro");
  const [brandColor, setBrandColor] = useState(THEME_TEMPLATES["warm-bistro"].palette.accent);
  const [currency, setCurrency] = useState("INR");

  // Step 2: Branch & Tax Configuration
  const [branchName, setBranchName] = useState("Main Outlet");
  const [branchCode, setBranchCode] = useState("BR-01");
  const [taxName, setTaxName] = useState(BUSINESS_TYPE_TEMPLATES[businessType]?.defaultTaxName || "GST");
  const [taxRate, setTaxRate] = useState(BUSINESS_TYPE_TEMPLATES[businessType]?.defaultTaxRate.toString() || "5");
  const [taxInclusive, setTaxInclusive] = useState(
    BUSINESS_TYPE_TEMPLATES[businessType]?.defaultTaxInclusive || false
  );

  // Step 3: Offerings & Spots Setup
  const [categoryName, setCategoryName] = useState(
    BUSINESS_TYPE_TEMPLATES[businessType]?.sampleCategories[0] || "Specialties"
  );
  const [offeringName, setOfferingName] = useState("House Signature Special");
  const [offeringPrice, setOfferingPrice] = useState("250");
  const [offeringImageUrl, setOfferingImageUrl] = useState("");
  const [spotsCount, setSpotsCount] = useState<number>(8);

  // Step 4: QR Output
  const [sampleQrUrl, setSampleQrUrl] = useState<string>("");

  const handleFinishStep1 = (e: React.FormEvent) => {
    e.preventDefault();
    const template = BUSINESS_TYPE_TEMPLATES[businessType];
    setTaxName(template.defaultTaxName);
    setTaxRate(template.defaultTaxRate.toString());
    setTaxInclusive(template.defaultTaxInclusive);
    setCategoryName(template.sampleCategories[0] || "Specialties");
    setStep(2);
  };

  const handleFinishStep2 = (e: React.FormEvent) => {
    e.preventDefault();
    const tpl = THEME_TEMPLATES[themeTemplate];
    store.updateBusiness({
      name: businessName,
      slug: slugify(businessName),
      type: businessType,
      theme_template: themeTemplate,
      font_pairing: tpl.defaultFontPairing,
      layout_style: tpl.defaultLayout,
      brand_color: brandColor,
      currency,
      tax_name: taxName,
      tax_rate: parseFloat(taxRate) || 0,
      tax_is_inclusive: taxInclusive,
    });
    setStep(3);
  };

  const handleFinishStep3 = (e: React.FormEvent) => {
    e.preventDefault();

    const cat = store.addCategory(categoryName);
    store.addOffering({
      category_id: cat.id,
      name: offeringName,
      price: parseFloat(offeringPrice) || 100,
      image_url:
        offeringImageUrl ||
        "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500&h=500&fit=crop",
      available: true,
      is_special: true,
      sort_order: 1,
      tags: ["Signature"],
    });

    const term = BUSINESS_TYPE_TEMPLATES[businessType].spotTerm;
    for (let i = 1; i <= spotsCount; i++) {
      store.addSpot(`${i}`, `${term} ${i}`, "Main Floor");
    }

    const slug = slugify(businessName);
    const origin = typeof window !== "undefined" ? window.location.origin : "http://localhost:3000";
    generateQRPNG(`${origin}/s/${slug}?spot=1`, "#1F1B16", 350).then((url) => {
      setSampleQrUrl(url);
    });

    setStep(4);
  };

  const handleDownloadBulkPack = async () => {
    const slug = slugify(businessName);
    const origin = typeof window !== "undefined" ? window.location.origin : "http://localhost:3000";
    const spots = store.getSpots();
    await generateBulkSpotsPDFSheet({
      spots,
      baseUrl: `${origin}/s/${slug}`,
      businessName,
      color: brandColor,
    });
  };

  const wizardSteps = [
    { s: 1, label: "Venue" },
    { s: 2, label: "Tax & branch" },
    { s: 3, label: "Spots & menu" },
    { s: 4, label: "QR pack" },
  ];

  return (
    <div className="max-w-lg mx-auto space-y-6">
      {/* 4-Step Segmented Progress Rail */}
      <div className="grid grid-cols-4 gap-2 p-1.5 rounded-[12px] bg-secondary border border-border">
        {wizardSteps.map((item) => {
          const isCurrent = step === item.s;
          const isDone = step > item.s;
          return (
            <div
              key={item.s}
              className={`px-2.5 py-2 rounded-[8px] flex items-center justify-center gap-1.5 text-xs font-medium transition-colors ${
                isCurrent
                  ? "bg-card text-foreground shadow-[0_1px_2px_rgba(28,25,23,0.06)]"
                  : isDone
                  ? "text-foreground"
                  : "text-muted-foreground"
              }`}
            >
              <span className="font-mono tabular-nums text-xs">
                {isDone ? <Check className="w-3.5 h-3.5 text-brand" strokeWidth={2} /> : `0${item.s}`}
              </span>
              <span className="hidden sm:inline truncate">{item.label}</span>
            </div>
          );
        })}
      </div>

      {/* STEP 1: Business Profile & Guest Template */}
      {step === 1 && (
        <Card>
          <CardHeader>
            <CardTitle className="text-xl font-medium">Venue profile</CardTitle>
            <CardDescription>
              Choose your industry and guest menu design template
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleFinishStep1} className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">Venue name</label>
                <Input required value={businessName} onChange={(e) => setBusinessName(e.target.value)} />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">Industry type</label>
                <select
                  value={businessType}
                  onChange={(e) => setBusinessType(e.target.value as BusinessType)}
                  className="w-full h-10 rounded-[8px] border border-input bg-card px-3 text-base text-foreground"
                >
                  <option value="restaurant">Restaurant / Cafe (Tables & bar)</option>
                  <option value="salon">Salon / Spa (Chairs & bays)</option>
                  <option value="hotel">Hotel / Banquet (Rooms & suites)</option>
                  <option value="clinic">Clinic / Healthcare (Bays & counters)</option>
                  <option value="other">General service / Repair bay</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">Guest menu template</label>
                <div className="grid grid-cols-2 gap-2">
                  {(
                    [
                      "warm-bistro",
                      "luxury-fine-dining",
                      "family-friendly",
                      "small-shop-express",
                      "salon-wellness",
                      "hotel-concierge",
                      "clinic-studio",
                    ] as ThemeTemplateId[]
                  ).map((id) => {
                    const tpl = THEME_TEMPLATES[id];
                    const selected = themeTemplate === id;
                    return (
                      <button
                        type="button"
                        key={id}
                        onClick={() => {
                          setThemeTemplate(id);
                          setBrandColor(tpl.palette.accent);
                        }}
                        className={`text-left p-2.5 rounded-[8px] border transition-colors ${
                          selected
                            ? "border-foreground ring-1 ring-foreground bg-secondary/50"
                            : "border-border bg-card hover:border-foreground/30"
                        }`}
                      >
                        <div className="flex items-center justify-between gap-1.5">
                          <span className="text-xs font-medium text-foreground truncate">{tpl.name}</span>
                          <span
                            className="w-3 h-3 rounded-full border border-black/15 shrink-0"
                            style={{ backgroundColor: tpl.palette.accent }}
                          />
                        </div>
                        <span className="text-[11px] text-muted-foreground block truncate mt-0.5">
                          {tpl.categoryLabel}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Guest accent color</label>
                  <div className="flex items-center gap-3">
                    <input
                      type="color"
                      value={brandColor}
                      onChange={(e) => setBrandColor(e.target.value)}
                      className="w-11 h-10 rounded-[8px] cursor-pointer border border-input bg-card p-1"
                    />
                    <span className="text-xs font-mono uppercase text-muted-foreground tabular-nums">
                      {brandColor}
                    </span>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Currency</label>
                  <select
                    value={currency}
                    onChange={(e) => setCurrency(e.target.value)}
                    className="w-full h-10 rounded-[8px] border border-input bg-card px-3 text-base text-foreground"
                  >
                    <option value="INR">INR (₹)</option>
                    <option value="USD">USD ($)</option>
                    <option value="EUR">EUR (€)</option>
                    <option value="GBP">GBP (£)</option>
                    <option value="AED">AED (د.إ)</option>
                  </select>
                </div>
              </div>

              <Button type="submit" className="w-full gap-2">
                Continue to tax & branch
                <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
              </Button>
            </form>
          </CardContent>
        </Card>
      )}

      {/* STEP 2: Branch & Tax Rules */}
      {step === 2 && (
        <Card>
          <CardHeader>
            <CardTitle className="text-xl font-medium">Branch and tax settings</CardTitle>
            <CardDescription>
              Tax rules are configurable per venue and never hardcoded
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleFinishStep2} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Branch name</label>
                  <Input required value={branchName} onChange={(e) => setBranchName(e.target.value)} />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Branch code</label>
                  <Input required value={branchCode} onChange={(e) => setBranchCode(e.target.value)} />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Tax label</label>
                  <Input
                    required
                    value={taxName}
                    onChange={(e) => setTaxName(e.target.value)}
                    placeholder="GST, VAT, or Tax"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Tax rate (%)</label>
                  <Input
                    type="number"
                    step="0.1"
                    required
                    value={taxRate}
                    onChange={(e) => setTaxRate(e.target.value)}
                  />
                </div>
              </div>

              <label className="p-3.5 rounded-[10px] border border-border bg-secondary/50 flex items-center justify-between cursor-pointer">
                <div>
                  <span className="text-sm font-medium text-foreground block">
                    Catalog prices include tax
                  </span>
                  <span className="text-xs text-muted-foreground">
                    Extract tax backward from displayed prices at checkout
                  </span>
                </div>
                <input
                  type="checkbox"
                  checked={taxInclusive}
                  onChange={(e) => setTaxInclusive(e.target.checked)}
                  className="w-5 h-5 rounded cursor-pointer accent-brand"
                />
              </label>

              <p className="text-xs text-muted-foreground">
                Please confirm legal invoicing requirements with your accountant
              </p>

              <div className="flex gap-3 pt-1">
                <Button type="button" variant="outline" onClick={() => setStep(1)} className="w-1/3">
                  Back
                </Button>
                <Button type="submit" className="w-2/3 gap-2">
                  Continue to spots & menu
                  <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      {/* STEP 3: Spots & Initial Offering with Photo Upload / Camera */}
      {step === 3 && (
        <Card>
          <CardHeader>
            <CardTitle className="text-xl font-medium">Spots and starter offering</CardTitle>
            <CardDescription>
              Create your numbered QR spots and first catalog item
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleFinishStep3} className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">
                  Number of {BUSINESS_TYPE_TEMPLATES[businessType].spotTermPlural.toLowerCase()}
                </label>
                <Input
                  type="number"
                  min="1"
                  max="100"
                  required
                  value={spotsCount}
                  onChange={(e) => setSpotsCount(parseInt(e.target.value) || 1)}
                />
                <p className="text-xs text-muted-foreground font-mono tabular-nums">
                  Creates {BUSINESS_TYPE_TEMPLATES[businessType].spotTerm} 1 to{" "}
                  {BUSINESS_TYPE_TEMPLATES[businessType].spotTerm} {spotsCount}
                </p>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">Initial category</label>
                <Input
                  required
                  value={categoryName}
                  onChange={(e) => setCategoryName(e.target.value)}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Offering name</label>
                  <Input
                    required
                    value={offeringName}
                    onChange={(e) => setOfferingName(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Price ({currency})</label>
                  <Input
                    type="number"
                    required
                    value={offeringPrice}
                    onChange={(e) => setOfferingPrice(e.target.value)}
                  />
                </div>
              </div>

              <OfferingImagePicker value={offeringImageUrl} onChange={setOfferingImageUrl} />

              <div className="flex gap-3 pt-1">
                <Button type="button" variant="outline" onClick={() => setStep(2)} className="w-1/3">
                  Back
                </Button>
                <Button type="submit" className="w-2/3 gap-2">
                  Generate QR pack
                  <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      {/* STEP 4: Ready & Bulk QR Pack Download */}
      {step === 4 && (
        <Card className="text-center">
          <CardHeader>
            <CardTitle className="text-2xl font-medium">Setup complete</CardTitle>
            <CardDescription>
              {spotsCount} spots and QR routes are ready for {businessName}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="p-4 bg-white rounded-2xl border border-border inline-block space-y-2">
              {sampleQrUrl && (
                <img src={sampleQrUrl} alt="Sample Spot 1 QR code" className="w-48 h-48 mx-auto object-contain" />
              )}
              <p className="font-mono text-xs text-muted-foreground tabular-nums">
                {businessName} · Spot 1
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Button onClick={handleDownloadBulkPack} variant="outline" className="w-full sm:w-auto gap-2">
                <Download className="w-4 h-4" strokeWidth={1.5} />
                Download {spotsCount} QRs (PDF)
              </Button>
              <Button
                onClick={() => router.push("/app")}
                className="w-full sm:w-auto gap-2"
              >
                Open workspace
                <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

export default function OnboardingPage() {
  return (
    <Suspense fallback={<div className="p-8 text-center text-sm text-muted-foreground">Loading setup</div>}>
      <OnboardingWizardContent />
    </Suspense>
  );
}
