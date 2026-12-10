export function extractRegexMatches(text: string, pattern: string, flags = 'g') {
  try {
    const f = flags.includes('g') ? flags : flags + 'g';
    const rx = new RegExp(pattern, f);
    const matches = Array.from(text.matchAll(rx), (m) => m[1] ?? m[0]);
    return { matches, error: null as string | null };
  } catch (e) { return { matches: [] as string[], error: e instanceof Error ? e.message : 'Regex inválida' }; }
}