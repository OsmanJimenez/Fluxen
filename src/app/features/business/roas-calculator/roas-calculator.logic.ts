export interface RoasInput {
  readonly adRevenue: number;
  readonly adSpend: number;
  readonly grossMarginPercent: number;
}

export interface RoasResult {
  readonly roas: number;
  readonly roasPercent: number;
  readonly breakEvenRoas: number;
  readonly netProfitAfterAds: number;
  readonly metrics: readonly { label: string; value: string; highlight?: boolean }[];
}

export function calculateRoas(input: RoasInput): RoasResult {
  const rev = Math.max(0, Number(input.adRevenue) || 0);
  const spend = Math.max(0, Number(input.adSpend) || 0);
  const margin = Math.max(0, Math.min(100, Number(input.grossMarginPercent) || 0));

  if (spend <= 0) {
    throw new Error('El gasto publicitario debe ser mayor que cero.');
  }

  const roas = Math.round((rev / spend) * 100) / 100;
  const roasPercent = Math.round((rev / spend) * 10000) / 100;
  const breakEvenRoas = margin > 0 ? Math.round((100 / margin) * 100) / 100 : 0;
  const netProfitAfterAds = Math.round((rev * (margin / 100) - spend) * 100) / 100;

  return {
    roas,
    roasPercent,
    breakEvenRoas,
    netProfitAfterAds,
    metrics: [
      { label: 'ROAS (multiplicador)', value: `${roas.toFixed(2)}× (${roasPercent}%)`, highlight: true },
      { label: 'ROAS de equilibrio', value: breakEvenRoas > 0 ? `${breakEvenRoas.toFixed(2)}×` : 'N/A' },
      { label: 'Utilidad neta tras pauta', value: `$${netProfitAfterAds.toLocaleString('es-ES', { minimumFractionDigits: 2 })}`, highlight: true },
    ],
  };
}
