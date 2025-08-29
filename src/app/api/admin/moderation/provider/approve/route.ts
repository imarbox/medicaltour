import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function POST(req: NextRequest){
  const { id } = await req.json();
  await db.provider.update({ where:{ id }, data: { status: "published", verified: true }});
  return NextResponse.json({ ok: true });
}



