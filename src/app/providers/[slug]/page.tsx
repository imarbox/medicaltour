import { db } from "@/lib/db";
import LeadForm from "@/components/forms/LeadForm";
import SeoJsonLd from "@/components/SeoJsonLd";

export default async function ProviderDetail({ params }:{ params:{ slug:string }}){
  const provider = await db.provider.findFirst({
    where:{ slug: params.slug },
    include:{ services:{ include:{ service:true }}, accreditations:{ include:{ accreditation:true }}, packages:true, doctors:{ include:{ doctor:true }}}
  });
  if (!provider) return <div className="container py-20">Not found</div>;
  const reviews = await db.review.findMany({ where:{ entityType: "PROVIDER", entityId: provider.id, status: "PUBLISHED" }, orderBy:{ createdAt: "desc" }, take: 10 });
  const gallery = (provider.mediaJSON as any)?.gallery || ["https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=1600&auto=format&fit=crop"];
  const logoUrl = (provider.mediaJSON as any)?.logoUrl || "https://placehold.co/96x96?text=Logo";
  return (
    <div className="min-h-screen">
      <SeoJsonLd data={{
        "@context": "https://schema.org",
        "@type": "LocalBusiness",
        name: provider.name,
        address: { "@type": "PostalAddress", addressLocality: provider.city || "", addressCountry: provider.country },
        url: `https://www.medicaltour.io/providers/${provider.slug}`
      }} />

      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10" style={{
          backgroundImage: `linear-gradient(to bottom, rgba(9,12,25,0.2), rgba(9,12,25,0.85)), url('${gallery[0] || "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=1600&auto=format&fit=crop"}')`,
          backgroundSize: "cover", backgroundPosition: "center"
        }} />
        <div className="container mx-auto px-4 py-10">
          <div className="flex items-end gap-4">
            <div className="w-24 h-24 rounded-2xl bg-white/10 border border-white/20 backdrop-blur flex items-center justify-center overflow-hidden">
              {logoUrl ? <img src={logoUrl} alt="" className="w-full h-full object-cover"/> : <span className="text-xs text-white/80">Logo</span>}
            </div>
            <div className="pb-2 text-white">
              <h1 className="text-3xl md:text-4xl font-bold">{provider.name}</h1>
              <div className="text-sm text-zinc-200 mt-1">
                {provider.city ? `${provider.city}, ` : ""}{provider.country}
                {provider.languages?.length ? <> • {provider.languages.join(", ")}</> : null}
                {provider.ratingAvg ? <> • ⭐ {provider.ratingAvg.toFixed(1)}</> : null}
              </div>
              <div className="flex gap-2 mt-2">
                {provider.accreditations.map((a:any)=> (
                  <span key={a.id} className="text-xs px-2 py-1 rounded-full bg-white/10 border border-white/20">{a.accreditation.code}</span>
                ))}
              </div>
            </div>
            <div className="ml-auto hidden md:block">
              <div className="sticky top-6 w-[360px]">
                <div className="card p-4 bg-white/10 border-white/20">
                  <div className="font-semibold mb-2">Get a Free Quote</div>
                  <LeadForm entityType="PROVIDER" entityId={provider.id} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CONTENT */}
      <section className="container mx-auto px-4 mt-6 grid md:grid-cols-3 gap-6">
        <div className="md:col-span-2 grid gap-6">
          {/* Overview */}
          <div className="card p-4">
            <h2 className="font-semibold text-lg mb-2">Overview</h2>
            <p className="text-sm leading-6 text-zinc-300">{provider.description || "No description yet."}</p>
          </div>

          {/* Departments */}
          <div className="card p-4">
            <h2 className="font-semibold text-lg mb-2">Departments & Services</h2>
            <ul className="grid gap-2 sm:grid-cols-2">
              {provider.services.map((ps:any)=> (
                <li key={ps.id} className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm">
                  <span className="h-5 w-5 rounded-md bg-indigo-500/20" />
                  {ps.service.name}
                </li>
              ))}
            </ul>
          </div>

          {/* Doctors */}
          <div className="card p-4">
            <h2 className="font-semibold text-lg mb-2">Doctors</h2>
            <div className="grid gap-3 md:grid-cols-2">
              {provider.doctors.map((pd:any)=> (
                <a key={pd.id} href={`/doctors/${pd.doctor.slug}`} className="card hover:bg-white/10 transition p-3 flex items-center gap-3">
                  <div className="w-12 h-12 bg-white/10 rounded-xl overflow-hidden" />
                  <div>
                    <div className="font-medium">{pd.doctor.fullName}</div>
                    <div className="text-xs text-zinc-300">{pd.doctor.title}</div>
                  </div>
                </a>
              ))}
              {!provider.doctors.length && <div className="text-sm text-zinc-400">No doctors listed.</div>}
            </div>
          </div>

          {/* Packages */}
          <div className="card p-4">
            <h2 className="font-semibold text-lg mb-2">Packages</h2>
            <div className="grid gap-3 md:grid-cols-2">
              {provider.packages.map((pg:any)=> (
                <div key={pg.id} className="card p-3">
                  <div className="font-medium">{pg.title}</div>
                  <div className="mt-1 text-sm text-zinc-300">
                    {pg.pricingType==="FIXED" && pg.priceFrom!=null ? <>Price: {(pg.priceFrom/100).toFixed(2)} {pg.currency}</> : null}
                    {pg.pricingType!=="FIXED" && pg.priceFrom!=null ? <>From: {(pg.priceFrom/100).toFixed(2)} {pg.currency}</> : null}
                  </div>
                  <div className="mt-3 flex gap-2">
                    <a href={`/packages/${pg.slug}`} className="btn">Request Quote</a>
                  </div>
                </div>
              ))}
              {!provider.packages.length && <div className="text-sm text-zinc-400">No packages yet.</div>}
            </div>
          </div>

          {/* Reviews */}
          <div className="card p-4">
            <h2 className="font-semibold text-lg mb-2">Reviews</h2>
            {reviews.length===0 ? (
              <div className="text-sm text-zinc-400">No reviews yet.</div>
            ) : (
              <ul className="grid gap-3 md:grid-cols-2">
                {reviews.map(r=> (
                  <li key={r.id} className="card p-3">
                    <div className="flex items-center justify-between">
                      <div className="font-medium text-sm">{r.userEmail}</div>
                      <div className="text-xs text-zinc-400">{new Date(r.createdAt).toLocaleDateString?.() || ""}</div>
                    </div>
                    <div className="text-amber-400">{"★".repeat(r.rating)}{"☆".repeat(5-r.rating)}</div>
                    {r.text && <div className="mt-1 text-sm text-zinc-300">{r.text}</div>}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        {/* Mobile sticky form */}
        <div className="md:hidden">
          <div className="card p-4">
            <div className="font-semibold mb-2">Get a Free Quote</div>
            <LeadForm entityType="PROVIDER" entityId={provider.id} />
          </div>
        </div>
      </section>
    </div>
  );
}


