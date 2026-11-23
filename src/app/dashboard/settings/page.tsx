import type { Metadata } from "next";
import { DashboardSettingsScreen } from "@/pages/dashboard-settings-screen";

export const metadata: Metadata = {
  title: "Settings - IPasteIt",
  robots: {
    index: false,
    follow: false,
    noarchive: true,
  },
};

export default function SettingsPage() {
  return <DashboardSettingsScreen />;
}

