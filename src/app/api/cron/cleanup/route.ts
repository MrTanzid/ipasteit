import { NextRequest, NextResponse } from "next/server";
import { memoryStore } from "@/data/storage";
import { getSupabase } from "@/lib/supabase";

export async function GET(req: NextRequest) {
  const authHeader = req.headers.get("authorization");
  // Cron secret verification when CRON_SECRET is set
  if (process.env.CRON_SECRET && authHeader !== `Bearer ${process.env.CRON_SECRET}`) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const allPastes = memoryStore.all();
  const now = Date.now();
  let purgedCount = 0;

  for (const paste of allPastes) {
    if (paste.expires_at && new Date(paste.expires_at).getTime() < now) {
      paste.status = "expired";
      purgedCount += 1;
    }
  }

  const supabase = getSupabase();
  if (supabase) {
    try {
      await supabase
        .from("pastes")
        .update({ status: "expired" })
        .lt("expires_at", new Date().toISOString())
        .neq("status", "expired");
    } catch {
      // In-memory fallback maintained
    }
  }

  return NextResponse.json({
    status: "ok",
    timestamp: new Date().toISOString(),
    purgedCount,
  });
}

