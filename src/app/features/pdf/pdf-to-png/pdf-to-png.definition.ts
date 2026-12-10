import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const PDF_TO_PNG_DEFINITION: ToolDefinition = {
  "id": "pdf-to-png",
  "name": "PDF a PNG",
  "shortDescription": "Renderiza páginas de un PDF en formato PNG sin pérdida.",
  "description": "Renderiza páginas de un PDF en formato PNG sin pérdida.",
  "category": "pdf",
  "icon": "fx-pdf",
  "archetype": "file-workspace",
  "inputFormats": [
    "pdf"
  ],
  "acceptAttribute": ".pdf,application/pdf",
  "outputFormats": [
    "png"
  ],
  "minFiles": 1,
  "maxFiles": 1,
  "engineId": "pdfjs",
  "operationId": "pdf-to-png",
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
      "label": "Resolución / Escala (sin pérdida PNG)",
      "type": "range",
      "defaultValue": 1.5,
      "min": 0.5,
      "max": 3,
      "step": 0.25,
      "unit": "x"
    }
  ],
  "keywords": [
    "pdf",
    "to",
    "png",
    "pdf to png",
    "pdf"
  ]
};

export const PDF_TO_PNG_MANIFEST: FeatureManifest = {
  id: 'pdf-to-png',
  title: "PDF a PNG",
  shortDescription: "Renderiza páginas de un PDF en formato PNG sin pérdida.",
  category: 'pdf',
  experienceKind: 'transformer',
  route: 'tool/pdf-to-png',
  capabilities: {
    preview: true,
    batch: true,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./pdf-to-png.component').then((m) => m.PdfToPngComponent),
};

export const PDF_TO_PNG_FEATURE: FeatureEntry = {
  definition: PDF_TO_PNG_DEFINITION,
  manifest: PDF_TO_PNG_MANIFEST,
};
