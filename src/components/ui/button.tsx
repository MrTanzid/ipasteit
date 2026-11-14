import React, { ButtonHTMLAttributes, forwardRef } from "react";
import { cn } from "@/lib/utils";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "destructive" | "ghost" | "outline";
  size?: "sm" | "md" | "lg" | "icon";
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "secondary", size = "md", children, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center font-medium transition-all duration-150 ease-out disabled:opacity-50 disabled:pointer-events-none active:scale-[0.97] active:transition-none select-none",
          // Variants
          variant === "primary" &&
            "bg-primary-container text-on-primary hover:brightness-105 active:brightness-95 border border-transparent font-semibold shadow-sm focus:outline-none focus:ring-2 focus:ring-aurora/50",
          variant === "secondary" &&
            "bg-surface-container-lowest border border-outline-variant text-on-surface hover:bg-surface-container-low",
          variant === "destructive" &&
            "bg-surface-container-lowest border border-error text-error hover:bg-error hover:text-white",
          variant === "ghost" &&
            "bg-transparent text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low border border-transparent",
          variant === "outline" &&
            "border border-outline text-on-surface bg-transparent hover:bg-surface-container-low",
          // Sizes
          size === "sm" && "px-2 py-0.5 text-label-mono text-[11px] rounded",
          size === "md" && "px-3 py-1.5 text-label-md rounded",
          size === "lg" && "px-4 py-2.5 text-headline-sm rounded",
          size === "icon" && "p-1.5 rounded",
          className
        )}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";

