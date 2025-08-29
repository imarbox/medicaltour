"use client";
import { useState } from "react";

export default function LeadForm({ entityType, entityId }:{entityType:"PROVIDER"|"DOCTOR"|"PACKAGE"; entityId:string}) {
  const [step, setStep] = useState(1);
  const [name, setName] = useState(""); const [email, setEmail] = useState("");
  const [phone, setPhone] = useState(""); const [message, setMessage] = useState("");
  const [kvkk, setKvkk] = useState(false);
  const [file, setFile] = useState<File|null>(null);
  const [busy, setBusy] = useState(false);
  const [ok, setOk] = useState<string|null>(null);

  async function presign(file:File){
    const url = `/api/upload/presign?contentType=${encodeURIComponent(file.type)}`;
    const res = await fetch(url);
    if (!res.ok) throw new Error("presign_failed");
    const data = await res.json();
    // Local stub: skip actual POST to example.invalid
    try{
      const fd = new FormData();
      Object.entries(data.fields).forEach(([k,v])=> fd.append(k, String(v)));
      fd.append("file", file);
      await fetch(data.url, { method:"POST", body: fd });
    }catch{
      // ignore in stub mode
    }
    const publicBase = process.env.NEXT_PUBLIC_S3_PUBLIC_BASE || "https://dummy.local";
    return { key: data.key, url: `${publicBase}/${data.key}` };
  }

  async function submit(){
    setBusy(true);
    let filesJSON:any[] = [];
    if (file) {
      try{
        const up = await presign(file);
        filesJSON = [{ key: up.key, url: up.url, type: file.type, size: file.size }];
      }catch{
        // proceed without files
        filesJSON = [];
      }
    }
    const turnstileToken = (window as any).turnstile?.getResponse?.() || "stub";
    const payload = {
      entityType, entityId, name, email, phone,
      message, kvkkConsent: kvkk, filesJSON, turnstileToken
    };
    const res = await fetch("/api/leads", { method:"POST", headers:{ "Content-Type":"application/json" }, body: JSON.stringify(payload) });
    const data = await res.json();
    setBusy(false);
    if (data.ok) { setOk("Thank you! We will contact you soon."); setStep(3); }
    else alert("Failed");
  }

  return (
    <div className="rounded-2xl border p-4">
      {step===1 && (
        <div className="grid gap-3">
          <input className="input" placeholder="Your name" value={name} onChange={e=>setName(e.target.value)} />
          <input className="input" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
          <input className="input" placeholder="Phone (optional)" value={phone} onChange={e=>setPhone(e.target.value)} />
          <button className="btn" onClick={()=>setStep(2)} disabled={!name || !email}>Next</button>
        </div>
      )}
      {step===2 && (
        <div className="grid gap-3">
          <textarea className="input min-h-[120px]" placeholder="Tell us about your case" value={message} onChange={e=>setMessage(e.target.value)} />
          <input type="file" onChange={e=>setFile(e.target.files?.[0]||null)} />
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" checked={kvkk} onChange={e=>setKvkk(e.target.checked)} />
            I agree to the Privacy Notice (KVKK/GDPR).
          </label>
          <div className="flex gap-2">
            <button className="border rounded-xl px-4 py-2" onClick={()=>setStep(1)}>Back</button>
            <button className="btn" disabled={!kvkk || busy} onClick={submit}>{busy?"Sending...":"Submit"}</button>
          </div>
        </div>
      )}
      {step===3 && <div className="text-green-700">{ok}</div>}
      <style jsx>{`
        .input{@apply w-full rounded-xl border px-3 py-2 text-sm;}
        .btn{@apply rounded-xl px-5 py-2 bg-black text-white hover:bg-zinc-800;}
      `}</style>
    </div>
  );
}


