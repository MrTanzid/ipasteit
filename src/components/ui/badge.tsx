import React from "react";
import { cn } from "@/lib/utils";

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "default" | "primary" | "secondary" | "success" | "error" | "warning";
}

export function Badge({ className, variant = "default", children, ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center px-1.5 py-0.5 rounded text-label-mono text-[11px] font-medium border",
        variant === "default" && "bg-surface-container text-on-surface-variant border-outline-variant",
        variant === "primary" && "bg-primary-fixed text-on-primary-fixed border-primary-fixed-dim",
        variant === "secondary" && "bg-secondary-fixed text-on-secondary-fixed border-secondary-fixed-dim",
        variant === "success" && "bg-tertiary-container text-on-tertiary-container border-tertiary",
        variant === "error" && "bg-error-container text-on-error-container border-error/30 font-semibold",
        variant === "warning" && "bg-amber-100 text-amber-900 border-amber-300 dark:bg-amber-950 dark:text-amber-200",
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}

