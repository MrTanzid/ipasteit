import { NextRequest, NextResponse } from "next/server";
import { queryPublicPastes } from "@/data/explore";

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const query = searchParams.get("query") || undefined;
    const language = searchParams.get("language") || undefined;
    const sort = (searchParams.get("sort") as any) || "recent";
    const page = parseInt(searchParams.get("page") || "1", 10);
    const limit = parseInt(searchParams.get("limit") || "10", 10);

    const result = await queryPublicPastes({
      query,
      language,
      sort,
      page,
      limit,
    });

    return NextResponse.json(result, {
      status: 200,
      headers: {
        "Cache-Control": "public, max-age=60",
      },
    });
  } catch (err: any) {
    return NextResponse.json(
      { pastes: [], total: 0, page: 1, totalPages: 1, error: err.message || "Failed to query public pastes" },
      { status: 500 }
    );
  }
}

