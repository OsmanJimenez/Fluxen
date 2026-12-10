import { AREA_UNITS, convertLinearUnit } from '../../../infrastructure/utilities/unit-tables';
export const UNITS = AREA_UNITS;
export function convertAll(value: number, fromId: string) {
  return UNITS.map((u) => ({ ...u, value: convertLinearUnit(value, fromId, u.id, UNITS) }));
}