import { NextResponse } from "next/server";
import { db } from "@/lib/db";
export async function GET(req: Request) { const u = new URL(req.url).searchParams.get("userId") || "demo"; return NextResponse.json({ success: true, data: db.getUserRecords(u) }); }
export async function POST(req: Request) { const b = await req.json(); return NextResponse.json({ success: true, data: db.addLearningRecord({ userId: b.userId||"demo", videoId: b.videoId, duration: b.duration||0, completed: b.completed||false, feedback: b.feedback }) }); }
