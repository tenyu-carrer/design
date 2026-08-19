const THREADS_BASE = "https://graph.threads.net/v1.0";

export interface ThreadsPostInput {
  text: string;
  mediaUrl?: string;
  mediaType?: "IMAGE" | "VIDEO";
}

export interface ThreadsPostResult {
  postId: string;
  containerId: string;
}

/**
 * Publishes a text or image/video thread via the Threads API's two-step container
 * flow (create, then publish). Requires THREADS_USER_ID and THREADS_ACCESS_TOKEN
 * (long-lived token with threads_content_publish permission).
 */
export async function publishToThreads(
  input: ThreadsPostInput
): Promise<ThreadsPostResult> {
  const userId = requireEnv("THREADS_USER_ID");
  const accessToken = requireEnv("THREADS_ACCESS_TOKEN");

  const containerParams = new URLSearchParams({
    text: input.text,
    access_token: accessToken,
  });
  if (input.mediaUrl && input.mediaType === "VIDEO") {
    containerParams.set("media_type", "VIDEO");
    containerParams.set("video_url", input.mediaUrl);
  } else if (input.mediaUrl) {
    containerParams.set("media_type", "IMAGE");
    containerParams.set("image_url", input.mediaUrl);
  } else {
    containerParams.set("media_type", "TEXT");
  }

  const containerRes = await fetch(`${THREADS_BASE}/${userId}/threads`, {
    method: "POST",
    body: containerParams,
  });
  const containerJson = await containerRes.json();
  if (!containerRes.ok) {
    throw new Error(`Threads container creation failed: ${JSON.stringify(containerJson)}`);
  }
  const containerId = containerJson.id as string;

  const publishParams = new URLSearchParams({
    creation_id: containerId,
    access_token: accessToken,
  });
  const publishRes = await fetch(`${THREADS_BASE}/${userId}/threads_publish`, {
    method: "POST",
    body: publishParams,
  });
  const publishJson = await publishRes.json();
  if (!publishRes.ok) {
    throw new Error(`Threads publish failed: ${JSON.stringify(publishJson)}`);
  }

  return { postId: publishJson.id as string, containerId };
}

function requireEnv(name: string): string {
  const value = process.env[name];
  if (!value) throw new Error(`Missing required env var: ${name}`);
  return value;
}
