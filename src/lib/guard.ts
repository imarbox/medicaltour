// Minimal dev guard stub. Replace with NextAuth when wiring auth.
export async function requireRole(_roles: Array<"ADMIN"|"EDITOR"|"SUPPORT"|"SALES"|"VENDOR_OWNER"|"VENDOR_EDITOR">){
  return { id: "stub", email: "dev@local", role: "ADMIN" } as any;
}



