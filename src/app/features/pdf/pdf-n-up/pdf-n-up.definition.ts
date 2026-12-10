import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const PDF_N_UP_DEFINITION: ToolDefinition = {
  "id": "pdf-n-up",
  "name": "Múltiples páginas por hoja (N-Up)",
  "shortDescription": "Agrupa 2, 4 o más páginas PDF en una sola hoja para impresión.",
  "description": "Agrupa 2, 4 o más páginas PDF en una sola hoja para impresión.",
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
  "operationId": "pdf-n-up",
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
    "n",
    "up",
    "n-up pdf (pages per sheet)",
    "pdf"
  ]
};

export const PDF_N_UP_MANIFEST: FeatureManifest = {
  id: 'pdf-n-up',
  title: "Múltiples páginas por hoja (N-Up)",
  shortDescription: "Agrupa 2, 4 o más páginas PDF en una sola hoja para impresión.",
  category: 'pdf',
  experienceKind: 'transformer',
  route: 'tool/pdf-n-up',
  capabilities: {
    preview: true,
    batch: true,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./pdf-n-up.component').then((m) => m.PdfNUpComponent),
};

export const PDF_N_UP_FEATURE: FeatureEntry = {
  definition: PDF_N_UP_DEFINITION,
  manifest: PDF_N_UP_MANIFEST,
};
