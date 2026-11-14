import { NextRequest, NextResponse } from "next/server";
import { getPasteBySlug, deletePaste } from "@/data/pastes";

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await params;
    const { searchParams } = new URL(req.url);
    const isPeek = searchParams.get("peek") === "true";
    const result = await getPasteBySlug(slug, { peek: isPeek });

    if (result.notFound) {
      return NextResponse.json({ error: "Paste not found" }, { status: 404 });
    }
    if (result.isExpired) {
      return NextResponse.json({ error: "Paste expired" }, { status: 410 });
    }
    if (result.isBurned) {
      return NextResponse.json({ error: "Paste consumed by burn-on-read trigger" }, { status: 410 });
    }
    if (result.isProtected) {
      return NextResponse.json(
        {
          slug,
          isProtected: true,
          expiresAt: result.paste?.expires_at,
          createdAt: result.paste?.created_at,
        },
        { status: 200 }
      );
    }

    return NextResponse.json(result.paste, { status: 200 });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || "Failed to retrieve paste" }, { status: 500 });
  }
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await params;
    const managementToken = req.headers.get("x-management-token") || undefined;
    const userId = req.headers.get("x-user-id") || undefined;
    const success = await deletePaste(slug, managementToken, userId);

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

