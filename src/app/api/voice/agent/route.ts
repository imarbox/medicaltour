import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest){
  const { text } = await req.json();
  let reply = "Thanks! Please tell me your target treatment and travel month, I'll suggest top providers.";
  if ((text||"").toLowerCase().includes("hair")) reply = "For Hair Transplant in Istanbul, I can recommend 3 providers. Would you like me to prepare a quote form?";
  return NextResponse.json({ reply });
}


