import { NextRequest, NextResponse } from "next/server";
import { getDashboardDataForUser } from "@/data/dashboard";
import { getAuthenticatedUser } from "@/lib/server-auth";

export async function GET(req: NextRequest) {
  try {
    const user = await getAuthenticatedUser(req);
    if (!user) {
      return NextResponse.json({ error: "Authentication required" }, { status: 401 });
    }

    const data = await getDashboardDataForUser(user.id);
    return NextResponse.json(data, {
      status: 200,
      headers: { "Cache-Control": "no-store" },
    });
  } catch (err: any) {
    return NextResponse.json(
      { error: err.message || "Failed to fetch dashboard data" },
      { status: 500 }
    );
  }
}
