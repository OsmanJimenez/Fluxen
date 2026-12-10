import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const MORTGAGE_CALCULATOR_DEFINITION: ToolDefinition = {
  "id": "mortgage-calculator",
  "name": "Mortgage Calculator",
  "shortDescription": "Mortgage Calculator Monthly payment, total interest and amortization",
  "description": "Mortgage Calculator Monthly payment, total interest and amortization",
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
  "operationId": "mortgage-calculator",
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
    "mortgage",
    "calculator",
    "mortgage calculator",
    "utilities"
  ]
};

export const MORTGAGE_CALCULATOR_MANIFEST: FeatureManifest = {
  id: 'mortgage-calculator',
  title: "Mortgage Calculator",
  shortDescription: "Mortgage Calculator Monthly payment, total interest and amortization",
  category: 'utilities',
  experienceKind: 'calculator',
  route: 'tool/mortgage-calculator',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./mortgage-calculator.component').then((m) => m.MortgageCalculatorComponent),
};

export const MORTGAGE_CALCULATOR_FEATURE: FeatureEntry = {
  definition: MORTGAGE_CALCULATOR_DEFINITION,
  manifest: MORTGAGE_CALCULATOR_MANIFEST,
};
