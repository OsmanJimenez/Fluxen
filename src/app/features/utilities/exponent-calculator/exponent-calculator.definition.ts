import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const EXPONENT_CALCULATOR_DEFINITION: ToolDefinition = {
  "id": "exponent-calculator",
  "name": "Exponentes & Raíz Calculadora",
  "shortDescription": "Exponentes & Raíz Calculadora: calcula, convierte o genera resultados al instante con vista previa y exportación directa.",
  "description": "Exponentes & Raíz Calculadora: calcula, convierte o genera resultados al instante con vista previa y exportación directa.",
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
  "operationId": "exponent-calculator",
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
    "exponent",
    "calculator",
    "exponent & root calculator",
    "utilities"
  ]
};

export const EXPONENT_CALCULATOR_MANIFEST: FeatureManifest = {
  id: 'exponent-calculator',
  title: "Exponentes & Raíz Calculadora",
  shortDescription: "Exponentes & Raíz Calculadora: calcula, convierte o genera resultados al instante con vista previa y exportación directa.",
  category: 'utilities',
  experienceKind: 'calculator',
  route: 'tool/exponent-calculator',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./exponent-calculator.component').then((m) => m.ExponentCalculatorComponent),
};

export const EXPONENT_CALCULATOR_FEATURE: FeatureEntry = {
  definition: EXPONENT_CALCULATOR_DEFINITION,
  manifest: EXPONENT_CALCULATOR_MANIFEST,
};
