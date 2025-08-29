"use client";
import { WishlistButton } from "./WishlistButton";
import { useCompare } from "./CompareStore";

export default function ResultCard({ item }:{ item:any }) {
  const { add } = useCompare();
  return (
    <div className="card p-4 grid gap-2 hover:bg-white/10 transition">
      <div className="flex items-center gap-3">
        {item.logoUrl ? (
          <img src={item.logoUrl} alt="" className="w-12 h-12 rounded-xl object-cover"/>
        ) : (
          <img src="https://placehold.co/96x96?text=Logo" alt="" className="w-12 h-12 rounded-xl object-cover"/>
        )}
        <div className="font-semibold">{item.name || item.title}</div>
      </div>
      {item.city || item.country ? <div className="text-sm text-zinc-300">{item.city} {item.country}</div> : null}
      {item.priceFrom ? <div className="text-sm text-indigo-200">From: {(item.priceFrom/100).toFixed(2)} {item.currency}</div> : null}
      <div className="flex gap-2">
        <WishlistButton entityType={item.entityType} entityId={item.id} />
        <button className="btn-outline" onClick={()=>add({entityType:item.entityType, entityId:item.id, title:item.name||item.title, meta:item})}>+ Compare</button>
        <a className="btn" href={item.href}>View</a>
      </div>
    </div>
  );
}


