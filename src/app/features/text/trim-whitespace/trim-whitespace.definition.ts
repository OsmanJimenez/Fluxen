import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const TRIM_WHITESPACE_DEFINITION: ToolDefinition = {
  "id": "trim-whitespace",
  "name": "Trim Whitespace",
  "shortDescription": "Text Trim Whitespace Remove spaces at the start and end of every line",
  "description": "Text Trim Whitespace Remove spaces at the start and end of every line",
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
  "operationId": "trim-whitespace",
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
    "trim",
    "whitespace",
    "trim whitespace",
    "text"
  ],
  "sampleInput": "Fluxen — Suite universal de herramientas digitales 100% local en tu navegador."
};

export const TRIM_WHITESPACE_MANIFEST: FeatureManifest = {
  id: 'trim-whitespace',
  title: "Trim Whitespace",
  shortDescription: "Text Trim Whitespace Remove spaces at the start and end of every line",
  category: 'text',
  experienceKind: 'transformer',
  route: 'tool/trim-whitespace',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./trim-whitespace.component').then((m) => m.TrimWhitespaceComponent),
};

export const TRIM_WHITESPACE_FEATURE: FeatureEntry = {
  definition: TRIM_WHITESPACE_DEFINITION,
  manifest: TRIM_WHITESPACE_MANIFEST,
};
