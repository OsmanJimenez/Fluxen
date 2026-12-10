import { getSecureRandomInt } from '../../../infrastructure/security/csprng';

export interface MockRecord {
  readonly id: string;
  readonly name: string;
  readonly email: string;
  readonly role: string;
  readonly score: number;
  readonly active: boolean;
}

const NAMES = ['Elena Vega', 'Carlos Soto', 'Nadia Ríos', 'Tomás Luna', 'Paula Méndez', 'Hugo Castro'];
const ROLES = ['admin', 'editor', 'viewer', 'analyst'];

export function generateMockRecords(count: number): MockRecord[] {
  const n = Math.max(1, Math.min(200, Math.floor(count)));
  const out: MockRecord[] = [];
  for (let i = 1; i <= n; i++) {
    const name = NAMES[getSecureRandomInt(NAMES.length)];
    const slug = name.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/\s+/g, '.');
    out.push({
      id: `usr_${String(i).padStart(4, '0')}`,
      name,
      email: `${slug}${i}@demo.local`,
      role: ROLES[getSecureRandomInt(ROLES.length)],
      score: getSecureRandomInt(100) + 1,
      active: getSecureRandomInt(2) === 1,
    });
  }
  return out;
}
