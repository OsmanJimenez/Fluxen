import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const PDF_PRESENTATION_DEFINITION: ToolDefinition = {
  "id": "pdf-presentation",
  "name": "PDF Presentation Mode",
  "shortDescription": "PDF PDF Presentation Mode Full-screen slides with keyboard navigation",
  "description": "PDF PDF Presentation Mode Full-screen slides with keyboard navigation",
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
  "operationId": "pdf-presentation",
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
    "presentation",
    "pdf presentation mode",
    "pdf"
  ]
};

export const PDF_PRESENTATION_MANIFEST: FeatureManifest = {
  id: 'pdf-presentation',
  title: "PDF Presentation Mode",
  shortDescription: "PDF PDF Presentation Mode Full-screen slides with keyboard navigation",
  category: 'pdf',
  experienceKind: 'viewer',
  route: 'tool/pdf-presentation',
  capabilities: {
    preview: true,
    batch: true,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./pdf-presentation.component').then((m) => m.PdfPresentationComponent),
};

export const PDF_PRESENTATION_FEATURE: FeatureEntry = {
  definition: PDF_PRESENTATION_DEFINITION,
  manifest: PDF_PRESENTATION_MANIFEST,
};
