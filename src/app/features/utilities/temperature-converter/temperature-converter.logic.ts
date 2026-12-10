import { convertTemperature, TempUnit } from '../../../infrastructure/utilities/unit-tables';
export function convertAllTemp(v: number, from: TempUnit) {
  return { C: convertTemperature(v, from, 'C'), F: convertTemperature(v, from, 'F'), K: convertTemperature(v, from, 'K'), R: convertTemperature(v, from, 'R') };
}