const memory = new Map<string, { count:number; ts:number }>();

export function rateLimit(key:string, limit=5, windowMs=60_000){
  const now = Date.now();
  const cur = memory.get(key);
  if (!cur || now - cur.ts > windowMs){
    memory.set(key, { count: 1, ts: now });
    return { ok: true, remaining: limit-1 };
  }
  if (cur.count >= limit) return { ok: false, remaining: 0 };
  cur.count += 1; memory.set(key, cur);
  return { ok: true, remaining: limit - cur.count };
}



