function pascalCase(name: string): string {
  return name.replace(/[^a-zA-Z0-9]+(.)/g, (_, c) => c.toUpperCase()).replace(/^./, (c) => c.toUpperCase()) || 'Item';
}

export function generateTypeScriptInterfaces(rawJson: string, rootName = 'RootModel'): string {
  const parsed = JSON.parse(rawJson);
  const interfaces: string[] = [];

  function inferType(val: unknown, nameHint: string): string {
    if (val === null) return 'null';
    if (Array.isArray(val)) {
      if (val.length === 0) return 'unknown[]';
      const inner = inferType(val[0], `${nameHint}Item`);
      return `${inner}[]`;
    }
    if (typeof val === 'object') {
      const ifaceName = pascalCase(nameHint);
      const lines = Object.entries(val as Record<string, unknown>).map(([k, v]) => {
        const safeKey = /^[a-zA-Z_$][a-zA-Z0-9_$]*$/.test(k) ? k : JSON.stringify(k);
        return `  readonly ${safeKey}: ${inferType(v, k)};`;
      });
      interfaces.push(`export interface ${ifaceName} {\n${lines.join('\n')}\n}`);
      return ifaceName;
    }
    return typeof val;
  }

  const rootType = inferType(parsed, rootName);
  if (interfaces.length === 0) return `export type ${pascalCase(rootName)} = ${rootType};`;
  return interfaces.reverse().join('\n\n');
}
