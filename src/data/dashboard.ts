import { getAllPastesRecord } from "./storage";
import { Paste } from "./types";

export interface DashboardStats {
  totalPastes: number;
  totalViews: number;
  encryptedPastes: number;
  burnPastes: number;
}

export async function getDashboardDataForUser(
  userId: string
): Promise<{ stats: DashboardStats; pastes: Paste[] }> {
  const allPastes = await getAllPastesRecord();
  const pastes = allPastes.filter((p) => p.user_id === userId && p.status !== "deleted");

  const stats: DashboardStats = {
    totalPastes: pastes.length,
    totalViews: pastes.reduce((acc, p) => acc + p.view_count, 0),
    encryptedPastes: pastes.filter((p) => Boolean(p.password_hash)).length,
    burnPastes: pastes.filter((p) => p.burn_after_reading).length,
  };

  return { stats, pastes };
}

export async function fetchDashboardClient(
  accessToken: string
): Promise<{ stats: DashboardStats; pastes: Paste[] }> {
  const res = await fetch("/api/dashboard", {
    headers: { Authorization: `Bearer ${accessToken}` },
  });
  if (!res.ok) {
    throw new Error("Unable to load dashboard data");
  }
  return await res.json();
}
