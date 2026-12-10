import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const PDF_INSPECTOR_DEFINITION: ToolDefinition = {
  "id": "pdf-inspector",
  "name": "Inspector de PDF",
  "shortDescription": "Analiza versión, dimensiones, páginas, fuentes y estructura interna.",
  "description": "Analiza versión, dimensiones, páginas, fuentes y estructura interna.",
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
  "operationId": "pdf-inspector",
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
    "inspector",
    "pdf metadata",
    "pdf"
  ]
};

export const PDF_INSPECTOR_MANIFEST: FeatureManifest = {
  id: 'pdf-inspector',
  title: "Inspector de PDF",
  shortDescription: "Analiza versión, dimensiones, páginas, fuentes y estructura interna.",
  category: 'pdf',
  experienceKind: 'transformer',
  route: 'tool/pdf-inspector',
  capabilities: {
    preview: true,
    batch: true,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./pdf-inspector.component').then((m) => m.PdfInspectorComponent),
};

export const PDF_INSPECTOR_FEATURE: FeatureEntry = {
  definition: PDF_INSPECTOR_DEFINITION,
  manifest: PDF_INSPECTOR_MANIFEST,
};
