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
          "w-full px-2.5 py-1.5 bg-surface-container-lowest border border-outline-variant rounded text-body-md text-on-surface transition-colors",
          "focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary",
          mono && "font-mono text-label-mono text-[12px]",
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

