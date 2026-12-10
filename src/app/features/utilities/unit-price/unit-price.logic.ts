export function compareUnitPrices(priceA: number, qtyA: number, priceB: number, qtyB: number) {
  const unitA = qtyA > 0 ? priceA / qtyA : Infinity;
  const unitB = qtyB > 0 ? priceB / qtyB : Infinity;
  if (Math.abs(unitA - unitB) < 1e-9) return { unitA, unitB, winner: 'Empate', savingsPct: 0 };
  const winner = unitA < unitB ? 'Opción A' : 'Opción B';
  const hi = Math.max(unitA, unitB); const lo = Math.min(unitA, unitB);
  return { unitA, unitB, winner, savingsPct: hi > 0 ? ((hi - lo) / hi) * 100 : 0 };
}