"use client";

import React, { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import { AdminSidebar, AdminView } from "@/components/admin/admin-sidebar";
import {
  AdminReportsTable,
  AdminPastesTable,
  AdminAuditTable,
  AdminPasteRow,
  AdminAuditRow,
} from "@/components/admin/admin-tables";
import { MetricCard } from "@/components/dashboard/metric-card";
import { AbuseReport } from "@/data/reports";
import { getCurrentUser, getAccessToken } from "@/data/auth";

interface AdminCounts {
  activePastes: number;
  pendingReports: number;
  resolvedReports: number;
  storageBackend: string;
}

export function AdminModerationScreen() {
  const router = useRouter();
  const [activeView, setActiveView] = useState<AdminView>("queue");
  const [reports, setReports] = useState<AbuseReport[]>([]);
  const [pastes, setPastes] = useState<AdminPasteRow[]>([]);
  const [auditLogs, setAuditLogs] = useState<AdminAuditRow[]>([]);
  const [counts, setCounts] = useState<AdminCounts>({
    activePastes: 0,
    pendingReports: 0,
    resolvedReports: 0,
    storageBackend: "Unknown",
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [confirmKey, setConfirmKey] = useState<string | null>(null);
  const [pasteFilter, setPasteFilter] = useState("");

  const loadAdminData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const token = await getAccessToken();
      if (!token) {
        router.push("/login");
        return;
      }

      const res = await fetch("/api/admin", {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.status === 401 || res.status === 403) {
        setError("Admin privileges required to access moderation records.");
        setLoading(false);
        return;
      }
      if (!res.ok) {
        throw new Error("Failed to load moderation records.");
      }

      const data = await res.json();
      setReports(data.reports || []);
      setPastes(data.pastes || []);
      setAuditLogs(data.auditLogs || []);
      if (data.counts) setCounts(data.counts);
    } catch (err: any) {
      setError(err.message || "Unable to fetch admin data.");
    } finally {
      setLoading(false);
    }
  }, [router]);

  useEffect(() => {
    getCurrentUser().then((u) => {
      if (!u || u.role !== "admin") {
        router.push("/login");
      } else {
        loadAdminData();
      }
    });
  }, [loadAdminData, router]);

  const runAdminAction = async (payload: Record<string, unknown>) => {
    setError(null);
    const token = await getAccessToken();
    if (!token) {
      router.push("/login");
      return;
    }

    const res = await fetch("/api/admin", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(payload),
    });

    if (!res.ok) {
      const body = await res.json().catch(() => ({}));
      setError(body.error || "Moderation action failed.");
      return;
    }

    setConfirmKey(null);
    await loadAdminData();
  };

  const filteredPastes = pastes.filter(
    (p) =>
      !pasteFilter.trim() ||
      p.slug.toLowerCase().includes(pasteFilter.toLowerCase()) ||
      (p.title && p.title.toLowerCase().includes(pasteFilter.toLowerCase()))
  );

  return (
    <div className="flex-1 flex flex-col md:flex-row w-full max-w-[100vw] overflow-x-hidden min-h-screen">
      <AdminSidebar
        activeView={activeView}
        onSelectView={setActiveView}
        pendingCount={counts.pendingReports}
        activePastesCount={counts.activePastes}
      />

      <main className="flex-1 min-w-0 bg-surface flex flex-col p-space-md md:p-space-xl gap-space-lg">
        <section>
          <div className="flex items-center justify-between mb-space-sm">
            <h1 className="text-headline-md font-bold text-on-surface tracking-tight">
              Moderation Console
            </h1>
          </div>

          {error && (
            <div
              role="alert"
              className="mb-space-md p-3 rounded border border-error/40 bg-error-container/30 text-sm text-on-error-container"
            >
              {error}
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-space-md">
            <MetricCard label="Pending Reports" value={counts.pendingReports} />
            <MetricCard label="Resolved / Dismissed" value={counts.resolvedReports} />
            <MetricCard label="Active Pastes" value={counts.activePastes} />
            <MetricCard label="Storage Engine" value={counts.storageBackend} />
          </div>
        </section>

        {activeView === "queue" && (
          <AdminReportsTable
            reports={reports}
            pendingCount={counts.pendingReports}
            loading={loading}
            confirmKey={confirmKey}
            onSetConfirmKey={setConfirmKey}
            onRunAction={runAdminAction}
          />
        )}

        {activeView === "pastes" && (
          <AdminPastesTable
            pastes={filteredPastes}
            filter={pasteFilter}
            onFilterChange={setPasteFilter}
            loading={loading}
            confirmKey={confirmKey}
            onSetConfirmKey={setConfirmKey}
            onRunAction={runAdminAction}
          />
        )}

        {activeView === "audit" && <AdminAuditTable auditLogs={auditLogs} loading={loading} />}
      </main>
    </div>
  );
}

export default AdminModerationScreen;
