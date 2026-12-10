export interface MarkupInput {
  readonly cost: number;
  readonly markupPercent: number;
}

export interface MarkupResult {
  readonly sellingPrice: number;
  readonly grossProfit: number;
  readonly grossMarginPercent: number;
  readonly metrics: readonly { label: string; value: string; highlight?: boolean }[];
}

export function calculateMarkup(input: MarkupInput): MarkupResult {
  const cost = Math.max(0, Number(input.cost) || 0);
  const markup = Math.max(0, Number(input.markupPercent) || 0);

  if (cost <= 0) {
    throw new Error('El costo unitario debe ser mayor que cero.');
  }

  const grossProfit = Math.round(cost * (markup / 100) * 100) / 100;
  const sellingPrice = Math.round((cost + grossProfit) * 100) / 100;
  const grossMarginPercent = sellingPrice > 0 ? Math.round((grossProfit / sellingPrice) * 10000) / 100 : 0;

  return {
    sellingPrice,
    grossProfit,
    grossMarginPercent,
    metrics: [
      { label: 'Precio de venta', value: `$${sellingPrice.toLocaleString('es-ES', { minimumFractionDigits: 2 })}`, highlight: true },
      { label: 'Ganancia bruta', value: `$${grossProfit.toLocaleString('es-ES', { minimumFractionDigits: 2 })}` },
      { label: 'Margen bruto equivalente', value: `${grossMarginPercent}%` },
    ],
  };
}
