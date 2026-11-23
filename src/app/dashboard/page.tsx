import type { Metadata } from "next";
import { DashboardOverviewScreen } from "@/pages/dashboard-overview-screen";

export const metadata: Metadata = {
  title: "Dashboard - IPasteIt",
  robots: {
    index: false,
    follow: false,
    noarchive: true,
  },
};

export default function DashboardPage() {
  return <DashboardOverviewScreen />;
}

