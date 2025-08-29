import ResultCard from "@/components/ResultCard";
import { db } from "@/lib/db";

export default async function DoctorsPage(){
  const items = await db.doctor.findMany({ take: 12, include:{ providers:{ include:{ provider:true }}} });
  return (
    <div className="container mx-auto px-4 py-8 grid md:grid-cols-3 gap-4">
      {items.map(d=> {
        const first = d.providers[0]?.provider;
        return (
          <ResultCard key={d.id} item={{ id: d.id, entityType: "DOCTOR", name: d.fullName, city: first?.city, country: first?.country, href: `/doctors/${d.slug}` }} />
        );
      })}
    </div>
  );
}



