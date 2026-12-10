import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const LINE_NUMBERS_DEFINITION: ToolDefinition = {
  "id": "line-numbers",
  "name": "Line Numbers",
  "shortDescription": "Text Line Numbers Add or remove line numbers",
  "description": "Text Line Numbers Add or remove line numbers",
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
  "operationId": "line-numbers",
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
    "numbers",
    "line numbers",
    "text"
  ],
  "sampleInput": "Fluxen — Suite universal de herramientas digitales 100% local en tu navegador."
};

export const LINE_NUMBERS_MANIFEST: FeatureManifest = {
  id: 'line-numbers',
  title: "Line Numbers",
  shortDescription: "Text Line Numbers Add or remove line numbers",
  category: 'text',
  experienceKind: 'transformer',
  route: 'tool/line-numbers',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./line-numbers.component').then((m) => m.LineNumbersComponent),
};

export const LINE_NUMBERS_FEATURE: FeatureEntry = {
  definition: LINE_NUMBERS_DEFINITION,
  manifest: LINE_NUMBERS_MANIFEST,
};
