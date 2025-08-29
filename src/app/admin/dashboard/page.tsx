import { db } from "@/lib/db";

export default async function AdminDashboard(){
  const [providers, packages, doctors, leads, events] = await Promise.all([
    db.provider.count(), db.package.count(), db.doctor.count(), db.lead.count(), db.metricsEvent.count()
  ]);
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-6">Admin Dashboard</h1>
      <div className="grid md:grid-cols-3 gap-4">
        <Card title="Providers" value={providers} />
        <Card title="Packages" value={packages} />
        <Card title="Doctors" value={doctors} />
        <Card title="Leads" value={leads} />
        <Card title="Events" value={events} />
      </div>
    </div>
  );
}

function Card({ title, value }:{ title:string; value:number }){
  return (
    <div className="rounded-2xl border p-4">
      <div className="text-sm text-zinc-600">{title}</div>
      <div className="text-2xl font-bold">{value}</div>
    </div>
  );
}



