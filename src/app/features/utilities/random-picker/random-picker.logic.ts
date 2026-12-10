import { secureRandomInt } from '../../../infrastructure/security/csprng';
export function pickRandomWinners(raw: string, winnersCount: number) {
  const items = raw.split(/\r?\n/).map((s) => s.trim()).filter(Boolean);
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = secureRandomInt(0, i);
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  const take = Math.max(1, Math.min(copy.length, Math.floor(winnersCount)));
  return { winners: copy.slice(0, take), shuffled: copy };
}