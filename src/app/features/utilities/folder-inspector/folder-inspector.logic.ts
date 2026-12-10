export function summarizeByExtension(files: Array<{ name: string; size: number }>) {
  const map = new Map<string, { ext: string; count: number; bytes: number }>();
  for (const f of files) {
    const dot = f.name.lastIndexOf('.');
    const ext = dot > 0 ? f.name.slice(dot + 1).toLowerCase() : '(sin extensión)';
    const cur = map.get(ext) ?? { ext, count: 0, bytes: 0 };
    cur.count++; cur.bytes += f.size;
    map.set(ext, cur);
  }
  return Array.from(map.values()).sort((a, b) => b.count - a.count);
}