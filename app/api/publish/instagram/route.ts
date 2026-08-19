import { NextRequest, NextResponse } from "next/server";
import { assertAuthorized, UnauthorizedError } from "@/lib/auth";
import { publishToInstagram } from "@/lib/instagram";

export async function POST(req: NextRequest) {
  try {
    assertAuthorized(req);
    const body = await req.json();
    if (!body.mediaUrl || !body.caption) {
      return NextResponse.json(
        { error: "mediaUrl and caption are required" },
        { status: 400 }
      );
    }
    const result = await publishToInstagram({
      mediaUrl: body.mediaUrl,
      mediaType: body.mediaType,
      caption: body.caption,
    });
    return NextResponse.json(result);
  } catch (err) {
    if (err instanceof UnauthorizedError) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Unknown error" },
      { status: 500 }
    );
  }
}
