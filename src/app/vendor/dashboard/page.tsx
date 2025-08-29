import { db } from "@/lib/db";

export default async function VendorDashboard(){
  const leads = await db.lead.count();
  const packages = await db.package.count();
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-6">Vendor Dashboard</h1>
      <div className="grid md:grid-cols-3 gap-4">
        <Card title="Packages" value={packages} />
        <Card title="Leads" value={leads} />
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



