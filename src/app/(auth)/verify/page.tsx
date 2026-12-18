import Link from "next/link";
import { MailCheck, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

export default function VerifyEmailPage() {
  return (
    <Card className="shadow-lg text-center">
      <CardHeader className="space-y-2">
        <div className="w-14 h-14 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center mx-auto mb-2">
          <MailCheck className="w-7 h-7" />
        </div>
        <CardTitle className="text-2xl">Verify Your Email</CardTitle>
        <CardDescription>
          We sent a verification link to your email address. Please click it to confirm your account and publish your live customer menu.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <Link href="/app">
          <Button className="w-full gap-2">
            Open workspace <ArrowRight className="w-4 h-4" />
          </Button>
        </Link>
        <p className="text-xs text-muted-foreground">
          Didn&apos;t receive the email? Check your spam folder or{" "}
          <button className="text-foreground font-medium underline underline-offset-4">Resend email</button>
        </p>
      </CardContent>
    </Card>
  );
}
