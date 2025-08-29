export const seoProviderPrompt = (data:any, locale:"tr"|"en") => `
You are an expert medical copywriter. Write an SEO section for a provider profile in ${locale}.
Use E-E-A-T style, short paragraphs, bullet points where useful, avoid medical claims without qualifiers.
Embed target keywords naturally. Include a small FAQ at the end.

DATA (JSON):
${JSON.stringify({
  name: data.name,
  location: `${data.city || ""} ${data.country || ""}`.trim(),
  services: data.services?.map((s:any)=>s.service?.name || s.name),
  accreditations: data.accreditations?.map((a:any)=>a.code),
  languages: data.languages,
  packages: (data.packages||[]).slice(0,5).map((p:any)=>({title:p.title, priceFrom:p.priceFrom, currency:p.currency}))
}, null, 2)}

OUTPUT FORMAT:
- "Intro" (80-120 words)
- "Why Choose ${data.name}" (3-5 bullet points)
- "Popular Treatments" (bullet list)
- "Patient Experience" (80-120 words)
- "FAQ" (3 Q&A)
`;



