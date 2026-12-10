const SENTENCES = [
  'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
  'Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
  'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
  'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.',
  'Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.',
  'Curabitur pretium tincidunt lacus, nulla gravida orci a odio.',
  'Nullam varius, turpis et commodo pharetra, est eros bibendum elit, nec luctus magna felis sollicitudin mauris.',
];

export function generateLoremIpsum(unit: 'paragraphs' | 'sentences' | 'words', count: number): string {
  const n = Math.max(1, Math.min(200, Math.floor(count)));
  if (unit === 'sentences') {
    return Array.from({ length: n }, (_, i) => SENTENCES[i % SENTENCES.length]).join(' ');
  }
  if (unit === 'words') {
    const pool = SENTENCES.join(' ').split(/\s+/);
    return Array.from({ length: n }, (_, i) => pool[i % pool.length]).join(' ');
  }
  return Array.from({ length: n }, (_, p) =>
    Array.from({ length: 4 }, (_, s) => SENTENCES[(p * 2 + s) % SENTENCES.length]).join(' '),
  ).join('\n\n');
}
