"use client";

import { useState } from "react";
import { CalendarCheck, CheckCircle2, MessageSquare, Send, Building2, User, Mail, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";

export default function BookDemoPage() {
  const [submitted, setSubmitted] = useState(false);
  const [businessName, setBusinessName] = useState("");
  const [businessType, setBusinessType] = useState("restaurant");
  const [contactName, setContactName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [spotsCount, setSpotsCount] = useState("10-25");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="py-16 md:py-24">
      <div className="container mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center max-w-2xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-100 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 text-xs font-bold">
            <CalendarCheck className="w-3.5 h-3.5" />
            <span>Schedule a Personalized Walkthrough</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-black tracking-tight text-foreground">
            See ServiceFlow in Action
          </h1>
          <p className="text-muted-foreground text-base sm:text-lg">
            See how ServiceFlow adapts to your venue&apos;s spots, staff queue, and billing rules
          </p>
        </div>

        {submitted ? (
          <Card className="text-center p-8 space-y-4 max-w-lg mx-auto border-emerald-500/20 bg-emerald-50/30 dark:bg-emerald-950/20 shadow-lg">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-bold text-foreground">Demo Request Received!</h3>
            <p className="text-sm text-muted-foreground">
              Thank you, <strong className="text-foreground">{contactName}</strong>! Our sales engineering team will reach out via WhatsApp and email to confirm your preferred demonstration time.
            </p>
            <div className="pt-2">
              <a
                href="https://wa.me/919876543210"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-xs font-bold text-emerald-600 hover:underline"
              >
                <MessageSquare className="w-4 h-4" /> Need instant answers? Message us on WhatsApp
              </a>
            </div>
          </Card>
        ) : (
          <Card className="shadow-xl">
            <CardHeader>
              <CardTitle>Schedule Your 15-Minute Session</CardTitle>
              <CardDescription>
                Tell us about your venue so we can prepare a tailored demo environment.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Business / Venue Name *</label>
                    <Input
                      required
                      value={businessName}
                      onChange={(e) => setBusinessName(e.target.value)}
                      placeholder="e.g. Copper Oven Bistro or Luxe Salon"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium">Industry Classification</label>
                    <select
                      value={businessType}
                      onChange={(e) => setBusinessType(e.target.value)}
                      className="w-full h-11 rounded-lg border border-input bg-background px-3 text-base"
                    >
                      <option value="restaurant">Restaurant / Bar / Cafe</option>
                      <option value="salon">Salon / Spa / Wellness</option>
                      <option value="hotel">Hotel / Resort / Banquet</option>
                      <option value="clinic">Clinic / Healthcare / Diagnostics</option>
                      <option value="other">General Service / Repair Bay</option>
                    </select>
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Contact Person *</label>
                    <Input
                      required
                      value={contactName}
                      onChange={(e) => setContactName(e.target.value)}
                      placeholder="Your full name"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium">Number of Spots (Tables / Rooms / Chairs)</label>
                    <select
                      value={spotsCount}
                      onChange={(e) => setSpotsCount(e.target.value)}
                      className="w-full h-11 rounded-lg border border-input bg-background px-3 text-base"
                    >
                      <option value="1-10">1 - 10 Spots (Single outlet)</option>
                      <option value="10-25">10 - 25 Spots (Medium venue)</option>
                      <option value="25-50">25 - 50 Spots (High-traffic venue)</option>
                      <option value="50+">50+ Spots / Multi-Branch</option>
                    </select>
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Work Email Address *</label>
                    <Input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="owner@venue.com"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium">WhatsApp / Mobile Number *</label>
                    <Input
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98765 43210"
                    />
                  </div>
                </div>

                <Button type="submit" size="lg" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold gap-2">
                  <Send className="w-4 h-4" /> Request Demo Confirmation
                </Button>
              </form>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
