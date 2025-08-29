"use server";
// In real app, import { db } from "@/lib/db";

export async function generateSeoDraft(entityType:"PROVIDER"|"PACKAGE", id:string, locale:"tr"|"en"="en"){
  if (entityType!=="PROVIDER") throw new Error("Only provider draft in this stub");
  // Stub provider data; replace with DB fetch
  const provider = {
    id,
    name: "Demo Clinic",
    city: "Istanbul",
    country: "Turkey",
    services: [{ name: "Hair Transplant" }, { name: "Dental Care" }],
    accreditations: [{ code: "JCI" }],
    languages: ["en","tr"],
    packages: [{ title: "FUE Package", priceFrom: 250000, currency: "EUR" }]
  } as any;

  const prompt = (await import("@/lib/ai/prompts")).seoProviderPrompt(provider, locale);
  const text = `[[AI_DRAFT_START]]\n${prompt}\n[[AI_DRAFT_END]]`;
  return { text, locale };
}



