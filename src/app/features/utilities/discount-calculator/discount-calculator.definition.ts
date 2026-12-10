import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const DISCOUNT_CALCULATOR_DEFINITION: ToolDefinition = {
  "id": "discount-calculator",
  "name": "Discount Calculator",
  "shortDescription": "Discount Calculator Sale price, savings and stacked discounts",
  "description": "Discount Calculator Sale price, savings and stacked discounts",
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
  "operationId": "discount-calculator",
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
    "discount",
    "calculator",
    "discount calculator",
    "utilities"
  ]
};

export const DISCOUNT_CALCULATOR_MANIFEST: FeatureManifest = {
  id: 'discount-calculator',
  title: "Discount Calculator",
  shortDescription: "Discount Calculator Sale price, savings and stacked discounts",
  category: 'utilities',
  experienceKind: 'calculator',
  route: 'tool/discount-calculator',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./discount-calculator.component').then((m) => m.DiscountCalculatorComponent),
};

export const DISCOUNT_CALCULATOR_FEATURE: FeatureEntry = {
  definition: DISCOUNT_CALCULATOR_DEFINITION,
  manifest: DISCOUNT_CALCULATOR_MANIFEST,
};
