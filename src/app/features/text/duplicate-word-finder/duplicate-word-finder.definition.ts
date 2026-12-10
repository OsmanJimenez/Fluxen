import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const DUPLICATE_WORD_FINDER_DEFINITION: ToolDefinition = {
  "id": "duplicate-word-finder",
  "name": "Duplicate Word Finder",
  "shortDescription": "Text Duplicate Word Finder Overused words and accidental doubles like “the the”",
  "description": "Text Duplicate Word Finder Overused words and accidental doubles like “the the”",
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
  "operationId": "duplicate-word-finder",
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
    "duplicate",
    "word",
    "finder",
    "duplicate word finder",
    "text"
  ],
  "sampleInput": "Fluxen — Suite universal de herramientas digitales 100% local en tu navegador."
};

export const DUPLICATE_WORD_FINDER_MANIFEST: FeatureManifest = {
  id: 'duplicate-word-finder',
  title: "Duplicate Word Finder",
  shortDescription: "Text Duplicate Word Finder Overused words and accidental doubles like “the the”",
  category: 'text',
  experienceKind: 'transformer',
  route: 'tool/duplicate-word-finder',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./duplicate-word-finder.component').then((m) => m.DuplicateWordFinderComponent),
};

export const DUPLICATE_WORD_FINDER_FEATURE: FeatureEntry = {
  definition: DUPLICATE_WORD_FINDER_DEFINITION,
  manifest: DUPLICATE_WORD_FINDER_MANIFEST,
};
