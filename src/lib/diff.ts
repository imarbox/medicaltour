export type DiffLine = { key: string; before: any; after: any; changed: boolean };

export function flat(obj: any, prefix = "", out: Record<string, any> = {}) {
  if (!obj || typeof obj !== "object") { out[prefix] = obj; return out; }
  for (const [k, v] of Object.entries(obj)) {
    const p = prefix ? `${prefix}.${k}` : k;
    if (v && typeof v === "object" && !Array.isArray(v)) flat(v, p, out);
    else out[p] = v;
  }
  return out;
}

export function objectDiff(before: any, after: any): DiffLine[] {
  const a = flat(before||{});
  const b = flat(after||{});
  const keys = Array.from(new Set([...Object.keys(a), ...Object.keys(b)])).sort();
  return keys.map(k => ({ key: k, before: a[k], after: b[k], changed: a[k] !== b[k] }));
}



