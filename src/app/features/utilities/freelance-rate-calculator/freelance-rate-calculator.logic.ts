export function computeFreelanceRate(netAnnual: number, expenses: number, taxPct: number, hoursPerWeek: number, weeks: number) {
  const grossAnnual = (netAnnual + expenses) / Math.max(0.05, 1 - taxPct / 100);
  const totalHours = Math.max(1, hoursPerWeek * weeks);
  const hourlyRate = grossAnnual / totalHours;
  return { grossAnnual, totalHours, hourlyRate, dayRate: hourlyRate * 8 };
}