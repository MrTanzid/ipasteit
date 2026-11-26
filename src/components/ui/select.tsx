import React, { SelectHTMLAttributes, forwardRef } from "react";
import { cn } from "@/lib/utils";

export interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  mono?: boolean;
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  ({ className, mono = false, children, ...props }, ref) => {
    return (
      <select
        ref={ref}
        className={cn(
          "w-full px-2.5 py-1.5 bg-surface-container-lowest border border-outline-variant rounded text-base md:text-body-md text-on-surface transition-colors",
          "focus-visible:outline-none focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/40",
          mono && "font-mono md:text-label-mono",
          className
        )}
        {...props}
      >
        {children}
      </select>
    );
  }
);

Select.displayName = "Select";
