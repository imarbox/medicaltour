import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function GET(req: NextRequest){
  const { searchParams } = new URL(req.url);
  const type = (searchParams.get("type") || "providers") as "providers"|"packages"|"doctors";
  const qRaw = searchParams.get("q") || "";
  const q = qRaw.trim();
  const qCap = q.charAt(0).toUpperCase() + q.slice(1);
  const qUpper = q.toUpperCase();
  const qLower = q.toLowerCase();
  if (type === "providers"){
    const items = await db.provider.findMany({
      where:{
        status: "published",
        OR: [
          { name: { contains: q } },
          { name: { contains: qCap } },
          { name: { contains: qUpper } },
          { name: { contains: qLower } },
        ]
      },
      take: 12,
      include:{ packages:true }
    });
    return NextResponse.json({ hits: items.map(p=> ({ id: p.id, slug: p.slug, name: p.name, city: p.city, country: p.country, priceFrom: p.packages.length ? Math.min(...p.packages.filter(x=>x.priceFrom!=null).map(x=>x.priceFrom!)) : null, currency: p.packages.find(x=>x.currency)?.currency || "EUR" })) });
  }
  if (type === "packages"){
    const items = await db.package.findMany({ where:{ active: true, OR:[ { title: { contains: q } }, { title: { contains: qCap } }, { title: { contains: qUpper } }, { title: { contains: qLower } } ] }, take: 12, include:{ provider:true }});
    return NextResponse.json({ hits: items.map(i=> ({ id: i.id, slug: i.slug, title: i.title, city: i.provider.city, country: i.provider.country, priceFrom: i.priceFrom, currency: i.currency })) });
  }
  const items = await db.doctor.findMany({ where:{ OR:[ { fullName:{ contains: q } }, { fullName:{ contains: qCap } }, { fullName:{ contains: qUpper } }, { fullName:{ contains: qLower } } ] }, take: 12, include:{ providers:{ include:{ provider:true }}}});
  return NextResponse.json({ hits: items.map(d=> ({ id: d.id, slug: d.slug, fullName: d.fullName, title: d.title, city: d.providers[0]?.provider.city, country: d.providers[0]?.provider.country })) });
}


