export interface CtrInput {
  readonly clicks: number;
  readonly impressions: number;
  readonly targetCtrPercent: number;
}

export interface CtrResult {
  readonly ctrPercent: number;
  readonly impressionsPerClick: number;
  readonly clicksForTargetCtr: number;
  readonly metrics: readonly { label: string; value: string; highlight?: boolean }[];
}

export function calculateCtr(input: CtrInput): CtrResult {
  const clicks = Math.max(0, Number(input.clicks) || 0);
  const impressions = Math.max(0, Number(input.impressions) || 0);
  const targetCtr = Math.max(0, Number(input.targetCtrPercent) || 0);

  if (impressions <= 0) {
    throw new Error('Las impresiones deben ser mayores que cero.');
  }

  const ctrPercent = Math.round(((clicks / impressions) * 100) * 100) / 100;
  const impressionsPerClick = clicks > 0 ? Math.round((impressions / clicks) * 10) / 10 : 0;
  const clicksForTargetCtr = Math.round((impressions * (targetCtr / 100)));

  return {
    ctrPercent,
    impressionsPerClick,
    clicksForTargetCtr,
    metrics: [
      { label: 'Click-Through Rate (CTR)', value: `${ctrPercent}%`, highlight: true },
      { label: 'Impresiones por clic', value: clicks > 0 ? `${impressionsPerClick}` : 'N/A' },
      { label: `Clics necesarios para ${targetCtr}% CTR`, value: `${clicksForTargetCtr.toLocaleString('es-ES')}` },
    ],
  };
}
