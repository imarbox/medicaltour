import { NextResponse } from "next/server";

export async function GET(){
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>http://localhost:3000/</loc></url>
  <url><loc>http://localhost:3000/providers</loc></url>
  <url><loc>http://localhost:3000/packages</loc></url>
  <url><loc>http://localhost:3000/doctors</loc></url>
</urlset>`;
  return new NextResponse(xml, { headers:{ "Content-Type":"application/xml" }});
}



