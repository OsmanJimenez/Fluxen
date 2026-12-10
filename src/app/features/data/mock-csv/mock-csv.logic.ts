import { unparseCsvTable } from '../../../infrastructure/data/csv-helpers';
import { getSecureRandomInt } from '../../../infrastructure/security/csprng';

const FIRST = ['Ana', 'Luis', 'Sofía', 'Mateo', 'Valeria', 'Diego', 'Camila', 'Lucas'];
const LAST = ['García', 'Martínez', 'López', 'Gómez', 'Torres', 'Ruiz', 'Díaz', 'Silva'];
const CITIES = ['Madrid', 'Bogotá', 'CDMX', 'Lima', 'Santiago', 'Buenos Aires'];

export function generateMockCsv(rowCount: number): string {
  const n = Math.max(1, Math.min(500, Math.floor(rowCount)));
  const headers = ['id', 'nombre', 'email', 'ciudad', 'monto_usd', 'activo'];
  const rows: string[][] = [];
  for (let i = 1; i <= n; i++) {
    const f = FIRST[getSecureRandomInt(FIRST.length)];
    const l = LAST[getSecureRandomInt(LAST.length)];
    const email = `${f.toLowerCase()}.${l.toLowerCase()}${i}@ejemplo.com`.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    const city = CITIES[getSecureRandomInt(CITIES.length)];
    const amount = (getSecureRandomInt(9900) / 10 + 10).toFixed(2);
    const active = getSecureRandomInt(2) === 1 ? 'true' : 'false';
    rows.push([String(i), `${f} ${l}`, email, city, amount, active]);
  }
  return unparseCsvTable(headers, rows);
}
