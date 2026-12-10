function parseScalar(raw: string): unknown {
  const t = raw.trim();
  if (t === 'null' || t === '~' || t === '') return null;
  if (t === 'true') return true;
  if (t === 'false') return false;
  if (/^-?\d+(\.\d+)?$/.test(t)) return Number(t);
  if ((t.startsWith('"') && t.endsWith('"')) || (t.startsWith("'") && t.endsWith("'"))) {
    return t.slice(1, -1);
  }
  return t;
}

export function jsonToYamlString(val: unknown, indent = 0): string {
  const pad = ' '.repeat(indent);
  if (val === null || val === undefined) return 'null';
  if (typeof val === 'number' || typeof val === 'boolean') return String(val);
  if (typeof val === 'string') {
    return /[:#\n]|^\s|\s$/.test(val) ? JSON.stringify(val) : val;
  }
  if (Array.isArray(val)) {
    if (val.length === 0) return '[]';
    return val
      .map((item) => {
        if (item && typeof item === 'object') {
          const inner = jsonToYamlString(item, indent + 2).trimStart();
          return `${pad}- ${inner}`;
        }
        return `${pad}- ${jsonToYamlString(item, 0)}`;
      })
      .join('\n');
  }
  const entries = Object.entries(val as Record<string, unknown>);
  if (entries.length === 0) return '{}';
  return entries
    .map(([k, v]) => {
      if (v && typeof v === 'object' && (!Array.isArray(v) || v.length > 0)) {
        return `${pad}${k}:\n${jsonToYamlString(v, indent + 2)}`;
      }
      return `${pad}${k}: ${jsonToYamlString(v, 0)}`;
    })
    .join('\n');
}

export function yamlToJsonString(rawYaml: string): string {
  const lines = rawYaml
    .replace(/\r\n?/g, '\n')
    .split('\n')
    .filter((l) => l.trim() !== '' && !l.trim().startsWith('#'));

  const root: Record<string, unknown> = {};
  const stack: { indent: number; target: Record<string, unknown> | unknown[] }[] = [
    { indent: -1, target: root },
  ];

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const indent = line.search(/\S/);
    const content = line.trim();
    while (stack.length > 1 && indent <= stack[stack.length - 1].indent) {
      stack.pop();
    }
    const parent = stack[stack.length - 1].target;

    if (content.startsWith('- ')) {
      const valStr = content.slice(2).trim();
      if (Array.isArray(parent)) {
        parent.push(parseScalar(valStr));
      }
      continue;
    }

    const colonIdx = content.indexOf(':');
    if (colonIdx === -1) continue;
    const key = content.slice(0, colonIdx).trim();
    const rest = content.slice(colonIdx + 1).trim();

    if (rest === '') {
      const nextLine = lines[i + 1]?.trim() ?? '';
      const child: Record<string, unknown> | unknown[] = nextLine.startsWith('- ') ? [] : {};
      if (!Array.isArray(parent)) parent[key] = child;
      stack.push({ indent, target: child });
    } else if (!Array.isArray(parent)) {
      parent[key] = parseScalar(rest);
    }
  }
  return JSON.stringify(root, null, 2);
}
