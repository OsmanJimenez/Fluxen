import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const EXTRACT_MENTIONS_DEFINITION: ToolDefinition = {
  "id": "extract-mentions",
  "name": "Extract Mentions",
  "shortDescription": "Text Extract Mentions Collect @mentions from posts",
  "description": "Text Extract Mentions Collect @mentions from posts",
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
  "operationId": "extract-mentions",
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
    "extract",
    "mentions",
    "extract mentions",
    "text"
  ],
  "sampleInput": "Fluxen — Suite universal de herramientas digitales 100% local en tu navegador."
};

export const EXTRACT_MENTIONS_MANIFEST: FeatureManifest = {
  id: 'extract-mentions',
  title: "Extract Mentions",
  shortDescription: "Text Extract Mentions Collect @mentions from posts",
  category: 'text',
  experienceKind: 'transformer',
  route: 'tool/extract-mentions',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./extract-mentions.component').then((m) => m.ExtractMentionsComponent),
};

export const EXTRACT_MENTIONS_FEATURE: FeatureEntry = {
  definition: EXTRACT_MENTIONS_DEFINITION,
  manifest: EXTRACT_MENTIONS_MANIFEST,
};
