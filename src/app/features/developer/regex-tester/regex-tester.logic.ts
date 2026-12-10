export interface RegexMatchDetail { match: string; index: number; groups: string[]; }
export function testRegex(pattern: string, flags: string, text: string) {
  try {
    const f = flags.includes('g') ? flags : flags + 'g';
    const rx = new RegExp(pattern, f);
    const matches: RegexMatchDetail[] = [];
    for (const m of text.matchAll(rx)) {
      matches.push({ match: m[0], index: m.index ?? 0, groups: m.slice(1).map((g) => g ?? '') });
      if (matches.length >= 200) break;
    }
    return { matches, error: null as string | null };
  } catch (e) { return { matches: [] as RegexMatchDetail[], error: e instanceof Error ? e.message : 'Regex inválida' }; }
}