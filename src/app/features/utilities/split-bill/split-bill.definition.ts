import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const SPLIT_BILL_DEFINITION: ToolDefinition = {
  "id": "split-bill",
  "name": "Split Bill Calculator",
  "shortDescription": "Split Bill Calculator Split a bill and tip between people",
  "description": "Split Bill Calculator Split a bill and tip between people",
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
  "operationId": "split-bill",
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
    "split",
    "bill",
    "split bill calculator",
    "utilities"
  ]
};

export const SPLIT_BILL_MANIFEST: FeatureManifest = {
  id: 'split-bill',
  title: "Split Bill Calculator",
  shortDescription: "Split Bill Calculator Split a bill and tip between people",
  category: 'utilities',
  experienceKind: 'calculator',
  route: 'tool/split-bill',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./split-bill.component').then((m) => m.SplitBillComponent),
};

export const SPLIT_BILL_FEATURE: FeatureEntry = {
  definition: SPLIT_BILL_DEFINITION,
  manifest: SPLIT_BILL_MANIFEST,
};
