import { createServerFn } from "@tanstack/react-start";

export interface LiveInstagramPost {
  id: string;
  caption?: string;
  mediaType: "IMAGE" | "VIDEO" | "CAROUSEL_ALBUM";
  mediaUrl: string;
  thumbnailUrl?: string;
  permalink: string;
  timestamp: string;
  likeCount?: number;
  commentCount?: number;
  username?: string;
}

export interface InstagramFeedResponse {
  success: boolean;
  isConfigured: boolean;
  items: LiveInstagramPost[];
  handle: string;
  profileUrl: string;
  lastFetchedAt?: string;
  error?: string;
}

interface CacheEntry {
  data: InstagramFeedResponse;
  timestamp: number;
}

// In-memory server-side cache (15 minutes TTL) to prevent rate limits and ensure fast page loads
let serverFeedCache: CacheEntry | null = null;
const CACHE_TTL_MS = 15 * 60 * 1000; // 15 minutes

/**
 * Server Function: Securely fetches live posts from official Meta / Instagram Graph API.
 * Never leaks private access tokens or API secrets to the client bundle.
 */
export const getInstagramFeedServerFn = createServerFn({ method: "GET" }).handler(
  async (): Promise<InstagramFeedResponse> => {
    const handle = process.env.INSTAGRAM_ACCOUNT_HANDLE || "@lalithajewelleryofficial";
    const profileUrl =
      process.env.INSTAGRAM_PROFILE_URL || "https://www.instagram.com/lalithajewelleryofficial/";
    const token = process.env.INSTAGRAM_ACCESS_TOKEN?.trim();
    const userId = process.env.INSTAGRAM_USER_ID?.trim() || "me";

    // 1. If no Instagram access token is configured in server env, return clean unconfigured status
    if (!token) {
      return {
        success: true,
        isConfigured: false,
        items: [],
        handle,
        profileUrl,
      };
    }

    // 2. Return cached response if within TTL
    const now = Date.now();
    if (serverFeedCache && now - serverFeedCache.timestamp < CACHE_TTL_MS) {
      return serverFeedCache.data;
    }

    // 3. Fetch from official Meta / Instagram Graph API
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 6000); // 6s timeout

      // Supports both Basic Display API and Instagram Graph API
      const endpoint =
        userId === "me"
          ? `https://graph.instagram.com/me/media?fields=id,caption,media_type,media_url,permalink,thumbnail_url,timestamp,username,children{media_url,media_type}&limit=12&access_token=${token}`
          : `https://graph.facebook.com/v20.0/${userId}/media?fields=id,caption,media_type,media_url,permalink,thumbnail_url,timestamp,like_count,comments_count&limit=12&access_token=${token}`;

      const res = await fetch(endpoint, {
        signal: controller.signal,
        headers: {
          Accept: "application/json",
        },
      });

      clearTimeout(timeoutId);

      if (!res.ok) {
        const errJson = await res.json().catch(() => ({}));
        console.warn("[Instagram API] Graph endpoint returned error status:", res.status, errJson);

        // If we have stale cache, serve it gracefully
        if (serverFeedCache) {
          return serverFeedCache.data;
        }

        return {
          success: false,
          isConfigured: true,
          items: [],
          handle,
          profileUrl,
          error: "Unable to retrieve posts from Instagram at this moment.",
        };
      }

      const raw = await res.json();
      const rawItems = Array.isArray(raw?.data) ? raw.data : [];

      const sanitizedItems: LiveInstagramPost[] = rawItems
        .filter((item: any) => item && (item.media_url || item.thumbnail_url))
        .map((item: any) => {
          // Determine best display image: for videos, use thumbnail_url
          const displayUrl =
            item.media_type === "VIDEO" && item.thumbnail_url
              ? item.thumbnail_url
              : item.media_url || item.thumbnail_url;

          return {
            id: String(item.id || Math.random()),
            caption: typeof item.caption === "string" ? item.caption : "",
            mediaType:
              item.media_type === "VIDEO"
                ? "VIDEO"
                : item.media_type === "CAROUSEL_ALBUM"
                  ? "CAROUSEL_ALBUM"
                  : "IMAGE",
            mediaUrl: displayUrl,
            thumbnailUrl: item.thumbnail_url || item.media_url,
            permalink: item.permalink || profileUrl,
            timestamp: item.timestamp || new Date().toISOString(),
            likeCount: typeof item.like_count === "number" ? item.like_count : undefined,
            commentCount:
              typeof item.comments_count === "number" ? item.comments_count : undefined,
            username: item.username || handle.replace("@", ""),
          };
        });

      const responsePayload: InstagramFeedResponse = {
        success: true,
        isConfigured: true,
        items: sanitizedItems,
        handle,
        profileUrl,
        lastFetchedAt: new Date().toISOString(),
      };

      // Store in memory cache
      serverFeedCache = {
        data: responsePayload,
        timestamp: now,
      };

      return responsePayload;
    } catch (err: any) {
      console.warn("[Instagram API] Request failed or timed out:", err?.message || err);

      // Return stale cache if available
      if (serverFeedCache) {
        return serverFeedCache.data;
      }

      return {
        success: false,
        isConfigured: true,
        items: [],
        handle,
        profileUrl,
        error: "Instagram service temporarily unavailable",
      };
    }
  },
);
