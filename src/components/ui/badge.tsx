import * as React from "react";
import { cn } from "@/lib/utils";

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "secondary" | "destructive" | "outline" | "success" | "brand";
}

export function Badge({ className, variant = "default", ...props }: BadgeProps) {
  return (
    <div
      className={cn(
        "inline-flex items-center rounded-[6px] border px-2 py-0.5 text-xs font-medium tabular-nums transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
        {
          "border-transparent bg-primary text-primary-foreground": variant === "default",
          "border-transparent bg-secondary text-secondary-foreground": variant === "secondary",
          "border-brand/25 bg-brand/10 text-brand": variant === "brand",
          "border-destructive/20 bg-destructive/10 text-destructive": variant === "destructive",
          "border-emerald-700/15 bg-emerald-600/10 text-emerald-700 dark:text-emerald-400": variant === "success",
          "border-border bg-transparent text-muted-foreground": variant === "outline",
        },
        className
      )}
      {...props}
    />
  );
}
