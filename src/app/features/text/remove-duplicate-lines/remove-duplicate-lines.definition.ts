import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const REMOVE_DUPLICATE_LINES_DEFINITION: ToolDefinition = {
  "id": "remove-duplicate-lines",
  "name": "Remove Duplicate Lines",
  "shortDescription": "Text Remove Duplicate Lines Keep the first of every repeated line",
  "description": "Text Remove Duplicate Lines Keep the first of every repeated line",
  "category": "text",
  "icon": "fx-text",
  "archetype": "text-transform",
  "inputFormats": [
    "text"
  ],
  "acceptAttribute": "*/*",
  "outputFormats": [
    "text"
  ],
  "minFiles": 0,
  "maxFiles": 1,
  "engineId": "dev-text",
  "operationId": "remove-duplicate-lines",
  "operationType": "transform",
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
  "supportsPipeline": true,
  "availability": "available",
  "parameters": [],
  "keywords": [
    "remove",
    "duplicate",
    "lines",
    "remove duplicate lines",
    "text"
  ],
  "sampleInput": "Fluxen — Suite universal de herramientas digitales 100% local en tu navegador."
};

export const REMOVE_DUPLICATE_LINES_MANIFEST: FeatureManifest = {
  id: 'remove-duplicate-lines',
  title: "Remove Duplicate Lines",
  shortDescription: "Text Remove Duplicate Lines Keep the first of every repeated line",
  category: 'text',
  experienceKind: 'transformer',
  route: 'tool/remove-duplicate-lines',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./remove-duplicate-lines.component').then((m) => m.RemoveDuplicateLinesComponent),
};

export const REMOVE_DUPLICATE_LINES_FEATURE: FeatureEntry = {
  definition: REMOVE_DUPLICATE_LINES_DEFINITION,
  manifest: REMOVE_DUPLICATE_LINES_MANIFEST,
};
