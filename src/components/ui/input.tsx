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
          "w-full px-3 py-1.5 bg-surface-container-lowest border border-outline-variant rounded text-body-md text-on-surface placeholder:text-outline-variant transition-colors",
          "focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary",
          mono && "font-mono text-code-md",
          className
        )}
        {...props}
      />
    );
  }
);

Input.displayName = "Input";

