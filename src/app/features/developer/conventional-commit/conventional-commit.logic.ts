export function buildConventionalCommit(type: string, scope: string, breaking: boolean, subject: string, body: string): string {
  const header = `${type}${scope.trim() ? `(${scope.trim()})` : ''}${breaking ? '!' : ''}: ${subject.trim()}`;
  const parts = [header];
  if (body.trim()) parts.push('', body.trim());
  if (breaking) parts.push('', 'BREAKING CHANGE: describe the breaking change here.');
  return parts.join('\n');
}