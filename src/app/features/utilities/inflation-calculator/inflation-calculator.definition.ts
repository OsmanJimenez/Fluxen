import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const INFLATION_CALCULATOR_DEFINITION: ToolDefinition = {
  "id": "inflation-calculator",
  "name": "Inflation Calculator",
  "shortDescription": "Inflation Calculator Future cost and purchasing power over time",
  "description": "Inflation Calculator Future cost and purchasing power over time",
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
  "operationId": "inflation-calculator",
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
    "inflation",
    "calculator",
    "inflation calculator",
    "utilities"
  ]
};

export const INFLATION_CALCULATOR_MANIFEST: FeatureManifest = {
  id: 'inflation-calculator',
  title: "Inflation Calculator",
  shortDescription: "Inflation Calculator Future cost and purchasing power over time",
  category: 'utilities',
  experienceKind: 'calculator',
  route: 'tool/inflation-calculator',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./inflation-calculator.component').then((m) => m.InflationCalculatorComponent),
};

export const INFLATION_CALCULATOR_FEATURE: FeatureEntry = {
  definition: INFLATION_CALCULATOR_DEFINITION,
  manifest: INFLATION_CALCULATOR_MANIFEST,
};
