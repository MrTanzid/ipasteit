"use client";

import React from "react";
import { Gavel, FileSearch, Receipt } from "lucide-react";
import { cn } from "@/lib/utils";

export type AdminView = "queue" | "pastes" | "audit";

export interface AdminSidebarProps {
  activeView: AdminView;
  onSelectView: (view: AdminView) => void;
  pendingCount: number;
  activePastesCount: number;
}

export function AdminSidebar({
  activeView,
  onSelectView,
  pendingCount,
  activePastesCount,
}: AdminSidebarProps) {
  const items: Array<{
    id: AdminView;
    label: string;
    icon: React.ReactNode;
    count?: number;
    highlightError?: boolean;
  }> = [
    {
      id: "queue",
      label: "Abuse Reports",
      icon: <Gavel className="w-4 h-4 text-error shrink-0" />,
      count: pendingCount,
      highlightError: pendingCount > 0,
    },
    {
      id: "pastes",
      label: "Active Pastes",
      icon: <FileSearch className="w-4 h-4 text-primary shrink-0" />,
      count: activePastesCount,
    },
    {
      id: "audit",
      label: "Audit Log",
      icon: <Receipt className="w-4 h-4 text-secondary shrink-0" />,
    },
  ];

  return (
    <aside className="w-full md:w-64 border-b md:border-b-0 md:border-r border-outline-variant bg-surface-container-lowest flex-shrink-0">
      <div className="p-space-md border-b border-outline-variant">
        <span className="text-[12px] font-sans text-on-surface-variant font-medium">
          Moderation Console
        </span>
      </div>

      <nav aria-label="Admin sections" className="p-space-xs flex flex-col gap-1">
        {items.map((item) => {
          const isActive = activeView === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectView(item.id)}
              className={cn(
                "w-full min-h-[44px] flex items-center justify-between px-space-md py-space-sm text-label-md rounded-sm transition-colors text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
                isActive
                  ? "bg-surface-container-low text-primary font-semibold border-l-2 border-primary"
                  : "text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low"
              )}
            >
              <span className="flex items-center gap-space-sm">
                {item.icon}
                <span>{item.label}</span>
              </span>
              {typeof item.count === "number" && (
                <span
                  className={cn(
                    "font-mono text-[11px] px-1.5 py-0.5 rounded border tabular-nums",
                    item.highlightError
                      ? "bg-error-container text-on-error-container border-error/20 font-semibold"
                      : "bg-secondary-container text-on-secondary-container border-outline-variant"
                  )}
                >
                  {item.count}
                </span>
              )}
            </button>
          );
        })}
      </nav>
    </aside>
  );
}
