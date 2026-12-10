export interface TdeeResult { bmr: number; maintain: number; lose: number; gain: number; }
export function computeTdee(sex: 'male' | 'female', age: number, weightKg: number, heightCm: number, activity: number): TdeeResult {
  const bmr = 10 * weightKg + 6.25 * heightCm - 5 * age + (sex === 'male' ? 5 : -161);
  const maintain = bmr * activity;
  return { bmr, maintain, lose: Math.max(1200, maintain - 500), gain: maintain + 300 };
}