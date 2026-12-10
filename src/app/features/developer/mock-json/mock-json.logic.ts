import { secureRandomInt } from '../../../infrastructure/security/csprng';
const NAMES = ['Ada','Alan','Grace','Linus','Margaret','Ken','Dennis','Barbara'];
export function generateMockJsonRecords(count: number, fieldsRaw: string): string {
  const n = Math.max(1, Math.min(100, Math.floor(count)));
  const fields = fieldsRaw.split(/[\r\n,]+/).map((s) => s.trim()).filter(Boolean);
  const rows = Array.from({ length: n }, (_, i) => {
    const obj: Record<string, unknown> = {};
    for (const f of fields) {
      const [name, type = 'string'] = f.split(':').map((x) => x.trim());
      if (type === 'id') obj[name] = i + 1;
      else if (type === 'uuid') obj[name] = crypto.randomUUID();
      else if (type === 'number') obj[name] = secureRandomInt(1, 1000);
      else if (type === 'boolean') obj[name] = secureRandomInt(0, 1) === 1;
      else if (type === 'email') obj[name] = `${NAMES[i % NAMES.length].toLowerCase()}${i + 1}@example.com`;
      else obj[name] = NAMES[secureRandomInt(0, NAMES.length - 1)];
    }
    return obj;
  });
  return JSON.stringify(rows, null, 2);
}