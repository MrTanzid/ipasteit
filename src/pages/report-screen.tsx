"use client";

import React, { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { AlertTriangle, Timer, Shield, CheckCircle } from "lucide-react";
import { SubHeaderBar } from "@/components/layout/sub-header-bar";
import { Button } from "@/components/ui/button";
import { submitAbuseReport } from "@/data/reports";

export function ReportScreen() {
  const searchParams = useSearchParams();
  const [pasteUrl, setPasteUrl] = useState("");
  const [violationCategory, setViolationCategory] = useState("phishing");
  const [details, setDetails] = useState("");
  const [reporterEmail, setReporterEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    const slug = searchParams ? searchParams.get("slug") : null;
    if (slug) {
      setPasteUrl(`https://ipasteit.bond/p/${slug}`);
    }
  }, [searchParams]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!pasteUrl) return;

    setLoading(true);
    setErrorMessage(null);
    try {
      const slugMatch = pasteUrl.match(/\/p\/([a-zA-Z0-9_-]+)/) || pasteUrl.match(/\/raw\/([a-zA-Z0-9_-]+)/);
      const targetSlug = slugMatch ? slugMatch[1] : pasteUrl.trim();

      await submitAbuseReport({
        targetSlug,
        violationCategory,
        details,
        reporterEmail: reporterEmail || undefined,
      });
      setSubmitted(true);
    } catch {
      setErrorMessage("Failed to submit abuse report. Check your connection and try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <SubHeaderBar
        breadcrumbs={[{ label: "help", href: "/docs" }, { label: "report_abuse" }]}
        tag="Content Moderation"
        tagVariant="error"
      />

      <main className="w-full max-w-[1200px] mx-auto px-space-lg md:px-margin-lg py-space-xl flex-1 flex flex-col gap-space-xl">
        {/* Header */}
        <section className="border-b border-outline-variant pb-space-lg">
          <h1 className="text-headline-lg font-bold text-on-surface tracking-tight mb-2">
            Report Abuse or Malicious Content
          </h1>
          <p className="text-body-md text-on-surface-variant max-w-2xl leading-relaxed">
            If you found a paste containing leaked credentials, private personal information, malware, or phishing, report it here for immediate review and removal.
          </p>
        </section>

        {submitted ? (
          <div className="bg-surface-container-lowest border border-outline-variant rounded p-8 max-w-2xl mx-auto text-center space-y-3">
            <CheckCircle className="w-12 h-12 text-primary mx-auto" />
            <h2 className="text-headline-md font-bold text-on-surface">Report Received</h2>
            <p className="text-body-md text-on-surface-variant max-w-lg mx-auto">
              Thank you. Our moderation team reviews abuse reports promptly. If the content violates our terms, it will be taken down.
            </p>
            <div className="pt-2">
              <Button variant="secondary" onClick={() => setSubmitted(false)}>
                Submit Another Report
              </Button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start">
            {/* Left Column: Form (7 cols) */}
            <section className="lg:col-span-7 bg-surface-container-lowest border border-outline-variant rounded p-space-lg md:p-space-xl">
              <form onSubmit={handleSubmit} className="space-y-space-lg">
                <div>
                  <label htmlFor="pasteUrl" className="text-label-md font-medium text-on-surface block mb-1">
                    Target Paste URL or Identifier <span className="text-error">*</span>
                  </label>
                  <input
                    id="pasteUrl"
                    type="text"
                    required
                    value={pasteUrl}
                    onChange={(e) => setPasteUrl(e.target.value)}
                    placeholder="https://ipasteit.bond/p/[slug] or [slug]"
                    className="w-full min-h-[44px] bg-surface-container-lowest border border-outline-variant rounded p-2.5 font-mono text-base md:text-[13px] text-on-surface focus-visible:outline-none focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/40"
                  />
                </div>

                <div>
                  <label className="text-label-md font-medium text-on-surface block mb-2">
                    Violation Category <span className="text-error">*</span>
                  </label>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                    {[
                      { id: "phishing", label: "Phishing / Credential Harvester", desc: "Fake login gateways, OAuth sniffers." },
                      { id: "malware", label: "Malicious Shell Script / Malware", desc: "C2 stagers, ransomware loaders." },
                      { id: "credentials", label: "Leaked PII / Private API Keys", desc: "Exposed secrets, JWT tokens, AWS keys." },
                      { id: "copyright", label: "Copyright / DMCA Violation", desc: "Proprietary unlicensed source code." },
                    ].map((cat) => (
                      <label
                        key={cat.id}
                        className={`flex items-start gap-2 p-2.5 border rounded cursor-pointer transition-colors ${
                          violationCategory === cat.id
                            ? "border-primary bg-surface-container-low"
                            : "border-outline-variant hover:bg-surface-container-low"
                        }`}
                      >
                        <input
                          type="radio"
                          name="category"
                          value={cat.id}
                          checked={violationCategory === cat.id}
                          onChange={(e) => setViolationCategory(e.target.value)}
                          className="mt-1"
                        />
                        <div>
                          <div className="text-label-md font-semibold text-on-surface">{cat.label}</div>
                          <div className="text-body-sm text-on-surface-variant text-[11px]">{cat.desc}</div>
                        </div>
                      </label>
                    ))}
                  </div>
                </div>

                <div>
                  <label htmlFor="details" className="text-label-md font-medium text-on-surface block mb-1">
                    Details
                  </label>
                  <textarea
                    id="details"
                    rows={4}
                    value={details}
                    onChange={(e) => setDetails(e.target.value)}
                    placeholder="Describe why this paste should be taken down..."
                    className="w-full bg-surface-container-lowest border border-outline-variant rounded p-2.5 text-base md:text-body-md text-on-surface focus-visible:outline-none focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/40"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="text-label-md font-medium text-on-surface block mb-1">
                    Your Email (Optional)
                  </label>
                  <input
                    id="email"
                    type="email"
                    value={reporterEmail}
                    onChange={(e) => setReporterEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full min-h-[44px] bg-surface-container-lowest border border-outline-variant rounded p-2.5 text-base md:text-body-sm text-on-surface focus-visible:outline-none focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/40"
                  />
                </div>

                {errorMessage && (
                  <div role="alert" className="p-2.5 rounded border border-error/40 bg-error-container text-xs text-error">
                    {errorMessage}
                  </div>
                )}

                <Button variant="destructive" size="lg" type="submit" disabled={loading} className="w-full">
                  {loading ? "Submitting report..." : "Submit Abuse Report"}
                </Button>
              </form>
            </section>

            {/* Right Column: Policy (5 cols) */}
            <aside className="lg:col-span-5 bg-surface-container-lowest border border-outline-variant rounded p-space-lg space-y-4 text-body-sm">
              <div className="flex items-center gap-2 border-b border-outline-variant pb-2 font-semibold text-on-surface">
                <Shield className="w-4 h-4 text-primary" />
                <span>Takedown Policy</span>
              </div>
              <p className="text-on-surface-variant leading-relaxed">
                IPasteIt takes down malware, stolen credentials, private personal information, and phishing campaigns as soon as reports are verified.
              </p>
              <div className="bg-surface-container-low p-3 rounded border border-outline-variant space-y-1 text-[12px] font-sans">
                <div className="font-semibold text-on-surface">Security inquiries</div>
                <div className="text-on-surface-variant">
                  For law enforcement or urgent security issues, contact <span className="font-mono text-primary">abuse@ipasteit.bond</span>.
                </div>
              </div>
            </aside>
          </div>
        )}
      </main>
    </>
  );
}

export default ReportScreen;
