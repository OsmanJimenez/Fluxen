export interface ConversionRateInput {
  readonly conversions: number;
  readonly visitors: number;
  readonly projectedVisitors: number;
}

export interface ConversionRateResult {
  readonly ratePercent: number;
  readonly visitorsPerConversion: number;
  readonly projectedConversions: number;
  readonly metrics: readonly { label: string; value: string; highlight?: boolean }[];
}

export function calculateConversionRate(input: ConversionRateInput): ConversionRateResult {
  const conv = Math.max(0, Number(input.conversions) || 0);
  const visitors = Math.max(0, Number(input.visitors) || 0);
  const projected = Math.max(0, Number(input.projectedVisitors) || 0);

  if (visitors <= 0) {
    throw new Error('El número de visitantes debe ser mayor que cero.');
  }

  const ratePercent = Math.round((conv / visitors) * 10000) / 100;
  const visitorsPerConversion = conv > 0 ? Math.round((visitors / conv) * 100) / 100 : 0;
  const projectedConversions = Math.round((projected * (conv / visitors)) * 100) / 100;

  return {
    ratePercent,
    visitorsPerConversion,
    projectedConversions,
    metrics: [
      { label: 'Tasa de conversión (CR)', value: `${ratePercent}%`, highlight: true },
      { label: 'Visitantes por conversión', value: conv > 0 ? `${visitorsPerConversion}` : 'N/A' },
      { label: 'Conversiones proyectadas', value: `${projectedConversions.toLocaleString('es-ES')}` },
    ],
  };
}
