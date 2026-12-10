export interface BreakEvenInput {
  readonly fixedCosts: number;
  readonly pricePerUnit: number;
  readonly variableCost: number;
  readonly targetProfit: number;
}

export interface BreakEvenMetric {
  readonly label: string;
  readonly value: string;
  readonly highlight?: boolean;
}

export interface BreakEvenResult {
  readonly contributionMargin: number;
  readonly contributionRatioPercent: number;
  readonly breakEvenUnits: number;
  readonly breakEvenRevenue: number;
  readonly targetProfitUnits: number;
  readonly metrics: readonly BreakEvenMetric[];
}

export function calculateBreakEven(input: BreakEvenInput): BreakEvenResult {
  const fixed = Math.max(0, Number(input.fixedCosts) || 0);
  const price = Math.max(0, Number(input.pricePerUnit) || 0);
  const variable = Math.max(0, Number(input.variableCost) || 0);
  const target = Math.max(0, Number(input.targetProfit) || 0);

  const contributionMargin = price - variable;
  if (contributionMargin <= 0) {
    throw new Error('El precio de venta unitario debe ser mayor al costo variable unitario para alcanzar el punto de equilibrio.');
  }

  const breakEvenUnits = Math.ceil(fixed / contributionMargin);
  const breakEvenRevenue = Math.round((fixed / contributionMargin) * price * 100) / 100;
  const contributionRatioPercent = Math.round((contributionMargin / price) * 10000) / 100;
  const targetProfitUnits = Math.ceil((fixed + target) / contributionMargin);

  return {
    contributionMargin: Math.round(contributionMargin * 100) / 100,
    contributionRatioPercent,
    breakEvenUnits,
    breakEvenRevenue,
    targetProfitUnits,
    metrics: [
      { label: 'Unidades de equilibrio', value: `${breakEvenUnits.toLocaleString('es-ES')} uds`, highlight: true },
      { label: 'Ingresos de equilibrio', value: `$${breakEvenRevenue.toLocaleString('es-ES', { minimumFractionDigits: 2 })}`, highlight: true },
      { label: 'Margen de contribución', value: `$${contributionMargin.toFixed(2)} / ud (${contributionRatioPercent}%)` },
      { label: 'Unidades para utilidad objetivo', value: `${targetProfitUnits.toLocaleString('es-ES')} uds` },
    ],
  };
}
