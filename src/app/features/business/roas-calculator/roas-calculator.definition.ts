import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const ROAS_CALCULATOR_DEFINITION: ToolDefinition = {
  "id": "roas-calculator",
  "name": "ROAS Calculator",
  "shortDescription": "ROAS Calculator Return on ad spend",
  "description": "ROAS Calculator Return on ad spend",
  "category": "business",
  "icon": "fx-business",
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
  "operationId": "roas-calculator",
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
    "roas",
    "calculator",
    "roas calculator",
    "business"
  ]
};

export const ROAS_CALCULATOR_MANIFEST: FeatureManifest = {
  id: 'roas-calculator',
  title: "ROAS Calculator",
  shortDescription: "ROAS Calculator Return on ad spend",
  category: 'business',
  experienceKind: 'calculator',
  route: 'tool/roas-calculator',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./roas-calculator.component').then((m) => m.RoasCalculatorComponent),
};

export const ROAS_CALCULATOR_FEATURE: FeatureEntry = {
  definition: ROAS_CALCULATOR_DEFINITION,
  manifest: ROAS_CALCULATOR_MANIFEST,
};
