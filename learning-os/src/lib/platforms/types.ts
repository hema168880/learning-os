export interface PlatformConfig {
  name: string;
  id: string;
  enabled: boolean;
  requiresAuth: boolean;
  description: string;
}

export interface ImportRequest {
  url: string;
  platform?: string;
  userId: string;
}

export interface ImportResult {
  success: boolean;
  video?: {
    title: string;
    url: string;
    platform: string;
    duration: number;
    thumbnail?: string;
    sourceId?: string;
  };
  error?: string;
}

export interface VideoSource {
  id: string;
  title: string;
  url: string;
  platform: string;
  thumbnail?: string;
  duration: number;
  sourceId?: string;
}

// Platform connector interface - all platforms implement this
export interface PlatformConnector {
  id: string;
  name: string;
  enabled: boolean;
  validateUrl(url: string): boolean;
  importVideo(url: string, userId: string): Promise<ImportResult>;
  listVideos?(userId: string): Promise<VideoSource[]>;
}
