import { NextResponse } from "next/server";
import { db } from "@/lib/db";
export async function GET(req: Request) { const u = new URL(req.url).searchParams.get("userId") || "demo"; return NextResponse.json({ success: true, data: db.getUserCourses(u) }); }
export async function POST(req: Request) { const { title, userId } = await req.json(); const c = db.createCourse({ userId: userId || "demo", title, status: "active", totalDays: 7, currentDay: 0 }); return NextResponse.json({ success: true, data: c }); }
