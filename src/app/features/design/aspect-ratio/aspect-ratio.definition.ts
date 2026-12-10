import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const ASPECT_RATIO_DEFINITION: ToolDefinition = {
  "id": "aspect-ratio",
  "name": "Aspect Ratio Calculator",
  "shortDescription": "Aspect Ratio Calculator Calculate and scale dimensions by ratio",
  "description": "Aspect Ratio Calculator Calculate and scale dimensions by ratio",
  "category": "design",
  "icon": "fx-design",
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
  "operationId": "aspect-ratio",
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
    "aspect",
    "ratio",
    "aspect ratio calculator",
    "design"
  ]
};

export const ASPECT_RATIO_MANIFEST: FeatureManifest = {
  id: 'aspect-ratio',
  title: "Aspect Ratio Calculator",
  shortDescription: "Aspect Ratio Calculator Calculate and scale dimensions by ratio",
  category: 'design',
  experienceKind: 'calculator',
  route: 'tool/aspect-ratio',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: false,
    offline: true,
  },
  loadComponent: () =>
    import('./aspect-ratio.component').then((m) => m.AspectRatioComponent),
};

export const ASPECT_RATIO_FEATURE: FeatureEntry = {
  definition: ASPECT_RATIO_DEFINITION,
  manifest: ASPECT_RATIO_MANIFEST,
};
