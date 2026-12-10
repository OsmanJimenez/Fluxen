import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const SENTENCE_COUNTER_DEFINITION: ToolDefinition = {
  "id": "sentence-counter",
  "name": "Oraciones Contador",
  "shortDescription": "Oraciones Contador: analiza, limpia y transforma texto con vista previa y exportación directa.",
  "description": "Oraciones Contador: analiza, limpia y transforma texto con vista previa y exportación directa.",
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
  "operationId": "sentence-counter",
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
    "sentence",
    "counter",
    "sentence counter",
    "text"
  ],
  "sampleInput": "Fluxen — Suite universal de herramientas digitales 100% local en tu navegador."
};

export const SENTENCE_COUNTER_MANIFEST: FeatureManifest = {
  id: 'sentence-counter',
  title: "Oraciones Contador",
  shortDescription: "Oraciones Contador: analiza, limpia y transforma texto con vista previa y exportación directa.",
  category: 'text',
  experienceKind: 'transformer',
  route: 'tool/sentence-counter',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./sentence-counter.component').then((m) => m.SentenceCounterComponent),
};

export const SENTENCE_COUNTER_FEATURE: FeatureEntry = {
  definition: SENTENCE_COUNTER_DEFINITION,
  manifest: SENTENCE_COUNTER_MANIFEST,
};
