import { NextResponse } from "next/server";
import { db } from "@/lib/db";
export async function GET() { return NextResponse.json({ success: true, data: db.getPendingDuplicates() }); }
export async function POST(req: Request) { const b = await req.json(); db.resolveDuplicate(b.videoId1, b.videoId2, b.action); return NextResponse.json({ success: true }); }
