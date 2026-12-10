import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const PDF_HEADER_FOOTER_DEFINITION: ToolDefinition = {
  "id": "pdf-header-footer",
  "name": "Cabecera y pie de PDF",
  "shortDescription": "Agrega encabezados y pies de página dinámicos en todo el documento.",
  "description": "Agrega encabezados y pies de página dinámicos en todo el documento.",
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
  "operationId": "pdf-header-footer",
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
    "header",
    "footer",
    "pdf header & footer",
    "pdf"
  ]
};

export const PDF_HEADER_FOOTER_MANIFEST: FeatureManifest = {
  id: 'pdf-header-footer',
  title: "Cabecera y pie de PDF",
  shortDescription: "Agrega encabezados y pies de página dinámicos en todo el documento.",
  category: 'pdf',
  experienceKind: 'transformer',
  route: 'tool/pdf-header-footer',
  capabilities: {
    preview: true,
    batch: true,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./pdf-header-footer.component').then((m) => m.PdfHeaderFooterComponent),
};

export const PDF_HEADER_FOOTER_FEATURE: FeatureEntry = {
  definition: PDF_HEADER_FOOTER_DEFINITION,
  manifest: PDF_HEADER_FOOTER_MANIFEST,
};
