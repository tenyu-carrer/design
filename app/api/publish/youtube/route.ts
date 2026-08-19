import { NextRequest, NextResponse } from "next/server";
import { assertAuthorized, UnauthorizedError } from "@/lib/auth";
import { uploadToYoutube } from "@/lib/youtube";

export const maxDuration = 300; // video upload can take a while

export async function POST(req: NextRequest) {
  try {
    assertAuthorized(req);
    const body = await req.json();
    if (!body.videoUrl || !body.title || !body.description) {
      return NextResponse.json(
        { error: "videoUrl, title and description are required" },
        { status: 400 }
      );
    }
    const result = await uploadToYoutube({
      videoUrl: body.videoUrl,
      title: body.title,
      description: body.description,
      tags: body.tags,
      privacyStatus: body.privacyStatus,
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
