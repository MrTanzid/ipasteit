import type { Metadata } from "next";
import { LegalScreen } from "@/pages/legal-screen";

export const metadata: Metadata = {
  title: "DMCA Copyright Infringement & Takedown Policy",
  description:
    "IPasteIt's DMCA Policy provides official instructions for copyright holders to file takedown notices under 17 U.S.C. § 512, designated agent contact, and counter-notices.",
  alternates: {
    canonical: "https://ipasteit.bond/dmca",
  },
  openGraph: {
    title: "DMCA Copyright Infringement & Takedown Policy | IPasteIt",
    description: "Official copyright takedown procedure and designated agent notice.",
    url: "https://ipasteit.bond/dmca",
  },
};

export default function DmcaPage() {
  return (
    <LegalScreen
      title="DMCA Copyright Infringement & Takedown Policy"
      category="COPYRIGHT_DMCA"
      lastUpdated="November 12, 2026"
      currentPath="/dmca"
      sections={[
        {
          heading: "1. Respect for Intellectual Property",
          body: `IPasteIt respects the intellectual property rights of software creators, authors, and organizations. In accordance with the Digital Millennium Copyright Act of 1998 ('DMCA'), 17 U.S.C. § 512, IPasteIt will respond expeditiously to claims of copyright infringement committed using our service.`,
        },
        {
          heading: "2. Filing a Formal DMCA Takedown Notice",
          body: `To file a notice of infringement, send a written notification to our Designated Copyright Agent that includes:
1. Physical or electronic signature of the copyright owner or authorized representative.
2. Identification of the copyrighted work claimed to have been infringed.
3. The specific URL(s) on ipasteit.bond containing the allegedly infringing material (e.g., https://ipasteit.bond/p/xxxx).
4. Contact information including your name, physical address, telephone number, and valid email address.
5. A statement that you have a good-faith belief that use of the material is not authorized by the copyright owner, its agent, or the law.
6. A statement, under penalty of perjury, that the information in the notification is accurate and that you are authorized to act on behalf of the owner.`,
        },
        {
          heading: "3. Designated Copyright Agent Contact",
          body: `Direct all formal DMCA takedown notices to:
DMCA Agent: IPasteIt Copyright Operations
Email: copyright@ipasteit.bond
Address: IPasteIt Systems Inc. • 548 Market St, Suite 49201, San Francisco, CA 94104

For urgent automated abuse reports involving active malware or credential dumps, use our 24/7 web reporting form at /report for accelerated edge review.`,
        },
        {
          heading: "4. Counter-Notification Procedure",
          body: `If your paste was removed due to a DMCA notice and you believe the removal was the result of mistake or misidentification, you may submit a counter-notification under 17 U.S.C. § 512(g)(3). Upon receiving an effective counter-notification, we will forward it to the original reporting party.`,
        },
        {
          heading: "5. Repeat Infringer Policy",
          body: `In accordance with Section 512(i)(1)(A) of the DMCA, IPasteIt will, in appropriate circumstances, terminate registered accounts of repeat infringers.`,
        },
      ]}
    />
  );
}
