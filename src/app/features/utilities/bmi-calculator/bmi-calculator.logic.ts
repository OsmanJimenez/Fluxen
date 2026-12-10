export interface BmiResult { bmi: number; category: string; healthyMinKg: number; healthyMaxKg: number; }
export function computeBmi(weightKg: number, heightCm: number): BmiResult {
  const m = heightCm / 100;
  if (m <= 0 || weightKg <= 0) return { bmi: 0, category: 'Inválido', healthyMinKg: 0, healthyMaxKg: 0 };
  const bmi = weightKg / (m * m);
  let category = 'Peso normal';
  if (bmi < 18.5) category = 'Bajo peso';
  else if (bmi < 25) category = 'Peso normal';
  else if (bmi < 30) category = 'Sobrepeso';
  else category = 'Obesidad';
  return { bmi, category, healthyMinKg: 18.5 * m * m, healthyMaxKg: 24.9 * m * m };
}