// In-memory database for MVP
import type {
  User, Video, VideoAnalysis, KnowledgeNode, VideoNodeRelation,
  NodeDependency, Course, CourseDay, LearningRecord, DailyFeedback,
  KnowledgeCard, VideoDuplicate
} from "@/types";

class InMemoryDB {
  private users = new Map<string, User>();
  private videos = new Map<string, Video>();
  private analyses = new Map<string, VideoAnalysis>();
  private knowledgeNodes = new Map<string, KnowledgeNode>();
  private videoNodeRelations: VideoNodeRelation[] = [];
  private nodeDependencies: NodeDependency[] = [];
  private courses = new Map<string, Course>();
  private courseDays = new Map<string, CourseDay>();
  private learningRecords: LearningRecord[] = [];
  private dailyFeedbacks = new Map<string, DailyFeedback>();
  private knowledgeCards = new Map<string, KnowledgeCard>();
  private duplicates: VideoDuplicate[] = [];

  generateId(): string {
    return Date.now() + "-" + Math.random().toString(36).substring(2, 11);
  }

  createUser(data: Omit<User, "id" | "createdAt" | "updatedAt">): User {
    const user: User = { id: this.generateId(), ...data, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() };
    this.users.set(user.id, user); return user;
  }
  getUser(id: string): User | undefined { return this.users.get(id); }
  getUserByEmail(email: string): User | undefined {
    return Array.from(this.users.values()).find(u => u.email === email);
  }

  createVideo(data: Omit<Video, "id" | "importedAt">): Video {
    const video: Video = { id: this.generateId(), ...data, importedAt: new Date().toISOString() };
    this.videos.set(video.id, video); return video;
  }
  getVideo(id: string): Video | undefined { return this.videos.get(id); }
  getAllVideos(): Video[] { return Array.from(this.videos.values()); }
  getUserVideos(userId: string): Video[] {
    return Array.from(this.videos.values()).filter(v => v.userId === userId);
  }
  updateVideo(id: string, data: Partial<Video>): Video | undefined {
    const v = this.videos.get(id); if (!v) return undefined;
    Object.assign(v, data); return v;
  }
  deleteVideo(id: string): boolean { return this.videos.delete(id); }

  createAnalysis(data: Omit<VideoAnalysis, "id" | "createdAt">): VideoAnalysis {
    const a: VideoAnalysis = { id: this.generateId(), ...data, createdAt: new Date().toISOString() };
    this.analyses.set(a.id, a); return a;
  }
  getAnalysisByVideo(videoId: string): VideoAnalysis | undefined {
    return Array.from(this.analyses.values()).find(a => a.videoId === videoId);
  }
  getAllAnalyses(): VideoAnalysis[] { return Array.from(this.analyses.values()); }

  createNode(data: Omit<KnowledgeNode, "id" | "createdAt">): KnowledgeNode {
    const n: KnowledgeNode = { id: this.generateId(), ...data, createdAt: new Date().toISOString() };
    this.knowledgeNodes.set(n.id, n); return n;
  }
  getNode(id: string): KnowledgeNode | undefined { return this.knowledgeNodes.get(id); }
  getAllNodes(): KnowledgeNode[] { return Array.from(this.knowledgeNodes.values()); }

  addVideoNodeRelation(rel: VideoNodeRelation): void { this.videoNodeRelations.push(rel); }
  getVideoNodeRelations(videoId?: string): VideoNodeRelation[] {
    if (videoId) return this.videoNodeRelations.filter(r => r.videoId === videoId);
    return this.videoNodeRelations;
  }
  getVideosForNode(nodeId: string): VideoNodeRelation[] {
    return this.videoNodeRelations.filter(r => r.nodeId === nodeId);
  }

  addDependency(dep: NodeDependency): void { this.nodeDependencies.push(dep); }
  getDependencies(): NodeDependency[] { return this.nodeDependencies; }

  createCourse(data: Omit<Course, "id" | "createdAt" | "updatedAt">): Course {
    const c: Course = { id: this.generateId(), ...data, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() };
    this.courses.set(c.id, c); return c;
  }
  getUserCourses(userId: string): Course[] {
    return Array.from(this.courses.values()).filter(c => c.userId === userId);
  }
  getCourse(id: string): Course | undefined { return this.courses.get(id); }
  updateCourse(id: string, data: Partial<Course>): void {
    const c = this.courses.get(id); if (c) Object.assign(c, data);
  }

  createCourseDay(data: Omit<CourseDay, "id">): CourseDay {
    const d: CourseDay = { id: this.generateId(), ...data };
    this.courseDays.set(d.id, d); return d;
  }
  getCourseDays(courseId: string): CourseDay[] {
    const days = Array.from(this.courseDays.values()).filter(d => d.courseId === courseId);
    return days.sort((a, b) => a.dayNumber - b.dayNumber);
  }

  addLearningRecord(data: Omit<LearningRecord, "id" | "createdAt">): LearningRecord {
    const r: LearningRecord = { id: this.generateId(), ...data, createdAt: new Date().toISOString() };
    this.learningRecords.push(r); return r;
  }
  getUserRecords(userId: string): LearningRecord[] {
    return this.learningRecords.filter(r => r.userId === userId);
  }

  setDailyFeedback(data: Omit<DailyFeedback, "id" | "createdAt">): DailyFeedback {
    const df: DailyFeedback = { id: this.generateId(), ...data, createdAt: new Date().toISOString() };
    this.dailyFeedbacks.set(df.id, df); return df;
  }
  getDailyFeedback(userId: string, date: string): DailyFeedback | undefined {
    return Array.from(this.dailyFeedbacks.values()).find(d => d.userId === userId && d.date === date);
  }

  createKnowledgeCard(data: Omit<KnowledgeCard, "id" | "createdAt">): KnowledgeCard {
    const kc: KnowledgeCard = { id: this.generateId(), ...data, createdAt: new Date().toISOString() };
    this.knowledgeCards.set(kc.id, kc); return kc;
  }
  getKnowledgeCard(videoId: string): KnowledgeCard | undefined {
    return Array.from(this.knowledgeCards.values()).find(k => k.videoId === videoId);
  }

  addDuplicate(d: VideoDuplicate): void { this.duplicates.push(d); }
  getPendingDuplicates(): VideoDuplicate[] { return this.duplicates.filter(d => d.status === "pending"); }
  resolveDuplicate(videoId1: string, videoId2: string, action: "keep" | "delete" | "ignore"): void {
    const d = this.duplicates.find(d => d.videoId1 === videoId1 && d.videoId2 === videoId2);
    if (d) { d.status = "resolved"; d.action = action; }
  }

  getUserStats(userId: string) {
    const records = this.learningRecords.filter(r => r.userId === userId);
    const totalMinutes = records.reduce((s, r) => s + r.duration, 0);
    const completedVideos = records.filter(r => r.completed).length;
    return { totalMinutes, completedVideos, streak: this.calcStreak(userId), totalRecords: records.length };
  }

  private calcStreak(userId: string): number {
    const dateSet = new Set(this.learningRecords.filter(r => r.userId === userId).map(r => r.createdAt.split("T")[0]));
    const dates = Array.from(dateSet).sort().reverse();
    let streak = 0;
    const today = new Date().toISOString().split("T")[0];
    let check = today;
    for (const date of dates) {
      if (date === check) { streak++; check = new Date(new Date(check).getTime() - 86400000).toISOString().split("T")[0]; }
      else break;
    }
    return streak;
  }
}

export const db = new InMemoryDB();

export function initDemoData() {
  const u1 = db.createUser({ email: "demo@learningos.ai", name: "Demo User", settings: { theme: "dark", dailyGoalMinutes: 60 } });

  const aiDev = db.createNode({ name: "AI Development", level: 0, order: 1, icon: "\ud83e\udd16", color: "#6366f1", description: "Artificial Intelligence Development" });
  const python = db.createNode({ name: "Python", level: 1, order: 1, parentId: aiDev.id, icon: "\ud83d\udc0d", color: "#22c55e" });
  const prompt = db.createNode({ name: "Prompt Engineering", level: 1, order: 2, parentId: aiDev.id, icon: "\ud83d\udcac", color: "#a855f7" });
  const llm = db.createNode({ name: "LLM", level: 1, order: 3, parentId: aiDev.id, icon: "\ud83e\udde0", color: "#3b82f6" });
  const rag = db.createNode({ name: "RAG", level: 2, order: 1, parentId: llm.id, icon: "\ud83d\udcda", color: "#eab308" });
  const mcp = db.createNode({ name: "MCP", level: 2, order: 2, parentId: llm.id, icon: "\ud83d\udd0c", color: "#ec4899" });
  const agent = db.createNode({ name: "Agent", level: 2, order: 3, parentId: llm.id, icon: "\u26a1", color: "#f97316" });
  const photography = db.createNode({ name: "Photography", level: 0, order: 2, icon: "\ud83d\udcf7", color: "#22c55e" });
  const composition = db.createNode({ name: "Composition", level: 1, order: 1, parentId: photography.id, icon: "\ud83c\udfa8", color: "#3b82f6" });
  const lighting = db.createNode({ name: "Lighting", level: 1, order: 2, parentId: photography.id, icon: "\ud83d\udca1", color: "#eab308" });

  db.addDependency({ fromNodeId: python.id, toNodeId: llm.id, strength: 0.9 });
  db.addDependency({ fromNodeId: llm.id, toNodeId: rag.id, strength: 0.8 });
  db.addDependency({ fromNodeId: llm.id, toNodeId: agent.id, strength: 0.7 });
  db.addDependency({ fromNodeId: rag.id, toNodeId: mcp.id, strength: 0.6 });
  db.addDependency({ fromNodeId: prompt.id, toNodeId: agent.id, strength: 0.5 });

  return u1;
}
