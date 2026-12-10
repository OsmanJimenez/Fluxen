import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const FACTORIAL_CALCULATOR_DEFINITION: ToolDefinition = {
  "id": "factorial-calculator",
  "name": "Factorial Calculadora",
  "shortDescription": "Factorial Calculadora: calcula, convierte o genera resultados al instante con vista previa y exportación directa.",
  "description": "Factorial Calculadora: calcula, convierte o genera resultados al instante con vista previa y exportación directa.",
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
  "operationId": "factorial-calculator",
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
    "factorial",
    "calculator",
    "factorial calculator",
    "utilities"
  ]
};

export const FACTORIAL_CALCULATOR_MANIFEST: FeatureManifest = {
  id: 'factorial-calculator',
  title: "Factorial Calculadora",
  shortDescription: "Factorial Calculadora: calcula, convierte o genera resultados al instante con vista previa y exportación directa.",
  category: 'utilities',
  experienceKind: 'calculator',
  route: 'tool/factorial-calculator',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./factorial-calculator.component').then((m) => m.FactorialCalculatorComponent),
};

export const FACTORIAL_CALCULATOR_FEATURE: FeatureEntry = {
  definition: FACTORIAL_CALCULATOR_DEFINITION,
  manifest: FACTORIAL_CALCULATOR_MANIFEST,
};
