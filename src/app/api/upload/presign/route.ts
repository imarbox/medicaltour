import { NextRequest, NextResponse } from "next/server";

// Stub presign: In production, generate S3/R2 presigned POST. Here we simulate.
export async function GET(req: NextRequest){
  const { searchParams } = new URL(req.url);
  const contentType = searchParams.get("contentType") || "application/octet-stream";
  const allowed = ["image/jpeg","image/png","application/pdf"];
  if (!allowed.includes(contentType)){
    return NextResponse.json({ error: "unsupported_type" }, { status: 400 });
  }
  const key = `uploads/${Date.now()}-${Math.random().toString(36).slice(2)}${contentType.includes("pdf")?".pdf": contentType.includes("png")?".png":".jpg"}`;
  // Return dummy form target (would be S3 URL). Client may skip actual POST in local stub.
  return NextResponse.json({
    url: "https://example.invalid/upload-stub",
    key,
    fields: { "Content-Type": contentType, key }
  });
}


