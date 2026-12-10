import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const PDF_MARGINS_DEFINITION: ToolDefinition = {
  "id": "pdf-margins",
  "name": "Añadir márgenes a PDF",
  "shortDescription": "Amplía los márgenes blancos alrededor del contenido de un PDF.",
  "description": "Amplía los márgenes blancos alrededor del contenido de un PDF.",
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
  "operationId": "pdf-margins",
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
  "parameters": [
    {
      "key": "marginPt",
      "label": "Margen adicional (pt)",
      "type": "range",
      "defaultValue": 36,
      "min": 6,
      "max": 120,
      "step": 6,
      "unit": "pt"
    }
  ],
  "keywords": [
    "pdf",
    "margins",
    "add margins to pdf",
    "pdf"
  ]
};

export const PDF_MARGINS_MANIFEST: FeatureManifest = {
  id: 'pdf-margins',
  title: "Añadir márgenes a PDF",
  shortDescription: "Amplía los márgenes blancos alrededor del contenido de un PDF.",
  category: 'pdf',
  experienceKind: 'transformer',
  route: 'tool/pdf-margins',
  capabilities: {
    preview: true,
    batch: true,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./pdf-margins.component').then((m) => m.PdfMarginsComponent),
};

export const PDF_MARGINS_FEATURE: FeatureEntry = {
  definition: PDF_MARGINS_DEFINITION,
  manifest: PDF_MARGINS_MANIFEST,
};
