function matchField(field: string, val: number, min: number, max: number): boolean {
  for (const part of field.split(',')) {
    const [range, stepStr] = part.split('/');
    const step = stepStr ? Number(stepStr) : 1;
    if (range === '*') { if ((val - min) % step === 0) return true; continue; }
    if (range.includes('-')) {
      const [a, b] = range.split('-').map(Number);
      if (val >= a && val <= b && (val - a) % step === 0) return true;
    } else if (Number(range) === val) return true;
  }
  return false;
}
export function explainCronAndNextRuns(expr: string, count = 5, from = new Date()) {
  const parts = expr.trim().split(/\s+/);
  if (parts.length !== 5) return { summary: 'Expresión inválida (se requieren 5 campos: min hora dom mes dow)', nextRuns: [] as string[] };
  const [minF, hourF, domF, monF, dowF] = parts;
  const nextRuns: string[] = [];
  const cur = new Date(from.getTime()); cur.setSeconds(0, 0); cur.setMinutes(cur.getMinutes() + 1);
  for (let i = 0; i < 60 * 24 * 60 && nextRuns.length < count; i++) {
    if (matchField(minF, cur.getMinutes(), 0, 59) && matchField(hourF, cur.getHours(), 0, 23) && matchField(domF, cur.getDate(), 1, 31) && matchField(monF, cur.getMonth() + 1, 1, 12) && matchField(dowF, cur.getDay(), 0, 6)) {
      nextRuns.push(cur.toISOString().slice(0, 16).replace('T', ' ') + ' UTC');
    }
    cur.setMinutes(cur.getMinutes() + 1);
  }
  return { summary: `Minuto: ${minF} | Hora: ${hourF} | Día/mes: ${domF} | Mes: ${monF} | Día/sem: ${dowF}`, nextRuns };
}