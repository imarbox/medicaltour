import { NextRequest, NextResponse } from "next/server";
import { requireRole } from "@/lib/guard";
import { db } from "@/lib/db";
import { randomUUID } from "crypto";

type Preview = { headers: string[]; rows: string[][]; sample: Record<string,string>[] };

function splitList(v?: string){ return (v||"").split(/[,;|]/).map(s=>s.trim()).filter(Boolean); }

export async function POST(req: NextRequest){
  await requireRole(["VENDOR_OWNER","VENDOR_EDITOR","ADMIN","EDITOR"]);
  const body = await req.json() as { type:"providers"|"packages"; mapping: Record<string,string>; preview: Preview };
  const { type, mapping, preview } = body;
  const headers = preview.headers;
  const records = preview.rows.slice(1).map(r => Object.fromEntries(headers.map((h,i)=>[h, r[i] ?? ""])));

  const createdIds: string[] = [];
  if (type === "providers"){
    for (const rec of records){
      const payload: any = {};
      for (const [col, field] of Object.entries(mapping)){
        if (!field) continue;
        const v = rec[col];
        if (["phones","emails","languages","galleryUrls","services"].includes(field)) payload[field] = splitList(v);
        else if (["lat","lng"].includes(field)) payload[field] = v ? Number(v) : null;
        else payload[field] = v;
      }
      const slug = (payload.name || "provider-"+randomUUID()).toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/(^-|-$)/g,"");
      const p = await db.provider.create({
        data: {
          slug, name: payload.name || "Unnamed", type: (payload.type as any) || "CLINIC",
          country: payload.country || "Turkey", city: payload.city || null,
          address: payload.address || null, lat: payload.lat || null, lng: payload.lng || null,
          phones: payload.phones || [], emails: payload.emails || [],
          languages: payload.languages || ["en"], website: payload.website || null,
          description: payload.description || null, mediaJSON: { gallery: payload.galleryUrls || [], videoUrl: payload.videoUrl || null },
          status: "review"
        }
      });
      createdIds.push(p.id);
    }
  } else {
    for (const rec of records){
      const payload: any = {};
      for (const [col, field] of Object.entries(mapping)){
        if (!field) continue;
        const v = rec[col];
        if (["includes","excludes","galleryUrls"].includes(field)) payload[field] = splitList(v);
        else payload[field] = v;
      }
      const provider = await db.provider.findFirst({ where: { slug: payload.providerSlug || "" }});
      if (!provider) continue;
      const slug = (payload.title || "package-"+randomUUID()).toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/(^-|-$)/g,"");
      const priceCents = payload.priceFrom ? Math.round(Number(payload.priceFrom) * 100) : null;
      const pkg = await db.package.create({
        data: {
          slug, providerId: provider.id, title: payload.title || "Untitled",
          pricingType: (payload.pricingType as any) || "STARTING_FROM",
          priceFrom: priceCents, currency: payload.currency || "EUR",
          includes: payload.includes || [], excludes: payload.excludes || [],
          duration: payload.duration || null, mediaJSON: { gallery: payload.galleryUrls || [] },
          active: false
        }
      });
      createdIds.push(pkg.id);
    }
  }

  const job = await db.importJob.create({
    data: { type, status: "done", fileUrl: "uploaded-via-form", mappingJSON: mapping, reportJSON: { created: createdIds.length, ids: createdIds } }
  });

  return NextResponse.json({ ok: true, jobId: job.id, created: createdIds.length });
}



