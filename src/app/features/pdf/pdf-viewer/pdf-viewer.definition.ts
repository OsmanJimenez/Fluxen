import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const PDF_VIEWER_DEFINITION: ToolDefinition = {
  "id": "pdf-viewer",
  "name": "Visor de PDF",
  "shortDescription": "Abre, navega, acerca y consulta documentos PDF página por página.",
  "description": "Abre, navega, acerca y consulta documentos PDF página por página.",
  "category": "pdf",
  "icon": "fx-pdf",
  "archetype": "pdf-session",
  "inputFormats": [
    "pdf"
  ],
  "acceptAttribute": ".pdf,application/pdf",
  "outputFormats": [
    "pdf"
  ],
  "minFiles": 1,
  "maxFiles": 20,
  "engineId": "pdfjs",
  "operationId": "pdf-viewer",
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
    "viewer",
    "pdf viewer",
    "pdf"
  ]
};

export const PDF_VIEWER_MANIFEST: FeatureManifest = {
  id: 'pdf-viewer',
  title: "Visor de PDF",
  shortDescription: "Abre, navega, acerca y consulta documentos PDF página por página.",
  category: 'pdf',
  experienceKind: 'viewer',
  route: 'tool/pdf-viewer',
  capabilities: {
    preview: true,
    batch: true,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./pdf-viewer.component').then((m) => m.PdfViewerComponent),
};

export const PDF_VIEWER_FEATURE: FeatureEntry = {
  definition: PDF_VIEWER_DEFINITION,
  manifest: PDF_VIEWER_MANIFEST,
};
