import { NextResponse } from "next/server";
import { db } from "@/lib/db";
export async function GET(req: Request) {
  const q = new URL(req.url).searchParams.get("q") || "";
  if (!q) return NextResponse.json({ success: true, data: [] });
  const videos = db.getAllVideos();
  const analyses = db.getAllAnalyses();
  const results = videos.map(v => {
    const a = analyses.find(x => x.videoId === v.id);
    const text = `${v.title} ${a?.summary||""} ${a?.keywords?.join(" ")||""}`.toLowerCase();
    return { video: v, analysis: a, relevance: text.includes(q.toLowerCase()) ? 1 : 0 };
  }).filter(r => r.relevance > 0);
  return NextResponse.json({ success: true, data: results });
}
