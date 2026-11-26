"use client";

import React from "react";
import Link from "next/link";
import { AlertTriangle, X, Trash2, ExternalLink, FileText, Receipt } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AbuseReport } from "@/data/reports";
import { formatDateRel } from "@/lib/utils";

export interface AdminPasteRow {
  slug: string;
  title: string | null;
  syntax: string;
  visibility: string;
  burnAfterReading: boolean;
  isProtected: boolean;
  createdAt: string;
  expiresAt: string | null;
}

export interface AdminAuditRow {
  id: string;
  action: string;
  targetType: string;
  targetId: string;
  createdAt: string;
}

export function AdminReportsTable({
  reports,
  pendingCount,
  loading,
  confirmKey,
  onSetConfirmKey,
  onRunAction,
}: {
  reports: AbuseReport[];
  pendingCount: number;
  loading: boolean;
  confirmKey: string | null;
  onSetConfirmKey: (key: string | null) => void;
  onRunAction: (payload: Record<string, unknown>) => void;
}) {
  return (
    <section className="border border-outline-variant rounded bg-surface-container-lowest overflow-hidden">
      <div className="p-space-md bg-surface-container-low border-b border-outline-variant flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <AlertTriangle className="w-4 h-4 text-error" />
          <h2 className="text-headline-sm font-semibold text-on-surface">Abuse Reports Queue</h2>
        </div>
        <span className="text-[12px] font-sans text-on-surface-variant">{pendingCount} pending</span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse text-[12px]">
          <thead>
            <tr className="border-b border-outline-variant bg-surface-container text-on-surface-variant text-[11px] font-sans font-medium">
              <th className="py-2.5 px-space-md">Paste</th>
              <th className="py-2.5 px-space-md">Violation</th>
              <th className="py-2.5 px-space-md">Details</th>
              <th className="py-2.5 px-space-md">Reporter</th>
              <th className="py-2.5 px-space-md">Reported</th>
              <th className="py-2.5 px-space-md">Status</th>
              <th className="py-2.5 px-space-md text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-outline-variant">
            {reports.map((r) => (
              <tr key={r.id} className="hover:bg-surface-container-low transition-colors">
                <td className="py-2.5 px-space-md font-semibold text-on-surface">
                  <Link href={`/p/${r.targetSlug}`} target="_blank" className="text-primary hover:underline flex items-center gap-1">
                    <span>/p/{r.targetSlug}</span>
                    <ExternalLink className="w-3 h-3" />
                  </Link>
                </td>
                <td className="py-2.5 px-space-md">
                  <span className="px-1.5 py-0.5 rounded bg-error-container text-on-error-container uppercase font-bold text-[10px]">
                    {r.violationCategory}
                  </span>
                </td>
                <td className="py-2.5 px-space-md font-sans text-on-surface max-w-xs truncate" title={r.details}>
                  {r.details || "No comments provided"}
                </td>
                <td className="py-2.5 px-space-md text-outline font-sans">{r.reporterEmail || "Anonymous"}</td>
                <td className="py-2.5 px-space-md text-outline">{formatDateRel(r.createdAt)}</td>
                <td className="py-2.5 px-space-md uppercase font-semibold text-[10px]">{r.status}</td>
                <td className="py-2.5 px-space-md text-right">
                  {r.status === "pending" && (
                    <div className="inline-flex flex-wrap items-center justify-end gap-1.5">
                      <Button variant="secondary" size="sm" onClick={() => onRunAction({ action: "dismiss_report", reportId: r.id })}>
                        <X className="w-3.5 h-3.5 mr-1" />
                        <span>Dismiss</span>
                      </Button>
                      {confirmKey === `rep:${r.id}` ? (
                        <Button
                          variant="destructive"
                          size="sm"
                          onClick={() => onRunAction({ action: "purge_paste", targetSlug: r.targetSlug, reportId: r.id })}
                        >
                          Confirm Purge
                        </Button>
                      ) : (
                        <Button variant="destructive" size="sm" onClick={() => onSetConfirmKey(`rep:${r.id}`)}>
                          <Trash2 className="w-3.5 h-3.5 mr-1" />
                          <span>Purge</span>
                        </Button>
                      )}
                    </div>
                  )}
                </td>
              </tr>
            ))}
            {reports.length === 0 && (
              <tr>
                <td colSpan={7} className="text-center py-8 text-outline">
                  {loading ? "Loading reports..." : "No abuse reports in queue."}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export function AdminPastesTable({
  pastes,
  filter,
  onFilterChange,
  loading,
  confirmKey,
  onSetConfirmKey,
  onRunAction,
}: {
  pastes: AdminPasteRow[];
  filter: string;
  onFilterChange: (v: string) => void;
  loading: boolean;
  confirmKey: string | null;
  onSetConfirmKey: (key: string | null) => void;
  onRunAction: (payload: Record<string, unknown>) => void;
}) {
  return (
    <section className="border border-outline-variant rounded bg-surface-container-lowest overflow-hidden">
      <div className="p-space-md bg-surface-container-low border-b border-outline-variant flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <FileText className="w-4 h-4 text-primary" />
          <h2 className="text-headline-sm font-semibold text-on-surface">Active Pastes</h2>
        </div>
        <input
          type="text"
          value={filter}
          onChange={(e) => onFilterChange(e.target.value)}
          placeholder="Filter by slug or title..."
          className="w-full sm:w-64 min-h-[40px] sm:min-h-[34px] px-3 py-1.5 bg-surface-container-lowest border border-outline-variant rounded text-base sm:text-xs text-on-surface focus-visible:outline-none focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/40"
        />
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse text-[12px]">
          <thead>
            <tr className="border-b border-outline-variant bg-surface-container text-on-surface-variant text-[11px] font-sans font-medium">
              <th className="py-2.5 px-space-md">Slug</th>
              <th className="py-2.5 px-space-md">Title</th>
              <th className="py-2.5 px-space-md">Syntax</th>
              <th className="py-2.5 px-space-md">Visibility</th>
              <th className="py-2.5 px-space-md">Created</th>
              <th className="py-2.5 px-space-md text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-outline-variant">
            {pastes.map((p) => (
              <tr key={p.slug} className="hover:bg-surface-container-low transition-colors">
                <td className="py-2.5 px-space-md font-mono">
                  <Link href={`/p/${p.slug}`} target="_blank" className="text-primary hover:underline">
                    /p/{p.slug}
                  </Link>
                </td>
                <td className="py-2.5 px-space-md font-sans text-on-surface truncate max-w-[200px]">
                  {p.title || `untitled.${p.syntax}`}
                </td>
                <td className="py-2.5 px-space-md font-mono text-on-surface-variant">{p.syntax}</td>
                <td className="py-2.5 px-space-md font-mono text-on-surface-variant">{p.visibility}</td>
                <td className="py-2.5 px-space-md text-outline">{formatDateRel(p.createdAt)}</td>
                <td className="py-2.5 px-space-md text-right">
                  {confirmKey === `paste:${p.slug}` ? (
                    <Button variant="destructive" size="sm" onClick={() => onRunAction({ action: "purge_paste", targetSlug: p.slug })}>
                      Confirm Purge
                    </Button>
                  ) : (
                    <Button variant="destructive" size="sm" onClick={() => onSetConfirmKey(`paste:${p.slug}`)}>
                      <Trash2 className="w-3.5 h-3.5 mr-1" />
                      <span>Purge</span>
                    </Button>
                  )}
                </td>
              </tr>
            ))}
            {pastes.length === 0 && (
              <tr>
                <td colSpan={6} className="text-center py-8 text-outline">
                  {loading ? "Loading active pastes..." : "No active pastes found."}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export function AdminAuditTable({ auditLogs, loading }: { auditLogs: AdminAuditRow[]; loading: boolean }) {
  return (
    <section className="border border-outline-variant rounded bg-surface-container-lowest overflow-hidden">
      <div className="p-space-md bg-surface-container-low border-b border-outline-variant flex items-center gap-2">
        <Receipt className="w-4 h-4 text-secondary" />
        <h2 className="text-headline-sm font-semibold text-on-surface">Moderation Audit Log</h2>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse text-[12px]">
          <thead>
            <tr className="border-b border-outline-variant bg-surface-container text-on-surface-variant text-[11px] font-sans font-medium">
              <th className="py-2.5 px-space-md">Action</th>
              <th className="py-2.5 px-space-md">Target Type</th>
              <th className="py-2.5 px-space-md">Target ID</th>
              <th className="py-2.5 px-space-md">Timestamp</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-outline-variant">
            {auditLogs.map((log) => (
              <tr key={log.id} className="hover:bg-surface-container-low transition-colors">
                <td className="py-2.5 px-space-md font-mono font-medium text-on-surface">{log.action}</td>
                <td className="py-2.5 px-space-md font-mono text-on-surface-variant">{log.targetType}</td>
                <td className="py-2.5 px-space-md font-mono text-primary">{log.targetId}</td>
                <td className="py-2.5 px-space-md text-outline">{formatDateRel(log.createdAt)}</td>
              </tr>
            ))}
            {auditLogs.length === 0 && (
              <tr>
                <td colSpan={4} className="text-center py-8 text-outline">
                  {loading ? "Loading audit logs..." : "No recorded moderation actions yet."}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
