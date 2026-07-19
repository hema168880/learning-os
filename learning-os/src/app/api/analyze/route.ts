import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { classifyDomain } from "@/lib/ai";

export async function POST(req: Request) {
  try {
    const { videoId } = await req.json();
    const video = db.getVideo(videoId);
    if (!video) return NextResponse.json({ success: false, error: "Not found" }, { status: 404 });
    db.updateVideo(videoId, { status: "analyzing" });
    try {
      const cls = await classifyDomain(video.title, []);
      const analysis = db.createAnalysis({ videoId, summary: `AI: ${video.title}`, oneLineSummary: `Video about ${video.title}`, keywords: [video.platform], domain: cls.domain || "Other", contentAnalysis: "", keyConcepts: [] });
      db.createKnowledgeCard({ videoId, oneLineSummary: analysis.oneLineSummary, detailedSummary: analysis.summary, keyKnowledge: analysis.keyConcepts, keyConcepts: analysis.keyConcepts, recommendedPractice: "", relatedVideoIds: [], similarVideoIds: [] });
      db.updateVideo(videoId, { status: "analyzed", analyzedAt: new Date().toISOString() });
      return NextResponse.json({ success: true, data: analysis });
    } catch { db.updateVideo(videoId, { status: "failed" }); return NextResponse.json({ success: false, error: "Analysis failed" }, { status: 500 }); }
  } catch (e: any) { return NextResponse.json({ success: false, error: e.message }, { status: 500 }); }
}
