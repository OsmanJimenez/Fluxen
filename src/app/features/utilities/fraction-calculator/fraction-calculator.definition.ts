import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const FRACTION_CALCULATOR_DEFINITION: ToolDefinition = {
  "id": "fraction-calculator",
  "name": "Fraction Calculator",
  "shortDescription": "Fraction Calculator Add, subtract, multiply and divide fractions",
  "description": "Fraction Calculator Add, subtract, multiply and divide fractions",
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
  "operationId": "fraction-calculator",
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
    "fraction",
    "calculator",
    "fraction calculator",
    "utilities"
  ]
};

export const FRACTION_CALCULATOR_MANIFEST: FeatureManifest = {
  id: 'fraction-calculator',
  title: "Fraction Calculator",
  shortDescription: "Fraction Calculator Add, subtract, multiply and divide fractions",
  category: 'utilities',
  experienceKind: 'calculator',
  route: 'tool/fraction-calculator',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./fraction-calculator.component').then((m) => m.FractionCalculatorComponent),
};

export const FRACTION_CALCULATOR_FEATURE: FeatureEntry = {
  definition: FRACTION_CALCULATOR_DEFINITION,
  manifest: FRACTION_CALCULATOR_MANIFEST,
};
