import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const PDF_TO_WEBP_DEFINITION: ToolDefinition = {
  "id": "pdf-to-webp",
  "name": "PDF to WebP",
  "shortDescription": "PDF PDF to WebP Render pages as WebP images (where the browser supports it)",
  "description": "PDF PDF to WebP Render pages as WebP images (where the browser supports it)",
  "category": "pdf",
  "icon": "fx-pdf",
  "archetype": "file-workspace",
  "inputFormats": [
    "pdf"
  ],
  "acceptAttribute": ".pdf,application/pdf",
  "outputFormats": [
    "webp"
  ],
  "minFiles": 1,
  "maxFiles": 1,
  "engineId": "pdfjs",
  "operationId": "pdf-to-webp",
  "operationType": "transform",
  "fidelity": "lossy",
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
      "label": "Resolución / Escala",
      "type": "range",
      "defaultValue": 1.5,
      "min": 0.5,
      "max": 3,
      "step": 0.25,
      "unit": "x"
    },
    {
      "key": "quality",
      "label": "Calidad WebP",
      "type": "range",
      "defaultValue": 85,
      "min": 15,
      "max": 100,
      "step": 1,
      "unit": "%"
    }
  ],
  "keywords": [
    "pdf",
    "to",
    "webp",
    "pdf to webp",
    "pdf"
  ]
};

export const PDF_TO_WEBP_MANIFEST: FeatureManifest = {
  id: 'pdf-to-webp',
  title: "PDF to WebP",
  shortDescription: "PDF PDF to WebP Render pages as WebP images (where the browser supports it)",
  category: 'pdf',
  experienceKind: 'transformer',
  route: 'tool/pdf-to-webp',
  capabilities: {
    preview: true,
    batch: true,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./pdf-to-webp.component').then((m) => m.PdfToWebpComponent),
};

export const PDF_TO_WEBP_FEATURE: FeatureEntry = {
  definition: PDF_TO_WEBP_DEFINITION,
  manifest: PDF_TO_WEBP_MANIFEST,
};
