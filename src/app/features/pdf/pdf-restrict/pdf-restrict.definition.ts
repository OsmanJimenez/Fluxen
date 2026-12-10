import { ToolDefinition } from '../../../core/models/tool.model';
import { FeatureEntry, FeatureManifest } from '../../../shared/contracts/feature-manifest.contract';

export const PDF_RESTRICT_DEFINITION: ToolDefinition = {
  "id": "pdf-restrict",
  "name": "Restrict PDF Permissions",
  "shortDescription": "PDF Restrict PDF Permissions Block copying, editing or printing without an open password",
  "description": "PDF Restrict PDF Permissions Block copying, editing or printing without an open password",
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
  "operationId": "pdf-restrict",
  "operationType": "transform",
  "fidelity": "lossless",
  "limitations": [
    "Aplicar permisos criptográficos PDF requiere soporte nativo de cifrado PDF (qpdf WASM)."
  ],
  "requiredCapabilities": [],
  "offlineCapable": true,
  "requiresExternalNetwork": false,
  "supportsBatch": true,
  "supportsCancel": true,
  "supportsRealProgress": true,
  "supportsPreview": true,
  "supportsPipeline": true,
  "availability": "blocked",
  "parameters": [],
  "keywords": [
    "pdf",
    "restrict",
    "restrict pdf permissions",
    "pdf"
  ]
};

export const PDF_RESTRICT_MANIFEST: FeatureManifest = {
  id: 'pdf-restrict',
  title: "Restrict PDF Permissions",
  shortDescription: "PDF Restrict PDF Permissions Block copying, editing or printing without an open password",
  category: 'pdf',
  experienceKind: 'transformer',
  route: 'tool/pdf-restrict',
  capabilities: {
    preview: true,
    batch: true,
    pipeline: true,
    offline: true,
  },
  loadComponent: () =>
    import('./pdf-restrict.component').then((m) => m.PdfRestrictComponent),
};

export const PDF_RESTRICT_FEATURE: FeatureEntry = {
  definition: PDF_RESTRICT_DEFINITION,
  manifest: PDF_RESTRICT_MANIFEST,
};
