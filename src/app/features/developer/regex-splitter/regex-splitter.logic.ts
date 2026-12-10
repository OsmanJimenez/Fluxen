export function splitByRegex(text: string, pattern: string, flags = '') {
  try {
    const parts = text.split(new RegExp(pattern, flags));
    return { parts, error: null as string | null };
  } catch (e) { return { parts: [] as string[], error: e instanceof Error ? e.message : 'Regex inválida' }; }
}