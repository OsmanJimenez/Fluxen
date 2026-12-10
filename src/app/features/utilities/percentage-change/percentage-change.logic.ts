export function computePercentageChange(oldVal: number, newVal: number) {
  const diff = newVal - oldVal;
  const pctChange = oldVal !== 0 ? (diff / Math.abs(oldVal)) * 100 : 0;
  const direction = diff > 0 ? 'Aumento' : diff < 0 ? 'Disminución' : 'Sin cambio';
  return { diff, pctChange, direction };
}