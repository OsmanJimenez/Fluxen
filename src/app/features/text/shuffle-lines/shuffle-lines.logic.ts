import { shuffleSecure } from '../../../infrastructure/security/csprng';
export function shuffleTextLines(text: string): string {
  const lines = text.replace(/\r\n?/g, '\n').split('\n');
  return shuffleSecure(lines).join('\n');
}
