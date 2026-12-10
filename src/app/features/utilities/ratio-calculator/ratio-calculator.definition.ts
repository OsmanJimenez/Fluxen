import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const RATIO_CALCULATOR_DEFINITION: ToolDefinition = {
  "id": "ratio-calculator",
  "name": "Ratio Calculator",
  "shortDescription": "Ratio Calculator Simplify ratios and solve a : b = c : x",
  "description": "Ratio Calculator Simplify ratios and solve a : b = c : x",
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
  title: "Ratio Calculator",
  shortDescription: "Ratio Calculator Simplify ratios and solve a : b = c : x",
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
