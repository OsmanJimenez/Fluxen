export interface CpmInput {
  readonly adSpend: number;
  readonly impressions: number;
  readonly targetImpressions: number;
}

export interface CpmResult {
  readonly cpm: number;
  readonly costPerImpression: number;
  readonly projectedBudget: number;
  readonly metrics: readonly { label: string; value: string; highlight?: boolean }[];
}

export function calculateCpm(input: CpmInput): CpmResult {
  const spend = Math.max(0, Number(input.adSpend) || 0);
  const impressions = Math.max(0, Number(input.impressions) || 0);
  const target = Math.max(0, Number(input.targetImpressions) || 0);

  if (impressions <= 0) {
    throw new Error('Las impresiones deben ser mayores que cero.');
  }

  const cpm = Math.round(((spend / impressions) * 1000) * 100) / 100;
  const costPerImpression = Math.round((spend / impressions) * 100000) / 100000;
  const projectedBudget = Math.round(((target / 1000) * cpm) * 100) / 100;

  return {
    cpm,
    costPerImpression,
    projectedBudget,
    metrics: [
      { label: 'CPM (costo / 1 000 imp.)', value: `$${cpm.toFixed(2)}`, highlight: true },
      { label: 'Costo por impresión', value: `$${costPerImpression.toFixed(5)}` },
      { label: 'Presupuesto para objetivo', value: `$${projectedBudget.toLocaleString('es-ES', { minimumFractionDigits: 2 })}` },
    ],
  };
}
