import { db } from "@/lib/db";
import LeadForm from "@/components/forms/LeadForm";
import SeoJsonLd from "@/components/SeoJsonLd";

export default async function PackageDetail({ params }:{ params:{ slug:string }}) {
  const pkg = await db.package.findFirst({ where:{ slug: params.slug }, include:{ provider:true }});
  if (!pkg) return <div className="container py-20">Not found</div>;
  const price =
    pkg.priceFrom!=null ? (pkg.priceFrom/100).toFixed(2) + " " + (pkg.currency||"") : "Contact for price";

  return (
    <div className="container mx-auto px-4 py-8 grid md:grid-cols-3 gap-6">
      <SeoJsonLd data={{
        "@context": "https://schema.org",
        "@type": "Product",
        name: pkg.title,
        brand: { "@type":"Organization", name: pkg.provider.name },
        offers: { "@type":"Offer", price: pkg.priceFrom ? (pkg.priceFrom/100).toFixed(2) : undefined, priceCurrency: pkg.currency || undefined, availability: pkg.active?"https://schema.org/InStock":"https://schema.org/PreOrder" }
      }} />
      <div className="md:col-span-2 grid gap-6">
        <div className="rounded-2xl border p-4">
          <h1 className="text-2xl font-bold">{pkg.title}</h1>
          <div className="text-sm text-zinc-600">
            by <a className="underline" href={`/providers/${pkg.provider.slug}`}>{pkg.provider.name}</a> • {pkg.provider.city || ""} {pkg.provider.country}
          </div>
          <div className="mt-2 text-lg font-semibold">{pkg.pricingType==="FIXED"?"Price: ":"From: "}{price}</div>
          <div className="mt-3">
            <img src={(pkg.mediaJSON as any)?.cover || "https://images.unsplash.com/photo-1584982751601-97dcc0961a23?q=80&w=1200&auto=format&fit=crop"} alt="" className="w-full h-56 object-cover rounded-xl" />
          </div>
        </div>

        <div className="rounded-2xl border p-4">
          <h2 className="font-semibold mb-2">What’s included</h2>
          <ul className="list-disc list-inside text-sm">
            {(Array.isArray(pkg.includes)? pkg.includes : []).map((x,i)=><li key={i}>{x}</li>)}
            {!Array.isArray(pkg.includes) || pkg.includes.length===0 ? <li>No data</li> : null}
          </ul>
          {Array.isArray(pkg.excludes) && pkg.excludes.length>0 && <>
            <h3 className="font-semibold mt-4 mb-1">Not included</h3>
            <ul className="list-disc list-inside text-sm">
              {pkg.excludes.map((x,i)=><li key={i}>{x}</li>)}
            </ul>
          </>}
          {pkg.duration && <div className="mt-3 text-sm"><strong>Duration:</strong> {pkg.duration}</div>}
        </div>
      </div>

      <aside className="md:col-span-1">
        <div className="sticky top-4 rounded-2xl border p-4 bg-white shadow">
          <div className="font-semibold mb-2">Get a Quote</div>
          <LeadForm entityType="PACKAGE" entityId={pkg.id} />
        </div>
      </aside>
    </div>
  );
}


