import { AbuseReportPayload } from "./types";

export interface AbuseReport {
  id: string;
  targetSlug: string;
  violationCategory: string;
  details?: string;
  reporterEmail?: string;
  status: "pending" | "investigating" | "resolved" | "dismissed";
  createdAt: string;
}

const reportsStore: AbuseReport[] = [
  {
    id: "rep-001",
    targetSlug: "m38q9a",
    violationCategory: "phishing",
    details: "Reverse-proxy authentication phishing page attempting to steal GitHub credentials.",
    reporterEmail: "sec-ops@sentinel.io",
    status: "pending",
    createdAt: new Date(Date.now() - 12 * 60 * 1000).toISOString(),
  },
  {
    id: "rep-002",
    targetSlug: "k91p0z",
    violationCategory: "malware",
    details: "Obfuscated bash script downloading secondary C2 dropper executable.",
    reporterEmail: "abuse@tier1ops.net",
    status: "pending",
    createdAt: new Date(Date.now() - 35 * 60 * 1000).toISOString(),
  },
];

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

export async function getAbuseReports(): Promise<AbuseReport[]> {
  if (typeof window !== "undefined") {
    try {
      const res = await fetch("/api/reports");
      if (res.ok) {
        return await res.json();
      }
    } catch {
      // Fallback
    }
  }
  return [...reportsStore];
}

export async function updateReportStatus(
  reportId: string,
  status: "pending" | "investigating" | "resolved" | "dismissed"
): Promise<boolean> {
  if (typeof window !== "undefined") {
    try {
      const res = await fetch("/api/reports", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ reportId, status }),
      });
      return res.ok;
    } catch {
      return false;
    }
  }

  const report = reportsStore.find((r) => r.id === reportId);
  if (!report) return false;
  report.status = status;
  return true;
}

