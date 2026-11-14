import type { Metadata } from "next";
import { LegalScreen } from "@/pages/legal-screen";

export const metadata: Metadata = {
  title: "Acceptable Use Policy & Content Moderation",
  description:
    "IPasteIt's Acceptable Use Policy defines strictly prohibited content, edge security filtering, abuse reporting, and rapid takedown procedures.",
  alternates: {
    canonical: "https://ipasteit.bond/acceptable-use",
  },
  openGraph: {
    title: "Acceptable Use Policy | IPasteIt",
    description: "Anti-abuse guidelines, malware prohibition, and takedown procedures.",
    url: "https://ipasteit.bond/acceptable-use",
  },
};

export default function AcceptableUsePage() {
  return (
    <LegalScreen
      title="Acceptable Use Policy & Content Moderation"
      category="ACCEPTABLE_USE"
      lastUpdated="November 12, 2026"
      currentPath="/acceptable-use"
      sections={[
        {
          heading: "1. Purpose & Standards",
          body: `This Acceptable Use Policy ('AUP') defines the standards of conduct required when submitting text, code, or queries to ipasteit.bond. Our infrastructure is dedicated to legitimate developer workflows, technical documentation, configuration sharing, and collaborative debugging.`,
        },
        {
          heading: "2. Strictly Prohibited Payload Categories",
          body: `The following categories of content are strictly forbidden and trigger immediate edge quarantine:
• Malicious Binaries & Exploits: Droppers, worms, ransomware scripts, zero-day exploit payloads, keyloggers, and DDoS toolchains.
• Stolen Authentication Credentials: Dumps of user passwords, database credentials, exposed SSH private keys, AWS access secrets, or compromised credit card numbers.
• Phishing & Social Engineering: HTML phishing templates, spear-phishing lures, deceptive banking clones, or credential harvesting landing pages.
• Automated Spam & SEO Index Bloat: Mass-generated doorway text, automated keyword stuffing, commercial spam solicitations, or affiliate fraud links.
• Child Sexual Abuse Material (CSAM) or Violent Extremism: Zero tolerance. Any detected content is immediately preserved for law enforcement handoff (NCMEC) and eradicated from live nodes.`,
        },
        {
          heading: "3. Automated Edge Filtering & Rate Limits",
          body: `To protect upstream nodes and downstream readers, IPasteIt deploys automated edge heuristics and rate limiting. Excessive high-frequency paste submissions, botnet query floods, or pattern-matched malware signatures are throttled or refused at the HTTP edge.`,
        },
        {
          heading: "4. Abuse Reporting & 24-Hour SLA",
          body: `Anyone can report a paste violating this policy using our dedicated abuse reporting workflow at /report or by emailing abuse@ipasteit.bond. Reports accompanied by the specific paste URL and abuse category are reviewed by human operators with an average response time of under 4 hours.`,
        },
      ]}
    />
  );
}
