export interface ProfitMarginInput {
  readonly cost: number;
  readonly price: number;
  readonly units: number;
}

export interface ProfitMarginResult {
  readonly profitPerUnit: number;
  readonly marginPercent: number;
  readonly markupPercent: number;
  readonly totalProfit: number;
  readonly metrics: readonly { label: string; value: string; highlight?: boolean }[];
}

export function calculateProfitMargin(input: ProfitMarginInput): ProfitMarginResult {
  const cost = Math.max(0, Number(input.cost) || 0);
  const price = Math.max(0, Number(input.price) || 0);
  const units = Math.max(0, Number(input.units) || 0);

  if (price <= 0) {
    throw new Error('El precio de venta debe ser mayor que cero.');
  }

  const profitPerUnit = Math.round((price - cost) * 100) / 100;
  const marginPercent = Math.round((profitPerUnit / price) * 10000) / 100;
  const markupPercent = cost > 0 ? Math.round((profitPerUnit / cost) * 10000) / 100 : 0;
  const totalProfit = Math.round(profitPerUnit * units * 100) / 100;

  return {
    profitPerUnit,
    marginPercent,
    markupPercent,
    totalProfit,
    metrics: [
      { label: 'Margen bruto', value: `${marginPercent}%`, highlight: true },
      { label: 'Markup sobre costo', value: `${markupPercent}%` },
      { label: 'Utilidad por unidad', value: `$${profitPerUnit.toFixed(2)}` },
      { label: `Utilidad total (${units} uds)`, value: `$${totalProfit.toLocaleString('es-ES', { minimumFractionDigits: 2 })}`, highlight: true },
    ],
  };
}
