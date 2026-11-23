import { NextRequest, NextResponse } from "next/server";
import { getPasteBySlug } from "@/data/pastes";

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;
  const result = await getPasteBySlug(slug);

  if (result.notFound || result.isExpired || result.isBurned || !result.paste) {
    return new NextResponse("HTTP 404: Paste Expired or Not Found\n", {
      status: 404,
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Cache-Control": "no-store",
      },
    });
  }

  if (result.isProtected) {
    return new NextResponse("HTTP 401: Paste is Password Protected\n", {
      status: 401,
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Cache-Control": "no-store",
      },
    });
  }

  // Pure plain text response for terminal / curl clients
  return new NextResponse(result.paste.content, {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "X-Paste-Slug": slug,
      "X-Content-Type-Options": "nosniff",
      "X-Robots-Tag": "noindex, nofollow, noarchive",
      "Cache-Control": result.paste.visibility === "public" ? "public, max-age=86400" : "private, no-store",
    },
  });
}

