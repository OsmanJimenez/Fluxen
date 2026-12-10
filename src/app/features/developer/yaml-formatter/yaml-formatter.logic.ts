export function formatYamlAndJson(raw: string): { formatted: string; json: string; error: string | null } {
  try {
    const lines = raw.split(/\r?\n/).map((l) => l.replace(/\t/g, '  ')).filter((l) => l.trim() && !l.trim().startsWith('#'));
    const obj: Record<string, unknown> = {};
    for (const l of lines) {
      const idx = l.indexOf(':');
      if (idx === -1) throw new Error(`Línea sin par clave:valor -> "${l.trim()}"`);
      const k = l.slice(0, idx).trim();
      const v = l.slice(idx + 1).trim();
      obj[k] = v === 'true' ? true : v === 'false' ? false : v === 'null' ? null : /^-?\d+(\.\d+)?$/.test(v) ? Number(v) : v.replace(/^['"]|['"]$/g, '');
    }
    const formatted = Object.entries(obj).map(([k, v]) => `${k}: ${typeof v === 'string' && /[:#]/.test(v) ? JSON.stringify(v) : String(v)}`).join('\n');
    return { formatted, json: JSON.stringify(obj, null, 2), error: null };
  } catch (e) { return { formatted: '', json: '', error: e instanceof Error ? e.message : 'YAML inválido' }; }
}