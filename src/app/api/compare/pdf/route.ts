import { NextRequest, NextResponse } from "next/server";
import { PDFDocument, StandardFonts, rgb } from "pdf-lib";

export async function POST(req: NextRequest){
  const { items } = await req.json(); // [{title, fields:{...}}, ...]
  const pdf = await PDFDocument.create();
  let page = pdf.addPage([842, 595]); // A4 landscape
  const font = await pdf.embedFont(StandardFonts.Helvetica);

  function drawText(text:string, x:number, y:number, size=10) {
    page.drawText(text, { x, y, size, font, color: rgb(0,0,0) });
  }
  let y = 560;
  drawText("MedicalTour Compare Report", 40, y, 16); y -= 20;
  drawText("Feature", 40, y, 12);
  items.forEach((it:any, idx:number)=> drawText(it.title, 180 + idx*150, y, 12));
  y -= 14; page.drawLine({ start:{x:40,y}, end:{x:800,y}, thickness:1 });

  const keys = Object.keys(items[0]?.fields || {});
  for (const k of keys) {
    y -= 18;
    drawText(k, 40, y, 10);
    items.forEach((it:any, idx:number)=>{
      const v = (it.fields?.[k] ?? "").toString().slice(0,28);
      drawText(v, 180 + idx*150, y, 10);
    });
    if (y < 60) { y = 560; page = pdf.addPage([842,595]); }
  }

  const bytes = await pdf.save();
  return new NextResponse(Buffer.from(bytes),{
    headers:{ "Content-Type":"application/pdf", "Content-Disposition":"attachment; filename=compare.pdf" }
  });
}



