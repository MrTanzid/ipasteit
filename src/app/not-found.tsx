import Link from "next/link";
import { Terminal, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main className="w-full max-w-xl mx-auto px-space-lg py-24 flex-1 flex flex-col items-center justify-center text-center space-y-6">
      <div className="w-12 h-12 rounded bg-surface-container border border-outline-variant flex items-center justify-center font-mono text-primary">
        <Terminal className="w-6 h-6" />
      </div>

      <div className="space-y-2">
        <div className="font-mono text-xs text-primary uppercase tracking-wider">
          HTTP 404 — Not Found
        </div>
        <h1 className="text-3xl font-bold text-on-surface tracking-tight">
          Page or Paste Does Not Exist
        </h1>
        <p className="text-sm text-on-surface-variant max-w-sm mx-auto leading-relaxed">
          The requested URL may have expired, been burned on read, or never existed in the sovereign paste index.
        </p>
      </div>

      <div className="flex items-center gap-3 pt-2">
        <Link href="/">
          <Button variant="primary" className="gap-2 font-mono text-xs">
            <ArrowLeft className="w-4 h-4" />
            <span>Return to Editor</span>
          </Button>
        </Link>
        <Link href="/blog">
          <Button variant="secondary" className="font-mono text-xs">
            <span>Engineering Blog</span>
          </Button>
        </Link>
      </div>
    </main>
  );
}
