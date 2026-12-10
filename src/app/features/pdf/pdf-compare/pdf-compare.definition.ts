import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const PDF_COMPARE_DEFINITION: ToolDefinition = {
  "id": "pdf-compare",
  "name": "Compare PDFs",
  "shortDescription": "PDF Compare PDFs Side-by-side, overlay, blink and difference views with per-page change scores",
  "description": "PDF Compare PDFs Side-by-side, overlay, blink and difference views with per-page change scores",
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
  "operationId": "pdf-compare",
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
    "compare",
    "compare pdfs",
    "pdf"
  ]
};

export const PDF_COMPARE_MANIFEST: FeatureManifest = {
  id: 'pdf-compare',
  title: "Compare PDFs",
  shortDescription: "PDF Compare PDFs Side-by-side, overlay, blink and difference views with per-page change scores",
  category: 'pdf',
  experienceKind: 'transformer',
  route: 'tool/pdf-compare',
  capabilities: {
    preview: true,
    batch: true,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./pdf-compare.component').then((m) => m.PdfCompareComponent),
};

export const PDF_COMPARE_FEATURE: FeatureEntry = {
  definition: PDF_COMPARE_DEFINITION,
  manifest: PDF_COMPARE_MANIFEST,
};
