export const LATEX_BLOCKED_REASON =
  'La compilación real de LaTeX a PDF requiere un motor TeX Live WebAssembly (~150+ MB) no empaquetado en esta distribución estática de Fluxen.';

export function getLatexCapabilityStatus(): { available: false; reason: string } {
  return { available: false, reason: LATEX_BLOCKED_REASON };
}
