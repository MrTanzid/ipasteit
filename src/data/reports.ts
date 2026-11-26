import { AbuseReportPayload } from "./types";
import { getSupabase } from "@/lib/supabase";

export interface AbuseReport {
  id: string;
  targetSlug: string;
  violationCategory: string;
  details?: string;
  reporterEmail?: string;
  status: "pending" | "investigating" | "resolved" | "dismissed";
  createdAt: string;
}

const reportsStore: AbuseReport[] = [];

function mapDbReport(row: Record<string, any>): AbuseReport {
  return {
    id: row.id,
    targetSlug: row.target_slug,
    violationCategory: row.reason,
    details: row.details || undefined,
    reporterEmail: row.reporter_email || undefined,
    status: row.status,
    createdAt: row.created_at,
  };
}

export async function submitAbuseReport(payload: AbuseReportPayload): Promise<AbuseReport> {
  if (typeof window !== "undefined") {
    const res = await fetch("/api/reports", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err.error || `Failed to submit report: ${res.statusText}`);
    }
    return await res.json();
  }

  const supabase = getSupabase();
  if (supabase) {
    const { data, error } = await supabase
      .from("paste_reports")
      .insert({
        target_slug: payload.targetSlug,
        reason: payload.violationCategory,
        details: payload.details || null,
        reporter_email: payload.reporterEmail || null,
        status: "pending",
      })
      .select("*")
      .single();

    if (!error && data) {
      return mapDbReport(data);
    }
  }

  const newReport: AbuseReport = {
    id: `rep-${Date.now()}`,
    targetSlug: payload.targetSlug,
    violationCategory: payload.violationCategory,
    details: payload.details,
    reporterEmail: payload.reporterEmail,
    status: "pending",
    createdAt: new Date().toISOString(),
  };

  reportsStore.unshift(newReport);
  return newReport;
}

export async function getAbuseReports(accessToken?: string): Promise<AbuseReport[]> {
  if (typeof window !== "undefined") {
    try {
      const headers: Record<string, string> = {};
      if (accessToken) headers.Authorization = `Bearer ${accessToken}`;
      const res = await fetch("/api/reports", { headers });
      if (res.ok) {
        return await res.json();
      }
      return [];
    } catch {
      return [];
    }
  }

  const supabase = getSupabase();
  if (supabase) {
    const { data, error } = await supabase
      .from("paste_reports")
      .select("*")
      .order("created_at", { ascending: false });

    if (!error && data) {
      return data.map(mapDbReport);
    }
  }

  return [...reportsStore];
}

export async function updateReportStatus(
  reportId: string,
  status: "pending" | "investigating" | "resolved" | "dismissed",
  reviewedBy?: string,
  accessToken?: string
): Promise<boolean> {
  if (typeof window !== "undefined") {
    try {
      const headers: Record<string, string> = { "Content-Type": "application/json" };
      if (accessToken) headers.Authorization = `Bearer ${accessToken}`;
      const res = await fetch("/api/reports", {
        method: "PATCH",
        headers,
        body: JSON.stringify({ reportId, status }),
      });
      return res.ok;
    } catch {
      return false;
    }
  }

  const supabase = getSupabase();
  if (supabase) {
    const { error } = await supabase
      .from("paste_reports")
      .update({
        status,
        reviewed_by: reviewedBy || null,
        reviewed_at: new Date().toISOString(),
      })
      .eq("id", reportId);

    if (!error) return true;
  }

  const report = reportsStore.find((r) => r.id === reportId);
  if (!report) return false;
  report.status = status;
  return true;
}
