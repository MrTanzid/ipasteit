import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { unlockPaste } from "@/data/pastes";
import { checkRateLimit } from "@/data/rate-limit";

const UnlockSchema = z.object({
  password: z.string().min(1, "Password is required"),
});

export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;
  const ip = req.headers.get("x-forwarded-for") || "127.0.0.1";

  // Stricter rate limit: 5 attempts per 10 minutes per IP
  const rate = await checkRateLimit(`unlock:${slug}:${ip}`, 5, 600);
  if (!rate.success) {
    return NextResponse.json(
      { error: "Too many unlock attempts. Locked for " + rate.resetInSec + " seconds." },
      { status: 429 }
    );
  }

  try {
    const json = await req.json();
    const { password } = UnlockSchema.parse(json);
    const paste = await unlockPaste(slug, password);

    if (!paste) {
      return NextResponse.json(
        { error: "Incorrect passphrase supplied.", remainingAttempts: rate.remaining },
        { status: 401 }
      );
    }

    return NextResponse.json(paste, { status: 200 });
  } catch (err: any) {
    return NextResponse.json({ error: "Invalid request payload" }, { status: 400 });
  }
}

