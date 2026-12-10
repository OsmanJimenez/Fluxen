import { secureRandomInt } from '../../../infrastructure/security/csprng';
export function rollDice(count: number, sides: number) {
  const n = Math.max(1, Math.min(100, Math.floor(count)));
  const s = Math.max(2, Math.min(1000, Math.floor(sides)));
  const rolls = Array.from({ length: n }, () => secureRandomInt(1, s));
  return { rolls, total: rolls.reduce((a, b) => a + b, 0) };
}
export function flipCoin(): 'Cara' | 'Cruz' { return secureRandomInt(0, 1) === 0 ? 'Cara' : 'Cruz'; }