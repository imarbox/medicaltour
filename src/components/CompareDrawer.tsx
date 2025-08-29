"use client";
import { useCompare } from "./CompareStore";
import Link from "next/link";

export default function CompareDrawer(){
  const {items, remove, clear} = useCompare();
  if (!items.length) return null;
  return (
    <div className="fixed bottom-4 left-1/2 -translate-x-1/2 bg-white/95 backdrop-blur shadow-xl rounded-2xl p-3 flex gap-3 items-center z-50">
      <span className="text-sm font-medium">{items.length} selected</span>
      <Link href="/compare" className="px-3 py-1 rounded-xl bg-black text-white">Compare</Link>
      <button onClick={clear} className="px-3 py-1 rounded-xl border">Clear</button>
      <div className="flex gap-2">{items.map(i=> (
        <button key={i.entityId} onClick={()=>remove(i.entityId)} className="px-2 py-1 rounded-lg border text-xs">{i.title} ✕</button>
      ))}</div>
    </div>
  );
}



