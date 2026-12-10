import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const PDF_INTERLEAVE_DEFINITION: ToolDefinition = {
  "id": "pdf-interleave",
  "name": "Merge Front & Back Scans",
  "shortDescription": "PDF Merge Front & Back Scans Interleave two PDFs: front 1, back 1, front 2…",
  "description": "PDF Merge Front & Back Scans Interleave two PDFs: front 1, back 1, front 2…",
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
  "operationId": "pdf-interleave",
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
    "interleave",
    "merge front & back scans",
    "pdf"
  ]
};

export const PDF_INTERLEAVE_MANIFEST: FeatureManifest = {
  id: 'pdf-interleave',
  title: "Merge Front & Back Scans",
  shortDescription: "PDF Merge Front & Back Scans Interleave two PDFs: front 1, back 1, front 2…",
  category: 'pdf',
  experienceKind: 'transformer',
  route: 'tool/pdf-interleave',
  capabilities: {
    preview: true,
    batch: true,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./pdf-interleave.component').then((m) => m.PdfInterleaveComponent),
};

export const PDF_INTERLEAVE_FEATURE: FeatureEntry = {
  definition: PDF_INTERLEAVE_DEFINITION,
  manifest: PDF_INTERLEAVE_MANIFEST,
};
