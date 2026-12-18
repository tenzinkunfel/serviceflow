"use client";

import { useState } from "react";
import { UploadCloud, CheckCircle2, Camera, Sparkles, ArrowRight, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";

export default function SetupServicePage() {
  const [submitted, setSubmitted] = useState(false);
  const [files, setFiles] = useState<string[]>([]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const names = Array.from(e.target.files).map((f) => f.name);
      setFiles((prev) => [...prev, ...names]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="py-16 md:py-24">
      <div className="container mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 dark:bg-amber-950/60 text-amber-700 dark:text-amber-400 text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>100% Free VIP Onboarding Service</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-black tracking-tight text-foreground">
            Let Us Digitize Your Menu For You
          </h1>
          <p className="text-muted-foreground text-base sm:text-lg max-w-2xl mx-auto">
            Too busy running your outlet? Take photos of your paper menu or PDF, upload them here, and our menu experts will enter all categories, items, and pricing within 24 hours.
          </p>
        </div>

        {submitted ? (
          <Card className="text-center p-8 space-y-4 max-w-lg mx-auto border-emerald-500/20 bg-emerald-50/30 dark:bg-emerald-950/20">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-bold text-foreground">Request Received!</h3>
            <p className="text-sm text-muted-foreground">
              Our team has queued your menu photos. You will receive an email confirmation and WhatsApp notification as soon as your digital catalog is ready for preview.
            </p>
            <div className="pt-4">
              <Button onClick={() => setSubmitted(false)} variant="outline">
                Submit Another Request
              </Button>
            </div>
          </Card>
        ) : (
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle>Menu Digitizing Request Form</CardTitle>
              <CardDescription>
                Upload your menu pages (JPG, PNG, or WebP). We&apos;ll structure categories, prices, and tags for you.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Business / Brand Name *</label>
                    <Input required placeholder="e.g. Copper Chimney or Bella Salon" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Contact Person *</label>
                    <Input required placeholder="Your full name" />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Email Address *</label>
                    <Input type="email" required placeholder="owner@business.com" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">WhatsApp Number *</label>
                    <Input required placeholder="+91 98765 43210" />
                  </div>
                </div>

                {/* Upload Zone */}
                <div className="space-y-2">
                  <label className="text-sm font-medium">Upload Menu Photos / Scans *</label>
                  <label className="border-2 border-dashed border-border hover:border-blue-500 rounded-2xl p-8 flex flex-col items-center justify-center cursor-pointer bg-slate-50 dark:bg-slate-900/50 transition-colors">
                    <Camera className="w-10 h-10 text-muted-foreground mb-3" />
                    <span className="font-semibold text-sm text-foreground">Click to upload photos or take picture</span>
                    <span className="text-xs text-muted-foreground mt-1">PNG, JPG, WebP up to 5MB per image</span>
                    <input
                      type="file"
                      multiple
                      accept="image/jpeg,image/png,image/webp"
                      onChange={handleFileChange}
                      className="hidden"
                    />
                  </label>
                  {files.length > 0 && (
                    <div className="pt-2 flex flex-wrap gap-2">
                      {files.map((name, i) => (
                        <span key={i} className="px-2.5 py-1 text-xs rounded-lg bg-blue-50 text-blue-700 font-medium">
                          {name}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium">Special Notes or Instructions (Optional)</label>
                  <textarea
                    rows={3}
                    placeholder="e.g. Please mark items with (V) as Vegetarian, and prices include 5% GST."
                    className="w-full rounded-lg border border-input bg-background p-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                  />
                </div>

                <Button type="submit" size="lg" className="w-full bg-blue-600 hover:bg-blue-700 text-white gap-2">
                  Submit Menu for Free Digitization <ArrowRight className="w-4 h-4" />
                </Button>
              </form>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
