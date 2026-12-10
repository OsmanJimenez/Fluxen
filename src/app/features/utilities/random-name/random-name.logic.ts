import { secureRandomInt } from '../../../infrastructure/security/csprng';
const FIRST = ['Elena','Mateo','Sofía','Lucas','Valeria','Daniel','Camila','Hugo','Lucía','Diego','Nora','Leo','Clara','Martín','Alma','Bruno'];
const LAST = ['García','Silva','Mendoza','Rojas','Navarro','Vega','Castro','Morales','Ortega','Reyes','Delgado','Campos','Herrera','Paredes','Vidal','Lara'];
export function generateRandomNames(count: number) {
  const n = Math.max(1, Math.min(50, Math.floor(count)));
  return Array.from({ length: n }, () => {
    const first = FIRST[secureRandomInt(0, FIRST.length - 1)];
    const last = LAST[secureRandomInt(0, LAST.length - 1)];
    const handle = `${first.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')}.${last.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')}${secureRandomInt(10, 99)}`;
    return { fullName: `${first} ${last}`, username: handle };
  });
}