"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Plus, Archive, Key, FileText, Search, ExternalLink, Trash2 } from "lucide-react";
import { SubHeaderBar } from "@/components/layout/sub-header-bar";
import { MetricCard } from "@/components/dashboard/metric-card";
import { Button } from "@/components/ui/button";
import { getDashboardStats, getUserPastes, DashboardStats } from "@/data/dashboard";
import { deletePaste } from "@/data/pastes";
import { Paste } from "@/data/types";
import { formatDateRel, formatBytes } from "@/lib/utils";
import { getCurrentUser } from "@/data/auth";

export function DashboardOverviewScreen() {
  const router = useRouter();
  const [stats, setStats] = useState<DashboardStats>({
    totalPastes: 0,
    totalViews: 0,
    encryptedPastes: 0,
    monthlyQuotaUsed: 0,
    monthlyQuotaTotal: 100000,
  });
  const [pastes, setPastes] = useState<Paste[]>([]);
  const [search, setSearch] = useState("");

  const loadData = async () => {
    const s = await getDashboardStats();
    setStats(s);
    const p = await getUserPastes();
    setPastes(p);
  };

  useEffect(() => {
    getCurrentUser().then((u) => {
      if (!u) {
        router.push("/login");
      } else {
        loadData();
      }
    });
  }, []);

  const handleDelete = async (slug: string) => {
    if (!confirm(`Are you sure you want to permanently delete /p/${slug}?`)) return;
    await deletePaste(slug, undefined, "usr-001");
    await loadData();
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
          { label: "alexdev", href: "/dashboard" },
          { label: "dashboard" },
        ]}
        tag="Personal Account"
        tagVariant="default"
      />

      <main className="flex-1 w-full max-w-[1440px] mx-auto px-space-lg md:px-margin-lg py-space-lg space-y-space-lg">
        {/* Fast Actions Bar */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-outline-variant pb-space-md">
          <div>
            <h1 className="text-headline-md font-bold text-on-surface">Developer Dashboard</h1>
            <p className="text-body-sm text-on-surface-variant">
              Manage your saved snippets, view traffic analytics, and manage API keys.
            </p>
          </div>
          <div className="flex items-center space-x-2">
            <Link href="/">
              <Button variant="primary" size="md" className="flex items-center space-x-1.5">
                <Plus className="w-4 h-4" />
                <span>New Paste</span>
              </Button>
            </Link>
            <Button variant="secondary" size="md" className="flex items-center space-x-1">
              <Archive className="w-4 h-4" />
              <span className="hidden sm:inline">Export All</span>
              <span className="font-mono text-[10px] text-outline">.zip</span>
            </Button>
            <Link href="/dashboard/settings">
              <Button variant="secondary" size="md" className="flex items-center space-x-1">
                <Key className="w-4 h-4" />
                <span className="hidden sm:inline">Settings & Keys</span>
              </Button>
            </Link>
          </div>
        </div>

        {/* 4 Metric Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter">
          <MetricCard
            label="Total Pastes"
            value={stats.totalPastes}
            subtextHighlight="+5 this month"
            footerLeft="Active in account"
          />
          <MetricCard
            label="Total Views"
            value={`${(stats.totalViews / 1000).toFixed(1)}K`}
            subtextHighlight="↑ 3.2K this week"
            progressBarPct={64}
            footerLeft="Past 30 days"
          />
          <MetricCard
            label="Encrypted Pastes"
            value={stats.encryptedPastes}
            badge="Protected"
            subtext="Client-side passphrase protected"
          />
          <MetricCard
            label="API Monthly Quota"
            value={`${stats.monthlyQuotaUsed.toLocaleString()} / 100K`}
            progressBarPct={(stats.monthlyQuotaUsed / stats.monthlyQuotaTotal) * 100}
            footerLeft="Resets in 11 days"
          />
        </div>

        {/* My Pastes Table */}
        <section className="border border-outline-variant rounded bg-surface-container-lowest overflow-hidden">
          <div className="p-space-md bg-surface-container-low border-b border-outline-variant flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <h2 className="text-headline-sm font-semibold text-on-surface">My Pastes</h2>
            <div className="relative w-full sm:w-64">
              <Search className="w-3.5 h-3.5 absolute left-2.5 top-2.5 text-outline" />
              <input
                type="text"
                placeholder="Search my pastes..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full bg-surface-container-lowest border border-outline-variant pl-8 pr-3 py-1 text-body-sm text-on-surface focus:outline-none focus:border-primary rounded"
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
                      <FileText className="w-3.5 h-3.5 text-outline" />
                      <Link href={`/p/${p.slug}`} className="hover:text-primary hover:underline">
                        {p.title || `untitled.${p.syntax}`}
                      </Link>
                    </td>
                    <td className="py-2.5 px-space-md uppercase text-on-surface-variant">{p.syntax}</td>
                    <td className="py-2.5 px-space-md capitalize text-secondary">{p.visibility}</td>
                    <td className="py-2.5 px-space-md text-on-surface-variant">{p.view_count}</td>
                    <td className="py-2.5 px-space-md text-outline">{formatDateRel(p.created_at)}</td>
                    <td className="py-2.5 px-space-md text-right space-x-2">
                      <Link href={`/p/${p.slug}`} target="_blank" className="text-primary hover:underline">
                        Open
                      </Link>
                      <button
                        onClick={() => handleDelete(p.slug)}
                        className="text-error hover:underline"
                        title="Delete Paste"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </>
  );
}

export default DashboardOverviewScreen;
