"use client";

import { useState } from "react";
import Link from "next/link";
import { Mail, CheckCircle2, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

export default function ForgotPasswordPage() {
  const [submitted, setSubmitted] = useState(false);
  const [email, setEmail] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <Card className="shadow-lg">
      <CardHeader className="space-y-1">
        <CardTitle className="text-2xl text-center">Reset Password</CardTitle>
        <CardDescription className="text-center">
          Enter your registered email address and we&apos;ll send a reset link
        </CardDescription>
      </CardHeader>
      <CardContent>
        {submitted ? (
          <div className="text-center space-y-4 py-4">
            <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto" />
            <h4 className="font-bold text-lg">Check Your Inbox</h4>
            <p className="text-xs text-muted-foreground">
              We&apos;ve dispatched a password reset link to <strong className="text-foreground">{email}</strong>.
            </p>
            <Link href="/login" className="block pt-2">
              <Button variant="outline" className="w-full">
                Back to Login
              </Button>
            </Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Email Address</label>
              <div className="relative">
                <Input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="owner@yourbusiness.com"
                  className="pl-10"
                />
                <Mail className="w-4 h-4 text-muted-foreground absolute left-3.5 top-3.5" />
              </div>
            </div>

            <Button type="submit" className="w-full gap-2">
              Send Reset Link <ArrowRight className="w-4 h-4" />
            </Button>

            <div className="text-center pt-2">
              <Link href="/login" className="text-xs text-muted-foreground hover:underline">
                Remember your password? Log in
              </Link>
            </div>
          </form>
        )}
      </CardContent>
    </Card>
  );
}
