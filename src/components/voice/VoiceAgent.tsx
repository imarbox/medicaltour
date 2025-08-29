"use client";
import { useEffect, useState } from "react";

export default function VoiceAgent(){
  const [rec, setRec] = useState<any>(null);
  const [listening, setListening] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [reply, setReply] = useState("");

  useEffect(()=>{
    const SR:any = (window as any).webkitSpeechRecognition || (window as any).SpeechRecognition;
    if (!SR) return;
    const r = new SR(); r.continuous = true; r.interimResults = true; r.lang = "en-US";
    r.onresult = (e:any)=>{
      let txt = "";
      for (let i = e.resultIndex; i < e.results.length; i++){
        txt += e.results[i][0].transcript;
      }
      setTranscript(txt);
    };
    r.onend = ()=> setListening(false);
    setRec(r);
  },[]);

  async function handleSend(){
    const res = await fetch("/api/voice/agent", { method:"POST", body: JSON.stringify({ text: transcript }) });
    const data = await res.json();
    setReply(data.reply);
    const u = new SpeechSynthesisUtterance(data.reply); window.speechSynthesis.speak(u);
  }

  return (
    <div className="rounded-2xl border p-4 grid gap-3">
      <div className="font-semibold">AI Voice Assistant</div>
      <div className="text-sm text-zinc-600">Ask about treatments, providers or get help filling the form.</div>
      <div className="grid gap-2">
        <textarea className="input min-h-[100px]" value={transcript} onChange={e=>setTranscript(e.target.value)} placeholder="Speak or type here..." />
        <div className="flex gap-2">
          <button className="btn" onClick={()=>{ if (!rec) return; rec.start(); setListening(true); }}>🎤 {listening?"Listening...":"Start"}</button>
          <button className="btn-outline" onClick={()=>{ rec?.stop(); setListening(false); }}>Stop</button>
          <button className="btn" onClick={handleSend}>Send</button>
        </div>
      </div>
      {reply && <div className="rounded-xl bg-zinc-50 p-3">{reply}</div>}
      <style jsx>{`
        .input{@apply w-full rounded-xl border px-3 py-2 text-sm;}
        .btn{@apply rounded-xl px-4 py-2 bg-black text-white;}
        .btn-outline{@apply rounded-xl px-4 py-2 border;}
      `}</style>
    </div>
  );
}



