import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const FUEL_COST_CALCULATOR_DEFINITION: ToolDefinition = {
  "id": "fuel-cost-calculator",
  "name": "Fuel Cost Calculator",
  "shortDescription": "Fuel Cost Calculator Trip fuel cost from distance, economy and price",
  "description": "Fuel Cost Calculator Trip fuel cost from distance, economy and price",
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
  "operationId": "fuel-cost-calculator",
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
    "fuel",
    "cost",
    "calculator",
    "fuel cost calculator",
    "utilities"
  ]
};

export const FUEL_COST_CALCULATOR_MANIFEST: FeatureManifest = {
  id: 'fuel-cost-calculator',
  title: "Fuel Cost Calculator",
  shortDescription: "Fuel Cost Calculator Trip fuel cost from distance, economy and price",
  category: 'utilities',
  experienceKind: 'calculator',
  route: 'tool/fuel-cost-calculator',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./fuel-cost-calculator.component').then((m) => m.FuelCostCalculatorComponent),
};

export const FUEL_COST_CALCULATOR_FEATURE: FeatureEntry = {
  definition: FUEL_COST_CALCULATOR_DEFINITION,
  manifest: FUEL_COST_CALCULATOR_MANIFEST,
};
