"use client";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useMemo } from "react";

type Opt = { label:string; value:string };
type Props = {
  countries?: Opt[];
  cities?: Opt[];
  services?: Opt[];
  languages?: Opt[];
  accreditations?: Opt[];
  price?: boolean; rating?: boolean;
};

export default function Facets({ countries=[], cities=[], services=[], languages=[], accreditations=[], price, rating }: Props){
  const r = useRouter(); const sp = useSearchParams(); const pathname = usePathname();
  const q = useMemo(()=>new URLSearchParams(sp.toString()),[sp]);

  function multiSet(key:string, v:string){
    const arr = q.getAll(key);
    if (arr.includes(v)) {
      const next = arr.filter(x=>x!==v);
      q.delete(key); next.forEach(x=>q.append(key,x));
    } else {
      q.append(key, v);
    }
    q.set("page","1");
    r.push(`${pathname}?${q.toString()}`);
  }
  function singleSet(key:string, v:string){
    if (v) q.set(key, v); else q.delete(key);
    q.set("page","1");
    r.push(`${pathname}?${q.toString()}`);
  }

  return (
    <div className="rounded-2xl border p-4 grid gap-4">
      {!!countries.length && (
        <FacetGroup title="Country">
          <TagList opts={countries} active={q.getAll("country")} onToggle={(v)=>multiSet("country",v)} />
        </FacetGroup>
      )}
      {!!cities.length && (
        <FacetGroup title="City">
          <TagList opts={cities} active={q.getAll("city")} onToggle={(v)=>multiSet("city",v)} />
        </FacetGroup>
      )}
      {!!services.length && (
        <FacetGroup title="Service">
          <TagList opts={services} active={q.getAll("service")} onToggle={(v)=>multiSet("service",v)} />
        </FacetGroup>
      )}
      {!!languages.length && (
        <FacetGroup title="Language">
          <TagList opts={languages} active={q.getAll("language")} onToggle={(v)=>multiSet("language",v)} />
        </FacetGroup>
      )}
      {!!accreditations.length && (
        <FacetGroup title="Accreditation">
          <TagList opts={accreditations} active={q.getAll("accreditation")} onToggle={(v)=>multiSet("accreditation",v)} />
        </FacetGroup>
      )}
      {price && (
        <FacetGroup title="Price Range (€)">
          <div className="flex gap-2">
            <input className="input" placeholder="Min" defaultValue={sp.get("priceMin")||""}
              onBlur={(e)=>singleSet("priceMin", e.currentTarget.value)} />
            <input className="input" placeholder="Max" defaultValue={sp.get("priceMax")||""}
              onBlur={(e)=>singleSet("priceMax", e.currentTarget.value)} />
          </div>
        </FacetGroup>
      )}
      {rating && (
        <FacetGroup title="Min Rating">
          <select className="input" defaultValue={sp.get("ratingMin")||""}
            onChange={e=>singleSet("ratingMin", e.currentTarget.value)}>
            <option value="">Any</option>
            <option value="3">3.0+</option>
            <option value="4">4.0+</option>
            <option value="4.5">4.5+</option>
          </select>
        </FacetGroup>
      )}
      <style jsx>{`.input{@apply w-full rounded-xl border px-3 py-2 text-sm;}`}</style>
    </div>
  );
}

function FacetGroup({ title, children }:{ title:string; children:any }){
  return (
    <div>
      <div className="font-semibold mb-2">{title}</div>
      {children}
    </div>
  );
}

function TagList({ opts, active, onToggle }:{ opts:Opt[]; active:string[]; onToggle:(v:string)=>void }){
  return (
    <div className="flex flex-wrap gap-2">
      {opts.map(o=>{
        const on = active.includes(o.value);
        return (
          <button key={o.value} onClick={()=>onToggle(o.value)} className={`px-3 py-1 rounded-xl border text-sm ${on?'bg-black text-white':'bg-white'}`}>{o.label}</button>
        );
      })}
    </div>
  );
}



