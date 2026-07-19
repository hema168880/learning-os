import type { PlatformConnector, ImportResult } from "./types";

export const youtubeConnector: PlatformConnector = {
  id: "youtube",
  name: "YouTube",
  enabled: true,
  validateUrl(url: string): boolean {
    return url.includes("youtube.com") || url.includes("youtu.be");
  },
  async importVideo(url: string, userId: string): Promise<ImportResult> {
    try {
      const videoId = extractYouTubeId(url);
      return {
        success: true,
        video: {
          title: "YouTube Video " + (videoId || "unknown"),
          url,
          platform: "youtube",
          duration: 0,
          thumbnail: videoId ? ("https://img.youtube.com/vi/" + videoId + "/hqdefault.jpg") : undefined,
          sourceId: videoId || undefined,
        },
      };
    } catch (err: any) {
      return { success: false, error: err.message };
    }
  },
};

function extractYouTubeId(url: string): string | null {
  const patterns = [
    /youtube\.com\/watch\?v=([a-zA-Z0-9_-]+)/,
    /youtu\.be\/([a-zA-Z0-9_-]+)/,
    /youtube\.com\/embed\/([a-zA-Z0-9_-]+)/,
  ];
  for (const p of patterns) {
    const m = url.match(p);
    if (m) return m[1];
  }
  return null;
}
