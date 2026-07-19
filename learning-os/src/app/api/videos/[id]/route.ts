import { NextResponse } from "next/server";
import { db } from "@/lib/db";
export async function GET(req: Request, { params }: { params: { id: string } }) {
  const video = db.getVideo(params.id);
  if (!video) return NextResponse.json({ success: false, error: "Not found" }, { status: 404 });
  return NextResponse.json({ success: true, data: { video, analysis: db.getAnalysisByVideo(params.id) } });
}
export async function DELETE(req: Request, { params }: { params: { id: string } }) {
  db.deleteVideo(params.id);
  return NextResponse.json({ success: true });
}
