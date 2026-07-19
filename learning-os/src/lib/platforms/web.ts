import type { PlatformConnector, ImportResult } from "./types";

export const webConnector: PlatformConnector = {
  id: "web",
  name: "Web Video",
  enabled: true,
  validateUrl(url: string): boolean {
    return url.startsWith("http://") || url.startsWith("https://");
  },
  async importVideo(url: string, userId: string): Promise<ImportResult> {
    try {
      const urlObj = new URL(url);
      let title = urlObj.pathname.split("/").pop() || "Web Video";
      title = decodeURIComponent(title.replace(/[-_]/g, " "));
      return {
        success: true,
        video: { title, url, platform: "web", duration: 0 },
      };
    } catch {
      return { success: false, error: "Invalid URL" };
    }
  },
};
