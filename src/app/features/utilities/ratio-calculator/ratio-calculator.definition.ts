import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const RATIO_CALCULATOR_DEFINITION: ToolDefinition = {
  "id": "ratio-calculator",
  "name": "Razones Calculadora",
  "shortDescription": "Razones Calculadora: calcula, convierte o genera resultados al instante con vista previa y exportación directa.",
  "description": "Razones Calculadora: calcula, convierte o genera resultados al instante con vista previa y exportación directa.",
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
  "operationId": "ratio-calculator",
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
    "ratio",
    "calculator",
    "ratio calculator",
    "utilities"
  ]
};

export const RATIO_CALCULATOR_MANIFEST: FeatureManifest = {
  id: 'ratio-calculator',
  title: "Razones Calculadora",
  shortDescription: "Razones Calculadora: calcula, convierte o genera resultados al instante con vista previa y exportación directa.",
  category: 'utilities',
  experienceKind: 'calculator',
  route: 'tool/ratio-calculator',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./ratio-calculator.component').then((m) => m.RatioCalculatorComponent),
};

export const RATIO_CALCULATOR_FEATURE: FeatureEntry = {
  definition: RATIO_CALCULATOR_DEFINITION,
  manifest: RATIO_CALCULATOR_MANIFEST,
};
