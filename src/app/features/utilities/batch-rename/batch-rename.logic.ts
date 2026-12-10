export interface RenameOptions { prefix: string; suffix: string; find: string; replace: string; startIndex: number; padDigits: number; lowercase: boolean; }
export function computeRenamedNames(names: string[], opts: RenameOptions): Array<{ original: string; renamed: string }> {
  return names.map((original, i) => {
    const dot = original.lastIndexOf('.');
    const base = dot > 0 ? original.slice(0, dot) : original;
    const ext = dot > 0 ? original.slice(dot) : '';
    let nextBase = opts.find ? base.split(opts.find).join(opts.replace) : base;
    const num = String(opts.startIndex + i).padStart(Math.max(0, opts.padDigits), '0');
    nextBase = `${opts.prefix}${nextBase}${opts.suffix}`.replace(/\{n\}/g, num);
    const full = nextBase + ext;
    return { original, renamed: opts.lowercase ? full.toLowerCase() : full };
  });
}