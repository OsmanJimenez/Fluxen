import { AREA_UNITS, BYTES_UNITS, convertLinearUnit, LENGTH_UNITS, SPEED_UNITS, VOLUME_UNITS, WEIGHT_UNITS } from '../../../infrastructure/utilities/unit-tables';
export const CATEGORIES = { length: LENGTH_UNITS, weight: WEIGHT_UNITS, volume: VOLUME_UNITS, area: AREA_UNITS, speed: SPEED_UNITS, bytes: BYTES_UNITS } as const;
export function convertCategory(cat: keyof typeof CATEGORIES, value: number, fromId: string, toId: string): number {
  return convertLinearUnit(value, fromId, toId, CATEGORIES[cat]);
}