import type { PlatformConnector, ImportResult } from "./types";

export const bilibiliConnector: PlatformConnector = {
  id: "bilibili",
  name: "Bilibili",
  enabled: true,
  validateUrl(url: string): boolean {
    return url.includes("bilibili.com") || url.includes("b23.tv");
  },
  async importVideo(url: string, userId: string): Promise<ImportResult> {
    try {
      const bvId = extractBilibiliId(url);
      return {
        success: true,
        video: {
          title: "Bilibili Video " + (bvId || "unknown"),
          url,
          platform: "bilibili",
          duration: 0,
          sourceId: bvId || undefined,
        },
      };
    } catch (err: any) {
      return { success: false, error: err.message };
    }
  },
};

function extractBilibiliId(url: string): string | null {
  const patterns = [
    /bilibili\.com\/video\/(BV[a-zA-Z0-9]+)/,
    /b23\.tv\/([a-zA-Z0-9]+)/,
  ];
  for (const p of patterns) {
    const m = url.match(p);
    if (m) return m[1];
  }
  return null;
}
