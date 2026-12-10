import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const AVERAGE_CALCULATOR_DEFINITION: ToolDefinition = {
  "id": "average-calculator",
  "name": "Average Calculator",
  "shortDescription": "Average Calculator Mean, sum and count of a list of numbers",
  "description": "Average Calculator Mean, sum and count of a list of numbers",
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
  "operationId": "average-calculator",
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
    "average",
    "calculator",
    "average calculator",
    "utilities"
  ]
};

export const AVERAGE_CALCULATOR_MANIFEST: FeatureManifest = {
  id: 'average-calculator',
  title: "Average Calculator",
  shortDescription: "Average Calculator Mean, sum and count of a list of numbers",
  category: 'utilities',
  experienceKind: 'calculator',
  route: 'tool/average-calculator',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./average-calculator.component').then((m) => m.AverageCalculatorComponent),
};

export const AVERAGE_CALCULATOR_FEATURE: FeatureEntry = {
  definition: AVERAGE_CALCULATOR_DEFINITION,
  manifest: AVERAGE_CALCULATOR_MANIFEST,
};
