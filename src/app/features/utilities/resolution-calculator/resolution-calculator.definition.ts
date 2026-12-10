import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const RESOLUTION_CALCULATOR_DEFINITION: ToolDefinition = {
  "id": "resolution-calculator",
  "name": "Resolución y PPI Calculadora",
  "shortDescription": "Resolución y PPI Calculadora: calcula, convierte o genera resultados al instante con vista previa y exportación directa.",
  "description": "Resolución y PPI Calculadora: calcula, convierte o genera resultados al instante con vista previa y exportación directa.",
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
  "operationId": "resolution-calculator",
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
    "resolution",
    "calculator",
    "resolution calculator",
    "utilities"
  ]
};

export const RESOLUTION_CALCULATOR_MANIFEST: FeatureManifest = {
  id: 'resolution-calculator',
  title: "Resolución y PPI Calculadora",
  shortDescription: "Resolución y PPI Calculadora: calcula, convierte o genera resultados al instante con vista previa y exportación directa.",
  category: 'utilities',
  experienceKind: 'calculator',
  route: 'tool/resolution-calculator',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./resolution-calculator.component').then((m) => m.ResolutionCalculatorComponent),
};

export const RESOLUTION_CALCULATOR_FEATURE: FeatureEntry = {
  definition: RESOLUTION_CALCULATOR_DEFINITION,
  manifest: RESOLUTION_CALCULATOR_MANIFEST,
};
