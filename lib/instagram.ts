const GRAPH_VERSION = "v21.0";
const GRAPH_BASE = `https://graph.facebook.com/${GRAPH_VERSION}`;

export interface InstagramPostInput {
  /** Publicly reachable image or video URL (Meta fetches it server-side). */
  mediaUrl: string;
  mediaType?: "IMAGE" | "VIDEO" | "REELS";
  caption: string;
}

export interface InstagramPostResult {
  mediaId: string;
  containerId: string;
}

/**
 * Publishes a single image/video/reel to an Instagram professional account via the
 * Instagram Graph API's two-step container flow (create, then publish).
 * Requires: IG_USER_ID (Instagram Business/Creator account id) and
 * IG_ACCESS_TOKEN (long-lived token with instagram_content_publish permission).
 */
export async function publishToInstagram(
  input: InstagramPostInput
): Promise<InstagramPostResult> {
  const igUserId = requireEnv("IG_USER_ID");
  const accessToken = requireEnv("IG_ACCESS_TOKEN");

  const containerParams = new URLSearchParams({
    caption: input.caption,
    access_token: accessToken,
  });
  if (input.mediaType === "VIDEO" || input.mediaType === "REELS") {
    containerParams.set("media_type", input.mediaType);
    containerParams.set("video_url", input.mediaUrl);
  } else {
    containerParams.set("image_url", input.mediaUrl);
  }

  const containerRes = await fetch(`${GRAPH_BASE}/${igUserId}/media`, {
    method: "POST",
    body: containerParams,
  });
  const containerJson = await containerRes.json();
  if (!containerRes.ok) {
    throw new Error(`Instagram container creation failed: ${JSON.stringify(containerJson)}`);
  }
  const containerId = containerJson.id as string;

  const publishParams = new URLSearchParams({
    creation_id: containerId,
    access_token: accessToken,
  });
  const publishRes = await fetch(`${GRAPH_BASE}/${igUserId}/media_publish`, {
    method: "POST",
    body: publishParams,
  });
  const publishJson = await publishRes.json();
  if (!publishRes.ok) {
    throw new Error(`Instagram publish failed: ${JSON.stringify(publishJson)}`);
  }

  return { mediaId: publishJson.id as string, containerId };
}

function requireEnv(name: string): string {
  const value = process.env[name];
  if (!value) throw new Error(`Missing required env var: ${name}`);
  return value;
}
