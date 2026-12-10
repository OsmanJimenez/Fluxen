import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const TIP_CALCULATOR_DEFINITION: ToolDefinition = {
  "id": "tip-calculator",
  "name": "Propina Calculadora",
  "shortDescription": "Propina Calculadora: calcula, convierte o genera resultados al instante con vista previa y exportación directa.",
  "description": "Propina Calculadora: calcula, convierte o genera resultados al instante con vista previa y exportación directa.",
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
  "operationId": "tip-calculator",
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
    "tip",
    "calculator",
    "tip calculator",
    "utilities"
  ]
};

export const TIP_CALCULATOR_MANIFEST: FeatureManifest = {
  id: 'tip-calculator',
  title: "Propina Calculadora",
  shortDescription: "Propina Calculadora: calcula, convierte o genera resultados al instante con vista previa y exportación directa.",
  category: 'utilities',
  experienceKind: 'calculator',
  route: 'tool/tip-calculator',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./tip-calculator.component').then((m) => m.TipCalculatorComponent),
};

export const TIP_CALCULATOR_FEATURE: FeatureEntry = {
  definition: TIP_CALCULATOR_DEFINITION,
  manifest: TIP_CALCULATOR_MANIFEST,
};
