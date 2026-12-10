import { AngleMode, evaluateMathExpression } from '../../../infrastructure/utilities/math-expr';
export function evaluateScientific(expr: string, mode: AngleMode = 'rad', vars: Record<string, number> = {}): { value: number | null; error: string | null } {
  try { return { value: evaluateMathExpression(expr, mode, vars), error: null }; }
  catch (e) { return { value: null, error: e instanceof Error ? e.message : 'Error de evaluación' }; }
}