import { MeiliSearch } from "meilisearch";
import { db } from "@/lib/db";

const hasMeili = !!process.env.MEILI_HOST && !!process.env.MEILI_MASTER_KEY;

const client = hasMeili ? new MeiliSearch({
  host: process.env.MEILI_HOST as string,
  apiKey: process.env.MEILI_MASTER_KEY as string,
}) : null;

export async function searchProvidersSSR(q: string){
  if (client){
    const res = await client.index("providers").search(q || "", { hitsPerPage: 12 });
    return res.hits as any[];
  }
  // fallback simple DB query
  const items = await db.provider.findMany({ where:{ status: "published", name: { contains: q || "", mode: "insensitive" }}, include:{ packages:true }, take: 12 });
  return items.map(p=> ({
    id: p.id, slug: p.slug, name: p.name, city: p.city, country: p.country,
    priceFrom: p.packages.length ? Math.min(...p.packages.filter(x=>x.priceFrom!=null).map(x=>x.priceFrom!)) : null,
    currency: p.packages.find(x=>x.currency)?.currency || "EUR"
  }));
}



