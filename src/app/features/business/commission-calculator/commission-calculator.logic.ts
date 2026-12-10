export interface CommissionInput {
  readonly salesAmount: number;
  readonly commissionRate: number;
  readonly baseSalary: number;
  readonly bonus: number;
}

export interface CommissionResult {
  readonly commissionEarned: number;
  readonly totalEarnings: number;
  readonly effectiveRatePercent: number;
  readonly metrics: readonly { label: string; value: string; highlight?: boolean }[];
}

export function calculateCommission(input: CommissionInput): CommissionResult {
  const sales = Math.max(0, Number(input.salesAmount) || 0);
  const rate = Math.max(0, Number(input.commissionRate) || 0);
  const base = Math.max(0, Number(input.baseSalary) || 0);
  const bonus = Math.max(0, Number(input.bonus) || 0);

  const commissionEarned = Math.round(sales * (rate / 100) * 100) / 100;
  const totalEarnings = Math.round((base + commissionEarned + bonus) * 100) / 100;
  const effectiveRatePercent = sales > 0 ? Math.round((totalEarnings / sales) * 10000) / 100 : 0;

  return {
    commissionEarned,
    totalEarnings,
    effectiveRatePercent,
    metrics: [
      { label: 'Comisión ganada', value: `$${commissionEarned.toLocaleString('es-ES', { minimumFractionDigits: 2 })}`, highlight: true },
      { label: 'Compensación total', value: `$${totalEarnings.toLocaleString('es-ES', { minimumFractionDigits: 2 })}`, highlight: true },
      { label: 'Tasa efectiva sobre ventas', value: `${effectiveRatePercent}%` },
    ],
  };
}
