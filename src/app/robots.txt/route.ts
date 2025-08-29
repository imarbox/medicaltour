import { NextResponse } from "next/server";

export async function GET(){
  const txt = `User-agent: *
Allow: /
Sitemap: http://localhost:3000/sitemap.xml`;
  return new NextResponse(txt, { headers:{ "Content-Type":"text/plain" }});
}



