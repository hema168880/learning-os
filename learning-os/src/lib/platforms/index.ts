import { platformRegistry } from "./registry";
import { douyinConnector } from "./douyin";
import { bilibiliConnector } from "./bilibili";
import { xiaohongshuConnector } from "./xiaohongshu";
import { youtubeConnector } from "./youtube";
import { webConnector } from "./web";

export function initPlatforms() {
  platformRegistry.register(webConnector);
  platformRegistry.register(douyinConnector);
  platformRegistry.register(bilibiliConnector);
  platformRegistry.register(xiaohongshuConnector);
  platformRegistry.register(youtubeConnector);
}

export { platformRegistry } from "./registry";
export * from "./types";
