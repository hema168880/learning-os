import { NextResponse } from "next/server";
import { db } from "@/lib/db";
export async function GET() {
  const items = db.getAllVideos().map(v => ({ video: v, card: db.getKnowledgeCard(v.id), analysis: db.getAnalysisByVideo(v.id) })).filter(x => x.card);
  return NextResponse.json({ success: true, data: items });
}
