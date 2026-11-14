"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  FileSearch,
  Users,
  Gavel,
  Activity,
  Receipt,
  Sliders,
  Shield,
} from "lucide-react";
import { cn } from "@/lib/utils";

export function AdminSidebar() {
  const pathname = usePathname();
  const currentPath = pathname || "/";

  const links = [
    {
      href: "/admin",
      label: "Overview",
      icon: <LayoutDashboard className="w-4 h-4 text-primary" />,
      tag: "LIVE",
      exact: true,
    },
    {
      href: "/admin/pastes",
      label: "Pastes Moderation",
      icon: <FileSearch className="w-4 h-4 text-secondary" />,
      tag: "3 flagged",
    },
    {
      href: "/admin/users",
      label: "Users & Accounts",
      icon: <Users className="w-4 h-4 text-secondary" />,
      tag: "48.2k",
    },
    {
      href: "/admin/reports",
      label: "Abuse Reports",
      icon: <Gavel className="w-4 h-4 text-error" />,
      tag: "2 pending",
      tagError: true,
    },
    {
      href: "/admin/audit-logs",
      label: "Audit Log",
      icon: <Receipt className="w-4 h-4 text-secondary" />,
    },
  ];

  return (
    <aside className="w-full md:w-64 border-b md:border-b-0 md:border-r border-outline-variant bg-surface-container-lowest flex-shrink-0">
      <div className="p-space-md border-b border-outline-variant flex items-center justify-between">
        <span className="text-[12px] font-sans text-on-surface-variant font-medium">
          Admin Portal
        </span>
      </div>

      <nav className="p-space-xs flex flex-col gap-0.5">
        {links.map((link) => {
          const isActive = link.exact ? currentPath === link.href : currentPath.startsWith(link.href);
          return (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "flex items-center justify-between px-space-md py-space-sm text-label-md transition-colors",
                isActive
                  ? "bg-surface-container-low text-primary font-semibold border-l-2 border-primary"
                  : "text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low"
              )}
            >
              <div className="flex items-center gap-space-sm">
                {link.icon}
                <span>{link.label}</span>
              </div>
              {link.tag && (
                <span
                  className={cn(
                    "font-mono text-[10px] px-1.5 py-0.2 rounded border",
                    link.tagError
                      ? "bg-error-container text-on-error-container border-error/20 font-semibold"
                      : "bg-secondary-container text-on-secondary-container border-outline-variant"
                  )}
                >
                  {link.tag}
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      {/* Cluster Shield bottom status */}
      <div className="m-space-md p-space-sm border border-outline-variant bg-surface-container-low rounded">
        <div className="flex items-center gap-1.5 font-mono text-[11px] font-semibold text-secondary mb-1">
          <Shield className="w-3.5 h-3.5 text-primary" />
          <span>CLUSTER SHIELD</span>
        </div>
        <p className="font-mono text-[11px] text-on-surface-variant leading-tight">
          BLAKE3 hash-audit chain verified up to block #4,921,802.
        </p>
      </div>
    </aside>
  );
}
