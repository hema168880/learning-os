import { NextResponse } from "next/server";
import { db } from "@/lib/db";
export async function GET() { return NextResponse.json({ success: true, data: { nodes: db.getAllNodes(), relations: db.getVideoNodeRelations(), dependencies: db.getDependencies() } }); }
export async function POST(req: Request) { const { videoId, nodeId, relevance } = await req.json(); db.addVideoNodeRelation({ videoId, nodeId, relevance: relevance || 1 }); return NextResponse.json({ success: true }); }
