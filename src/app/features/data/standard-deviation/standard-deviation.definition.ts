import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const STANDARD_DEVIATION_DEFINITION: ToolDefinition = {
  "id": "standard-deviation",
  "name": "Standard Deviation Calculator",
  "shortDescription": "Standard Deviation Calculator Sample and population standard deviation and variance",
  "description": "Standard Deviation Calculator Sample and population standard deviation and variance",
  "category": "data",
  "icon": "fx-data",
  "archetype": "calculator",
  "inputFormats": [
    "text"
  ],
  "acceptAttribute": ".csv,.tsv,.json,.txt",
  "outputFormats": [
    "text"
  ],
  "minFiles": 0,
  "maxFiles": 1,
  "engineId": "calculator",
  "operationId": "standard-deviation",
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
    "standard",
    "deviation",
    "standard deviation calculator",
    "data"
  ]
};

export const STANDARD_DEVIATION_MANIFEST: FeatureManifest = {
  id: 'standard-deviation',
  title: "Standard Deviation Calculator",
  shortDescription: "Standard Deviation Calculator Sample and population standard deviation and variance",
  category: 'data',
  experienceKind: 'calculator',
  route: 'tool/standard-deviation',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./standard-deviation.component').then((m) => m.StandardDeviationComponent),
};

export const STANDARD_DEVIATION_FEATURE: FeatureEntry = {
  definition: STANDARD_DEVIATION_DEFINITION,
  manifest: STANDARD_DEVIATION_MANIFEST,
};
