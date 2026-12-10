import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const AGE_CALCULATOR_DEFINITION: ToolDefinition = {
  "id": "age-calculator",
  "name": "Age Calculator",
  "shortDescription": "Age Calculator Exact age in years, months and days, and the next birthday",
  "description": "Age Calculator Exact age in years, months and days, and the next birthday",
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
  "operationId": "age-calculator",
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
    "age",
    "calculator",
    "age calculator",
    "utilities"
  ]
};

export const AGE_CALCULATOR_MANIFEST: FeatureManifest = {
  id: 'age-calculator',
  title: "Age Calculator",
  shortDescription: "Age Calculator Exact age in years, months and days, and the next birthday",
  category: 'utilities',
  experienceKind: 'calculator',
  route: 'tool/age-calculator',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./age-calculator.component').then((m) => m.AgeCalculatorComponent),
};

export const AGE_CALCULATOR_FEATURE: FeatureEntry = {
  definition: AGE_CALCULATOR_DEFINITION,
  manifest: AGE_CALCULATOR_MANIFEST,
};
