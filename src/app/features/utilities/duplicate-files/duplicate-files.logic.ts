export interface FileHashEntry { name: string; size: number; hash: string; }
export async function hashBytesSha256(bytes: Uint8Array): Promise<string> {
  const buf = await crypto.subtle.digest('SHA-256', bytes as Uint8Array<ArrayBuffer>);
  return Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, '0')).join('');
}
export function groupDuplicateEntries(entries: FileHashEntry[]) {
  const map = new Map<string, FileHashEntry[]>();
  for (const e of entries) { const list = map.get(e.hash) ?? []; list.push(e); map.set(e.hash, list); }
  return Array.from(map.entries()).filter(([, list]) => list.length > 1).map(([hash, files]) => ({ hash, files, wastedBytes: files[0].size * (files.length - 1) }));
}