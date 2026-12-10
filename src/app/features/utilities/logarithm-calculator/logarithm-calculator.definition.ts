import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const LOGARITHM_CALCULATOR_DEFINITION: ToolDefinition = {
  "id": "logarithm-calculator",
  "name": "Logaritmos Calculadora",
  "shortDescription": "Logaritmos Calculadora: calcula, convierte o genera resultados al instante con vista previa y exportación directa.",
  "description": "Logaritmos Calculadora: calcula, convierte o genera resultados al instante con vista previa y exportación directa.",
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
  "operationId": "logarithm-calculator",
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
    "logarithm",
    "calculator",
    "logarithm calculator",
    "utilities"
  ]
};

export const LOGARITHM_CALCULATOR_MANIFEST: FeatureManifest = {
  id: 'logarithm-calculator',
  title: "Logaritmos Calculadora",
  shortDescription: "Logaritmos Calculadora: calcula, convierte o genera resultados al instante con vista previa y exportación directa.",
  category: 'utilities',
  experienceKind: 'calculator',
  route: 'tool/logarithm-calculator',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./logarithm-calculator.component').then((m) => m.LogarithmCalculatorComponent),
};

export const LOGARITHM_CALCULATOR_FEATURE: FeatureEntry = {
  definition: LOGARITHM_CALCULATOR_DEFINITION,
  manifest: LOGARITHM_CALCULATOR_MANIFEST,
};
