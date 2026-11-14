import React from "react";
import { cn } from "@/lib/utils";

export interface MetricCardProps {
  label: string;
  value: string | number;
  subtext?: string;
  subtextHighlight?: string;
  icon?: React.ReactNode;
  footerLeft?: string;
  footerRight?: string;
  badge?: string;
  progressBarPct?: number;
}

export function MetricCard({
  label,
  value,
  subtext,
  subtextHighlight,
  icon,
  footerLeft,
  footerRight,
  badge,
  progressBarPct,
}: MetricCardProps) {
  return (
    <div className="bg-surface-container-lowest border border-outline-variant rounded p-space-md flex flex-col justify-between">
      <div className="flex items-center justify-between">
        <span className="font-mono text-label-mono text-on-surface-variant uppercase tracking-wider text-[11px]">
          {label}
        </span>
        {icon && <span className="text-outline">{icon}</span>}
      </div>

      <div className="my-2">
        <div className="flex items-baseline space-x-2">
          <span className="text-headline-lg font-bold text-on-surface tracking-tight font-mono tabular-nums">
            {value}
          </span>
          {subtextHighlight && (
            <span className="text-[12px] font-sans text-primary font-medium">
              {subtextHighlight}
            </span>
          )}
          {badge && (
            <span className="text-[11px] font-sans px-2 py-0.5 bg-surface-container border border-outline-variant text-on-surface rounded">
              {badge}
            </span>
          )}
        </div>

        {subtext && <p className="text-[12px] font-sans text-on-surface-variant mt-1">{subtext}</p>}

        {typeof progressBarPct === "number" && (
          <div className="w-full bg-surface-container h-1.5 mt-2 rounded overflow-hidden">
            <div
              className="bg-primary h-full transition-all duration-300"
              style={{ width: `${Math.min(100, Math.max(0, progressBarPct))}%` }}
            />
          </div>
        )}
      </div>

      {(footerLeft || footerRight) && (
        <div className="pt-2 border-t border-outline-variant flex items-center justify-between text-body-sm text-outline">
          <span>{footerLeft}</span>
          <span className="font-mono text-label-mono text-on-surface">{footerRight}</span>
        </div>
      )}
    </div>
  );
}

