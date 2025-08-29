import { db } from "@/lib/db";
import ModerationTable from "./table";

export default async function ModerationPage(){
  const providers = await db.provider.findMany({ where: { status: { in: ["review","draft"] }}, orderBy:{ createdAt:"desc" }, take: 100 });
  const packages  = await db.package.findMany({ where: { active: false }, orderBy:{ createdAt:"desc" }, take: 100, include:{ provider:true } });
  return (
    <div className="container mx-auto px-4 py-8 grid gap-6">
      <h1 className="text-2xl font-bold">Moderation Queue</h1>
      <ModerationTable providers={providers} packages={packages} />
    </div>
  );
}



