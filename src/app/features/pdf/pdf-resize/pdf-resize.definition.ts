import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const PDF_RESIZE_DEFINITION: ToolDefinition = {
  "id": "pdf-resize",
  "name": "Cambiar tamaño de página PDF",
  "shortDescription": "Ajusta el formato de papel (A4, Carta, Legal) de cada página.",
  "description": "Ajusta el formato de papel (A4, Carta, Legal) de cada página.",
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
  "operationId": "pdf-resize",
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
      "key": "scale",
      "label": "Escala de página",
      "type": "range",
      "defaultValue": 0.85,
      "min": 0.4,
      "max": 2,
      "step": 0.05
    }
  ],
  "keywords": [
    "pdf",
    "resize",
    "resize pdf pages",
    "pdf"
  ]
};

export const PDF_RESIZE_MANIFEST: FeatureManifest = {
  id: 'pdf-resize',
  title: "Cambiar tamaño de página PDF",
  shortDescription: "Ajusta el formato de papel (A4, Carta, Legal) de cada página.",
  category: 'pdf',
  experienceKind: 'transformer',
  route: 'tool/pdf-resize',
  capabilities: {
    preview: true,
    batch: true,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./pdf-resize.component').then((m) => m.PdfResizeComponent),
};

export const PDF_RESIZE_FEATURE: FeatureEntry = {
  definition: PDF_RESIZE_DEFINITION,
  manifest: PDF_RESIZE_MANIFEST,
};
