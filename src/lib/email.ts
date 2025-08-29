export async function sendEmail(opts: { to:string; subject:string; text:string }){
  // Stub: integrate Resend later
  console.log("sendEmail", opts);
  return { ok: true } as const;
}



