"use client";

import { useState } from "react";
import { Mail, Phone, MessageSquare, CheckCircle2, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { siteConfig } from "@/config/site";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="py-16 md:py-24">
      <div className="container mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto space-y-4 mb-16">
          <span className="text-xs font-bold uppercase tracking-wider text-blue-600">Get In Touch</span>
          <h1 className="text-4xl sm:text-5xl font-normal tracking-[-0.03em] text-foreground">We&apos;re here to help</h1>
          <p className="text-muted-foreground text-lg">
            Have questions about integrations, hardware printers, or custom brand domains? Talk with our product team.
          </p>
        </div>

        <div className="grid md:grid-cols-12 gap-8 items-start">
          <div className="md:col-span-5 space-y-6">
            <div className="p-6 rounded-2xl bg-card border border-border space-y-4">
              <h3 className="font-bold text-lg text-foreground">Contact Channels</h3>

              <div className="flex items-center gap-3 text-sm">
                <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Support & Sales Email</p>
                  <a href={`mailto:${siteConfig.contactEmail}`} className="font-semibold text-foreground hover:underline">
                    {siteConfig.contactEmail}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-3 text-sm">
                <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                  <MessageSquare className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">WhatsApp Instant Support</p>
                  <a
                    href="https://wa.me/919876543210"
                    target="_blank"
                    rel="noreferrer"
                    className="font-semibold text-emerald-600 hover:underline"
                  >
                    +91 98765 43210 (Chat Now)
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-3 text-sm">
                <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Phone Hours</p>
                  <p className="font-semibold text-foreground">Mon - Sat: 9:00 AM - 9:00 PM IST</p>
                </div>
              </div>
            </div>
          </div>

          <div className="md:col-span-7">
            <Card>
              <CardHeader>
                <CardTitle>Send Us a Message</CardTitle>
              </CardHeader>
              <CardContent>
                {submitted ? (
                  <div className="text-center py-8 space-y-3">
                    <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto" />
                    <h4 className="font-bold text-lg">Message Delivered</h4>
                    <p className="text-xs text-muted-foreground">
                      Thanks for reaching out! A specialist will reply to your email within 2 business hours.
                    </p>
                    <Button onClick={() => setSubmitted(false)} variant="outline" size="sm">
                      Send another
                    </Button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Your Name</label>
                      <Input required placeholder="Karan Patel" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Business / Email</label>
                      <Input type="email" required placeholder="karan@example.com" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Message</label>
                      <textarea
                        rows={4}
                        required
                        placeholder="Tell us about your business and what you're looking for..."
                        className="w-full rounded-lg border border-input bg-background p-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                      />
                    </div>
                    <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white gap-2">
                      <Send className="w-4 h-4" /> Send Message
                    </Button>
                  </form>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
