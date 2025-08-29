"use client";
import { create } from "zustand";

type Item = { entityType:"PROVIDER"|"PACKAGE"|"DOCTOR"; entityId:string; title:string; meta?:Record<string,any> };
type S = {
  items: Item[];
  add:(i:Item)=>void;
  remove:(entityId:string)=>void;
  clear:()=>void;
};
export const useCompare = create<S>((set,get)=>({
  items: [],
  add: (i)=> {
    const cur = get().items;
    if (cur.find(x=>x.entityId===i.entityId)) return;
    if (cur.length>=4) return; // limit 4
    set({items:[...cur,i]});
  },
  remove: (id)=> set({items: get().items.filter(x=>x.entityId!==id)}),
  clear: ()=> set({items: []})
}));



