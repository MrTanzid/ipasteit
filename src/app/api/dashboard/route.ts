import { NextResponse } from "next/server";
import { getDashboardStats, getUserPastes } from "@/data/dashboard";

export async function GET() {
  try {
    const stats = await getDashboardStats();
    const pastes = await getUserPastes();
    return NextResponse.json({ stats, pastes }, { status: 200 });
  } catch (err: any) {
    return NextResponse.json(
      { error: err.message || "Failed to fetch dashboard data" },
      { status: 500 }
    );
  }
}
