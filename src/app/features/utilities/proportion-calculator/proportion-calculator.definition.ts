import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const PROPORTION_CALCULATOR_DEFINITION: ToolDefinition = {
  "id": "proportion-calculator",
  "name": "Proporciones Calculadora",
  "shortDescription": "Proporciones Calculadora: calcula, convierte o genera resultados al instante con vista previa y exportación directa.",
  "description": "Proporciones Calculadora: calcula, convierte o genera resultados al instante con vista previa y exportación directa.",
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
  "operationId": "proportion-calculator",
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
    "proportion",
    "calculator",
    "proportion calculator",
    "utilities"
  ]
};

export const PROPORTION_CALCULATOR_MANIFEST: FeatureManifest = {
  id: 'proportion-calculator',
  title: "Proporciones Calculadora",
  shortDescription: "Proporciones Calculadora: calcula, convierte o genera resultados al instante con vista previa y exportación directa.",
  category: 'utilities',
  experienceKind: 'calculator',
  route: 'tool/proportion-calculator',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./proportion-calculator.component').then((m) => m.ProportionCalculatorComponent),
};

export const PROPORTION_CALCULATOR_FEATURE: FeatureEntry = {
  definition: PROPORTION_CALCULATOR_DEFINITION,
  manifest: PROPORTION_CALCULATOR_MANIFEST,
};
