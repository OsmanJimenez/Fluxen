export function computeSalaryBreakdown(mode: 'hourly' | 'annual', amount: number, hoursPerWeek: number, weeksPerYear: number) {
  const annualHours = Math.max(1, hoursPerWeek * weeksPerYear);
  const annual = mode === 'hourly' ? amount * annualHours : amount;
  const hourly = annual / annualHours;
  return { annual, monthly: annual / 12, biweekly: annual / 26, weekly: annual / weeksPerYear, hourly };
}