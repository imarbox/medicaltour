"use client";
import { useState } from "react";

export default function ModerationTable({ providers, packages }:{ providers:any[]; packages:any[] }){
  const [busy, setBusy] = useState<string>("");

  async function act(kind:"provider"|"package", id:string, action:"approve"|"reject"){
    setBusy(id+action);
    const res = await fetch(`/api/admin/moderation/${kind}/${action}`, { method:"POST", headers:{ "Content-Type":"application/json" }, body: JSON.stringify({ id }) });
    if (!res.ok) alert("Failed");
    else location.reload();
  }

  return (
    <div className="grid gap-6">
      <section className="rounded-2xl border p-4">
        <h2 className="font-semibold mb-2">Providers (review/draft)</h2>
        <div className="overflow-x-auto">
          <table className="min-w-[900px] border rounded-xl">
            <thead><tr><th className="p-2 text-left">Name</th><th className="p-2">Type</th><th className="p-2">Location</th><th className="p-2">Status</th><th className="p-2">Actions</th></tr></thead>
            <tbody>
              {providers.map(p=>(
                <tr key={p.id} className="border-t">
                  <td className="p-2 text-left"><a className="underline" href={`/providers/${p.slug}`} target="_blank">{p.name}</a></td>
                  <td className="p-2">{p.type}</td>
                  <td className="p-2">{p.city || ""} {p.country}</td>
                  <td className="p-2">{p.status}</td>
                  <td className="p-2">
                    <button className="btn" disabled={busy===p.id+"approve"} onClick={()=>act("provider", p.id, "approve")}>Approve</button>
                    <button className="btn-outline ml-2" disabled={busy===p.id+"reject"} onClick={()=>act("provider", p.id, "reject")}>Reject</button>
                  </td>
                </tr>
              ))}
              {!providers.length && <tr><td className="p-3 text-sm text-zinc-600" colSpan={5}>Empty</td></tr>}
            </tbody>
          </table>
        </div>
      </section>

      <section className="rounded-2xl border p-4">
        <h2 className="font-semibold mb-2">Packages (inactive)</h2>
        <div className="overflow-x-auto">
          <table className="min-w-[900px] border rounded-xl">
            <thead><tr><th className="p-2 text-left">Title</th><th className="p-2">Provider</th><th className="p-2">Price</th><th className="p-2">Active</th><th className="p-2">Actions</th></tr></thead>
            <tbody>
              {packages.map(pg=>(
                <tr key={pg.id} className="border-t">
                  <td className="p-2 text-left"><a className="underline" href={`/packages/${pg.slug}`} target="_blank">{pg.title}</a></td>
                  <td className="p-2">{pg.provider?.name || pg.providerId.slice(0,6)+"…"}</td>
                  <td className="p-2">{pg.priceFrom!=null ? (pg.priceFrom/100).toFixed(2)+" "+(pg.currency||""):"—"}</td>
                  <td className="p-2">{pg.active ? "Yes" : "No"}</td>
                  <td className="p-2">
                    <button className="btn" onClick={()=>act("package", pg.id, "approve")}>Approve</button>
                    <button className="btn-outline ml-2" onClick={()=>act("package", pg.id, "reject")}>Reject</button>
                  </td>
                </tr>
              ))}
              {!packages.length && <tr><td className="p-3 text-sm text-zinc-600" colSpan={5}>Empty</td></tr>}
            </tbody>
          </table>
        </div>
      </section>

      <style jsx>{`
        .btn{@apply rounded-xl px-3 py-1 bg-black text-white;}
        .btn-outline{@apply rounded-xl px-3 py-1 border;}
      `}</style>
    </div>
  );
}



