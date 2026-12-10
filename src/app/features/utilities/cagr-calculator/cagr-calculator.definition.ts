import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const CAGR_CALCULATOR_DEFINITION: ToolDefinition = {
  "id": "cagr-calculator",
  "name": "CAGR Calculator",
  "shortDescription": "CAGR Calculator Compound annual growth rate between two values",
  "description": "CAGR Calculator Compound annual growth rate between two values",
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
  "operationId": "cagr-calculator",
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
    "cagr",
    "calculator",
    "cagr calculator",
    "utilities"
  ]
};

export const CAGR_CALCULATOR_MANIFEST: FeatureManifest = {
  id: 'cagr-calculator',
  title: "CAGR Calculator",
  shortDescription: "CAGR Calculator Compound annual growth rate between two values",
  category: 'utilities',
  experienceKind: 'calculator',
  route: 'tool/cagr-calculator',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./cagr-calculator.component').then((m) => m.CagrCalculatorComponent),
};

export const CAGR_CALCULATOR_FEATURE: FeatureEntry = {
  definition: CAGR_CALCULATOR_DEFINITION,
  manifest: CAGR_CALCULATOR_MANIFEST,
};
