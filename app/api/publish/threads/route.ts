import { NextRequest, NextResponse } from "next/server";
import { assertAuthorized, UnauthorizedError } from "@/lib/auth";
import { publishToThreads } from "@/lib/threads";

export async function POST(req: NextRequest) {
  try {
    assertAuthorized(req);
    const body = await req.json();
    if (!body.text) {
      return NextResponse.json({ error: "text is required" }, { status: 400 });
    }
    const result = await publishToThreads({
      text: body.text,
      mediaUrl: body.mediaUrl,
      mediaType: body.mediaType,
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
