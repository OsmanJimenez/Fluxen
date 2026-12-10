// Exact SI/NIST unit conversion tables for length, weight, volume, area, speed, bytes, temperature.

export interface UnitDef {
  id: string;
  label: string;
  symbol: string;
  toBase: number;
}

export const LENGTH_UNITS: readonly UnitDef[] = [
  { id: 'm', label: 'Metros', symbol: 'm', toBase: 1 },
  { id: 'km', label: 'Kilómetros', symbol: 'km', toBase: 1000 },
  { id: 'cm', label: 'Centímetros', symbol: 'cm', toBase: 0.01 },
  { id: 'mm', label: 'Milímetros', symbol: 'mm', toBase: 0.001 },
  { id: 'mi', label: 'Millas', symbol: 'mi', toBase: 1609.344 },
  { id: 'yd', label: 'Yardas', symbol: 'yd', toBase: 0.9144 },
  { id: 'ft', label: 'Pies', symbol: 'ft', toBase: 0.3048 },
  { id: 'in', label: 'Pulgadas', symbol: 'in', toBase: 0.0254 },
  { id: 'nmi', label: 'Millas náuticas', symbol: 'nmi', toBase: 1852 },
];

export const WEIGHT_UNITS: readonly UnitDef[] = [
  { id: 'kg', label: 'Kilogramos', symbol: 'kg', toBase: 1 },
  { id: 'g', label: 'Gramos', symbol: 'g', toBase: 0.001 },
  { id: 'mg', label: 'Miligramos', symbol: 'mg', toBase: 1e-6 },
  { id: 't', label: 'Toneladas métricas', symbol: 't', toBase: 1000 },
  { id: 'lb', label: 'Libras', symbol: 'lb', toBase: 0.45359237 },
  { id: 'oz', label: 'Onzas', symbol: 'oz', toBase: 0.028349523125 },
  { id: 'st', label: 'Stones', symbol: 'st', toBase: 6.35029318 },
];

export const VOLUME_UNITS: readonly UnitDef[] = [
  { id: 'l', label: 'Litros', symbol: 'L', toBase: 1 },
  { id: 'ml', label: 'Mililitros', symbol: 'mL', toBase: 0.001 },
  { id: 'm3', label: 'Metros cúbicos', symbol: 'm³', toBase: 1000 },
  { id: 'gal_us', label: 'Galones (US)', symbol: 'gal', toBase: 3.785411784 },
  { id: 'qt_us', label: 'Cuartos (US)', symbol: 'qt', toBase: 0.946352946 },
  { id: 'pt_us', label: 'Pintas (US)', symbol: 'pt', toBase: 0.473176473 },
  { id: 'cup', label: 'Tazas (US)', symbol: 'cup', toBase: 0.2365882365 },
  { id: 'fl_oz', label: 'Onzas fluidas (US)', symbol: 'fl oz', toBase: 0.0295735295625 },
  { id: 'tbsp', label: 'Cucharadas', symbol: 'tbsp', toBase: 0.01478676478125 },
  { id: 'tsp', label: 'Cucharaditas', symbol: 'tsp', toBase: 0.00492892159375 },
];

export const AREA_UNITS: readonly UnitDef[] = [
  { id: 'm2', label: 'Metros cuadrados', symbol: 'm²', toBase: 1 },
  { id: 'km2', label: 'Kilómetros cuadrados', symbol: 'km²', toBase: 1e6 },
  { id: 'cm2', label: 'Centímetros cuadrados', symbol: 'cm²', toBase: 1e-4 },
  { id: 'ha', label: 'Hectáreas', symbol: 'ha', toBase: 10000 },
  { id: 'acre', label: 'Acres', symbol: 'ac', toBase: 4046.8564224 },
  { id: 'ft2', label: 'Pies cuadrados', symbol: 'ft²', toBase: 0.09290304 },
  { id: 'in2', label: 'Pulgadas cuadradas', symbol: 'in²', toBase: 0.00064516 },
  { id: 'mi2', label: 'Millas cuadradas', symbol: 'mi²', toBase: 2589988.110336 },
];

export const SPEED_UNITS: readonly UnitDef[] = [
  { id: 'ms', label: 'Metros/segundo', symbol: 'm/s', toBase: 1 },
  { id: 'kmh', label: 'Kilómetros/hora', symbol: 'km/h', toBase: 1 / 3.6 },
  { id: 'mph', label: 'Millas/hora', symbol: 'mph', toBase: 0.44704 },
  { id: 'kn', label: 'Nudos', symbol: 'kn', toBase: 1852 / 3600 },
  { id: 'fts', label: 'Pies/segundo', symbol: 'ft/s', toBase: 0.3048 },
  { id: 'mach', label: 'Mach (nivel del mar)', symbol: 'M', toBase: 340.29 },
];

export const BYTES_UNITS: readonly UnitDef[] = [
  { id: 'bit', label: 'Bits', symbol: 'b', toBase: 0.125 },
  { id: 'B', label: 'Bytes', symbol: 'B', toBase: 1 },
  { id: 'KB', label: 'Kilobytes (SI 10³)', symbol: 'KB', toBase: 1e3 },
  { id: 'KiB', label: 'Kibibytes (IEC 2¹⁰)', symbol: 'KiB', toBase: 1024 },
  { id: 'MB', label: 'Megabytes (SI 10⁶)', symbol: 'MB', toBase: 1e6 },
  { id: 'MiB', label: 'Mebibytes (IEC 2²⁰)', symbol: 'MiB', toBase: 1024 ** 2 },
  { id: 'GB', label: 'Gigabytes (SI 10⁹)', symbol: 'GB', toBase: 1e9 },
  { id: 'GiB', label: 'Gibibytes (IEC 2³⁰)', symbol: 'GiB', toBase: 1024 ** 3 },
  { id: 'TB', label: 'Terabytes (SI 10¹²)', symbol: 'TB', toBase: 1e12 },
  { id: 'TiB', label: 'Tebibytes (IEC 2⁴⁰)', symbol: 'TiB', toBase: 1024 ** 4 },
];

export function convertLinearUnit(value: number, fromId: string, toId: string, units: readonly UnitDef[]): number {
  const from = units.find((u) => u.id === fromId);
  const to = units.find((u) => u.id === toId);
  if (!from || !to) throw new Error(`Unidad desconocida: ${fromId} -> ${toId}`);
  return (value * from.toBase) / to.toBase;
}

export type TempUnit = 'C' | 'F' | 'K' | 'R';

export function convertTemperature(value: number, from: TempUnit, to: TempUnit): number {
  let celsius: number;
  switch (from) {
    case 'C': celsius = value; break;
    case 'F': celsius = ((value - 32) * 5) / 9; break;
    case 'K': celsius = value - 273.15; break;
    case 'R': celsius = ((value - 491.67) * 5) / 9; break;
  }
  switch (to) {
    case 'C': return celsius;
    case 'F': return (celsius * 9) / 5 + 32;
    case 'K': return celsius + 273.15;
    case 'R': return ((celsius + 273.15) * 9) / 5;
  }
}
