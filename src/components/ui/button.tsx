import * as React from "react";
import { cn } from "@/lib/utils";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "destructive" | "outline" | "secondary" | "ghost" | "link" | "brand";
  size?: "default" | "sm" | "lg" | "icon";
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "default", size = "default", ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center whitespace-nowrap rounded-[10px] font-medium transition-[color,background-color,border-color,transform] duration-150 ease-craft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 min-h-[44px] min-w-[44px] active:scale-[0.98]",
          {
            "bg-primary text-primary-foreground shadow-[0_1px_2px_rgba(28,25,23,0.08),inset_0_1px_0_rgba(255,255,255,0.1)] hover:bg-primary/90":
              variant === "default",
            "bg-brand text-brand-foreground shadow-[0_1px_2px_rgba(28,25,23,0.08),inset_0_1px_0_rgba(255,255,255,0.14)] hover:bg-brand/90":
              variant === "brand",
            "bg-destructive text-destructive-foreground hover:bg-destructive/90":
              variant === "destructive",
            "border border-border bg-card hover:bg-secondary text-foreground":
              variant === "outline",
            "bg-secondary text-secondary-foreground hover:bg-secondary/80":
              variant === "secondary",
            "hover:bg-secondary text-foreground": variant === "ghost",
            "text-foreground underline-offset-4 hover:underline min-h-0 min-w-0":
              variant === "link",
            "h-10 px-4 py-2 text-sm": size === "default",
            "h-9 rounded-[8px] px-3 text-[13px] min-h-[36px]": size === "sm",
            "h-12 rounded-[10px] px-6 text-[15px] font-medium": size === "lg",
            "h-10 w-10 p-0": size === "icon",
          },
          className
        )}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";
