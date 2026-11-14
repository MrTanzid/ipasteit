"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Shield, AlertTriangle, Check, X, Trash2, ExternalLink } from "lucide-react";
import { AdminSidebar } from "@/components/admin/admin-sidebar";
import { MetricCard } from "@/components/dashboard/metric-card";
import { Button } from "@/components/ui/button";
import { getAbuseReports, updateReportStatus, AbuseReport } from "@/data/reports";
import { deletePaste } from "@/data/pastes";
import { formatDateRel } from "@/lib/utils";
import { getCurrentUser } from "@/data/auth";

export function AdminModerationScreen() {
  const router = useRouter();
  const [reports, setReports] = useState<AbuseReport[]>([]);
  const [loading, setLoading] = useState(true);

  const loadReports = async () => {
    setLoading(true);
    const data = await getAbuseReports();
    setReports(data);
    setLoading(false);
  };

  useEffect(() => {
    getCurrentUser().then((u) => {
      if (!u || u.role !== "admin") {
        router.push("/login");
      } else {
        loadReports();
      }
    });
  }, []);

  const handleDismiss = async (id: string) => {
    await updateReportStatus(id, "dismissed");
    await loadReports();
  };

  const handleHardPurge = async (report: AbuseReport) => {
    if (!confirm(`Hard purge paste /p/${report.targetSlug}?`)) return;
    await deletePaste(report.targetSlug);
    await updateReportStatus(report.id, "resolved");
    await loadReports();
  };

  return (
    <div className="flex-1 flex flex-col md:flex-row w-full max-w-[100vw] overflow-x-hidden min-h-screen">
      <AdminSidebar />

      <main className="flex-1 min-w-0 bg-surface flex flex-col p-space-md md:p-space-xl gap-space-xl">
        {/* Overview row */}
        <section>
          <div className="flex items-center justify-between mb-space-sm">
            <h1 className="text-headline-md font-bold text-on-surface tracking-tight">
              Moderation & Abuse Queue
            </h1>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-space-md">
            <MetricCard label="Active Pastes" value="148,291" />
            <MetricCard label="Flagged Pastes" value="3" />
            <MetricCard label="Pending Reports" value={reports.filter(r => r.status === "pending").length} />
            <MetricCard label="System Status" value="Healthy" subtextHighlight="All routes active" />
          </div>
        </section>

        {/* Live Abuse Reports Queue */}
        <section className="border border-outline-variant rounded bg-surface-container-lowest overflow-hidden">
          <div className="p-space-md bg-surface-container-low border-b border-outline-variant flex items-center justify-between">
            <div className="flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-error" />
              <h2 className="text-headline-sm font-semibold text-on-surface">
                Pending Abuse Reports
              </h2>
            </div>
            <span className="text-[12px] font-sans text-error bg-error-container/40 border border-error/20 px-2 py-0.5 rounded font-medium">
              {reports.filter((r) => r.status === "pending").length} actionable
            </span>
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
                    <td className="py-2.5 px-space-md text-outline font-sans">
                      {r.reporterEmail || "Anonymous"}
                    </td>
                    <td className="py-2.5 px-space-md text-outline">{formatDateRel(r.createdAt)}</td>
                    <td className="py-2.5 px-space-md uppercase font-semibold text-[10px]">
                      {r.status}
                    </td>
                    <td className="py-2.5 px-space-md text-right space-x-1.5">
                      {r.status === "pending" && (
                        <>
                          <Button
                            variant="secondary"
                            size="sm"
                            onClick={() => handleDismiss(r.id)}
                            className="text-secondary hover:text-on-surface text-[11px]"
                          >
                            <X className="w-3.5 h-3.5 mr-1" />
                            <span>Dismiss</span>
                          </Button>
                          <Button
                            variant="destructive"
                            size="sm"
                            onClick={() => handleHardPurge(r)}
                            className="text-[11px]"
                          >
                            <Trash2 className="w-3.5 h-3.5 mr-1" />
                            <span>Hard Purge</span>
                          </Button>
                        </>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
  );
}

export default AdminModerationScreen;
