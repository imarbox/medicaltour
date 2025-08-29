import { db } from "@/lib/db";
import LeadForm from "@/components/forms/LeadForm";

export default async function DoctorDetail({ params }:{ params:{ slug:string }}) {
  const d = await db.doctor.findFirst({
    where:{ slug: params.slug },
    include:{ providers:{ include:{ provider:true }}, specialties:true }
  });
  if (!d) return <div className="container py-20">Not found</div>;

  const firstProv = d.providers[0]?.provider;
  const photo = d.photoUrl || "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?q=80&w=800&auto=format&fit=crop";

  return (
    <div className="container mx-auto px-4 py-8 grid md:grid-cols-3 gap-6">
      <div className="md:col-span-2 grid gap-6">
        <div className="rounded-2xl border p-4 flex gap-4">
          <div className="w-24 h-24 rounded-2xl bg-zinc-200 overflow-hidden">
            <img src={photo} alt="" className="w-full h-full object-cover" />
          </div>
          <div>
            <h1 className="text-2xl font-bold">{d.fullName}</h1>
            <div className="text-sm text-zinc-600">{d.title} • {(d.languages||[]).join(", ")}</div>
            {firstProv && <div className="text-sm">Based in {firstProv.city || ""} {firstProv.country}</div>}
            {d.specialties.length>0 && (
              <div className="mt-2 flex flex-wrap gap-2">
                {d.specialties.map(s=> <span key={s.id} className="px-2 py-1 rounded-full border text-xs">{s.title}</span>)}
              </div>
            )}
          </div>
        </div>

        <div className="rounded-2xl border p-4">
          <h2 className="font-semibold mb-2">Biography</h2>
          <p className="text-sm leading-6">{d.bio || "No bio yet."}</p>
        </div>

        <div className="rounded-2xl border p-4">
          <h2 className="font-semibold mb-2">Works at</h2>
          <div className="grid md:grid-cols-2 gap-3">
            {d.providers.map(pp=>(
              <a key={pp.id} href={`/providers/${pp.provider.slug}`} className="rounded-xl border p-3 hover:bg-zinc-50">
                <div className="font-medium">{pp.provider.name}</div>
                <div className="text-sm text-zinc-600">{pp.provider.city || ""} {pp.provider.country}</div>
              </a>
            ))}
            {!d.providers.length && <div className="text-sm text-zinc-600">No linked providers.</div>}
          </div>
        </div>
      </div>

      <aside className="md:col-span-1">
        <div className="sticky top-4 rounded-2xl border p-4 bg-white shadow">
          <div className="font-semibold mb-2">Ask the Doctor</div>
          <LeadForm entityType="DOCTOR" entityId={d.id} />
        </div>
      </aside>
    </div>
  );
}


