import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    status: "ok",
    service: "ai-employee-sns-publisher",
    endpoints: [
      "/api/publish/instagram",
      "/api/publish/threads",
      "/api/publish/youtube",
    ],
  });
}
