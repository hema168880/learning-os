// Database Model Types
export interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
  createdAt: string;
  updatedAt: string;
  settings?: UserSettings;
}

export interface UserSettings {
  theme: "dark" | "light";
  dailyGoalMinutes: number;
  openAIApiKey?: string;
}

export interface Video {
  id: string;
  userId: string;
  title: string;
  url: string;
  platform: VideoPlatform;
  duration: number;
  thumbnail?: string;
  sourceId?: string;
  status: VideoStatus;
  importedAt: string;
  analyzedAt?: string;
}

export type VideoPlatform = "douyin" | "bilibili" | "xiaohongshu" | "youtube" | "web" | "local";
export type VideoStatus = "importing" | "pending" | "analyzing" | "analyzed" | "failed";

export interface VideoAnalysis {
  id: string;
  videoId: string;
  transcript?: string;
  ocrText?: string;
  summary: string;
  oneLineSummary: string;
  keywords: string[];
  domain: string;
  contentAnalysis: string;
  keyConcepts: string[];
  recommendedPractice?: string;
  createdAt: string;
}

export interface KnowledgeNode {
  id: string;
  name: string;
  description?: string;
  parentId?: string;
  level: number;
  order: number;
  icon?: string;
  color?: string;
  createdAt: string;
}

export interface VideoNodeRelation {
  videoId: string;
  nodeId: string;
  relevance: number;
}

export interface NodeDependency {
  fromNodeId: string;
  toNodeId: string;
  strength: number;
}

export interface Course {
  id: string;
  userId: string;
  title: string;
  description?: string;
  targetNodeId?: string;
  status: CourseStatus;
  createdAt: string;
  updatedAt: string;
  totalDays: number;
  currentDay: number;
}

export type CourseStatus = "active" | "completed" | "paused";

export interface CourseDay {
  id: string;
  courseId: string;
  dayNumber: number;
  videoIds: string[];
  practice?: string;
  summary?: string;
  completed: boolean;
  completedAt?: string;
}

export interface LearningRecord {
  id: string;
  userId: string;
  videoId: string;
  courseId?: string;
  courseDayId?: string;
  duration: number;
  completed: boolean;
  feedback?: LearningFeedback;
  createdAt: string;
}

export type LearningFeedback = "understood" | "confused" | "need_practice" | "already_know";

export interface DailyFeedback {
  id: string;
  userId: string;
  date: string;
  completedMinutes: number;
  goalMinutes: number;
  videoCount: number;
  feedback?: string;
  mood?: number;
  createdAt: string;
}

export interface KnowledgeCard {
  id: string;
  videoId: string;
  oneLineSummary: string;
  detailedSummary: string;
  keyKnowledge: string[];
  keyConcepts: string[];
  recommendedPractice: string;
  relatedVideoIds: string[];
  similarVideoIds: string[];
  createdAt: string;
}

export interface VideoDuplicate {
  videoId1: string;
  videoId2: string;
  similarity: number;
  status: "pending" | "resolved";
  action?: "keep" | "delete" | "ignore";
}

export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: string;
}

export interface PaginatedResponse<T> extends ApiResponse<T[]> {
  total: number;
  page: number;
  pageSize: number;
}

export interface SearchResult {
  video: Video;
  analysis: VideoAnalysis;
  relevance: number;
}

export interface KnowledgeTreeData {
  nodes: KnowledgeNode[];
  relations: VideoNodeRelation[];
  dependencies: NodeDependency[];
}
