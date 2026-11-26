import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { getPasteBySlug, deletePaste, updatePaste } from "@/data/pastes";
import { getPasteRecord } from "@/data/storage";
import { verifyTokenHash } from "@/data/crypto";
import { extractAuthSaltFromEnvelope, isEncryptedEnvelope } from "@/lib/client-crypto";
import { getAuthenticatedUser } from "@/lib/server-auth";

const UpdatePasteSchema = z.object({
  title: z.string().max(100).optional(),
  content: z.string().min(1).max(1024 * 1024).optional(),
  syntax: z.string().max(50).optional(),
  visibility: z.enum(["public", "unlisted", "private"]).optional(),
});

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await params;
    const { searchParams } = new URL(req.url);
    const peekRequested = searchParams.get("peek") === "true";

    // Only allow peek=true on burn-after-reading pastes when valid management token is supplied
    const rawPaste = await getPasteRecord(slug);
    let allowPeek = false;
    if (peekRequested && rawPaste) {
      if (!rawPaste.burn_after_reading) {
        allowPeek = true;
      } else {
        const token = req.headers.get("x-management-token");
        if (token && rawPaste.deletion_token_hash && verifyTokenHash(token, rawPaste.deletion_token_hash)) {
          allowPeek = true;
        }
      }
    }

    const result = await getPasteBySlug(slug, { peek: allowPeek });

    if (result.notFound) {
      return NextResponse.json({ error: "Paste not found" }, { status: 404 });
    }
    if (result.isExpired) {
      return NextResponse.json({ error: "Paste expired" }, { status: 410 });
    }
    if (result.isBurned) {
      return NextResponse.json({ error: "Paste consumed by burn-on-read trigger" }, { status: 410 });
    }
    if (result.isProtected && rawPaste) {
      const clientEncrypted = isEncryptedEnvelope(rawPaste.content);
      return NextResponse.json(
        {
          slug,
          isProtected: true,
          isClientEncrypted: clientEncrypted,
          authMeta: clientEncrypted ? extractAuthSaltFromEnvelope(rawPaste.content) : null,
          expiresAt: rawPaste.expires_at,
          createdAt: rawPaste.created_at,
        },
        { status: 200 }
      );
    }

    return NextResponse.json(result.paste, {
      status: 200,
      headers: {
        "Cache-Control": "no-store",
      },
    });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || "Failed to retrieve paste" }, { status: 500 });
  }
}

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await params;
    const managementToken = req.headers.get("x-management-token") || undefined;
    const authUser = await getAuthenticatedUser(req);
    const body = await req.json();
    const parsed = UpdatePasteSchema.parse(body);

    const updated = await updatePaste(slug, parsed, managementToken, authUser?.id);
    if (!updated) {
      return NextResponse.json(
        { error: "Unauthorized or paste unavailable for editing" },
        { status: 403 }
      );
    }

    return NextResponse.json(updated, { status: 200 });
  } catch (err: any) {
    if (err instanceof z.ZodError) {
      return NextResponse.json({ error: err.errors[0]?.message }, { status: 400 });
    }
    return NextResponse.json({ error: err.message || "Failed to update paste" }, { status: 500 });
  }
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await params;
    const managementToken = req.headers.get("x-management-token") || undefined;
    const authUser = await getAuthenticatedUser(req);
    const success = await deletePaste(slug, managementToken, authUser?.id);

    if (!success) {
      return NextResponse.json(
        { error: "Unauthorized: Invalid management token or missing ownership" },
        { status: 403 }
      );
    }

    return NextResponse.json({ message: "Paste successfully deleted" }, { status: 200 });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || "Failed to delete paste" }, { status: 500 });
  }
}
