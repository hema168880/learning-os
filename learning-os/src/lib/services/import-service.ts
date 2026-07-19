import { platformRegistry } from "@/lib/platforms";
import { db } from "@/lib/db";
import type { Video } from "@/types";

export async function importVideo(url: string, userId: string): Promise<{ success: boolean; video?: Video; error?: string }> {
  const connector = platformRegistry.findByUrl(url);
  if (!connector) return { success: false, error: "Unsupported platform or invalid URL" };
  const result = await connector.importVideo(url, userId);
  if (!result.success || !result.video) return { success: false, error: result.error || "Import failed" };
  const video = db.createVideo({
    userId, title: result.video.title, url: result.video.url,
    platform: result.video.platform as Video["platform"],
    duration: result.video.duration, thumbnail: result.video.thumbnail,
    sourceId: result.video.sourceId, status: "pending",
  });
  return { success: true, video };
}
export function getSupportedPlatforms() { return platformRegistry.getConfigs(); }
