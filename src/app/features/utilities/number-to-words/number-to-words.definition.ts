import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const NUMBER_TO_WORDS_DEFINITION: ToolDefinition = {
  "id": "number-to-words",
  "name": "Number to Words",
  "shortDescription": "Number to Words Write any number out in English words",
  "description": "Number to Words Write any number out in English words",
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
  "operationId": "number-to-words",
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
    "number",
    "to",
    "words",
    "number to words",
    "utilities"
  ]
};

export const NUMBER_TO_WORDS_MANIFEST: FeatureManifest = {
  id: 'number-to-words',
  title: "Number to Words",
  shortDescription: "Number to Words Write any number out in English words",
  category: 'utilities',
  experienceKind: 'calculator',
  route: 'tool/number-to-words',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./number-to-words.component').then((m) => m.NumberToWordsComponent),
};

export const NUMBER_TO_WORDS_FEATURE: FeatureEntry = {
  definition: NUMBER_TO_WORDS_DEFINITION,
  manifest: NUMBER_TO_WORDS_MANIFEST,
};
