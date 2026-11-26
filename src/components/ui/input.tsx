import React, { InputHTMLAttributes, forwardRef } from "react";
import { cn } from "@/lib/utils";

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  mono?: boolean;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, mono = false, ...props }, ref) => {
    return (
      <input
        ref={ref}
        className={cn(
          "w-full px-3 py-1.5 bg-surface-container-lowest border border-outline-variant rounded text-base md:text-body-md text-on-surface placeholder:text-outline transition-colors",
          "focus-visible:outline-none focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/40",
          mono && "font-mono md:text-code-md",
          className
        )}
        {...props}
      />
    );
  }
);

Input.displayName = "Input";
