import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { submitAbuseReport, getAbuseReports, updateReportStatus } from "@/data/reports";
import { checkRateLimit } from "@/data/rate-limit";
import { requireAdminUser } from "@/lib/server-auth";

const ReportSchema = z.object({
  targetSlug: z.string().min(1),
  violationCategory: z.string().min(1),
  details: z.string().optional(),
  reporterEmail: z.string().email().optional().or(z.literal("")),
});

export async function GET(req: NextRequest) {
  const admin = await requireAdminUser(req);
  if (!admin) {
    return NextResponse.json({ error: "Admin authentication required" }, { status: 403 });
  }

  const reports = await getAbuseReports();
  return NextResponse.json(reports, {
    status: 200,
    headers: { "Cache-Control": "no-store" },
  });
}

export async function POST(req: NextRequest) {
  const ip = req.headers.get("x-forwarded-for") || "127.0.0.1";
  const rate = await checkRateLimit(`report:${ip}`, 10, 3600);
  if (!rate.success) {
    return NextResponse.json({ error: "Rate limit exceeded" }, { status: 429 });
  }

  try {
    const json = await req.json();
    const parsed = ReportSchema.parse(json);
    const report = await submitAbuseReport({
      targetSlug: parsed.targetSlug,
      violationCategory: parsed.violationCategory,
      details: parsed.details,
      reporterEmail: parsed.reporterEmail || undefined,
    });

    return NextResponse.json(report, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Invalid abuse report payload" }, { status: 400 });
  }
}

export async function PATCH(req: NextRequest) {
  const admin = await requireAdminUser(req);
  if (!admin) {
    return NextResponse.json({ error: "Admin authentication required" }, { status: 403 });
  }

  try {
    const json = await req.json();
    const { reportId, status } = json;
    if (!reportId || !status) {
      return NextResponse.json({ error: "Missing reportId or status" }, { status: 400 });
    }
    const success = await updateReportStatus(reportId, status, admin.id);
    if (!success) {
      return NextResponse.json({ error: "Report not found" }, { status: 404 });
    }
    return NextResponse.json({ success: true, status }, { status: 200 });
  } catch {
    return NextResponse.json({ error: "Invalid request payload" }, { status: 400 });
  }
}
