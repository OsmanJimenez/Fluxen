import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const COMPOUND_INTEREST_DEFINITION: ToolDefinition = {
  "id": "compound-interest",
  "name": "Interés compuesto",
  "shortDescription": "Calcula el crecimiento de una inversión con aportes periódicos y capitalización.",
  "description": "Calcula el crecimiento de una inversión con aportes periódicos y capitalización.",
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
  "operationId": "compound-interest",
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
    "compound",
    "interest",
    "compound interest",
    "utilities"
  ]
};

export const COMPOUND_INTEREST_MANIFEST: FeatureManifest = {
  id: 'compound-interest',
  title: "Interés compuesto",
  shortDescription: "Calcula el crecimiento de una inversión con aportes periódicos y capitalización.",
  category: 'utilities',
  experienceKind: 'calculator',
  route: 'tool/compound-interest',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./compound-interest.component').then((m) => m.CompoundInterestComponent),
};

export const COMPOUND_INTEREST_FEATURE: FeatureEntry = {
  definition: COMPOUND_INTEREST_DEFINITION,
  manifest: COMPOUND_INTEREST_MANIFEST,
};
