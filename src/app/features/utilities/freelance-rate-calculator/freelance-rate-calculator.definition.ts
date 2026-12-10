import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const FREELANCE_RATE_CALCULATOR_DEFINITION: ToolDefinition = {
  "id": "freelance-rate-calculator",
  "name": "Tarifa freelance Calculadora",
  "shortDescription": "Tarifa freelance Calculadora: calcula, convierte o genera resultados al instante con vista previa y exportación directa.",
  "description": "Tarifa freelance Calculadora: calcula, convierte o genera resultados al instante con vista previa y exportación directa.",
  "category": "utilities",
  "icon": "fx-calculator",
  "archetype": "calculator",
  "inputFormats": [
    "text"
  ],
  "acceptAttribute": "*/*",
  "outputFormats": [
    "text"
  ],
  "minFiles": 0,
  "maxFiles": 1,
  "engineId": "calculator",
  "operationId": "freelance-rate-calculator",
  "operationType": "calculate",
  "fidelity": "lossless",
  "limitations": [
    "Procesamiento 100 % local en tu dispositivo."
  ],
  "requiredCapabilities": [],
  "offlineCapable": true,
  "requiresExternalNetwork": false,
  "supportsBatch": false,
  "supportsCancel": true,
  "supportsRealProgress": false,
  "supportsPreview": true,
  "supportsPipeline": false,
  "availability": "available",
  "parameters": [],
  "keywords": [
    "freelance",
    "rate",
    "calculator",
    "freelance rate calculator",
    "utilities"
  ]
};

export const FREELANCE_RATE_CALCULATOR_MANIFEST: FeatureManifest = {
  id: 'freelance-rate-calculator',
  title: "Tarifa freelance Calculadora",
  shortDescription: "Tarifa freelance Calculadora: calcula, convierte o genera resultados al instante con vista previa y exportación directa.",
  category: 'utilities',
  experienceKind: 'calculator',
  route: 'tool/freelance-rate-calculator',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./freelance-rate-calculator.component').then((m) => m.FreelanceRateCalculatorComponent),
};

export const FREELANCE_RATE_CALCULATOR_FEATURE: FeatureEntry = {
  definition: FREELANCE_RATE_CALCULATOR_DEFINITION,
  manifest: FREELANCE_RATE_CALCULATOR_MANIFEST,
};
