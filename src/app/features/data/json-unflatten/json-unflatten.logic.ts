export function unflattenJsonObject(rawJson: string, delimiter = '.'): string {
  const flat = JSON.parse(rawJson) as Record<string, unknown>;
  if (!flat || typeof flat !== 'object' || Array.isArray(flat)) {
    throw new Error('La entrada debe ser un objeto JSON plano.');
  }
  const root: Record<string, unknown> = {};
  const sep = delimiter || '.';

  for (const [compoundKey, value] of Object.entries(flat)) {
    const parts = compoundKey.split(sep);
    let cursor: Record<string, unknown> | unknown[] = root;
    for (let i = 0; i < parts.length; i++) {
      const part = parts[i];
      const isLast = i === parts.length - 1;
      const nextIsIndex = !isLast && /^\d+$/.test(parts[i + 1]);
      if (isLast) {
        (cursor as Record<string, unknown>)[part] = value;
      } else {
        const existing = (cursor as Record<string, unknown>)[part];
        if (existing === undefined || existing === null || typeof existing !== 'object') {
          (cursor as Record<string, unknown>)[part] = nextIsIndex ? [] : {};
        }
        cursor = (cursor as Record<string, unknown>)[part] as Record<string, unknown> | unknown[];
      }
    }
  }
  return JSON.stringify(root, null, 2);
}
