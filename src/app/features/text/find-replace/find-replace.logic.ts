export function applyFindAndReplace(
  text: string,
  find: string,
  replaceWith: string,
  useRegex: boolean,
  caseSensitive: boolean,
): { output: string; matchCount: number } {
  if (!find) return { output: text, matchCount: 0 };
  const flags = caseSensitive ? 'g' : 'gi';
  const pattern = useRegex ? new RegExp(find, flags) : new RegExp(find.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), flags);
  const matches = text.match(pattern);
  return { output: text.replace(pattern, replaceWith), matchCount: matches ? matches.length : 0 };
}
