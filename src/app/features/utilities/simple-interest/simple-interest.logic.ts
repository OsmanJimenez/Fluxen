export function computeSimpleInterest(principal: number, ratePct: number, years: number) {
  const interest = principal * (ratePct / 100) * years;
  return { interest, total: principal + interest };
}