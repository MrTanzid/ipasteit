import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { requireAdminUser } from "@/lib/server-auth";
import { getAbuseReports, updateReportStatus } from "@/data/reports";
import { deletePasteRecord, getAllPastesRecord } from "@/data/storage";
import { getSupabase } from "@/lib/supabase";

const AdminActionSchema = z.object({
  action: z.enum(["dismiss_report", "resolve_report", "purge_paste"]),
  reportId: z.string().optional(),
  targetSlug: z.string().optional(),
});

async function recordAdminAudit(
  adminUserId: string,
  action: string,
  targetType: string,
  targetId: string
) {
  const supabase = getSupabase();
  if (!supabase) return;
  try {
    await supabase.from("admin_audit_logs").insert({
      admin_user_id: adminUserId,
      action,
      target_type: targetType,
      target_id: targetId,
      metadata: {},
    });
  } catch {
    // Non-blocking audit log write
  }
}

export async function GET(req: NextRequest) {
  const admin = await requireAdminUser(req);
  if (!admin) {
    return NextResponse.json({ error: "Admin authentication required" }, { status: 403 });
  }

  const [reports, allPastes] = await Promise.all([
    getAbuseReports(),
    getAllPastesRecord(),
  ]);

  const activePastes = allPastes.filter((p) => p.status === "active");
  const supabase = getSupabase();

  let auditLogs: Array<{
    id: string;
    action: string;
    targetType: string;
    targetId: string;
    createdAt: string;
  }> = [];

  if (supabase) {
    const { data } = await supabase
      .from("admin_audit_logs")
      .select("id, action, target_type, target_id, created_at")
      .order("created_at", { ascending: false })
      .limit(50);

    if (data) {
      auditLogs = data.map((row) => ({
        id: row.id,
        action: row.action,
        targetType: row.target_type,
        targetId: row.target_id,
        createdAt: row.created_at,
      }));
    }
  }

  return NextResponse.json(
    {
      counts: {
        activePastes: activePastes.length,
        pendingReports: reports.filter((r) => r.status === "pending").length,
        resolvedReports: reports.filter((r) => r.status === "resolved" || r.status === "dismissed").length,
        storageBackend: supabase ? "Supabase PostgreSQL" : "In-Memory",
      },
      reports,
      pastes: activePastes.map((p) => ({
        slug: p.slug,
        title: p.title,
        syntax: p.syntax,
        visibility: p.visibility,
        burnAfterReading: p.burn_after_reading,
        isProtected: Boolean(p.password_hash),
        createdAt: p.created_at,
        expiresAt: p.expires_at,
      })),
      auditLogs,
    },
    { status: 200, headers: { "Cache-Control": "no-store" } }
  );
}

export async function POST(req: NextRequest) {
  const admin = await requireAdminUser(req);
  if (!admin) {
    return NextResponse.json({ error: "Admin authentication required" }, { status: 403 });
  }

  try {
    const json = await req.json();
    const parsed = AdminActionSchema.parse(json);

    if (parsed.action === "dismiss_report" && parsed.reportId) {
      const ok = await updateReportStatus(parsed.reportId, "dismissed", admin.id);
      if (!ok) return NextResponse.json({ error: "Report not found" }, { status: 404 });
      await recordAdminAudit(admin.id, "dismiss_report", "report", parsed.reportId);
      return NextResponse.json({ success: true });
    }

    if (parsed.action === "resolve_report" && parsed.reportId) {
      const ok = await updateReportStatus(parsed.reportId, "resolved", admin.id);
      if (!ok) return NextResponse.json({ error: "Report not found" }, { status: 404 });
      await recordAdminAudit(admin.id, "resolve_report", "report", parsed.reportId);
      return NextResponse.json({ success: true });
    }

    if (parsed.action === "purge_paste" && parsed.targetSlug) {
      await deletePasteRecord(parsed.targetSlug);
      if (parsed.reportId) {
        await updateReportStatus(parsed.reportId, "resolved", admin.id);
      }
      await recordAdminAudit(admin.id, "purge_paste", "paste", parsed.targetSlug);
      return NextResponse.json({ success: true });
    }

    return NextResponse.json({ error: "Missing required target identifier" }, { status: 400 });
  } catch {
    return NextResponse.json({ error: "Invalid admin action payload" }, { status: 400 });
  }
}
