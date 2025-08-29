import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function POST(req: NextRequest){
  const auth = req.headers.get("authorization") || "";
  const token = auth.startsWith("Bearer ") ? auth.slice(7) : "";
  if (!process.env.IMPORT_TOKEN || token !== process.env.IMPORT_TOKEN){
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }
  const body = await req.json();
  const job = await db.importJob.create({ data: { type: body.type || "providers", status: "queued", fileUrl: body.fileUrl || null, mappingJSON: body.mapping || null } });
  // stub enqueue
  console.log("import_process_enqueued", job.id);
  return NextResponse.json({ ok: true, id: job.id });
}



