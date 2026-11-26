import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { createPaste } from "@/data/pastes";
import { checkRateLimit } from "@/data/rate-limit";
import { getAuthenticatedUser } from "@/lib/server-auth";

const CreatePasteSchema = z.object({
  title: z.string().max(100).optional(),
  content: z.string().min(1, "Paste content cannot be empty").max(1024 * 1024, "Content exceeds 1MB limit"),
  syntax: z.string().max(50).default("plaintext"),
  visibility: z.enum(["public", "unlisted", "private"]).default("unlisted"),
  expiration: z.enum(["never", "10m", "1h", "1d", "7d", "30d"]).default("1d"),
  password: z.string().min(6).max(256).optional().or(z.literal("")),
  isClientEncrypted: z.boolean().optional(),
  burnAfterReading: z.boolean().default(false),
  allowDuplicate: z.boolean().default(true),
});

export async function POST(req: NextRequest) {
  // Rate Limit: 30 per hour per IP for anonymous
  const ip = req.headers.get("x-forwarded-for") || "127.0.0.1";
  const rate = await checkRateLimit(`paste-create:${ip}`, 30, 3600);
  if (!rate.success) {
    return NextResponse.json(
      { error: "Rate limit exceeded. Try again in " + rate.resetInSec + " seconds." },
      { status: 429 }
    );
  }

  const contentType = req.headers.get("content-type") || "";
  const userAgent = (req.headers.get("user-agent") || "").toLowerCase();
  const isTerminalClient =
    userAgent.includes("curl") || userAgent.includes("wget") || userAgent.includes("httpie");

  let payload: any = {};
  let isRawInput = false;

  try {
    if (contentType.includes("application/json")) {
      payload = await req.json();
    } else {
      // Raw terminal / plain text piping (e.g. cat file | curl -s --data-binary @- ...)
      const text = await req.text();
      if (!text || !text.trim()) {
        return NextResponse.json({ error: "Paste content cannot be empty" }, { status: 400 });
      }
      const { searchParams } = new URL(req.url);
      isRawInput = true;
      payload = {
        content: text,
        title: req.headers.get("x-paste-title") || searchParams.get("title") || undefined,
        syntax: req.headers.get("x-paste-syntax") || searchParams.get("syntax") || "plaintext",
        visibility:
          req.headers.get("x-paste-visibility") || searchParams.get("visibility") || "unlisted",
        expiration:
          req.headers.get("x-paste-expiration") || searchParams.get("expiration") || "1d",
        burnAfterReading:
          req.headers.get("x-paste-burn") === "true" || searchParams.get("burn") === "true",
        password: req.headers.get("x-paste-password") || searchParams.get("password") || undefined,
      };
    }

    const parsed = CreatePasteSchema.parse(payload);
    const authUser = await getAuthenticatedUser(req);
    const result = await createPaste(parsed, authUser?.id || null);

    // If terminal / curl or text/plain requested, return direct shareable URL
    if (isTerminalClient || isRawInput || req.headers.get("accept")?.includes("text/plain")) {
      return new NextResponse(`${result.url}\n`, {
        status: 201,
        headers: {
          "Content-Type": "text/plain; charset=utf-8",
          "X-Paste-Slug": result.slug,
          "X-Paste-Raw": result.rawUrl,
          "X-Paste-Management-Token": result.managementToken || "",
        },
      });
    }

    return NextResponse.json(result, { status: 201 });
  } catch (err: any) {
    if (err instanceof z.ZodError) {
      return NextResponse.json({ error: err.errors[0]?.message }, { status: 400 });
    }
    return NextResponse.json({ error: err.message || "Failed to create paste" }, { status: 500 });
  }
}

