import { FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const PERCENTAGE_CALCULATOR_MANIFEST: FeatureManifest = {
  id: 'percentage-calculator',
  title: 'Calculadora de porcentajes',
  shortDescription: 'Calcula X% de Y, qué porcentaje representa X de Y y la variación porcentual con fórmulas explícitas.',
  category: 'utilities',
  experienceKind: 'calculator',
  route: 'tool/percentage-calculator',
  capabilities: { preview: true, batch: false, pipeline: false, offline: true },
  loadComponent: () =>
    import('./percentage-calculator.component').then((m) => m.PercentageCalculatorComponent),
};
