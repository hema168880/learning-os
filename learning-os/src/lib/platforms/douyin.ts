import type { PlatformConnector, ImportResult } from "./types";

export const douyinConnector: PlatformConnector = {
  id: "douyin",
  name: "Douyin",
  enabled: true,
  validateUrl(url: string): boolean {
    return url.includes("douyin.com") || url.includes("iesdouyin.com");
  },
  async importVideo(url: string, userId: string): Promise<ImportResult> {
    try {
      const videoId = extractDouyinVideoId(url);
      return {
        success: true,
        video: {
          title: "Douyin Video " + (videoId || "unknown"),
          url,
          platform: "douyin",
          duration: 0,
          sourceId: videoId || undefined,
        },
      };
    } catch (err: any) {
      return { success: false, error: err.message };
    }
  },
};

function extractDouyinVideoId(url: string): string | null {
  const patterns = [
    /douyin\.com\/video\/(\d+)/,
    /v\.douyin\.com\/([a-zA-Z0-9]+)/,
  ];
  for (const pattern of patterns) {
    const match = url.match(pattern);
    if (match) return match[1];
  }
  return null;
}
