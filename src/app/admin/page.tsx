import type { Metadata } from "next";
import { AdminModerationScreen } from "@/pages/admin-moderation-screen";

export const metadata: Metadata = {
  title: "Admin Moderation Console - IPasteIt",
  robots: {
    index: false,
    follow: false,
    noarchive: true,
  },
};

export default function AdminPage() {
  return <AdminModerationScreen />;
}

