import { NextRequest, NextResponse } from "next/server";
import { parse } from "csv-parse/sync";
import { requireRole } from "@/lib/guard";

export const runtime = "nodejs";

export async function POST(req: NextRequest){
  await requireRole(["VENDOR_OWNER","VENDOR_EDITOR","ADMIN","EDITOR"]);
  const form = await req.formData();
  const file = form.get("file") as File | null;
  const type = (form.get("type") as string) || "providers";
  if (!file) return NextResponse.json({ error:"no-file" }, { status:400 });

  const buf = Buffer.from(await file.arrayBuffer());
  const rows: string[][] = parse(buf, { bom: true, skip_empty_lines: true });
  const headers = rows[0];
  const records = rows.slice(1).map(r=> Object.fromEntries(headers.map((h,i)=>[h, r[i] ?? ""])));

  const recommend: Record<string,string> = {};
  const map = (needle:string, target:string)=> {
    const col = headers.find(h => h.toLowerCase().includes(needle));
    if (col) recommend[col] = target;
  };
  if (type==="providers"){
    map("name","name"); map("type","type"); map("country","country"); map("city","city");
    map("address","address"); map("lat","lat"); map("lng","lng");
    map("phone","phones"); map("email","emails");
    map("language","languages"); map("website","website");
    map("description","description"); map("video","videoUrl"); map("gallery","galleryUrls"); map("service","services");
  } else {
    map("provider","providerSlug"); map("title","title"); map("pricing","pricingType");
    map("price","priceFrom"); map("currency","currency");
    map("include","includes"); map("exclude","excludes"); map("duration","duration"); map("addon","addOns"); map("gallery","galleryUrls");
  }

  const sample = records.slice(0, 3);
  return NextResponse.json({ preview: { headers, rows, sample }, recommended: recommend });
}



