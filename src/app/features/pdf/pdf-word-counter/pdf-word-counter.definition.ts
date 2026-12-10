import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const PDF_WORD_COUNTER_DEFINITION: ToolDefinition = {
  "id": "pdf-word-counter",
  "name": "PDF Word Counter",
  "shortDescription": "PDF PDF Word Counter Words, characters, reading time and per-page counts",
  "description": "PDF PDF Word Counter Words, characters, reading time and per-page counts",
  "category": "pdf",
  "icon": "fx-pdf",
  "archetype": "file-workspace",
  "inputFormats": [
    "pdf"
  ],
  "acceptAttribute": ".pdf,application/pdf",
  "outputFormats": [
    "json"
  ],
  "minFiles": 1,
  "maxFiles": 1,
  "engineId": "pdfjs",
  "operationId": "pdf-word-counter",
  "operationType": "inspect",
  "fidelity": "lossless",
  "limitations": [
    "Procesamiento 100 % local en tu dispositivo."
  ],
  "requiredCapabilities": [],
  "offlineCapable": true,
  "requiresExternalNetwork": false,
  "supportsBatch": true,
  "supportsCancel": true,
  "supportsRealProgress": true,
  "supportsPreview": true,
  "supportsPipeline": true,
  "availability": "available",
  "parameters": [],
  "keywords": [
    "pdf",
    "word",
    "counter",
    "pdf word counter",
    "pdf"
  ]
};

export const PDF_WORD_COUNTER_MANIFEST: FeatureManifest = {
  id: 'pdf-word-counter',
  title: "PDF Word Counter",
  shortDescription: "PDF PDF Word Counter Words, characters, reading time and per-page counts",
  category: 'pdf',
  experienceKind: 'inspector',
  route: 'tool/pdf-word-counter',
  capabilities: {
    preview: true,
    batch: true,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./pdf-word-counter.component').then((m) => m.PdfWordCounterComponent),
};

export const PDF_WORD_COUNTER_FEATURE: FeatureEntry = {
  definition: PDF_WORD_COUNTER_DEFINITION,
  manifest: PDF_WORD_COUNTER_MANIFEST,
};
