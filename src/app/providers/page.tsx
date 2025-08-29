import SearchBar from "@/components/SearchBar";
import CompareDrawer from "@/components/CompareDrawer";
import ResultCard from "@/components/ResultCard";
import { db } from "@/lib/db";
import { searchProvidersSSR } from "@/lib/search";
import Facets from "@/components/Facets";

function parseList(val: string | string[] | undefined){ if (!val) return []; return Array.isArray(val)? val : val.split(",").map(s=>s.trim()).filter(Boolean); }

export default async function ProvidersPage({ searchParams }:{ searchParams?: { [k:string]: string | string[] | undefined } }){
  const q = (searchParams?.q as string) || "";
  const country = parseList(searchParams?.country);
  const city = parseList(searchParams?.city);
  const services = parseList(searchParams?.service);
  const ratingMin = searchParams?.ratingMin ? Number(searchParams.ratingMin) : null;
  const priceMin = searchParams?.priceMin ? Number(searchParams.priceMin) : null;
  const priceMax = searchParams?.priceMax ? Number(searchParams.priceMax) : null;
  const sort = (searchParams?.sort as string) || "ratingAvg:desc";

  // Base query (DB fallback). Meili path handled in searchProvidersSSR
  const base = await db.provider.findMany({
    where: {
      status: "published",
      name: q ? { contains: q } : undefined,
      country: country.length ? { in: country } : undefined,
      city: city.length ? { in: city } : undefined,
      ratingAvg: ratingMin!=null ? { gte: ratingMin } : undefined,
      services: services.length ? { some: { service: { is: { name: { in: services } } } } } : undefined
    },
    include: { packages: true },
    take: 100
  });

  // Compute priceFrom and filter by price range
  let enriched = base.map(p=>{
    const prices = p.packages.filter(x=>x.priceFrom!=null).map(x=>x.priceFrom!)
    const priceFrom = prices.length ? Math.min(...prices) : null;
    const currency = p.packages.find(x=>x.currency)?.currency || "EUR";
    return { p, priceFrom, currency };
  }).filter(x=> (priceMin==null || (x.priceFrom!=null && x.priceFrom/100 >= priceMin)) && (priceMax==null || (x.priceFrom!=null && x.priceFrom/100 <= priceMax)));

  // Sort
  if (sort.startsWith("priceFrom")){
    const dir = sort.endsWith(":desc") ? -1 : 1;
    enriched.sort((a,b)=> ((a.priceFrom ?? Infinity) - (b.priceFrom ?? Infinity)) * dir);
  } else if (sort.startsWith("ratingAvg")){
    const dir = sort.endsWith(":asc") ? 1 : -1;
    enriched.sort((a,b)=> ((a.p.ratingAvg ?? 0) - (b.p.ratingAvg ?? 0)) * dir);
  }

  const data = enriched.slice(0, 12).map(x=> ({
    id: x.p.id, slug: x.p.slug, name: x.p.name, city: x.p.city, country: x.p.country, priceFrom: x.priceFrom, currency: x.currency
  }));
  const items = data.map((p:any)=> ({
    id: p.id, entityType: "PROVIDER", name: p.name, city: p.city, country: p.country,
    priceFrom: p.priceFrom ?? null, currency: p.currency || "EUR", href: `/providers/${p.slug}`
  }));

  return (
    <div className="container mx-auto px-4 py-8 grid grid-cols-12 gap-6">
      <div className="col-span-12 mb-2">
        <SearchBar />
      </div>
      <aside className="col-span-12 md:col-span-3">
        <Facets
          countries={[{label:"Turkey",value:"Turkey"},{label:"UAE",value:"UAE"}]}
          cities={[{label:"Istanbul",value:"Istanbul"},{label:"Ankara",value:"Ankara"}]}
          services={[{label:"Hair Transplant",value:"Hair Transplant"},{label:"Dental",value:"Dental Care"}]}
          languages={[{label:"English",value:"en"},{label:"Turkish",value:"tr"}]}
          price
          rating
        />
      </aside>
      <main className="col-span-12 md:col-span-9">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {items.map((h:any)=> (
            <ResultCard key={h.id} item={h} />
          ))}
        </div>
      </main>
      <CompareDrawer />
    </div>
  );
}


