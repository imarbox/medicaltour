"use client";
import { useState } from "react";

type Preview = { headers: string[]; rows: string[][]; sample: Record<string,string>[] };

export default function VendorImportPage(){
  const [file, setFile] = useState<File|null>(null);
  const [preview, setPreview] = useState<Preview|null>(null);
  const [mapping, setMapping] = useState<Record<string,string>>({});
  const [type, setType] = useState<"providers"|"packages">("providers");
  const [busy, setBusy] = useState(false);
  const [jobId, setJobId] = useState<string| null>(null);

  async function handlePreview(){
    if (!file) return;
    setBusy(true);
    const fd = new FormData();
    fd.append("file", file);
    fd.append("type", type);
    const res = await fetch("/api/vendor/import/start", { method:"POST", body: fd });
    const data = await res.json();
    setPreview(data.preview);
    const map: Record<string,string> = {};
    const recommended = data.recommended as Record<string,string>;
    Object.entries(recommended || {}).forEach(([col, field])=> map[col] = field);
    setMapping(map);
    setBusy(false);
  }

  async function handleCommit(){
    if (!preview) return;
    setBusy(true);
    const res = await fetch("/api/vendor/import/commit", {
      method:"POST",
      headers:{ "Content-Type":"application/json" },
      body: JSON.stringify({ type, mapping, preview })
    });
    const data = await res.json();
    setBusy(false);
    if (data.ok) setJobId(data.jobId);
    else alert("Import failed");
  }

  const providerFields = ["name","type","country","city","address","lat","lng","phones","emails","languages","website","description","videoUrl","galleryUrls","services"];
  const packageFields  = ["providerSlug","title","pricingType","priceFrom","currency","includes","excludes","duration","addOns","galleryUrls"];
  const targetFields = type==="providers" ? providerFields : packageFields;

  return (
    <div className="container mx-auto px-4 py-8 grid gap-6">
      <h1 className="text-2xl font-bold">Import {type === "providers" ? "Providers" : "Packages"}</h1>

      <div className="rounded-2xl border p-4 grid md:grid-cols-3 gap-4">
        <div className="grid gap-3">
          <label className="text-sm font-medium">Type</label>
          <select className="input" value={type} onChange={e=>setType(e.target.value as any)}>
            <option value="providers">Providers</option>
            <option value="packages">Packages</option>
          </select>
        </div>
        <div className="grid gap-3 md:col-span-2">
          <label className="text-sm font-medium">CSV file</label>
          <input type="file" accept=".csv" onChange={e=>setFile(e.target.files?.[0]||null)} />
          <div className="flex gap-2">
            <button className="btn" disabled={!file||busy} onClick={handlePreview}>{busy?"Processing...":"Preview & Map"}</button>
          </div>
        </div>
      </div>

      {preview && (
        <div className="rounded-2xl border p-4 grid gap-4">
          <div className="font-semibold">Step 2 — Map Columns</div>
          <div className="overflow-x-auto">
            <table className="min-w-[800px] border rounded-xl">
              <thead>
                <tr>
                  <th className="p-2 text-left">CSV Column</th>
                  <th className="p-2 text-left">Map to field</th>
                </tr>
              </thead>
              <tbody>
                {preview.headers.map((h:string)=>(
                  <tr key={h} className="border-t">
                    <td className="p-2">{h}</td>
                    <td className="p-2">
                      <select className="input" value={mapping[h] || ""} onChange={e=>setMapping({...mapping,[h]:e.target.value})}>
                        <option value="">(ignore)</option>
                        {targetFields.map(f=><option key={f} value={f}>{f}</option>)}
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div>
            <div className="font-medium mb-2">Sample rows</div>
            <pre className="bg-zinc-50 rounded-xl p-3 text-xs overflow-auto">{JSON.stringify(preview.sample, null, 2)}</pre>
          </div>

          <div className="flex gap-2">
            <button className="btn" onClick={handleCommit} disabled={busy}>{busy?"Creating Drafts...":"Create Drafts"}</button>
          </div>

          {jobId && <div className="text-green-700">Import job created: {jobId}</div>}
        </div>
      )}

      <style jsx>{`
        .input{@apply w-full rounded-xl border px-3 py-2 text-sm;}
        .btn{@apply rounded-xl px-4 py-2 bg-black text-white;}
      `}</style>
    </div>
  );
}



