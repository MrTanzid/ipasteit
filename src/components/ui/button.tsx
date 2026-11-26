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
          "inline-flex items-center justify-center font-medium transition-colors duration-150 ease-out disabled:opacity-50 disabled:pointer-events-none enabled:active:scale-[0.96] select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1 focus-visible:ring-offset-surface",
          variant === "primary" &&
            "bg-primary-container text-on-primary hover:brightness-110 border border-transparent font-semibold",
          variant === "secondary" &&
            "bg-surface-container-lowest border border-outline-variant text-on-surface hover:bg-surface-container-low",
          variant === "destructive" &&
            "bg-surface-container-lowest border border-error text-error hover:bg-error hover:text-white",
          variant === "ghost" &&
            "bg-transparent text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low border border-transparent",
          variant === "outline" &&
            "border border-outline text-on-surface bg-transparent hover:bg-surface-container-low",
          size === "sm" && "px-2.5 py-1 text-label-mono text-[11px] rounded min-h-[36px] sm:min-h-[28px]",
          size === "md" && "px-3 py-1.5 text-label-md rounded min-h-[42px] sm:min-h-[34px]",
          size === "lg" && "px-4 py-2.5 text-headline-sm rounded min-h-[46px]",
          size === "icon" && "min-w-[44px] min-h-[44px] sm:min-w-[36px] sm:min-h-[36px] p-1.5 rounded",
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
