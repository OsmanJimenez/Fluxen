import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const LINE_COUNTER_DEFINITION: ToolDefinition = {
  "id": "line-counter",
  "name": "Line Counter",
  "shortDescription": "Text Line Counter Lines, blank lines and the longest line",
  "description": "Text Line Counter Lines, blank lines and the longest line",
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
  "operationId": "line-counter",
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
    "line",
    "counter",
    "line counter",
    "text"
  ],
  "sampleInput": "Fluxen — Suite universal de herramientas digitales 100% local en tu navegador."
};

export const LINE_COUNTER_MANIFEST: FeatureManifest = {
  id: 'line-counter',
  title: "Line Counter",
  shortDescription: "Text Line Counter Lines, blank lines and the longest line",
  category: 'text',
  experienceKind: 'transformer',
  route: 'tool/line-counter',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./line-counter.component').then((m) => m.LineCounterComponent),
};

export const LINE_COUNTER_FEATURE: FeatureEntry = {
  definition: LINE_COUNTER_DEFINITION,
  manifest: LINE_COUNTER_MANIFEST,
};
