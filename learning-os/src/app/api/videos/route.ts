import { NextResponse } from "next/server";
import { db, initDemoData } from "@/lib/db";
let inited = false;
function init() { if (!inited) { initDemoData(); inited = true; } }
export async function GET(req: Request) {
  init();
  const userId = new URL(req.url).searchParams.get("userId") || "demo";
  return NextResponse.json({ success: true, data: db.getUserVideos(userId) });
}
export async function POST(req: Request) {
  init();
  const body = await req.json();
  if (body.url) {
    const { importVideo } = await import("@/lib/services/import-service");
    return NextResponse.json(await importVideo(body.url, body.userId || "demo"));
  }
  const v = db.createVideo({ userId: body.userId || "demo", title: body.title || "Untitled", url: body.url || "", platform: body.platform || "web", duration: 0, status: "pending" });
  return NextResponse.json({ success: true, data: v });
}
