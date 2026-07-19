import type { PlatformConnector, ImportResult } from "./types";

export const xiaohongshuConnector: PlatformConnector = {
  id: "xiaohongshu",
  name: "Xiaohongshu",
  enabled: true,
  validateUrl(url: string): boolean {
    return url.includes("xiaohongshu.com") || url.includes("xhslink.com");
  },
  async importVideo(url: string, userId: string): Promise<ImportResult> {
    try {
      return {
        success: true,
        video: { title: "Xiaohongshu Video", url, platform: "xiaohongshu", duration: 0 },
      };
    } catch (err: any) {
      return { success: false, error: err.message };
    }
  },
};
