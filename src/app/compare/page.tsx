"use client";
import { useCompare } from "@/components/CompareStore";
import { useState } from "react";

export default function ComparePage(){
  const { items, remove, clear } = useCompare();
  const [busy, setBusy] = useState(false);

  async function downloadPdf(){
    setBusy(true);
    const payload = {
      items: items.map(i=>({
        title: i.title,
        fields: {
          Country: i.meta?.country || "",
          City: i.meta?.city || "",
          "Starting Price": i.meta?.priceFrom ? (i.meta.priceFrom/100).toFixed(2)+" "+(i.meta.currency||"") : "-",
          Languages: (i.meta?.languages || []).join(", ")
        }
      }))
    };
    const res = await fetch("/api/compare/pdf", { method:"POST", body: JSON.stringify(payload) });
    const blob = await res.blob();
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = "compare.pdf"; a.click();
    URL.revokeObjectURL(url);
    setBusy(false);
  }

  if (!items.length) return <div className="container py-20">No items selected.</div>;

  return (
    <div className="container py-10">
      <h1 className="text-2xl font-bold mb-6">Compare</h1>
      <div className="overflow-x-auto">
        <table className="min-w-[800px] border rounded-2xl">
          <thead>
            <tr>
              <th className="p-3 text-left">Feature</th>
              {items.map(i=>(
                <th key={i.entityId} className="p-3 text-left">{i.title} <button className="text-xs ml-2 underline" onClick={()=>remove(i.entityId)}>remove</button></th>
              ))}
            </tr>
          </thead>
          <tbody>
            {["Country","City","Starting Price","Languages"].map((k)=>(
              <tr key={k} className="border-t">
                <td className="p-3 font-medium">{k}</td>
                {items.map(i=>(
                  <td key={i.entityId} className="p-3">
                    {k==="Country"? (i.meta?.country||"-")
                    :k==="City"? (i.meta?.city||"-")
                    :k==="Starting Price"? (i.meta?.priceFrom? (i.meta.priceFrom/100).toFixed(2)+" "+(i.meta.currency||""):"-")
                    : (i.meta?.languages?.join(", ")||"-")}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-6 flex gap-2">
        <button onClick={downloadPdf} disabled={busy} className="rounded-xl px-4 py-2 bg-black text-white">{busy?"Preparing...":"Download PDF"}</button>
        <button onClick={clear} className="rounded-xl px-4 py-2 border">Clear</button>
      </div>
    </div>
  );
}



