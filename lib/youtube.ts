const TOKEN_URL = "https://oauth2.googleapis.com/token";
const UPLOAD_URL =
  "https://www.googleapis.com/upload/youtube/v3/videos?uploadType=multipart&part=snippet,status";

export interface YoutubeUploadInput {
  /** Publicly reachable video file URL to fetch and re-upload to YouTube. */
  videoUrl: string;
  title: string;
  description: string;
  tags?: string[];
  privacyStatus?: "public" | "unlisted" | "private";
}

export interface YoutubeUploadResult {
  videoId: string;
}

/**
 * Uploads a video to YouTube via the Data API v3 (multipart upload — fine for the
 * short promo clips this system produces; swap to resumable upload if files grow
 * beyond a few hundred MB). Requires YT_CLIENT_ID, YT_CLIENT_SECRET, YT_REFRESH_TOKEN
 * from a Google Cloud OAuth client with the youtube.upload scope consented once by
 * the channel owner.
 */
export async function uploadToYoutube(
  input: YoutubeUploadInput
): Promise<YoutubeUploadResult> {
  const accessToken = await refreshAccessToken();

  const videoRes = await fetch(input.videoUrl);
  if (!videoRes.ok) {
    throw new Error(`Failed to fetch source video: ${videoRes.status}`);
  }
  const videoBlob = await videoRes.blob();

  const metadata = {
    snippet: {
      title: input.title,
      description: input.description,
      tags: input.tags ?? [],
    },
    status: {
      privacyStatus: input.privacyStatus ?? "public",
    },
  };

  const form = new FormData();
  form.append(
    "metadata",
    new Blob([JSON.stringify(metadata)], { type: "application/json" })
  );
  form.append("file", videoBlob);

  const uploadRes = await fetch(UPLOAD_URL, {
    method: "POST",
    headers: { Authorization: `Bearer ${accessToken}` },
    body: form,
  });
  const uploadJson = await uploadRes.json();
  if (!uploadRes.ok) {
    throw new Error(`YouTube upload failed: ${JSON.stringify(uploadJson)}`);
  }

  return { videoId: uploadJson.id as string };
}

async function refreshAccessToken(): Promise<string> {
  const params = new URLSearchParams({
    client_id: requireEnv("YT_CLIENT_ID"),
    client_secret: requireEnv("YT_CLIENT_SECRET"),
    refresh_token: requireEnv("YT_REFRESH_TOKEN"),
    grant_type: "refresh_token",
  });
  const res = await fetch(TOKEN_URL, { method: "POST", body: params });
  const json = await res.json();
  if (!res.ok) {
    throw new Error(`YouTube token refresh failed: ${JSON.stringify(json)}`);
  }
  return json.access_token as string;
}

function requireEnv(name: string): string {
  const value = process.env[name];
  if (!value) throw new Error(`Missing required env var: ${name}`);
  return value;
}
