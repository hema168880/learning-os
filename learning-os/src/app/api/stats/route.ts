import { NextResponse } from "next/server";
import { db } from "@/lib/db";
export async function GET(req: Request) { const u = new URL(req.url).searchParams.get("userId") || "demo"; return NextResponse.json({ success: true, data: db.getUserStats(u) }); }
