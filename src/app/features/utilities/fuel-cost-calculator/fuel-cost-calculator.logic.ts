export function computeFuelCost(distanceKm: number, litersPer100Km: number, pricePerLiter: number) {
  const litersNeeded = (distanceKm * litersPer100Km) / 100;
  const totalCost = litersNeeded * pricePerLiter;
  return { litersNeeded, totalCost, costPerKm: distanceKm > 0 ? totalCost / distanceKm : 0 };
}