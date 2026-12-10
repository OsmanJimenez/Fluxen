export interface SizedFileItem { name: string; size: number; ext: string; pct: number; }
export function analyzeFileSizes(files: Array<{ name: string; size: number }>) {
  const totalBytes = files.reduce((a, f) => a + f.size, 0);
  const items: SizedFileItem[] = [...files].sort((a, b) => b.size - a.size).map((f) => {
    const dot = f.name.lastIndexOf('.');
    return { name: f.name, size: f.size, ext: dot > 0 ? f.name.slice(dot + 1).toLowerCase() : '(sin ext)', pct: totalBytes > 0 ? (f.size / totalBytes) * 100 : 0 };
  });
  return { totalBytes, count: files.length, items };
}