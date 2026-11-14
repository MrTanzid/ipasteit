import { Suspense } from "react";
import type { Metadata } from "next";
import { ReportScreen } from "@/pages/report-screen";

export const metadata: Metadata = {
  title: "Report Abuse, Malware & Security Violations",
  description:
    "Submit an urgent abuse or security takedown report to IPasteIt SecOps. Rapid edge quarantine for compromised credentials, phishing, and malware.",
  alternates: {
    canonical: "https://ipasteit.bond/report",
  },
  openGraph: {
    title: "Report Abuse & Security Violations | IPasteIt",
    description: "24/7 security takedown gateway for IPasteIt.",
    url: "https://ipasteit.bond/report",
  },
};

export default function ReportPage() {
  return (
    <Suspense
      fallback={
        <div className="p-8 font-mono text-[13px] text-outline">
          Loading report gateway...
        </div>
      }
    >
      <ReportScreen />
    </Suspense>
  );
}
