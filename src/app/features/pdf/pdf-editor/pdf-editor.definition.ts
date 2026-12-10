import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const PDF_EDITOR_DEFINITION: ToolDefinition = {
  "id": "pdf-editor",
  "name": "Editor de PDF",
  "shortDescription": "Añade texto, sellos y anotaciones sobre páginas de un documento PDF.",
  "description": "Añade texto, sellos y anotaciones sobre páginas de un documento PDF.",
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
  "operationId": "pdf-editor",
  "operationType": "transform",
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
    "editor",
    "pdf editor",
    "pdf"
  ]
};

export const PDF_EDITOR_MANIFEST: FeatureManifest = {
  id: 'pdf-editor',
  title: "Editor de PDF",
  shortDescription: "Añade texto, sellos y anotaciones sobre páginas de un documento PDF.",
  category: 'pdf',
  experienceKind: 'transformer',
  route: 'tool/pdf-editor',
  capabilities: {
    preview: true,
    batch: true,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./pdf-editor.component').then((m) => m.PdfEditorComponent),
};

export const PDF_EDITOR_FEATURE: FeatureEntry = {
  definition: PDF_EDITOR_DEFINITION,
  manifest: PDF_EDITOR_MANIFEST,
};
