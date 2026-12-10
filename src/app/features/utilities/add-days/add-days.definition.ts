import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const ADD_DAYS_DEFINITION: ToolDefinition = {
  "id": "add-days",
  "name": "Add / Subtract Days",
  "shortDescription": "Add / Subtract Days The date N days before or after another",
  "description": "Add / Subtract Days The date N days before or after another",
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
  "operationId": "add-days",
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
    "add",
    "days",
    "add / subtract days",
    "utilities"
  ]
};

export const ADD_DAYS_MANIFEST: FeatureManifest = {
  id: 'add-days',
  title: "Add / Subtract Days",
  shortDescription: "Add / Subtract Days The date N days before or after another",
  category: 'utilities',
  experienceKind: 'calculator',
  route: 'tool/add-days',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./add-days.component').then((m) => m.AddDaysComponent),
};

export const ADD_DAYS_FEATURE: FeatureEntry = {
  definition: ADD_DAYS_DEFINITION,
  manifest: ADD_DAYS_MANIFEST,
};
