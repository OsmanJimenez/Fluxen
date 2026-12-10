export interface CpcInput {
  readonly adSpend: number;
  readonly clicks: number;
  readonly targetClicks: number;
}

export interface CpcResult {
  readonly cpc: number;
  readonly clicksPer100: number;
  readonly estimatedBudget: number;
  readonly metrics: readonly { label: string; value: string; highlight?: boolean }[];
}

export function calculateCpc(input: CpcInput): CpcResult {
  const spend = Math.max(0, Number(input.adSpend) || 0);
  const clicks = Math.max(0, Number(input.clicks) || 0);
  const target = Math.max(0, Number(input.targetClicks) || 0);

  if (clicks <= 0) {
    throw new Error('La cantidad de clics debe ser mayor que cero.');
  }

  const cpc = Math.round((spend / clicks) * 10000) / 10000;
  const clicksPer100 = cpc > 0 ? Math.round((100 / cpc) * 10) / 10 : 0;
  const estimatedBudget = Math.round(target * cpc * 100) / 100;

  return {
    cpc,
    clicksPer100,
    estimatedBudget,
    metrics: [
      { label: 'Costo por clic (CPC)', value: `$${cpc.toFixed(4)}`, highlight: true },
      { label: 'Clics por cada $100', value: `${clicksPer100}` },
      { label: 'Presupuesto estimado objetivo', value: `$${estimatedBudget.toLocaleString('es-ES', { minimumFractionDigits: 2 })}` },
    ],
  };
}
