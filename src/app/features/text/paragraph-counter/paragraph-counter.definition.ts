import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const PARAGRAPH_COUNTER_DEFINITION: ToolDefinition = {
  "id": "paragraph-counter",
  "name": "Párrafos Contador",
  "shortDescription": "Párrafos Contador: analiza, limpia y transforma texto con vista previa y exportación directa.",
  "description": "Párrafos Contador: analiza, limpia y transforma texto con vista previa y exportación directa.",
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
  "operationId": "paragraph-counter",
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
    "paragraph",
    "counter",
    "paragraph counter",
    "text"
  ],
  "sampleInput": "Fluxen — Suite universal de herramientas digitales 100% local en tu navegador."
};

export const PARAGRAPH_COUNTER_MANIFEST: FeatureManifest = {
  id: 'paragraph-counter',
  title: "Párrafos Contador",
  shortDescription: "Párrafos Contador: analiza, limpia y transforma texto con vista previa y exportación directa.",
  category: 'text',
  experienceKind: 'transformer',
  route: 'tool/paragraph-counter',
  capabilities: {
    preview: true,
    batch: false,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./paragraph-counter.component').then((m) => m.ParagraphCounterComponent),
};

export const PARAGRAPH_COUNTER_FEATURE: FeatureEntry = {
  definition: PARAGRAPH_COUNTER_DEFINITION,
  manifest: PARAGRAPH_COUNTER_MANIFEST,
};
