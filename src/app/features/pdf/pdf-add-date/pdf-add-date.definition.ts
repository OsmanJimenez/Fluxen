import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const PDF_ADD_DATE_DEFINITION: ToolDefinition = {
  "id": "pdf-add-date",
  "name": "Añadir fecha a PDF",
  "shortDescription": "Estampa la fecha actual o personalizada sobre las páginas del PDF.",
  "description": "Estampa la fecha actual o personalizada sobre las páginas del PDF.",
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
  "operationId": "pdf-add-date",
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
    "add",
    "date",
    "add date to pdf",
    "pdf"
  ]
};

export const PDF_ADD_DATE_MANIFEST: FeatureManifest = {
  id: 'pdf-add-date',
  title: "Añadir fecha a PDF",
  shortDescription: "Estampa la fecha actual o personalizada sobre las páginas del PDF.",
  category: 'pdf',
  experienceKind: 'transformer',
  route: 'tool/pdf-add-date',
  capabilities: {
    preview: true,
    batch: true,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./pdf-add-date.component').then((m) => m.PdfAddDateComponent),
};

export const PDF_ADD_DATE_FEATURE: FeatureEntry = {
  definition: PDF_ADD_DATE_DEFINITION,
  manifest: PDF_ADD_DATE_MANIFEST,
};
