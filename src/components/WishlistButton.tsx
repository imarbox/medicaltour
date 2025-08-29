"use client";
import { useEffect, useState } from "react";

export function WishlistButton({ entityType, entityId }:{
  entityType:"PROVIDER"|"PACKAGE"|"DOCTOR"; entityId:string;
}) {
  const key = "mt_wishlist";
  const [active, setActive] = useState(false);

  useEffect(() => {
    const raw = typeof window !== "undefined" ? localStorage.getItem(key) : null;
    const arr = raw ? JSON.parse(raw) : [];
    setActive(arr.some((x:any)=>x.entityId===entityId && x.entityType===entityType));
  }, [entityId, entityType]);

  function toggle(){
    const raw = localStorage.getItem(key);
    const arr = raw ? JSON.parse(raw) : [];
    const idx = arr.findIndex((x:any)=>x.entityId===entityId && x.entityType===entityType);
    if (idx>=0) arr.splice(idx,1); else arr.push({entityType, entityId, ts:Date.now()});
    localStorage.setItem(key, JSON.stringify(arr));
    setActive(!active);
  }

  return (
    <button onClick={toggle} aria-pressed={active} className={`rounded-xl px-3 py-1 border ${active?'bg-pink-600 text-white':'bg-white'}`}>
      ♥ Save
    </button>
  );
}



