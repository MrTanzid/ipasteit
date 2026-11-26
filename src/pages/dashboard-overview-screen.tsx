"use client";

import React, { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Plus, Download, Key, FileText, Search, Shield } from "lucide-react";
import { SubHeaderBar } from "@/components/layout/sub-header-bar";
import { MetricCard } from "@/components/dashboard/metric-card";
import { Button } from "@/components/ui/button";
import { fetchDashboardClient, DashboardStats } from "@/data/dashboard";
import { deletePaste } from "@/data/pastes";
import { Paste, UserProfile } from "@/data/types";
import { formatDateRel } from "@/lib/utils";
import { getCurrentUser, getAccessToken } from "@/data/auth";

export function DashboardOverviewScreen() {
  const router = useRouter();
  const [user, setUser] = useState<UserProfile | null>(null);
  const [stats, setStats] = useState<DashboardStats>({
    totalPastes: 0,
    totalViews: 0,
    encryptedPastes: 0,
    burnPastes: 0,
  });
  const [pastes, setPastes] = useState<Paste[]>([]);
  const [search, setSearch] = useState("");
  const [confirmDeleteSlug, setConfirmDeleteSlug] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const loadData = useCallback(async () => {
    const token = await getAccessToken();
    if (!token) {
      router.push("/login");
      return;
    }
    try {
      const data = await fetchDashboardClient(token);
      setStats(data.stats);
      setPastes(data.pastes);
    } catch (err: any) {
      setError(err.message || "Failed to load dashboard data.");
    }
  }, [router]);

  useEffect(() => {
    getCurrentUser().then((u) => {
      if (!u) {
        router.push("/login");
      } else {
        setUser(u);
        loadData();
      }
    });
  }, [loadData, router]);

  const handleDelete = async (slug: string) => {
    const token = await getAccessToken();
    if (!token) return;
    const ok = await deletePaste(slug, undefined, user?.id, token);
    if (!ok) {
      setError("Failed to delete paste.");
      return;
    }
    setConfirmDeleteSlug(null);
    await loadData();
  };

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(pastes, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "ipasteit-pastes.json";
    a.click();
    URL.revokeObjectURL(url);
  };

  const filtered = pastes.filter(
    (p) =>
      p.status !== "deleted" &&
      ((p.title && p.title.toLowerCase().includes(search.toLowerCase())) ||
        p.slug.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <>
      <SubHeaderBar
        breadcrumbs={[
          { label: "user", href: "/dashboard" },
          { label: user?.displayName || "account", href: "/dashboard" },
          { label: "dashboard" },
        ]}
        tag="Account"
        tagVariant="default"
      />

      <main className="flex-1 w-full max-w-[1440px] mx-auto px-space-lg md:px-margin-lg py-space-lg space-y-space-lg">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-outline-variant pb-space-md">
          <div>
            <h1 className="text-headline-md font-bold text-on-surface">Developer Dashboard</h1>
            <p className="text-body-sm text-on-surface-variant">
              Manage your saved snippets and default editor preferences.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Link
              href="/"
              className="inline-flex items-center justify-center gap-1.5 rounded font-sans font-medium min-h-[42px] sm:min-h-[34px] px-4 py-2 text-sm bg-primary text-on-primary hover:bg-primary-container transition-colors"
            >
              <Plus className="w-4 h-4" />
              <span>New Paste</span>
            </Link>
            <Button
              variant="secondary"
              size="md"
              onClick={handleExportJson}
              disabled={pastes.length === 0}
              className="flex items-center gap-1.5"
            >
              <Download className="w-4 h-4" />
              <span>Export JSON</span>
            </Button>
            <Link
              href="/dashboard/settings"
              className="inline-flex items-center justify-center gap-1.5 rounded font-sans font-medium min-h-[42px] sm:min-h-[34px] px-4 py-2 text-sm bg-surface-container-low text-on-surface border border-outline-variant hover:bg-surface-container transition-colors"
            >
              <Key className="w-4 h-4" />
              <span>Settings</span>
            </Link>
            {user?.role === "admin" && (
              <Link
                href="/admin"
                className="inline-flex items-center justify-center gap-1.5 rounded font-sans font-medium min-h-[42px] sm:min-h-[34px] px-4 py-2 text-sm bg-surface-container-low text-primary border border-outline-variant hover:bg-surface-container transition-colors"
              >
                <Shield className="w-4 h-4" />
                <span>Admin</span>
              </Link>
            )}
          </div>
        </div>

        {error && (
          <div role="alert" className="p-3 rounded border border-error/40 bg-error-container/30 text-sm text-on-error-container">
            {error}
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter">
          <MetricCard label="Total Pastes" value={stats.totalPastes} footerLeft="Owned by account" />
          <MetricCard label="Total Views" value={stats.totalViews} footerLeft="Across active snippets" />
          <MetricCard label="Encrypted Pastes" value={stats.encryptedPastes} footerLeft="Passphrase protected" />
          <MetricCard label="Burn-on-Read" value={stats.burnPastes} footerLeft="Single-view snippets" />
        </div>

        <section className="border border-outline-variant rounded bg-surface-container-lowest overflow-hidden">
          <div className="p-space-md bg-surface-container-low border-b border-outline-variant flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <h2 className="text-headline-sm font-semibold text-on-surface">My Pastes</h2>
            <div className="relative w-full sm:w-64">
              <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-outline" />
              <input
                type="text"
                placeholder="Search my pastes..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full min-h-[40px] sm:min-h-[34px] bg-surface-container-lowest border border-outline-variant pl-8 pr-3 py-1 text-base sm:text-body-sm text-on-surface focus-visible:outline-none focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/40 rounded"
              />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse font-mono text-[12px]">
              <thead>
                <tr className="border-b border-outline-variant bg-surface-container text-on-surface-variant uppercase text-[11px]">
                  <th className="py-2.5 px-space-md">Title</th>
                  <th className="py-2.5 px-space-md">Syntax</th>
                  <th className="py-2.5 px-space-md">Visibility</th>
                  <th className="py-2.5 px-space-md">Views</th>
                  <th className="py-2.5 px-space-md">Created</th>
                  <th className="py-2.5 px-space-md text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant">
                {filtered.map((p) => (
                  <tr key={p.slug} className="hover:bg-surface-container-low transition-colors">
                    <td className="py-2.5 px-space-md font-medium text-on-surface flex items-center gap-1.5">
                      <FileText className="w-3.5 h-3.5 text-outline shrink-0" />
                      <Link href={`/p/${p.slug}`} className="hover:text-primary hover:underline truncate max-w-[200px]">
                        {p.title || `untitled.${p.syntax}`}
                      </Link>
                    </td>
                    <td className="py-2.5 px-space-md uppercase text-on-surface-variant">{p.syntax}</td>
                    <td className="py-2.5 px-space-md capitalize text-secondary">{p.visibility}</td>
                    <td className="py-2.5 px-space-md text-on-surface-variant tabular-nums">{p.view_count}</td>
                    <td className="py-2.5 px-space-md text-outline">{formatDateRel(p.created_at)}</td>
                    <td className="py-2.5 px-space-md text-right space-x-2">
                      <Link href={`/p/${p.slug}`} target="_blank" className="text-primary hover:underline">
                        Open
                      </Link>
                      {confirmDeleteSlug === p.slug ? (
                        <button
                          type="button"
                          onClick={() => handleDelete(p.slug)}
                          className="text-error font-semibold hover:underline"
                        >
                          Confirm
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteSlug(p.slug)}
                          className="text-error hover:underline"
                        >
                          Delete
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
                {filtered.length === 0 && (
                  <tr>
                    <td colSpan={6} className="text-center py-8 text-outline font-sans">
                      No saved pastes in this account yet.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </>
  );
}

export default DashboardOverviewScreen;
