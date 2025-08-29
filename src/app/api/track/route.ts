import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function POST(req: NextRequest){
  const body = await req.json();
  await db.metricsEvent.create({ data: {
    type: body.type || "event",
    entityType: body.entityType || null,
    entityId: body.entityId || null,
    metaJSON: body.meta || null,
    ip: req.headers.get("x-forwarded-for") || null
  }});
  return NextResponse.json({ ok: true });
}



