import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const WORD_COUNTER_DEFINITION: ToolDefinition = {
  "id": "word-counter",
  "name": "Contador de palabras",
  "shortDescription": "Cuenta palabras, caracteres, oraciones y tiempo estimado de lectura.",
  "description": "Cuenta palabras, caracteres, oraciones y tiempo estimado de lectura.",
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
  "operationId": "word-counter",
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
    "word",
    "counter",
    "word counter",
    "text"
  ],
  "sampleInput": "Fluxen — Suite universal de herramientas digitales 100% local en tu navegador."
};

export const WORD_COUNTER_MANIFEST: FeatureManifest = {
  id: 'word-counter',
  title: "Contador de palabras",
  shortDescription: "Cuenta palabras, caracteres, oraciones y tiempo estimado de lectura.",
  category: 'text',
  experienceKind: 'transformer',
  route: 'tool/word-counter',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./word-counter.component').then((m) => m.WordCounterComponent),
};

export const WORD_COUNTER_FEATURE: FeatureEntry = {
  definition: WORD_COUNTER_DEFINITION,
  manifest: WORD_COUNTER_MANIFEST,
};
