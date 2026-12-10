import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const PDF_SCREENSHOT_DEFINITION: ToolDefinition = {
  "id": "pdf-screenshot",
  "name": "Captura de región PDF",
  "shortDescription": "Selecciona y exporta una zona rectangular concreta de una página PDF.",
  "description": "Selecciona y exporta una zona rectangular concreta de una página PDF.",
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
  "operationId": "pdf-screenshot",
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
    "screenshot",
    "pdf screenshot",
    "pdf"
  ]
};

export const PDF_SCREENSHOT_MANIFEST: FeatureManifest = {
  id: 'pdf-screenshot',
  title: "Captura de región PDF",
  shortDescription: "Selecciona y exporta una zona rectangular concreta de una página PDF.",
  category: 'pdf',
  experienceKind: 'capturer',
  route: 'tool/pdf-screenshot',
  capabilities: {
    preview: true,
    batch: true,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./pdf-screenshot.component').then((m) => m.PdfScreenshotComponent),
};

export const PDF_SCREENSHOT_FEATURE: FeatureEntry = {
  definition: PDF_SCREENSHOT_DEFINITION,
  manifest: PDF_SCREENSHOT_MANIFEST,
};
