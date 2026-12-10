export function computeElectricityCost(watts: number, hoursPerDay: number, costPerKwh: number) {
  const dailyKwh = (watts * hoursPerDay) / 1000;
  const dailyCost = dailyKwh * costPerKwh;
  return { dailyKwh, dailyCost, monthlyCost: dailyCost * 30, yearlyCost: dailyCost * 365 };
}