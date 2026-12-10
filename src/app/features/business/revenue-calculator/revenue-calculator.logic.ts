export interface RevenueInput {
  readonly unitsPerMonth: number;
  readonly pricePerUnit: number;
  readonly monthlyGrowthPercent: number;
  readonly months: number;
}

export interface RevenueResult {
  readonly currentMonthlyRevenue: number;
  readonly finalMonthRevenue: number;
  readonly cumulativeRevenue: number;
  readonly annualizedRunRate: number;
  readonly metrics: readonly { label: string; value: string; highlight?: boolean }[];
}

export function calculateRevenueProjection(input: RevenueInput): RevenueResult {
  const units = Math.max(0, Number(input.unitsPerMonth) || 0);
  const price = Math.max(0, Number(input.pricePerUnit) || 0);
  const growth = (Number(input.monthlyGrowthPercent) || 0) / 100;
  const months = Math.max(1, Math.min(60, Math.round(Number(input.months) || 1)));

  const currentMonthlyRevenue = Math.round(units * price * 100) / 100;
  let cumulative = 0;
  let monthRev = currentMonthlyRevenue;

  for (let m = 0; m < months; m++) {
    monthRev = currentMonthlyRevenue * Math.pow(1 + growth, m);
    cumulative += monthRev;
  }

  const finalMonthRevenue = Math.round(monthRev * 100) / 100;
  const cumulativeRevenue = Math.round(cumulative * 100) / 100;
  const annualizedRunRate = Math.round(finalMonthRevenue * 12 * 100) / 100;

  return {
    currentMonthlyRevenue,
    finalMonthRevenue,
    cumulativeRevenue,
    annualizedRunRate,
    metrics: [
      { label: 'Ingreso mensual inicial (MRR)', value: `$${currentMonthlyRevenue.toLocaleString('es-ES', { minimumFractionDigits: 2 })}`, highlight: true },
      { label: `Ingreso mes ${months}`, value: `$${finalMonthRevenue.toLocaleString('es-ES', { minimumFractionDigits: 2 })}`, highlight: true },
      { label: `Acumulado (${months} meses)`, value: `$${cumulativeRevenue.toLocaleString('es-ES', { minimumFractionDigits: 2 })}` },
      { label: 'Run-Rate anualizado final (ARR)', value: `$${annualizedRunRate.toLocaleString('es-ES', { minimumFractionDigits: 2 })}` },
    ],
  };
}
