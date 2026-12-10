import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const PERCENTAGE_CALCULATOR_DEFINITION: ToolDefinition = {
  "id": "percentage-calculator",
  "name": "Percentage Calculator",
  "shortDescription": "Percentage Calculator Percent of, what percent, change and difference",
  "description": "Percentage Calculator Percent of, what percent, change and difference",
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
  "operationId": "percentage-calculator",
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
    "percentage",
    "calculator",
    "percentage calculator",
    "utilities"
  ]
};

export const PERCENTAGE_CALCULATOR_MANIFEST: FeatureManifest = {
  id: 'percentage-calculator',
  title: "Percentage Calculator",
  shortDescription: "Percentage Calculator Percent of, what percent, change and difference",
  category: 'utilities',
  experienceKind: 'calculator',
  route: 'tool/percentage-calculator',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./percentage-calculator.component').then((m) => m.PercentageCalculatorComponent),
};

export const PERCENTAGE_CALCULATOR_FEATURE: FeatureEntry = {
  definition: PERCENTAGE_CALCULATOR_DEFINITION,
  manifest: PERCENTAGE_CALCULATOR_MANIFEST,
};
