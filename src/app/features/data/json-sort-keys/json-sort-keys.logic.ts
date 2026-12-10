function sortRec(val: unknown, desc: boolean): unknown {
  if (Array.isArray(val)) return val.map((v) => sortRec(v, desc));
  if (val && typeof val === 'object') {
    const keys = Object.keys(val as Record<string, unknown>).sort((a, b) =>
      desc ? b.localeCompare(a) : a.localeCompare(b),
    );
    const out: Record<string, unknown> = {};
    for (const k of keys) out[k] = sortRec((val as Record<string, unknown>)[k], desc);
    return out;
  }
  return val;
}

export function sortJsonKeys(rawJson: string, descending = false): string {
  return JSON.stringify(sortRec(JSON.parse(rawJson), descending), null, 2);
}
