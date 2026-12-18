"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, Building2, Mail, Lock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

export default function SignupPage() {
  const router = useRouter();
  const [businessName, setBusinessName] = useState("");
  const [businessType, setBusinessType] = useState("restaurant");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      router.push(`/onboarding?name=${encodeURIComponent(businessName)}&type=${businessType}`);
    }, 500);
  };

  return (
    <Card>
      <CardHeader className="space-y-1.5">
        <CardTitle className="text-2xl font-medium tracking-[-0.02em]">Create your workspace</CardTitle>
        <CardDescription>
          Configure your spots, offerings, and QR pack in five minutes
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground">Business name</label>
            <div className="relative">
              <Input
                required
                value={businessName}
                onChange={(e) => setBusinessName(e.target.value)}
                placeholder="Copper Oven Bakery"
                className="pl-10"
              />
              <Building2 className="w-4 h-4 text-muted-foreground absolute left-3 top-3" strokeWidth={1.5} />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground">Venue type</label>
            <select
              value={businessType}
              onChange={(e) => setBusinessType(e.target.value)}
              className="w-full h-10 rounded-[8px] border border-input bg-card px-3 py-2 text-base text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            >
              <option value="restaurant">Restaurant / Cafe (Tables & bar)</option>
              <option value="salon">Salon / Spa (Chairs & rooms)</option>
              <option value="hotel">Hotel / Banquet (Rooms & halls)</option>
              <option value="clinic">Clinic / Diagnostics (Bays & counters)</option>
              <option value="other">Other service business</option>
            </select>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground">Work email</label>
            <div className="relative">
              <Input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="owner@venue.com"
                className="pl-10"
              />
              <Mail className="w-4 h-4 text-muted-foreground absolute left-3 top-3" strokeWidth={1.5} />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground">Password</label>
            <div className="relative">
              <Input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Minimum 8 characters"
                className="pl-10"
              />
              <Lock className="w-4 h-4 text-muted-foreground absolute left-3 top-3" strokeWidth={1.5} />
            </div>
          </div>

          <Button type="submit" disabled={loading} className="w-full gap-2">
            {loading ? "Setting up" : "Continue to setup"}
            <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
          </Button>

          <p className="text-center text-xs text-muted-foreground">
            By continuing you agree to our{" "}
            <Link href="/terms" className="underline underline-offset-4">Terms</Link> and{" "}
            <Link href="/privacy" className="underline underline-offset-4">Privacy policy</Link>
          </p>

          <div className="pt-2 text-center text-xs text-muted-foreground">
            Already have an account?{" "}
            <Link href="/login" className="font-medium text-foreground underline underline-offset-4">
              Log in
            </Link>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
