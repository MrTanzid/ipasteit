"use client";

import { useEffect } from "react";

/**
 * GlobalErrorHandler intercepts browser-level DOM Event rejections
 * and non-standard ErrorEvent exceptions (e.g., from browser extensions,
 * aborted network requests, or iframe storage blocks) to prevent Next.js
 * development overlay from displaying unhelpful '[object Event]' crashes.
 */
export function GlobalErrorHandler() {
  useEffect(() => {
    if (typeof window === "undefined") return;

    const handleUnhandledRejection = (event: PromiseRejectionEvent) => {
      const reason = event.reason;
      const isDomEvent =
        reason instanceof Event ||
        (reason &&
          typeof reason === "object" &&
          ("type" in reason || "target" in reason) &&
          !("message" in reason));

      if (isDomEvent) {
        // Prevent generic [object Event] modal from crashing Next.js dev screen
        event.preventDefault();
        console.warn(
          "[IPasteIt] Caught and handled DOM Event rejection:",
          reason.type || reason
        );
      }
    };

    const handleError = (event: ErrorEvent) => {
      const err = event.error;
      const isDomEvent =
        err instanceof Event ||
        (err &&
          typeof err === "object" &&
          ("type" in err || "target" in err) &&
          !("message" in err));

      if (isDomEvent) {
        event.preventDefault();
        console.warn("[IPasteIt] Caught and handled DOM Event error:", err);
      }
    };

    window.addEventListener("unhandledrejection", handleUnhandledRejection);
    window.addEventListener("error", handleError);

    return () => {
      window.removeEventListener("unhandledrejection", handleUnhandledRejection);
      window.removeEventListener("error", handleError);
    };
  }, []);

  return null;
}
