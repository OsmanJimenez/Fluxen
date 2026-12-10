import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const RANDOM_PICKER_DEFINITION: ToolDefinition = {
  "id": "random-picker",
  "name": "Random Picker",
  "shortDescription": "Random Picker Pick winners or shuffle a list fairly",
  "description": "Random Picker Pick winners or shuffle a list fairly",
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
  "operationId": "random-picker",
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
    "random",
    "picker",
    "random picker",
    "utilities"
  ]
};

export const RANDOM_PICKER_MANIFEST: FeatureManifest = {
  id: 'random-picker',
  title: "Random Picker",
  shortDescription: "Random Picker Pick winners or shuffle a list fairly",
  category: 'utilities',
  experienceKind: 'calculator',
  route: 'tool/random-picker',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./random-picker.component').then((m) => m.RandomPickerComponent),
};

export const RANDOM_PICKER_FEATURE: FeatureEntry = {
  definition: RANDOM_PICKER_DEFINITION,
  manifest: RANDOM_PICKER_MANIFEST,
};
