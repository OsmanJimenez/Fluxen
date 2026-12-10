import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const PDF_DELETE_BLANK_DEFINITION: ToolDefinition = {
  "id": "pdf-delete-blank",
  "name": "Remove Pages by Range",
  "shortDescription": "PDF Remove Pages by Range Drop page ranges like 2-4, 9",
  "description": "PDF Remove Pages by Range Drop page ranges like 2-4, 9",
  "category": "pdf",
  "icon": "fx-pdf",
  "archetype": "file-workspace",
  "inputFormats": [
    "pdf"
  ],
  "acceptAttribute": ".pdf,application/pdf",
  "outputFormats": [
    "pdf"
  ],
  "minFiles": 1,
  "maxFiles": 20,
  "engineId": "pdf-lib",
  "operationId": "pdf-delete-blank",
  "operationType": "transform",
  "fidelity": "lossless",
  "limitations": [
    "La detección automática de páginas en blanco requiere análisis completo de píxeles por página en worker dedicado."
  ],
  "requiredCapabilities": [],
  "offlineCapable": true,
  "requiresExternalNetwork": false,
  "supportsBatch": true,
  "supportsCancel": true,
  "supportsRealProgress": true,
  "supportsPreview": true,
  "supportsPipeline": true,
  "availability": "blocked",
  "parameters": [],
  "keywords": [
    "pdf",
    "delete",
    "blank",
    "remove pages by range",
    "pdf"
  ]
};

export const PDF_DELETE_BLANK_MANIFEST: FeatureManifest = {
  id: 'pdf-delete-blank',
  title: "Remove Pages by Range",
  shortDescription: "PDF Remove Pages by Range Drop page ranges like 2-4, 9",
  category: 'pdf',
  experienceKind: 'transformer',
  route: 'tool/pdf-delete-blank',
  capabilities: {
    preview: true,
    batch: true,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./pdf-delete-blank.component').then((m) => m.PdfDeleteBlankComponent),
};

export const PDF_DELETE_BLANK_FEATURE: FeatureEntry = {
  definition: PDF_DELETE_BLANK_DEFINITION,
  manifest: PDF_DELETE_BLANK_MANIFEST,
};
