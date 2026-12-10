import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const WEIGHTED_AVERAGE_DEFINITION: ToolDefinition = {
  "id": "weighted-average",
  "name": "Weighted Average",
  "shortDescription": "Weighted Average Average where each value has a weight",
  "description": "Weighted Average Average where each value has a weight",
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
  "operationId": "weighted-average",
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
    "weighted",
    "average",
    "weighted average",
    "utilities"
  ]
};

export const WEIGHTED_AVERAGE_MANIFEST: FeatureManifest = {
  id: 'weighted-average',
  title: "Weighted Average",
  shortDescription: "Weighted Average Average where each value has a weight",
  category: 'utilities',
  experienceKind: 'calculator',
  route: 'tool/weighted-average',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./weighted-average.component').then((m) => m.WeightedAverageComponent),
};

export const WEIGHTED_AVERAGE_FEATURE: FeatureEntry = {
  definition: WEIGHTED_AVERAGE_DEFINITION,
  manifest: WEIGHTED_AVERAGE_MANIFEST,
};
