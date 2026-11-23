import { NextRequest, NextResponse } from "next/server";
import { getPasteBySlug } from "@/data/pastes";
import { getLanguageExtension } from "@/lib/languages";

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;
  const result = await getPasteBySlug(slug);

  if (result.notFound || result.isExpired || result.isBurned || !result.paste) {
    return new NextResponse("Not Found", { status: 404 });
  }

  if (result.isProtected) {
    return new NextResponse("Password Protected", { status: 401 });
  }

  const ext = getLanguageExtension(result.paste.syntax);
  const safeFilename = `${slug}.${ext}`.replace(/[^a-zA-Z0-9._-]/g, "_");

  return new NextResponse(result.paste.content, {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Content-Disposition": `attachment; filename="${safeFilename}"`,
      "X-Robots-Tag": "noindex, nofollow, noarchive",
      "Cache-Control": "private, no-store",
    },
  });
}

