import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const SENTENCE_CASE_DEFINITION: ToolDefinition = {
  "id": "sentence-case",
  "name": "Sentence case",
  "shortDescription": "Sentence case: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
  "description": "Sentence case: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
  "category": "developer",
  "icon": "fx-dev",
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
  "operationId": "sentence-case",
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
    "case",
    "sentence case",
    "developer"
  ],
  "sampleInput": "Fluxen — Suite universal de herramientas digitales 100% local en tu navegador."
};

export const SENTENCE_CASE_MANIFEST: FeatureManifest = {
  id: 'sentence-case',
  title: "Sentence case",
  shortDescription: "Sentence case: herramienta técnica para desarrollo y depuración con vista previa y exportación directa.",
  category: 'developer',
  experienceKind: 'transformer',
  route: 'tool/sentence-case',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./sentence-case.component').then((m) => m.SentenceCaseComponent),
};

export const SENTENCE_CASE_FEATURE: FeatureEntry = {
  definition: SENTENCE_CASE_DEFINITION,
  manifest: SENTENCE_CASE_MANIFEST,
};
